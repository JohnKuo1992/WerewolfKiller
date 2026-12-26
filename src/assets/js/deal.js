import * as _ from "lodash-es";
import {roleCard} from "@/assets/js/const.js";

/*
 * 一場遊戲的牌，全部放在連結裡，不需要伺服器。
 * 連結 = 亂數 6 bytes + 每位玩家的角色（用房號打亂）+ 檢查碼 4 bytes
 * 房號不在連結裡；房號不對時檢查碼會對不上，就能擋下「開到上一場的頁面」。
 * 這是防止不小心看錯，不是防駭客：4 位數的房號仍然可以用程式硬猜。
 */

// 只能往後加，不能改順序，否則舊連結會解出錯的角色
const ROLE_CODES = ["WK", "WW", "GR", "WB", "WF", "SE", "WC", "HT", "GD", "KT", "MG", "VL"];
const SALT_SIZE = 6;
const CHECK_SIZE = 4;
const MAX_PLAYERS = 15;

const HOST_KEY = "wkap.host";
const VIEWED_KEY = "wkap.viewed";

function hash(bytes, seed) {
	var h = (2166136261 ^ seed) >>> 0;
	_.forEach(bytes, (b) => {
		h = Math.imul(h ^ b, 16777619) >>> 0;
	});
	h = Math.imul(h ^ (h >>> 16), 2246822507) >>> 0;
	h = Math.imul(h ^ (h >>> 13), 3266489909) >>> 0;
	return (h ^ (h >>> 16)) >>> 0;
}

function pinBytes(salt, pin) {
	return salt.concat(_.map(pin.split(""), (c) => c.charCodeAt(0)));
}

function mask(bytes, salt, pin) {
	var key = pinBytes(salt, pin);
	return _.map(bytes, (b, i) => b ^ (hash(key.concat(i), 1) & 255));
}

function checksum(bytes, salt, pin) {
	var h = hash(pinBytes(salt, pin).concat(bytes), 2);
	return [h >>> 24, (h >>> 16) & 255, (h >>> 8) & 255, h & 255];
}

function toCode(bytes) {
	return btoa(String.fromCharCode.apply(null, bytes))
		.replace(/\+/g, "-")
		.replace(/\//g, "_")
		.replace(/=+$/, "");
}

function fromCode(code) {
	try {
		var bytes = _.map(atob(code.replace(/-/g, "+").replace(/_/g, "/")).split(""), (c) => c.charCodeAt(0));
		var num = bytes.length - SALT_SIZE - CHECK_SIZE;
		return num >= 1 && num <= MAX_PLAYERS ? bytes : null;
	} catch (e) {
		return null;
	}
}

function randomInt(max) {
	var buf = new Uint32Array(1);
	var limit = Math.floor(4294967296 / max) * max;
	do {
		window.crypto.getRandomValues(buf);
	} while (buf[0] >= limit);
	return buf[0] % max;
}

function shuffle(list) {
	for (var i = list.length - 1; i > 0; i--) {
		var j = randomInt(i + 1);
		var temp = list[i];
		list[i] = list[j];
		list[j] = temp;
	}
	return list;
}

// 發一場新的牌。lastPin 是上一場的房號，確保兩場不會剛好一樣
export function dealGame(countOfRole, lastPin) {
	var cards = [];
	_.forEach(countOfRole, (count, roleID) => {
		_.times(count, () => cards.push(ROLE_CODES.indexOf(roleCard[roleID].urlShorthand)));
	});
	shuffle(cards);

	var pin = lastPin;
	while (!pin || pin === lastPin) {
		pin = _.padStart(String(randomInt(10000)), 4, "0");
	}
	var salt = _.times(SALT_SIZE, () => randomInt(256));

	return {
		pin: pin,
		code: toCode(salt.concat(mask(cards, salt, pin), checksum(cards, salt, pin))),
	};
}

// 連結裡有幾位玩家；連結壞掉時回傳 0
export function countPlayers(code) {
	var bytes = fromCode(code);
	return bytes ? bytes.length - SALT_SIZE - CHECK_SIZE : 0;
}

// 用房號打開，回傳每位玩家的角色 id；房號不符時回傳 null
export function openGame(code, pin) {
	var bytes = fromCode(code);
	if (!bytes) {
		return null;
	}
	var salt = bytes.slice(0, SALT_SIZE);
	var cards = mask(bytes.slice(SALT_SIZE, -CHECK_SIZE), salt, pin);
	if (!_.isEqual(checksum(cards, salt, pin), bytes.slice(-CHECK_SIZE))) {
		return null;
	}
	return _.map(cards, (c) => _.findKey(roleCard, {urlShorthand: ROLE_CODES[c]}));
}

// 離開首頁去看說明時選到一半的人數和角色，回來時用一次就丟
const DRAFT_KEY = "wkap.draft";

export function saveDraft(draft) {
	try {
		sessionStorage.setItem(DRAFT_KEY, JSON.stringify(draft));
	} catch (e) {
		// 存不了就從預設的開始
	}
}

export function takeDraft() {
	try {
		const draft = JSON.parse(sessionStorage.getItem(DRAFT_KEY));
		sessionStorage.removeItem(DRAFT_KEY);
		return draft;
	} catch (e) {
		return null;
	}
}

function load(key) {
	try {
		return JSON.parse(localStorage.getItem(key));
	} catch (e) {
		return null;
	}
}

function save(key, value) {
	try {
		localStorage.setItem(key, JSON.stringify(value));
	} catch (e) {
		// 無痕模式等情況存不了，不影響發牌
	}
}

var currentHostGame = null;

export function getHostGame() {
	return currentHostGame || load(HOST_KEY);
}

export function saveHostGame(game) {
	currentHostGame = game;
	save(HOST_KEY, game);
}

// 這支手機在這一場看過幾號的牌；沒看過回傳 0。存 0 就是清掉
export function getViewed(code) {
	return _.get(_.find(load(VIEWED_KEY), {code: code}), "number", 0);
}

export function saveViewed(code, number) {
	var others = _.reject(load(VIEWED_KEY) || [], {code: code});
	save(VIEWED_KEY, _.takeRight(others, 9).concat(number > 0 ? {code: code, number: number} : []));
}
