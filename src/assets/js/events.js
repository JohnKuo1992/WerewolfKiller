import {getLanguage} from "@/assets/js/i18n.js";

/*
 * 使用統計：只數次數，存在自己的 Cloudflare（伺服器的 countEvent）。
 * 不記暱稱、房號、身份、投給誰和筆記內容，也不會知道是誰。
 * 打開 #/mine 的裝置是作者自己的，不列入。
 */
const MINE_KEY = "wkap.mine";
const SOURCE_KEY = "wkap.source";
const SOURCES = [
	["google", /google/],
	["instagram", /instagram/],
	["facebook", /facebook|messenger/],
	["threads", /threads/],
	["line", /(^|\.)line\.(me|naver)|naver\.line/],
	["youtube", /youtube|youtu\.be/],
];

let isMine = false;

export function isMyDevice() {
	try {
		return isMine || localStorage.getItem(MINE_KEY) == "1";
	} catch (e) {
		return isMine;
	}
}

export function setMyDevice(value) {
	isMine = value;
	try {
		if (value) {
			localStorage.setItem(MINE_KEY, "1");
		} else {
			localStorage.removeItem(MINE_KEY);
		}
	} catch (e) {
		// 存不了就只在這次開著頁面時有效
	}
}

// 只留是哪一類網站，不留網址
function readSource() {
	let host = "";
	try {
		host = new URL(document.referrer).hostname;
	} catch (e) {
		return "direct";
	}
	if (host == window.location.hostname) {
		return "direct";
	}
	const known = SOURCES.find(([, pattern]) => pattern.test(host));
	return known ? known[0] : "other";
}

// 從哪裡來的；看完玩法介紹再回首頁，還是記得一開始的
function getSource() {
	try {
		const source = sessionStorage.getItem(SOURCE_KEY) || readSource();
		sessionStorage.setItem(SOURCE_KEY, source);
		return source;
	} catch (e) {
		return readSource();
	}
}

const source = getSource();

// 跟著要求一起送的資料；不列入統計就是 null。自動測試的瀏覽器也不列入
export function eventInfo() {
	return isMyDevice() || navigator.webdriver ? null : {lang: getLanguage(), source: source};
}

// 送不出去就算了，不影響使用；換頁也會送完
export function sendEvent(name, data) {
	const info = eventInfo();
	if (!info) {
		return;
	}
	fetch((import.meta.env.SEAT_SERVER || window.location.origin) + "/api/event", {
		method: "POST",
		headers: {"content-type": "text/plain"},
		body: JSON.stringify(Object.assign({name: name}, info, data)),
		keepalive: true,
	}).catch(() => {});
}
