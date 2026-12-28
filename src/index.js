import {createApp} from "vue";

import "@/styles/deal.css";
import App from "@/App.vue";
import router from "@/router/index.js";
import {getLanguage, loadLanguage, siteName, t} from "@/assets/js/i18n.js";
import {loadTitleFont} from "@/assets/js/titleFont.js";
import {saveForOffline} from "@/assets/js/offline.js";

async function start() {
	await loadLanguage();
	document.documentElement.lang = getLanguage();
	// 後面加上大家會搜尋的字；繁體中文的跟 index.html 一樣
	const note = t("線上發牌、記票、投票，免下載");
	document.title = siteName() + (/^zh/.test(getLanguage()) ? "\uff5c" : " | ") + note;

	const app = createApp(App);
	app.config.globalProperties.$t = t;
	app.use(router);
	// 等第一頁準備好再顯示，不會先閃一下空白
	await router.isReady();
	app.mount("#app");

	await loadTitleFont();
	saveForOffline();
}

start();
