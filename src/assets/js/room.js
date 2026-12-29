import * as _ from "lodash-es";
import {roleCard} from "@/assets/js/const.js";
import {countPlayers, dealGame, openGame, getViewed, saveViewed} from "@/assets/js/deal.js";
import {eventInfo} from "@/assets/js/events.js";
import {createStore} from "@/assets/js/store.js";

/*
 * 座位登記：牌放在伺服器，每支手機只拿得到自己那一張。
 * 伺服器連不上時，可以改用不登記座位的發牌（deal.js，牌放在連結裡）。
 * 兩種發牌對玩家的頁面來說用法一樣，看 joinRoom 的回傳。
 *
 * 失敗時丟出的 Error，message 是：
 * offline 連不上、pin 房號不符、taken 有人坐了、seat 座位被釋放、gone 過期、limit 試太多次、locked 看過牌不能換
 */

const ROOM_CODE = /^[a-z0-9]{9}[6-9a-f]$/;
const TOKEN_KEY = "wkap.token";
const NAME_KEY = "wkap.name";
// 暱稱最多幾個字，跟伺服器一樣
export const MAX_NAME = 6;
const TIMEOUT = 8000;
// 沒送出去的票，隔多久再試一次
const RESEND_MS = 15000;
// 座位登記伺服器的網址，編譯時用 SEAT_SERVER 指定；沒指定就用同一個網站
const SERVER = import.meta.env.SEAT_SERVER || window.location.origin;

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

// mode 是玩法：local 現場玩家、online 線上會議玩家（可以連線投票）；nth 是今天連續玩的第幾場，統計用
export async function createRoom(countOfRole, lastPin, mode, nth) {
	const cards = _.flatMap(countOfRole, (count, id) => _.times(count, () => roleCard[id].urlShorthand));
	const game = await call("new", {cards: cards, lastPin: lastPin, mode: mode, nth: nth, info: eventInfo()});
	return Object.assign(game, {mode: mode});
}

export function createLocalGame(countOfRole, lastPin) {
	return Object.assign(dealGame(countOfRole, lastPin), {mode: "local"});
}

// 這一場能不能連線投票；以前發的牌沒有記玩法，有登記座位的都能投
export function canVote(game) {
	return Boolean(game.hostKey) && game.mode != "local";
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

// 投票：action 是 ballots 看目前的票、unlock 解鎖、sheriff 設警長、open 完成投票，玩家就看得到結果、tie 平票加開一輪。
// 每次都帶上誰出局、在第幾天，伺服器才知道不用等他們投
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

// 筆記區只存在自己的手機：{text}
const memos = createStore("wkap.memos");

export function getMemo(code) {
	return _.get(memos.get(code), "text", "");
}

export function saveMemo(code, text) {
	memos.set(code, {text: text});
}

// 坐好的座位：{pin, number, gameRoles, role, mode}。切出去再回來不用重新輸入房號；看過的牌沒有網路也能再看
const mySeats = createStore("wkap.seats");

export function getSeat(code) {
	return mySeats.get(code) || null;
}

export function saveSeat(code, seat) {
	mySeats.set(code, seat);
}

export function forgetSeat(code) {
	mySeats.set(code, null);
	pending.set(code, null);
}

// ---- 訊號不好也能投票 ----
// 投票時先記在自己的手機，馬上就能亮號碼，再送到伺服器；送不出去就等有訊號再補送

// 還沒送到的票：{pin, number, votes: {第幾輪: 投給幾號}}
const pending = createStore("wkap.pending");
// 上次連線時的投票狀況，連不上時先用：{state}
const lastStates = createStore("wkap.states");
let sending = null;
let resendTimer = 0;

async function sendPending() {
	clearTimeout(resendTimer);
	while (pending.all().length > 0) {
		const {code, pin, number, votes} = pending.all()[0];
		const round = _.keys(votes)[0];
		try {
			await call(code + "/vote", {pin: pin, number: number, token: getToken(), round: round, target: votes[round]});
		} catch (e) {
			if (e.message == "offline" || e.message == "limit") {
				resendTimer = setTimeout(flushVotes, RESEND_MS);
				return false;
			}
			// 座位被釋放、這一場結束等等，再送也沒用
		}
		const now = _.get(pending.get(code), "votes");
		// 送的途中又改了，就接著送新的
		const left = _.get(now, round) === votes[round] ? _.omit(now, round) : now;
		pending.set(code, _.isEmpty(left) ? null : {pin: pin, number: number, votes: left});
	}
	return true;
}

// 把沒送到的票送出去，回傳是不是都送到了；已經在送就等同一次
function flushVotes() {
	if (!sending) {
		sending = sendPending().finally(() => (sending = null));
	}
	return sending;
}

window.addEventListener("online", flushVotes);
flushVotes();

// 加上還沒送到的票。unsent 表示這一票伺服器還不知道
function withPending(code, state, number, isOffline) {
	const votes = _.get(pending.get(code), "votes", {});
	const rounds = state.rounds.filter((round) => !_.has(votes, round.id));
	_.each(votes, (target, id) => {
		const others = _.without(_.range(1, parseInt(code.slice(-1), 16) + 1), ...(state.empty || []));
		const known = {id: id, closed: false, open: false, count: 0, mine: null, dead: [], waiting: others};
		const round = Object.assign(known, _.find(state.rounds, {id: id}));
		const count = round.count + (round.mine === null ? 1 : 0);
		rounds.push(Object.assign(round, {mine: target, unsent: true, count: count, waiting: _.without(round.waiting, number)}));
	});
	return Object.assign({}, state, {rounds: rounds, isOffline: isOffline});
}

function lastState(code) {
	return _.get(lastStates.get(code), "state") || {rounds: [], sheriff: 0, names: [], empty: []};
}

function serverRoom(code) {
	const send = (action, pin, number, more) =>
		call(code + "/" + action, Object.assign({pin: pin, number: number, token: getToken()}, more));
	const opened = [];
	return {
		// 有登記座位，才有暱稱，座位也可能被釋放
		hasSeats: true,
		// 看過結果的那幾輪
		opened: opened,
		votes: async (pin, number) => {
			try {
				if (!(await flushVotes())) {
					throw new Error("offline");
				}
				const state = await send("votes", pin, number);
				lastStates.set(code, {state: state});
				return withPending(code, state, number, false);
			} catch (e) {
				if (e.message != "offline") {
					throw e;
				}
				return withPending(code, lastState(code), number, true);
			}
		},
		// 先記在手機就算投了，不用等網路
		vote: async (pin, number, round, target) => {
			const votes = Object.assign({}, _.get(pending.get(code), "votes"), {[round]: target});
			pending.set(code, {pin: pin, number: number, votes: votes});
			flushVotes();
			return withPending(code, lastState(code), number, false);
		},
		playerNum: parseInt(code.slice(-1), 16),
		enter: (pin) => send("enter", pin),
		claim: async (pin, number, name) => {
			const data = await send("claim", pin, number, {name: name});
			return {viewed: data.viewed, roles: data.roles.map(roleByCode), mode: data.mode};
		},
		card: async (pin, number) => roleByCode((await send("card", pin, number)).role),
	};
}

// ---- 現場記票 ----
// 只存在自己的手機。每一輪是 {votes: [每位玩家投給幾號，null 沒記到、0 棄票]}
const records = createStore("wkap.records");

export function getRecords(code) {
	return _.get(records.get(code), "rounds", {});
}

export function saveRecords(code, rounds) {
	records.set(code, {rounds: rounds});
}

// 首頁的「只使用筆記」：沒有房間，這支手機只留一份
export const NOTE_CODE = "note";
const notes = createStore("wkap.note");

// 上次的筆記 {playerNum, rounds}；沒有記過任何東西就是 null
export function getNote() {
	const note = notes.get(NOTE_CODE);
	const rounds = getRecords(NOTE_CODE);
	return note && (!_.isEmpty(rounds) || getMemo(NOTE_CODE)) ? {playerNum: note.playerNum, rounds: rounds} : null;
}

// 開新的，上次的清掉
export function startNote(playerNum) {
	records.set(NOTE_CODE, null);
	memos.set(NOTE_CODE, null);
	notes.set(NOTE_CODE, {playerNum: playerNum});
}

// 圓圈最下面是幾號，沒轉過是 0
export function getNoteBottom() {
	return _.get(notes.get(NOTE_CODE), "bottom", 0);
}

export function saveNoteBottom(bottom) {
	notes.set(NOTE_CODE, Object.assign({}, notes.get(NOTE_CODE), {bottom: bottom}));
}

// 筆記裡每個號碼的暱稱，開新的筆記也留著，同一群朋友不用重填
export function getNoteNames() {
	return _.get(notes.get("names"), "names", []);
}

export function saveNoteNames(names) {
	notes.set("names", {names: names});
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
		hasSeats: false,
		playerNum: countPlayers(code),
		enter: async (pin) => {
			open(pin);
			return {taken: [], mine: getViewed(code), viewed: getViewed(code) > 0, mode: "local"};
		},
		claim: async (pin, number) => ({viewed: getViewed(code) == number, roles: _.uniq(open(pin)), mode: "local"}),
		card: async (pin, number) => open(pin)[number - 1],
	};
}

export function joinRoom(code) {
	return ROOM_CODE.test(code) ? serverRoom(code) : localRoom(code);
}

export {getViewed, saveViewed};
