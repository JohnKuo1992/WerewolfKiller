import {DurableObject} from "cloudflare:workers";

/*
 * 座位登記：牌存在這裡，連結裡只有房間代號。
 * 每支手機有自己的 token，一個號碼只能登記給一個 token，而且只拿得到自己那一張牌。
 *
 * 投票：一輪的代號是「第幾天-第幾次平票」，第 0 天是選警長，例如 0-0 警長、1-0 第一日、1-1 第一日平票。
 * 這裡只負責記錄，不管現場的規則：每一輪都能投、每個號碼都能選，誰先投就開那一輪；平票由主持人加開。
 * 誰投給誰只有主持人看得到，主持人完成那一輪之後，玩家才看得到。
 *
 * 使用統計（countEvent）：只數次數，不記暱稱、房號、身份、投給誰。
 *
 * mode 是主持人發牌前選的玩法：local 現場玩家（不用連線投票）、online 線上會議玩家。
 */

const ROLES = ["WK", "WW", "GR", "WB", "WF", "SE", "WC", "HT", "GD", "KT", "MG", "VL"];
const MIN_PLAYERS = 6;
const MAX_PLAYERS = 15;
const KEEP_MS = 24 * 60 * 60 * 1000;
const MAX_WRONG_PINS = 20; // 同一個網路每分鐘可以打錯幾次
const MAX_NAME = 6; // 暱稱最多幾個字
const ID_CHARS = "abcdefghijkmnpqrstuvwxyz23456789";
const ID_PATTERN = /^[a-z0-9]{9}[6-9a-f]$/;
const TOKEN_PATTERN = /^[0-9a-f]{32}$/;
const ROUND_PATTERN = /^([0-9]|[12][0-9]|30)-([0-9]|[1-9][0-9])$/;
const HOST_ACTIONS = ["host", "roles", "release", "ballots", "unlock", "sheriff", "open", "tie"];
const MODES = ["local", "online"];
const SOURCES = ["direct", "google", "instagram", "facebook", "threads", "line", "youtube", "other"];
// 網頁自己送來的統計；發牌、坐滿、線上投票由伺服器自己數
const PAGE_EVENTS = ["note", "record", "donate"];
const PLACES = ["menu", "about", "note", "player"];

function json(data, status = 200) {
	return Response.json(data, {status, headers: {"cache-control": "no-store"}});
}

const fail = (status, error) => json({error}, status);

const oneOf = (list, value) => (list.includes(value) ? value : "");
const toCount = (value, max) => (Number.isInteger(value) && value > 0 ? Math.min(value, max) : 0);

// 網頁附上的語言和從哪裡來，加上國家；沒附上就是不列入統計，例如作者自己的手機
function readInfo(info, request) {
	return info && typeof info === "object"
		? {
				lang: /^[A-Za-z-]{2,7}$/.test(info.lang) ? info.lang : "",
				source: oneOf(SOURCES, info.source),
				country: (request.cf && request.cf.country) || "",
			}
		: null;
}

const EVENT_TABLE = `CREATE TABLE IF NOT EXISTS events (id INTEGER PRIMARY KEY, at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
	name TEXT NOT NULL, mode TEXT, lang TEXT, source TEXT, country TEXT, place TEXT, players INTEGER, nth INTEGER, seconds INTEGER)`;
const ADD_EVENT = `INSERT INTO events (name, mode, lang, source, country, place, players, nth, seconds)
	VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

// 在背景寫進資料庫，不用等；時間是 UTC。統計失敗不能影響遊戲
function countEvent(env, ctx, name, info, {mode = "", place = "", players = 0, nth = 0, seconds = 0} = {}) {
	if (!info || !env.EVENTS) {
		return;
	}
	const save = async () => {
		const row = env.EVENTS.prepare(ADD_EVENT);
		const values = [name, mode, info.lang, info.source, info.country, place, players, nth, seconds];
		await env.EVENTS.batch([env.EVENTS.prepare(EVENT_TABLE), row.bind(...values)]);
	};
	ctx.waitUntil(save().catch((e) => console.error("event", e.message)));
}

function randomInt(max) {
	const buf = new Uint32Array(1);
	const limit = Math.floor(2 ** 32 / max) * max;
	do {
		crypto.getRandomValues(buf);
	} while (buf[0] >= limit);
	return buf[0] % max;
}

function randomHex() {
	return Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
}

function shuffle(list) {
	for (let i = list.length - 1; i > 0; i--) {
		const j = randomInt(i + 1);
		[list[i], list[j]] = [list[j], list[i]];
	}
	return list;
}

function isValidDeck(cards) {
	return (
		Array.isArray(cards) &&
		cards.length >= MIN_PLAYERS &&
		cards.length <= MAX_PLAYERS &&
		cards.every((card) => ROLES.includes(card))
	);
}

// 暱稱會顯示在別人的手機上，去掉看不見的控制字元再截短
function cleanName(name) {
	const text = typeof name === "string" ? name.replace(/\p{C}/gu, "").replace(/\s+/g, " ").trim() : "";
	return Array.from(text).slice(0, MAX_NAME).join("").trim();
}

const listNames = (game) => game.seats.map((seat) => (seat && seat.name) || "");

const isSeatNumber = (game, number) => Number.isInteger(number) && number >= 1 && number <= game.seats.length;

function getRound(game, id) {
	return Object.hasOwn(game.rounds, id) ? game.rounds[id] : null;
}

// votes 是每位玩家投給幾號：null 還沒投、0 棄票
function addRound(game, id) {
	return (game.rounds[id] = {votes: game.seats.map(() => null), closed: false, open: false, out: [], sheriff: 0});
}

// 投這一輪時已經出局；選警長時還沒公布第一晚誰出局，所以大家都能投
function isOut(game, id, number) {
	const day = parseInt(id, 10);
	return day > 0 && game.out[number] <= day;
}

// 還在等誰投；沒人坐的號碼和出局的人不用等
function listWaiting(game, id) {
	return game.seats.flatMap((seat, i) =>
		seat && game.rounds[id].votes[i] === null && !isOut(game, id, i + 1) ? [i + 1] : []
	);
}

// 出局而且沒投這一輪的人
function listDead(game, id) {
	return game.seats.flatMap((seat, i) => (game.rounds[id].votes[i] === null && isOut(game, id, i + 1) ? [i + 1] : []));
}

// 大家都投完的那幾輪就算投完，回傳有沒有改變。之後不會收回，晚到的票還是能補上
function settle(game) {
	const ready = Object.entries(game.rounds).filter(
		([id, round]) => !round.closed && round.votes.some((vote) => vote !== null) && listWaiting(game, id).length === 0
	);
	ready.forEach(([id, round]) => {
		round.closed = true;
		// 記住當時的警長，之後移交警徽也不會改到舊紀錄
		round.sheriff = game.sheriff;
		// 這些人不用算進「沒投」
		round.out = game.seats.flatMap((seat, i) => (!seat || isOut(game, id, i + 1) ? [i + 1] : []));
	});
	return ready.length > 0;
}

// 主持人記錄的出局：{號碼: 第幾天}
function cleanOut(game, out) {
	return Object.fromEntries(
		Object.entries(out).filter(([number, day]) => isSeatNumber(game, Number(number)) && Number.isInteger(day) && day > 0)
	);
}

// 給玩家或主持人看的投票狀況；extra 補上各自能看的部分
function showRounds(game, extra) {
	const rounds = Object.entries(game.rounds).map(([id, round]) => ({
		id,
		// 大家都投完了
		closed: round.closed,
		// 主持人完成了，玩家看得到結果
		open: Boolean(round.open),
		count: round.votes.filter((vote) => vote !== null).length,
		waiting: listWaiting(game, id),
		dead: listDead(game, id),
		out: round.out,
		sheriff: round.closed ? round.sheriff : game.sheriff,
		...extra(round),
	}));
	return {rounds, sheriff: game.sheriff, empty: game.seats.flatMap((seat, i) => (seat ? [] : [i + 1]))};
}

export class Game extends DurableObject {
	wrongPins = new Map();

	async create(cards, lastPin, mode, info, nth) {
		let pin;
		do {
			pin = String(randomInt(10000)).padStart(4, "0");
		} while (pin === lastPin);
		const game = {pin, mode, hostKey: randomHex(), cards: shuffle(cards), seats: cards.map(() => null)};
		Object.assign(game, {info, nth, dealtAt: Date.now()});
		await this.ctx.storage.put("game", game);
		await this.ctx.storage.setAlarm(Date.now() + KEEP_MS);
		countEvent(this.env, this.ctx, "deal", info, {mode, nth, players: cards.length});
		return {pin, hostKey: game.hostKey};
	}

	// 第一次坐滿才算，之後釋放座位再坐滿不重複算
	countFull(game) {
		if (!game.isFull && game.seats.every(Boolean)) {
			game.isFull = true;
			countEvent(this.env, this.ctx, "full", game.info, {
				mode: game.mode,
				players: game.seats.length,
				nth: game.nth,
				seconds: Math.round((Date.now() - game.dealtAt) / 1000),
			});
		}
	}

	// 一天後整場刪掉
	async alarm() {
		await this.ctx.storage.deleteAll();
	}

	isBlocked(ip) {
		const record = this.wrongPins.get(ip);
		return record && record.until > Date.now() && record.count >= MAX_WRONG_PINS;
	}

	countWrongPin(ip) {
		let record = this.wrongPins.get(ip);
		if (!record || record.until <= Date.now()) {
			record = {count: 0, until: Date.now() + 60000};
			this.wrongPins.set(ip, record);
		}
		record.count++;
	}

	async handle(action, body, ip) {
		const game = await this.ctx.storage.get("game");
		if (!game) {
			return [404, {error: "gone"}];
		}
		game.rounds = game.rounds || {};
		game.sheriff = game.sheriff || 0;
		game.mode = game.mode || "online";
		game.out = game.out || {};
		if (HOST_ACTIONS.includes(action)) {
			return this.handleHost(game, action, body);
		}

		if (this.isBlocked(ip)) {
			return [429, {error: "limit"}];
		}
		if (body.pin !== game.pin) {
			this.countWrongPin(ip);
			return [403, {error: "pin"}];
		}
		if (!TOKEN_PATTERN.test(body.token)) {
			return [400, {error: "bad"}];
		}
		const mine = game.seats.findIndex((seat) => seat && seat.token === body.token);

		if (action === "enter") {
			return [
				200,
				{
					taken: game.seats.flatMap((seat, i) => (seat && i !== mine ? [i + 1] : [])),
					mine: mine + 1,
					viewed: mine >= 0 && game.seats[mine].viewed,
					mode: game.mode,
				},
			];
		}
		if (action === "claim") {
			const index = body.number - 1;
			if (!Number.isInteger(body.number) || index < 0 || index >= game.seats.length) {
				return [400, {error: "bad"}];
			}
			if (index !== mine) {
				// 看過牌就不能再換號碼
				if (mine >= 0 && game.seats[mine].viewed) {
					return [409, {error: "locked", mine: mine + 1}];
				}
				if (game.seats[index]) {
					return [409, {error: "taken"}];
				}
				if (mine >= 0) {
					game.seats[mine] = null;
				}
				game.seats[index] = {token: body.token, viewed: false, name: cleanName(body.name)};
				this.countFull(game);
				await this.ctx.storage.put("game", game);
			} else if (!game.seats[index].viewed && (game.seats[index].name || "") !== cleanName(body.name)) {
				// 看牌前回來重新入座，可以改暱稱
				game.seats[index].name = cleanName(body.name);
				await this.ctx.storage.put("game", game);
			}
			return [200, {viewed: game.seats[index].viewed, roles: [...new Set(game.cards)].sort(), mode: game.mode}];
		}
		if (action === "card") {
			// 帶上自己以為的號碼，避免座位被釋放又換坐後，拿到不是畫面上那個號碼的牌
			if (mine < 0 || mine + 1 !== body.number) {
				return [409, {error: "seat"}];
			}
			if (!game.seats[mine].viewed) {
				game.seats[mine].viewed = true;
				await this.ctx.storage.put("game", game);
			}
			return [200, {role: game.cards[mine]}];
		}
		if (action === "votes" || action === "vote") {
			if (mine < 0 || mine + 1 !== body.number) {
				return [409, {error: "seat"}];
			}
			if (action === "vote") {
				const error = await this.vote(game, mine, body);
				if (error) {
					return error;
				}
			}
			// 主持人完成之前，誰投給誰都不會送出去，玩家沒辦法先偷看
			const mineOnly = (round) => ({...(round.open ? {votes: round.votes} : {}), mine: round.votes[mine]});
			return [200, {...showRounds(game, mineOnly), names: listNames(game)}];
		}
		return [404, {error: "bad"}];
	}

	// 沒問題就不回傳
	async vote(game, mine, {round: id, target}) {
		if (!ROUND_PATTERN.test(id) || !(target === 0 || isSeatNumber(game, target))) {
			return [400, {error: "bad"}];
		}
		let round = getRound(game, id);
		if (!round) {
			round = addRound(game, id);
		}
		// 網路不穩時會重送同一票，當作成功
		if (round.votes[mine] === target) {
			return;
		}
		// 投完就不讓改是由玩家的手機控制；這裡只記最後一次
		round.votes[mine] = target;
		settle(game);
		await this.ctx.storage.put("game", game);
	}

	async handleHostVotes(game, action, body) {
		const round = getRound(game, body.round);
		let isChanged = action !== "ballots";
		if (body.out && typeof body.out === "object") {
			const out = cleanOut(game, body.out);
			isChanged = isChanged || JSON.stringify(out) !== JSON.stringify(game.out);
			game.out = out;
		}
		if (action === "unlock" && round && isSeatNumber(game, body.number)) {
			round.votes[body.number - 1] = null;
		}
		// 平票，加開一輪；玩家看到多了一輪就會換過去
		if (action === "tie" && ROUND_PATTERN.test(body.round) && !round) {
			addRound(game, body.round);
		}
		// 完成後才補投的票，玩家也會看到
		if (action === "open" && round) {
			if (!round.open) {
				countEvent(this.env, this.ctx, "vote", game.info, {mode: game.mode, players: game.seats.length, nth: game.nth});
			}
			round.open = true;
		}
		if (action === "sheriff" && (body.number === 0 || isSeatNumber(game, body.number))) {
			game.sheriff = body.number;
			// 選警長那幾輪投完時還沒有警長，選好才補上；白天投過票以後就是移交，不用補
			const closed = Object.entries(game.rounds).filter(([, item]) => item.closed);
			if (closed.every(([id]) => id.startsWith("0-"))) {
				closed.forEach(([, item]) => (item.sheriff = body.number));
			}
		}
		if (settle(game) || isChanged) {
			await this.ctx.storage.put("game", game);
		}
		return [
			200,
			{
				...showRounds(game, (item) => ({
					votes: item.votes,
					locked: item.votes.flatMap((vote, i) => (vote === null ? [] : [i + 1])),
				})),
				names: listNames(game),
			},
		];
	}

	async handleHost(game, action, body) {
		if (body.hostKey !== game.hostKey) {
			return [403, {error: "host"}];
		}
		if (HOST_ACTIONS.indexOf(action) >= HOST_ACTIONS.indexOf("ballots")) {
			return this.handleHostVotes(game, action, body);
		}
		if (action === "roles") {
			return [200, {roles: game.cards, names: listNames(game)}];
		}
		if (action === "release" && game.seats[body.number - 1]) {
			game.seats[body.number - 1] = null;
			await this.ctx.storage.put("game", game);
		}
		// 0 空位、1 已入座、2 已看牌
		return [
			200,
			{seats: game.seats.map((seat) => (seat ? (seat.viewed ? 2 : 1) : 0)), names: listNames(game)},
		];
	}
}

async function handleRequest(request, env, ctx) {
	const [, api, id, action, extra] = new URL(request.url).pathname.split("/");
	if (api !== "api" || !id || extra !== undefined) {
		return fail(404, "bad");
	}
	if (request.method !== "POST") {
		return fail(405, "bad");
	}
	const text = await request.text();
	let body;
	try {
		body = text.length <= 2000 && JSON.parse(text);
	} catch (e) {
		body = null;
	}
	if (!body || typeof body !== "object") {
		return fail(400, "bad");
	}

	if (id === "event" && !action) {
		if (!PAGE_EVENTS.includes(body.name)) {
			return fail(400, "bad");
		}
		countEvent(env, ctx, body.name, readInfo(body, request), {
			place: oneOf(PLACES, body.place),
			players: toCount(body.players, MAX_PLAYERS),
		});
		return json({});
	}
	if (id === "new" && !action) {
		if (!isValidDeck(body.cards)) {
			return fail(400, "bad");
		}
		const mode = MODES.includes(body.mode) ? body.mode : "online";
		// 最後一個字是人數，掃碼後不用等連線就能畫出座位
		const code =
			Array.from({length: 9}, () => ID_CHARS[randomInt(ID_CHARS.length)]).join("") + body.cards.length.toString(16);
		const info = readInfo(body.info, request);
		const game = await env.GAMES.getByName(code).create(body.cards, body.lastPin, mode, info, toCount(body.nth, 99));
		return json({code, ...game});
	}
	if (!ID_PATTERN.test(id) || !action) {
		return fail(404, "gone");
	}
	const ip = request.headers.get("cf-connecting-ip") || "";
	const [status, data] = await env.GAMES.getByName(id).handle(action, body, ip);
	return json(data, status);
}

// 舊網址：全部導到新網址，只有 /2020（2020 年的第一版，留作紀念）照舊由 GitHub Pages 提供
const OLD_HOST = "wkap.fun";
const NEW_HOME = "https://werewolfcards.com/";

function openOldSite(request, url) {
	if (/^\/2020(\/|$)/.test(url.pathname)) {
		return fetch(request);
	}
	// 瀏覽器只記一小時，以後想改才改得動
	return new Response(null, {status: 301, headers: {location: NEW_HOME + url.search, "cache-control": "max-age=3600"}});
}

export default {
	async fetch(request, env, ctx) {
		const url = new URL(request.url);
		if (!url.pathname.startsWith("/api/")) {
			if (url.hostname == OLD_HOST) {
				return openOldSite(request, url);
			}
			// http 和 www 開頭的都導到主網址，座位才連得上，記錄也會存在同一個地方（# 後面的房號瀏覽器會自己帶過去）
			if (url.protocol == "http:" || url.hostname.startsWith("www.")) {
				return Response.redirect("https://" + url.hostname.replace(/^www\./, "") + url.pathname + url.search, 301);
			}
			return env.ASSETS ? env.ASSETS.fetch(request) : fail(404, "gone");
		}
		const origin = request.headers.get("origin");
		if (!origin || !env.ALLOWED_ORIGINS.split(" ").includes(origin)) {
			return fail(403, "bad");
		}
		const response = await handleRequest(request, env, ctx);
		response.headers.set("access-control-allow-origin", origin);
		response.headers.set("vary", "origin");
		return response;
	},
};
