import {createApp} from "vue";

import "@/styles/deal.css";
import App from "@/App.vue";
import router from "@/router/index.js";
import {getLanguage, loadLanguage, t} from "@/assets/js/i18n.js";
import {loadTitleFont} from "@/assets/js/titleFont.js";
import {saveForOffline} from "@/assets/js/offline.js";

async function start() {
	await loadLanguage();
	document.documentElement.lang = getLanguage();
	document.title = t("狼人殺") + " " + t("輔助程式");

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
