/*
 * 多語系。繁體中文直接寫在程式裡，也是其他語言的索引；翻譯放在 src/assets/lang/，用到哪一種才下載。
 * t("已投票 {n} 人", {n: 3})：{ } 會換成後面給的值。
 * 同樣的中文要翻成不同意思時，後面加 # 和說明，例如「票#單位」，顯示時會去掉。
 * 翻譯裡的「1 vote|{n} votes」是單數和複數。
 * 改了文字以後執行 npm run check-lang，會列出缺少的翻譯。
 */
export const LANGUAGES = [
	{id: "zh-Hant", name: "繁體中文"},
	{id: "zh-Hans", name: "简体中文"},
	{id: "en", name: "English"},
	{id: "ja", name: "日本語"},
	{id: "ko", name: "한국어"},
	{id: "th", name: "ไทย"},
];

const KEY = "wkap.language";
let words = {};
let language = "zh-Hant";

function saved() {
	try {
		return localStorage.getItem(KEY) || "";
	} catch (e) {
		return "";
	}
}

// 沒選過就跟著手機的語言；都不是這六種就用英文
function guess() {
	for (const tag of navigator.languages || [navigator.language || ""]) {
		if (/^zh/i.test(tag)) {
			return /hans|-(cn|sg|my)/i.test(tag) ? "zh-Hans" : "zh-Hant";
		}
		const found = LANGUAGES.find(({id}) => id == tag.slice(0, 2).toLowerCase());
		if (found) {
			return found.id;
		}
	}
	return "en";
}

export async function loadLanguage() {
	try {
		await useLanguage(LANGUAGES.some(({id}) => id == saved()) ? saved() : guess());
	} catch (e) {
		// 下載不到就先用繁體中文
	}
}

export async function useLanguage(id) {
	words = id == "zh-Hant" ? {} : (await import(`../lang/${id}.json`)).default;
	language = id;
}

export function getLanguage() {
	return language;
}

// 獨立網頁的網址（src/pages/render.js），例如 /guide/、/en/guide/
export function pageUrl(name, id = language) {
	return (id == "zh-Hant" ? "" : "/" + id) + "/" + name + "/";
}

// 重新整理才會換，牌局和座位都還在
export function chooseLanguage(id) {
	try {
		localStorage.setItem(KEY, id);
	} catch (e) {
		// 存不了就換不了
	}
	window.location.reload();
}

export function t(text, values = {}) {
	let result = text in words ? words[text] : text.split("#")[0];
	if (result.indexOf("|") >= 0) {
		const forms = result.split("|");
		result = values.n == 1 ? forms[0] : forms[1];
	}
	return result.replace(/\{(\w+)\}/g, (match, name) => (name in values ? values[name] : match));
}

// 1、2、3
export function listText(list) {
	return list.join(t("、"));
}

// 網站的完整名稱：中文連在一起，其他語言中間空一格
export function siteName() {
	return t("狼人殺") + (/^zh/.test(getLanguage()) ? "" : " ") + t("輔助程式");
}
