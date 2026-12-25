// async / await 需要的支援程式
import 'regenerator-runtime/runtime';
import Vue from 'vue';
import _ from 'lodash';

import '@/styles/deal.css';
import App from '@/App.vue';
import router from '@/router/index.js'
import {getLanguage, loadLanguage, t} from '@/assets/js/i18n.js';
import {loadTitleFont} from '@/assets/js/titleFont.js';
import {saveForOffline} from '@/assets/js/offline.js';

Object.defineProperties(Vue.prototype, {
    '_': {
        value: _,
    },
    '$t': {
        value: t,
    },
});

async function start() {
    await loadLanguage();
    document.documentElement.lang = getLanguage();
    document.title = t('狼人殺') + ' ' + t('輔助程式');
    new Vue({
        el: '#app',
        render: (h) => h(App),
        router,
    });
    await loadTitleFont();
    saveForOffline();
}

start();
