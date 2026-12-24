import {DurableObject} from "cloudflare:workers";

/*
 * 座位登記：牌存在這裡，連結裡只有房間代號。
 * 每支手機有自己的 token，一個號碼只能登記給一個 token，而且只拿得到自己那一張牌。
 */

const ROLES = ["WK", "WW", "GR", "WB", "WF", "SE", "WC", "HT", "GD", "KT", "MG", "VL"];
const MIN_PLAYERS = 6;
const MAX_PLAYERS = 15;
const KEEP_MS = 24 * 60 * 60 * 1000;
const MAX_WRONG_PINS = 20; // 同一個網路每分鐘可以打錯幾次
const ID_CHARS = "abcdefghijkmnpqrstuvwxyz23456789";
const ID_PATTERN = /^[a-z0-9]{9}[6-9a-f]$/;
const TOKEN_PATTERN = /^[0-9a-f]{32}$/;

function json(data, status = 200) {
	return Response.json(data, {status, headers: {"cache-control": "no-store"}});
}

const fail = (status, error) => json({error}, status);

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

export class Game extends DurableObject {
	wrongPins = new Map();

	async create(cards, lastPin) {
		let pin;
		do {
			pin = String(randomInt(10000)).padStart(4, "0");
		} while (pin === lastPin);
		const game = {pin, hostKey: randomHex(), cards: shuffle(cards), seats: cards.map(() => null)};
		await this.ctx.storage.put("game", game);
		await this.ctx.storage.setAlarm(Date.now() + KEEP_MS);
		return {pin, hostKey: game.hostKey};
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
		if (action === "host" || action === "roles" || action === "release") {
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
				game.seats[index] = {token: body.token, viewed: false};
				await this.ctx.storage.put("game", game);
			}
			return [200, {viewed: game.seats[index].viewed, roles: [...new Set(game.cards)].sort()}];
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
		return [404, {error: "bad"}];
	}

	async handleHost(game, action, body) {
		if (body.hostKey !== game.hostKey) {
			return [403, {error: "host"}];
		}
		if (action === "roles") {
			return [200, {roles: game.cards}];
		}
		if (action === "release" && game.seats[body.number - 1]) {
			game.seats[body.number - 1] = null;
			await this.ctx.storage.put("game", game);
		}
		// 0 空位、1 已入座、2 已看牌
		return [200, {seats: game.seats.map((seat) => (seat ? (seat.viewed ? 2 : 1) : 0))}];
	}
}

async function handleRequest(request, env) {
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

	if (id === "new" && !action) {
		if (!isValidDeck(body.cards)) {
			return fail(400, "bad");
		}
		// 最後一個字是人數，掃碼後不用等連線就能畫出座位
		const code =
			Array.from({length: 9}, () => ID_CHARS[randomInt(ID_CHARS.length)]).join("") + body.cards.length.toString(16);
		return json({code, ...(await env.GAMES.getByName(code).create(body.cards, body.lastPin))});
	}
	if (!ID_PATTERN.test(id) || !action) {
		return fail(404, "gone");
	}
	const ip = request.headers.get("cf-connecting-ip") || "";
	const [status, data] = await env.GAMES.getByName(id).handle(action, body, ip);
	return json(data, status);
}

export default {
	async fetch(request, env) {
		const origin = request.headers.get("origin");
		if (!origin || !env.ALLOWED_ORIGINS.split(" ").includes(origin)) {
			return fail(403, "bad");
		}
		const response = await handleRequest(request, env);
		response.headers.set("access-control-allow-origin", origin);
		response.headers.set("vary", "origin");
		return response;
	},
};
