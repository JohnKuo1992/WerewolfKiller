import Vue from 'vue'
import VueRouter from 'vue-router'
import hostSettingPage from "@/components/hostSettingPage.vue";
import HostDeal from "@/components/hostDeal.vue";
import JoinGame from "@/components/joinGame.vue";

Vue.use(VueRouter)

export default new VueRouter({
    routes: [{
            path: '/',
            component: hostSettingPage,
        },
        {
            path: '/host',
            component: HostDeal,
        },
        {
            path: '/join/:code',
            component: JoinGame,
        },
        {
            // 舊版的連結（/gameRoom、/player、/note）已經不能用，回首頁
            path: '*',
            redirect: { path: '/', query: {} },
        }
    ]
})
