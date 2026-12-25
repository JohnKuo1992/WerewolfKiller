import _ from "lodash";
import {roleCard} from "@/assets/js/const.js";
import {countPlayers, dealGame, openGame, getViewed, saveViewed} from "@/assets/js/deal.js";

/*
 * 座位登記：牌放在伺服器，每支手機只拿得到自己那一張。
 * 伺服器連不上時，可以改用不登記座位的發牌（deal.js，牌放在連結裡）。
 * 兩種發牌對玩家的頁面來說用法一樣，看 joinRoom 的回傳。
 *
 * 失敗時丟出的 Error，message 是：
 * offline 連不上、pin PIN 碼不符、taken 有人坐了、seat 座位被釋放、gone 過期、limit 試太多次、locked 看過牌不能換
 * 投票還有：voted 已經鎖定過
 */

const ROOM_CODE = /^[a-z0-9]{9}[6-9a-f]$/;
const TOKEN_KEY = "wkap.token";
const NAME_KEY = "wkap.name";
// 暱稱最多幾個字，跟伺服器一樣
export const MAX_NAME = 6;
const VOTES_KEY = "wkap.votes";
const MEMOS_KEY = "wkap.memos";
const VIEW_KEY = "wkap.resultView";
const TIMEOUT = 8000;
// 座位登記伺服器的網址，編譯時用 SEAT_SERVER 指定；沒指定就用同一個網站
const SERVER = process.env.SEAT_SERVER || window.location.origin;

async function call(path, body) {
	const abort = new AbortController();
	const timer = setTimeout(() => abort.abort(), TIMEOUT);
	let status, data;
	try {
		const response = await fetch(SERVER + "/api/" + path, {
			method: "POST",
			// 用純文字送，瀏覽器就不用每次多問一次能不能連
			headers: {"content-type": "text/plain"},
			body: JSON.stringify(body),
			signal: abort.signal,
		});
		status = response.status;
		data = await response.json();
	} catch (e) {
		throw new Error("offline");
	} finally {
		clearTimeout(timer);
	}
	if (status != 200) {
		throw new Error(data.error && status < 500 ? data.error : "offline");
	}
	return data;
}

let token = "";

// 這支手機的代號，用亂數產生，不含任何個人資料
function getToken() {
	try {
		token = token || localStorage.getItem(TOKEN_KEY) || "";
	} catch (e) {
		// 讀不到就只在這次開著頁面時有效
	}
	if (!token) {
		token = _.map(window.crypto.getRandomValues(new Uint8Array(16)), (b) => _.padStart(b.toString(16), 2, "0")).join("");
		try {
			localStorage.setItem(TOKEN_KEY, token);
		} catch (e) {
			// 同上
		}
	}
	return token;
}

function roleByCode(code) {
	return _.findKey(roleCard, {urlShorthand: code});
}

// ---- 主持人 ----

export async function createRoom(countOfRole, lastPin) {
	const cards = _.flatMap(countOfRole, (count, id) => _.times(count, () => roleCard[id].urlShorthand));
	return call("new", {cards: cards, lastPin: lastPin});
}

export function createLocalGame(countOfRole, lastPin) {
	return dealGame(countOfRole, lastPin);
}

// seats 每個座位的狀況：0 空位、1 已入座、2 已看牌；names 每個座位的暱稱，沒填是空字串
export function getSeats(game) {
	return call(game.code + "/host", {hostKey: game.hostKey});
}

export function releaseSeat(game, number) {
	return call(game.code + "/release", {hostKey: game.hostKey, number: number});
}

export async function getAllRoles(game) {
	if (!game.hostKey) {
		return {roles: openGame(game.code, game.pin) || [], names: []};
	}
	const data = await call(game.code + "/roles", {hostKey: game.hostKey});
	return {roles: data.roles.map(roleByCode), names: data.names};
}

// 投票：action 是 ballots 看目前的票、unlock 解鎖、sheriff 設警長。
// 每次都帶上誰出局、在第幾天，伺服器才知道不用等他們鎖定
export function hostVotes(game, action, data) {
	return call(game.code + "/" + action, Object.assign({hostKey: game.hostKey, out: _.mapValues(game.deaths, "day")}, data));
}

// ---- 玩家 ----

// 這支手機上次填的暱稱
export function getName() {
	try {
		return localStorage.getItem(NAME_KEY) || "";
	} catch (e) {
		return "";
	}
}

export function saveName(name) {
	try {
		localStorage.setItem(NAME_KEY, name);
	} catch (e) {
		// 存不了就下次再填
	}
}

// 投票結果上次看的是 image 圖像還是 text 文字
let resultView = "";

export function getResultView() {
	try {
		return resultView || localStorage.getItem(VIEW_KEY) || "";
	} catch (e) {
		return "";
	}
}

export function saveResultView(view) {
	resultView = view;
	try {
		localStorage.setItem(VIEW_KEY, view);
	} catch (e) {
		// 存不了就只在這次開著頁面時有效
	}
}

// 筆記區只存在自己的手機，每一場一份，留最近十場：[{code, text}]
let memos = null;

export function getMemo(code) {
	if (!memos) {
		try {
			memos = JSON.parse(localStorage.getItem(MEMOS_KEY)) || [];
		} catch (e) {
			memos = [];
		}
	}
	return _.get(_.find(memos, {code: code}), "text", "");
}

export function saveMemo(code, text) {
	getMemo(code);
	memos = _.takeRight(_.reject(memos, {code: code}), 9).concat({code: code, text: text});
	try {
		localStorage.setItem(MEMOS_KEY, JSON.stringify(memos));
	} catch (e) {
		// 存不了就只在這次開著頁面時有效
	}
}

function serverRoom(code) {
	const send = (action, pin, number, more) =>
		call(code + "/" + action, Object.assign({pin: pin, number: number, token: getToken()}, more));
	return {
		// 有連線才有暱稱；大家都鎖定後，也看得到誰投給誰
		hasRecords: true,
		// 按過「展開投票結果」的那幾輪
		opened: [],
		votes: (pin, number) => send("votes", pin, number),
		vote: (pin, number, round, target) => send("vote", pin, number, {round: round, target: target}),
		playerNum: parseInt(code.slice(-1), 16),
		enter: (pin) => send("enter", pin),
		claim: async (pin, number, name) => {
			const data = await send("claim", pin, number, {name: name});
			return {viewed: data.viewed, roles: data.roles.map(roleByCode)};
		},
		card: async (pin, number) => roleByCode((await send("card", pin, number)).role),
	};
}

// 沒有連線的發牌，投票只記在自己的手機，用來亮號碼
let localBallots = null;

function loadLocalBallots() {
	if (!localBallots) {
		try {
			localBallots = JSON.parse(localStorage.getItem(VOTES_KEY)) || [];
		} catch (e) {
			localBallots = [];
		}
	}
	return localBallots;
}

function saveLocalVote(code, round, target) {
	const old = _.find(loadLocalBallots(), {code: code}) || {code: code, votes: {}};
	// 鎖定過就不改
	const votes = Object.assign({[round]: target}, old.votes);
	localBallots = _.takeRight(_.reject(localBallots, {code: code}), 9).concat({code: code, votes: votes});
	try {
		localStorage.setItem(VOTES_KEY, JSON.stringify(localBallots));
	} catch (e) {
		// 存不了就只在這次開著頁面時有效
	}
}

function localVotes(code) {
	const votes = _.get(_.find(loadLocalBallots(), {code: code}), "votes", {});
	const rounds = _.map(votes, (target, id) => ({id: id, closed: false, count: 1, mine: target}));
	return {rounds: rounds, sheriff: 0, names: []};
}

function localRoom(code) {
	const open = (pin) => {
		const roles = openGame(code, pin);
		if (!roles) {
			throw new Error("pin");
		}
		return roles;
	};
	return {
		hasRecords: false,
		opened: [],
		votes: async () => localVotes(code),
		vote: async (pin, number, round, target) => {
			saveLocalVote(code, round, target);
			return localVotes(code);
		},
		playerNum: countPlayers(code),
		enter: async (pin) => {
			open(pin);
			return {taken: [], mine: getViewed(code), viewed: getViewed(code) > 0};
		},
		claim: async (pin, number) => ({viewed: getViewed(code) == number, roles: _.uniq(open(pin))}),
		card: async (pin, number) => open(pin)[number - 1],
	};
}

export function joinRoom(code) {
	return ROOM_CODE.test(code) ? serverRoom(code) : localRoom(code);
}

export {getViewed, saveViewed};
