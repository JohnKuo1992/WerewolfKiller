import Vue from 'vue'
import VueRouter from 'vue-router'
import hostSettingPage from "@/components/hostSettingPage.vue";
import HostDeal from "@/components/hostDeal.vue";
import JoinGame from "@/components/joinGame.vue";
import Note from '@/components/note.vue'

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
            path: '/note',
            component: Note,
        },
        {
            // 舊版的連結（/gameRoom、/player）已經不能用，回首頁
            path: '*',
            redirect: { path: '/', query: {} },
        }
    ]
})
