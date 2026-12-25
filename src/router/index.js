import {createRouter, createWebHashHistory} from "vue-router";
import hostSettingPage from "@/components/hostSettingPage.vue";
import hostDeal from "@/components/hostDeal.vue";
import joinGame from "@/components/joinGame.vue";

export default createRouter({
	history: createWebHashHistory(),
	routes: [
		{path: "/", component: hostSettingPage},
		{path: "/host", component: hostDeal},
		{path: "/join/:code", component: joinGame},
		// 舊版的連結（/gameRoom、/player、/note）已經不能用，回首頁
		{path: "/:rest(.*)*", redirect: {path: "/", query: {}}},
	],
});
