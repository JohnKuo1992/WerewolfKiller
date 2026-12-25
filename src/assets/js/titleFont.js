import {getLanguage} from "@/assets/js/i18n.js";

// 標題的粗明體，只留標題用得到的字（npm run make-fonts）；沒有的字會用手機自己的字型
const FILES = {
	"zh-Hant": require("@/assets/fonts/zh-Hant.woff2"),
	"zh-Hans": require("@/assets/fonts/zh-Hans.woff2"),
	en: require("@/assets/fonts/en.woff2"),
	ja: require("@/assets/fonts/ja.woff2"),
	ko: require("@/assets/fonts/ko.woff2"),
	th: require("@/assets/fonts/th.woff2"),
};

export async function loadTitleFont() {
	try {
		const font = new FontFace("WKAP Title", `url(${FILES[getLanguage()]})`, {weight: "900", display: "swap"});
		document.fonts.add(font);
		await font.load();
	} catch (e) {
		// 用手機自己的字型
	}
}
