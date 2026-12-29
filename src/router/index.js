import {createRouter, createWebHashHistory} from "vue-router";
import hostSettingPage from "@/components/hostSettingPage.vue";
import hostDeal from "@/components/hostDeal.vue";
import joinGame from "@/components/joinGame.vue";

function openOldGame() {
	window.location.replace("https://wkap.fun/2020/" + window.location.hash);
	// 頁面馬上要換掉，停在這裡就好
	return new Promise(() => {});
}

export default createRouter({
	history: createWebHashHistory(),
	routes: [
		{path: "/", component: hostSettingPage},
		// 重新發牌：一樣是選角色，帶入上次選的
		{path: "/again", component: hostSettingPage, props: {isAgain: true}},
		// 作者自己的手機和電腦各打開一次，就不列入統計
		{path: "/mine", component: hostSettingPage, props: {isMine: true}},
		{path: "/host", component: hostDeal},
		{path: "/join/:code", component: joinGame},
		// 舊版發出去的牌局連結，從 wkap.fun 轉過來時 # 後面的牌局還在，交給留作紀念的舊版打開
		{path: "/:page(gameRoom|player|host)/:game(.+)", component: hostSettingPage, beforeEnter: openOldGame},
		// 其他舊版的連結（/note）已經不能用，回首頁
		{path: "/:rest(.*)*", redirect: {path: "/", query: {}}},
	],
});
