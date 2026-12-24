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
 */

const ROOM_CODE = /^[a-z0-9]{9}[6-9a-f]$/;
const TOKEN_KEY = "wkap.token";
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

export async function getSeats(game) {
	return (await call(game.code + "/host", {hostKey: game.hostKey})).seats;
}

export async function releaseSeat(game, number) {
	return (await call(game.code + "/release", {hostKey: game.hostKey, number: number})).seats;
}

export async function getAllRoles(game) {
	if (!game.hostKey) {
		return openGame(game.code, game.pin) || [];
	}
	return (await call(game.code + "/roles", {hostKey: game.hostKey})).roles.map(roleByCode);
}

// ---- 玩家 ----

function serverRoom(code) {
	const send = (action, pin, number) =>
		call(code + "/" + action, {pin: pin, number: number, token: getToken()});
	return {
		playerNum: parseInt(code.slice(-1), 16),
		enter: (pin) => send("enter", pin),
		claim: async (pin, number) => {
			const data = await send("claim", pin, number);
			return {viewed: data.viewed, roles: data.roles.map(roleByCode)};
		},
		card: async (pin, number) => roleByCode((await send("card", pin, number)).role),
	};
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
