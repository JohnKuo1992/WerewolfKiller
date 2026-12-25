import {getLanguage} from "@/assets/js/i18n.js";
import zhHant from "@/assets/fonts/zh-Hant.woff2";
import zhHans from "@/assets/fonts/zh-Hans.woff2";
import en from "@/assets/fonts/en.woff2";
import ja from "@/assets/fonts/ja.woff2";
import ko from "@/assets/fonts/ko.woff2";
import th from "@/assets/fonts/th.woff2";

// 標題的粗明體，只留標題用得到的字（npm run make-fonts）；沒有的字會用手機自己的字型
const FILES = {"zh-Hant": zhHant, "zh-Hans": zhHans, en, ja, ko, th};

export async function loadTitleFont() {
	try {
		const font = new FontFace("WKAP Title", `url(${FILES[getLanguage()]})`, {weight: "900", display: "swap"});
		document.fonts.add(font);
		await font.load();
	} catch (e) {
		// 用手機自己的字型
	}
}
