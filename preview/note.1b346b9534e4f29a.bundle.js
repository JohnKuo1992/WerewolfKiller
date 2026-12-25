"use strict";(Array.isArray(self.webpackChunkwerewolfkiller)?self.webpackChunkwerewolfkiller:self.webpackChunkwerewolfkiller=[]).push([[471],{7323(n,t,e){var A=e(4991),o=e.n(A),a=e(6314),i=e.n(a)()(o());i.push([n.id,`[v-cloak] {
    display: none;
}

#hostSettingPage,
#hostPage,
#gameRoom,
#note {
    overflow-x: hidden;
    background-color: rgb(47 47 47);
    touch-action: manipulation;
}

button {
    border: none;
}

select,
option {
    -webkit-appearance: none;
}


/* common */

body {
    letter-spacing: 0.05em;
}

button {
    letter-spacing: 0.05em;
}


/* theme background color */


/* button color */

.day .btn-color-green {
    color: #f7f7f7 !important;
    background-color: #1ABC9C!important;
    box-shadow: 0px 3px 0px 0px rgb(12, 131, 101)!important;
}

.day .btn-color-green:enabled:active {
    margin-top: 2px!important;
    background-color: #0f7561!important;
    box-shadow: 0px 1px 0px 0px rgb(12, 131, 101)!important;
}

.day .btn-color-green:disabled {
    color: #d8d8d8!important;
    background-color: #bbbbbb!important;
    box-shadow: 0px 3px 0px 0px rgb(146 146 146)!important;
}

.night .btn-color-green {
    color: white;
    background-color: #368B85;
    box-shadow: 0px 3px 0px 0px #173b39;
}

.night .btn-color-green:enabled:active {
    margin-top: 2px;
    background-color: #26635e;
    box-shadow: 0px 1px 0px 0px #26635e;
}

.night .btn-color-green:disabled {
    color: #b1b1b1;
    background-color: #759493;
    box-shadow: 0px 3px 0px 0px #465a58;
}

.btn-color-gold {
    border: none;
    color: white;
    background: linear-gradient(-60deg, #FFE998, #bb7820, #FFE998, #bd7516);
    box-shadow: 0px 3px 0px 0px #db8f2b;
    background-size: 400% 400%;
    animation: gradient 10s ease infinite !important;
    height: 100vh;
}

.btn-color-transparent {
    border: 1px #424949 solid;
    background: none;
}

@keyframes gradient {
    0% {
        background-position: 0% 50%;
    }
    50% {
        background-position: 100% 50%;
    }
    100% {
        background-position: 0% 50%;
    }
}

@keyframes toNight {
    0% {
        background-position: 0% 50%;
    }
    100% {
        background-position: 100% 50%;
    }
}

@keyframes toDay {
    0% {
        background-position: 100% 50%;
    }
    100% {
        background-position: 0% 50%;
    }
}

.main-bg-color {
    background: #380807;
    background: -webkit-linear-gradient(290deg, #771e18, #311c1e, #410a09, #771e18);
    background: linear-gradient(290deg, #771e18, #311c1e, #410a09, #771e18);
    /* background: -webkit-linear-gradient(290deg, #101114, #313744, #555365, #775464);
    background: linear-gradient(290deg, #101114, #313744, #555365, #775464); */
    background-size: 200% 120%;
    /* animation: gradient 21s ease infinite !important; */
}

.day .main-bg-color-2 {
    background: #e0dada;
    background: -webkit-linear-gradient(290deg, #410a09, #101114, #555365, #e0dada);
    background: linear-gradient(290deg, #410a09, #101114, #555365, #e0dada);
    background-size: 500% 120%;
    background-position: 0% 50%;
    animation: toDay 2s ease 1 !important;
}

.night .main-bg-color-2 {
    background: #101114;
    background: -webkit-linear-gradient(290deg, #410a09, #101114, #555365, #e0dada);
    background: linear-gradient(290deg, #410a09, #101114, #555365, #e0dada);
    background-size: 500% 120%;
    background-position: 100% 50%;
    animation: toNight 2s ease 1 !important;
}


/* box-shadow */

.b-shadow-1 {
    box-shadow: 0px 5px 20px 0px #00000063;
}

.b-shadow-2 {
    box-shadow: 0px 3px 5px 0px #00000063;
}

.b-shadow-3 {
    box-shadow: 0px 1px 1px 0px #00000063;
}

.b-shadow-4 {
    box-shadow: 0px 5px 0px 0px #b1a9aa !important;
}

.b-shadow-5 {
    box-shadow: 0px -3px 3px 0px #00000061;
}

.t-shadow-1 {
    text-shadow: 0px 1px 1px black;
}


/* background color */

.bg-color-white-t-lv1 {
    background-color: #ffffff3d;
}

.bg-color-white-t-lv2 {
    background-color: #ffffffe3;
}

.bg-color-theme-white {
    background-color: #e1e4eb;
}

.bg-color-black {
    background-color: rgba(37, 37, 37, 1);
}

.bg-color-black-t-lv1 {
    background-color: rgba(37, 37, 37, 0.9);
}

.color-gray {
    color: #4d4c4c;
}

.color-light-gray {
    color: #b9b9b9d8;
}

.bg-color-gray {
    background-color: #4d4c4c;
}

.bg-color-light-red {
    background: #ede5e5;
    background: -webkit-linear-gradient(290deg, #e0dada, #ede5e5);
    background: linear-gradient(290deg, #e0dada, #ede5e5);
}

.bg-color-red {
    background: #ee5253;
    background: -webkit-linear-gradient(290deg, #ab5565, #ee5253);
    background: linear-gradient(290deg, #ab5565, #ee5253);
}

.bg-color-red:enabled:active {
    background: #7f474c!important;
}

.bg-color-red:disabled {
    color: #a0a0a082!important;
    background: #5c5c5c!important;
}

.bg-color-white-g {
    background: #e1e4eb;
    background: -webkit-linear-gradient(290deg, #b4bac7, white);
    background: linear-gradient(290deg, #b4bac7, white);
}

.bg-color-black-g {
    color: white;
    background: rgba(37, 37, 37, 1);
    background: -webkit-linear-gradient(290deg, rgba(37, 37, 37, 1), rgb(73, 73, 73));
    background: linear-gradient(290deg, rgba(37, 37, 37, 1), rgb(73, 73, 73));
}

.bg-color-radial-gradient {
    background: radial-gradient(ellipse at center, yellow, red);
}

.bg-color-black-t-lv1 {
    background-color: rgba(37, 37, 37, 0.8);
}

.bdr-7 {
    border-radius: 7px;
}

.bdr-12 {
    border-radius: 12px;
}

.btn-color-light-red {
    background: #ede5e5;
    background: -webkit-linear-gradient(290deg, #e0dada, #ede5e5);
    background: linear-gradient(290deg, #e0dada, #ede5e5);
    box-shadow: 0px 3px 0px 0px #bdadb3!important;
}

.bg-color-wine-red {
    /* background: -webkit-linear-gradient(290deg, #54444a, #5f4a4e);
    background: linear-gradient(290deg, #54444a, #5f4a4e); */
    background: #917076;
    background: -webkit-linear-gradient(290deg, #7e666f, #917076);
    background: linear-gradient(290deg, #7e666f, #917076);
}

.btn-color-wine-red {
    /* background: -webkit-linear-gradient(290deg, #54444a, #5f4a4e);
    background: linear-gradient(290deg, #54444a, #5f4a4e); */
    background: #917076;
    background: -webkit-linear-gradient(290deg, #7e666f, #917076);
    background: linear-gradient(290deg, #7e666f, #917076);
    box-shadow: 0px 3px 0px 0px #42353a!important;
}

.btn-color-wine-red:enabled:active {
    margin-top: 2px!important;
    background-color: #bdbdbd!important;
    box-shadow: 0px 0px 0px 0px rgb(117, 117, 117)!important;
}

.btn-color-wine-red:disabled {
    color: #d8d8d8!important;
    background-color: #bbbbbb!important;
    /* background: -webkit-linear-gradient(290deg, #c2c2c2, #bbbbbb, #bbbbbb);
    background: linear-gradient(290deg, #c2c2c2, #bbbbbb, #bbbbbb); */
    box-shadow: 0px 3px 0px 0px rgb(146 146 146)!important;
}

.btn-color-white {
    border: none;
    color: #424949 !important;
    background-color: white!important;
    /* background: -webkit-linear-gradient(290deg, #dadada, #ffffff, #ffffff);
    background: linear-gradient(290deg, #dadada, #ffffff, #ffffff); */
    box-shadow: 0px 2px 0px 0px rgb(182, 182, 182)!important;
}

.btn-color-white:enabled:active {
    margin-top: 2px!important;
    background-color: #bdbdbd!important;
    box-shadow: 0px 0px 0px 0px rgb(117, 117, 117)!important;
}

.btn-color-white:disabled {
    color: #d8d8d8!important;
    background-color: #bbbbbb!important;
    /* background: -webkit-linear-gradient(290deg, #c2c2c2, #bbbbbb, #bbbbbb);
    background: linear-gradient(290deg, #c2c2c2, #bbbbbb, #bbbbbb); */
    box-shadow: 0px 2px 0px 0px rgb(146 146 146)!important;
}

.btn-color-gray {
    border: none;
    color: #424949 !important;
    background-color: rgb(202, 202, 202)!important;
    box-shadow: 0px 2px 0px 0px rgb(136, 136, 136)!important;
}

.btn-color-red {
    background-color: #ff4757;
    box-shadow: 0px 3px 0px 0px #963535;
    color: white;
}

.btn-color-yellow {
    background-color: #fdcb6e;
    box-shadow: 0px 3px 0px 0px #947741;
    color: rgb(44, 44, 44);
}

.bg-color-deep-gray {
    background-color: #424949;
}

.bg-color-red-mask {
    background: linear-gradient(#ff4757, #c53a46f5);
}

.bg-color-black-mask {
    background: linear-gradient(#727272, #242424ec);
}

.bg-color-black-mask-2 {
    background: linear-gradient(rgba(25, 28, 23, 0.5), rgba(25, 28, 23, 0.6));
}

.bg-color-yellow-mask {
    background: linear-gradient(rgba(254, 202, 87, 0.95), rgba(254, 202, 87, 0.8));
}

.bg-color-white-mask {
    background: linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.99));
}

.color-black {
    color: black !important;
}

.color-deep-gray {
    color: #424949;
}

.color-white {
    color: white;
}

.color-clould {
    color: #ecf0f1;
}

.bg-color-clould {
    background-color: #ecf0f1;
}

.color-green {
    color: #1dd1a1;
}

.color-good {
    color: #1abc9c;
}

.bg-color-green {
    background-color: #1dd1a1;
}

.color-purple {
    color: #9b59b6;
}

.bg-color-purple {
    background-color: #9b59b6;
}

.color-yellow {
    color: #feca57;
}

.wolves-color {
    color: #ee5253;
}

.priesthood-color {
    /* color: #feca57; */
    color: #3867d6;
}

.villagers-color {
    color: white;
}

.tune_svg_width {
    width: 217px !important;
}

.lock-mobile-width {
    max-width: 540px !important;
    margin: auto;
}

.ht-10 {
    height: 10px;
}

.ht-20 {
    height: 20px;
}

.ht-30 {
    height: 30px !important;
}

.ht-40 {
    height: 40px;
}

.ht-50 {
    height: 50px;
}

.ht-60 {
    height: 60px;
}

.ht-100 {
    height: 100px;
}

.ht-120 {
    height: 120px;
}

.ht-130 {
    height: 130px;
}

.wd-10 {
    width: 10px;
}

.wd-20 {
    width: 20px;
}

.wd-25 {
    width: 25px;
}

.wd-30 {
    width: 30px;
}

.wd-40 {
    width: 40px;
}

.wd-50 {
    width: 50px;
}

.wd-60 {
    width: 60px;
}

.fs-7 {
    font-size: 0.8rem !important;
}

.fs-8 {
    font-size: 0.5rem !important;
}


/* header */


/* fixed to center */

.main-menu-btn,
.host-bar,
.tips-bar,
.error-message,
.function-bar,
.bottom-bar {
    position: fixed;
    left: 0;
    right: 0;
    margin: 0 auto;
}

.main-menu-btn {
    top: 0;
    height: 50px;
    z-index: 2000;
    width: 100%;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    align-content: center;
}

.main-menu-btn-click {
    color: #424242;
    width: 30px;
    height: 30px;
    background-color: #ffffffe5;
    border-radius: 25px;
    box-shadow: 0px 1.5px 0.5px 0px rgb(146 145 145 / 90%);
}

.host-bar {
    display: block;
    top: 0px;
    width: 100%;
    height: 125px;
    /* border-bottom: 0.1em dashed #9e9e9e; */
    border-bottom: 2px solid #424949;
    z-index: 1000;
    overflow: hidden;
}

.tips-bar {
    display: block;
    top: 125px;
    width: 100%;
    min-height: 40px;
    z-index: 1000;
}


/* 
.host-message {
    position: relative;
    display: flex;
    vertical-align: middle;
    align-content: center;
    justify-content: center;
    flex-direction: column;
    height: 80px;
    margin: 10px 10px 0px 10px;
    border-radius: 30px;
    background-color: #ffffffd4;
} */

.host-message-item {
    letter-spacing: 0.1em;
    border-top: 1px rgb(121, 121, 121) solid;
    height: 90px;
}

.host-message-item.past {
    margin-top: -55px;
    color: rgb(165, 165, 165);
}

.host-text-arrow {
    position: absolute;
    bottom: -15px;
    left: 40px;
    width: 0;
    height: 0;
    border-left: 0px solid transparent;
    border-right: 15px solid transparent;
    border-top: 15px solid #ffffffd4;
}

.judge-icon {
    display: flex;
    position: absolute;
    left: 5px;
    top: 30px;
    align-content: flex-start;
    flex-direction: column;
    animation: float 4s infinite;
}

.floating {
    animation: float 2s infinite;
}

.now-arrow-icon {
    text-shadow: 2px 2px 2px #00000042;
    font-size: 50px;
    margin-bottom: -15px;
}

.now-tips-tag {
    width: fit-content;
    padding: 0 4px;
    border-radius: 50px;
    box-shadow: 2px 2px 2px #00000042;
}

.fade-in {
    animation: fadein 0.2s 1;
}

@keyframes fadein {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@-moz-keyframes fadein {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@-webkit-keyframes fadein {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

.host-tips {
    display: inline-flex;
    vertical-align: middle;
    align-content: center;
    justify-content: center;
    flex-direction: column;
    font-size: 1rem;
    color: white;
    text-shadow: 0px 1px 1px black;
    animation: bounceAfter 5s infinite;
}

@keyframes bounceAfter {
    0% {
        transform: translateY(0);
    }
    92% {
        transform: translateY(0);
    }
    93% {
        transform: translateY(-5px);
    }
    95% {
        transform: translateY(3px);
    }
    97% {
        transform: translateY(-2px);
    }
    100% {
        transform: translateY(0);
    }
}

@-moz-keyframes bounceAfter {
    0% {
        transform: translateY(0);
    }
    90% {
        transform: translateY(0);
    }
    92% {
        transform: translateY(-4px);
    }
    94% {
        transform: translateY(2px);
    }
    96% {
        transform: translateY(-1px);
    }
    100% {
        transform: translateY(0);
    }
}

@-webkit-keyframes bounceAfter {
    0% {
        transform: translateY(0);
    }
    90% {
        transform: translateY(0);
    }
    92% {
        transform: translateY(-4px);
    }
    94% {
        transform: translateY(2px);
    }
    96% {
        transform: translateY(-1px);
    }
    100% {
        transform: translateY(0);
    }
}

@keyframes bounce {
    0% {
        transform: translateY(0);
    }
    20% {
        transform: translateY(-5px);
    }
    40% {
        transform: translateY(3px);
    }
    60% {
        transform: translateY(-2px);
    }
    80% {
        transform: translateY(0);
    }
    100% {
        transform: translateY(0);
    }
}

@-moz-keyframes bounce {
    0% {
        transform: translateY(0);
    }
    20% {
        transform: translateY(-5px);
    }
    40% {
        transform: translateY(3px);
    }
    60% {
        transform: translateY(-2px);
    }
    80% {
        transform: translateY(0);
    }
    100% {
        transform: translateY(0);
    }
}

@-webkit-keyframes bounce {
    0% {
        transform: translateY(0);
    }
    20% {
        transform: translateY(-5px);
    }
    40% {
        transform: translateY(3px);
    }
    60% {
        transform: translateY(-2px);
    }
    80% {
        transform: translateY(0);
    }
    100% {
        transform: translateY(0);
    }
}

@keyframes float {
    0% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(5px);
    }
    100% {
        transform: translateY(0);
    }
}

@-moz-keyframes float {
    0% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(5px);
    }
    100% {
        transform: translateY(0);
    }
}

@-webkit-keyframes float {
    0% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(5px);
    }
    100% {
        transform: translateY(0);
    }
}

.error-message {
    /* text-shadow: 0px 1px 1px rgba(63, 63, 63, 0.527); */
    width: 100%;
    top: 200px;
    z-index: 2000;
}

.error-message>div {
    border-radius: 12px;
    width: 100%;
    height: 100%;
    min-height: 65px;
    position: relative;
}

.function-bar {
    display: inline-flex;
    align-content: center;
    justify-content: flex-start;
    align-items: center;
    overflow-x: scroll;
    bottom: 50px;
    width: 100%;
    height: 45px;
    z-index: 500;
}

.function-bar::-webkit-scrollbar {
    display: none;
}

.function-bar-wapper {
    /* display: flex;
    align-items: flex-start;
    justify-content: center;
    align-content: center; */
    height: 45px;
}

.function-btn {
    display: inline-block;
    font-size: 0.7rem;
    width: max-content;
    height: 30px;
    border: none;
    border-radius: 50px;
    margin: 0 5px 3px 5px;
    padding: 0 15px;
    animation: slidein 0.5s 1;
}


/* todo 修正破匡問題 */

.function-bar-mask {
    position: fixed;
    right: 0;
    bottom: 50px;
    height: 45px;
    width: 30px;
    align-items: center;
}

@keyframes slidein {
    from {
        opacity: 0;
        margin-left: 70px;
    }
    to {
        opacity: 1;
    }
}

@-moz-keyframes slidein {
    from {
        opacity: 0;
        margin-left: 70px;
    }
    to {
        opacity: 1;
    }
}

@-webkit-keyframes slidein {
    from {
        opacity: 0;
        margin-left: 70px;
    }
    to {
        opacity: 1;
    }
}

@keyframes slideDown {
    from {
        opacity: 0;
        margin-bottom: 40px;
    }
    to {
        opacity: 1;
    }
}

@-moz-keyframes slideDown {
    from {
        opacity: 0;
        margin-bottom: 40px;
    }
    to {
        opacity: 1;
    }
}

@-webkit-keyframes slideDown {
    from {
        opacity: 0;
        margin-bottom: 40px;
    }
    to {
        opacity: 1;
    }
}

.function-btn.special {
    font-size: 1rem;
    font-weight: 500;
}


/* content */


/* player button */

.player-btn-container {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
}

.player-btn {
    width: 100%;
    height: 50px;
    box-shadow: 0px 5px 0px 0px #00000094;
    background-color: #686c768f;
    border-radius: 7px;
}

.player-btn.disabled {
    border: 1px #313131 solid;
    background-color: #313131;
    color: #636363;
}

.player-btn.selected {
    background-color: #ff4757;
    box-shadow: 0px 5px 0px 0px #963535;
}

.player-btn.click-animation {
    background-color: #ff4757;
    box-shadow: 0px 1px 0px 0px #963535;
}

.selected-btn {
    top: 4px;
}

.number {
    font-weight: 800;
}

.death-tag {
    position: absolute;
    top: 0px;
    width: 100%;
    height: 50px;
    z-index: 10;
}

.death-tag>div {
    display: flex;
    align-content: center;
    justify-content: center;
    align-items: center;
    height: 50px;
    background-color: #5a000086;
    box-shadow: 0px 5px 0px 0px #5a000086;
    border-radius: 7px;
}

.name-tag {
    height: 25px;
    /* background-color: #242424c4; */
    border-top-left-radius: 9px;
    border-top-right-radius: 9px;
}

.number-tag {
    z-index: 15;
    height: 25px;
    width: 25px;
    background-color: #ffffffe5;
    box-shadow: 0px 2px 1px 0px #00000086;
    color: black;
    border-radius: 25px;
}

.number-tag.fiexd-top {
    position: absolute;
    left: 3px;
    top: -4px;
}

.number-tag.is-dead {
    color: #9f7374;
    background-color: #5a0000bf;
}

.role-tag {
    width: fit-content;
}

.role-tag.bad {
    box-shadow: 0px 3px 0px -1px #ee5253;
}

.mark-tag {
    position: absolute;
    height: 33px;
    top: -3px;
    right: 0px;
}

.mark-tag>div {
    height: 100%;
}

.mark {
    margin-top: -1px;
    text-align: center;
    padding: auto;
    margin-left: -3px;
    margin-right: -3px;
    height: 20px;
    min-width: 20px;
    border-radius: 20px;
    box-shadow: 0px 1px 1px 0px #000000;
}

.mark.used {
    background-color: rgb(138 138 138) !important;
    color: #a0a0a0;
}

.change-tag {
    height: 25px;
    min-width: 35px;
    border-radius: 20px;
    box-shadow: 0px 1px 1px 0px #000000;
    background-color: white;
    color: black;
}

.expired {
    background-color: rgb(154 153 153) !important;
    color: rgb(103 103 103) !important;
}

.disable-tag {
    position: absolute;
    width: 100%;
    height: 100px;
    z-index: 11;
}

.disable-tag>div {
    background-color: #212529c2;
    border-radius: 12px;
    top: 0;
    height: 100px;
    box-shadow: 0px 5px 0px 0px #1d1d1de7;
}

.border-tag {
    position: absolute;
    width: 100%;
    height: 100px;
    z-index: 11;
}

.border-tag>div {
    top: 0;
    border-radius: 12px;
    height: 100px;
}

.border-tag>div {
    top: 0;
    border-radius: 12px;
    height: 100px;
}

.border-tag.kill-tag>div {
    border: 3px #ee5253 solid;
    box-shadow: 0px 5px 0px 0px #963535;
}


/* bottom bar */

.bottom-bar {
    bottom: 0px;
    width: 100%;
    height: 50px;
    z-index: 1000;
}

.next-btn {
    width: 100%;
    height: 50px;
    background: none;
    border: none;
    color: white;
}

.next-btn:enabled:active {
    background-color: #3a3a3a81!important;
}

.next-btn:disabled {
    color: #46464682!important;
    background-color: #afafafa1!important;
}

.next-btn.hint {
    animation: bounce 0.5s 1;
}


/* modal */

.modal-mask {
    position: fixed;
    z-index: 999;
    top: 0;
    left: 0;
    width: 100%;
    height: 120%;
    background-color: rgba(0, 0, 0, 0.5);
    display: table;
    transition: opacity 0.3s ease;
    -moz-transition: opacity 0.3s ease;
    -webkit-transition: opacity 0.3s ease;
}

.modal-mask.level-1 {
    background: none !important;
    z-index: 400;
}

.modal-mask.level-2 {
    z-index: 2000;
}

.modal-mask.level-5 {
    z-index: 9999;
}

.donate-modal-wapper {
    margin: auto;
    background-color: white;
    width: 100%;
    max-height: calc(100vh - 100px);
    border-radius: 12px;
    overflow-y: scroll;
    overflow-x: hidden;
}

.main-menu {
    background-color: white;
    width: 100%;
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    max-height: calc(100vh - 200px);
    overflow-y: scroll;
}

.menu-item {
    height: 50px;
}

.timer-modal {
    border-radius: 12px;
    bottom: 100px;
    width: calc(100vw - 20px);
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    min-height: 70px;
    max-height: calc(100vh - 360px);
    overflow-y: scroll;
    z-index: 5000;
}

.modal-enter {
    opacity: 0;
}

.modal-leave-active {
    opacity: 0;
}


/* .modal-wrapper {} */

.modal-header-custom {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    height: 50px;
    font-size: 1.2rem;
    letter-spacing: 0.1em;
}

.modal-body-custom {
    max-height: calc(100vh - 450px);
    overflow-y: scroll;
}

.modal-body-custom::-webkit-scrollbar {
    display: none;
}

.modal-body-mask {
    background: linear-gradient(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.97), rgb(255, 255, 255));
    position: absolute;
    bottom: 70px;
    left: 0px;
    width: 100%;
    height: 20px;
}

.name-title {
    color: #424242;
}

.name-input {
    border-radius: 4px;
    border: 1px solid #c1c1c1;
    color: #737373;
}

.modal-footer-custom {
    height: 50px;
    margin-top: 10px;
}

.modal-container {
    position: absolute;
    top: 175px;
    width: 100%;
    max-width: 300px;
    max-height: calc(100vh - 280px);
    margin: 0px auto;
    padding: 15px 20px;
    border-radius: 7px;
    box-shadow: 0 2px 8px rgb(0 0 0 / 33%);
    transition: opacity 0.3s ease;
    -o-transition: opacity 0.3s ease;
    -ms-transition: opacity 0.3s ease;
    -moz-transition: opacity 0.3s ease;
    -webkit-transition: opacity 0.3s ease;
    font-family: Helvetica, Arial, sans-serif;
}

.introduce-modal-container {
    top: 10px;
    max-width: calc(100vw - 20px);
    max-height: calc(100vh - 100px);
    margin: 0px auto;
    padding: 20px 20px;
    background-color: #fff;
    border-radius: 7px;
    box-shadow: 0 2px 8px rgb(0 0 0 / 33%);
    transition: opacity 0.3s ease;
    -o-transition: opacity 0.3s ease;
    -ms-transition: opacity 0.3s ease;
    -moz-transition: opacity 0.3s ease;
    -webkit-transition: opacity 0.3s ease;
    font-family: Helvetica, Arial, sans-serif;
}

.introduce-modal-body-custom {
    max-height: calc(100vh - 230px);
    overflow-y: scroll;
}

.modal-header h3 {
    margin-top: 0;
    color: #42b983;
}

.modal-body {
    margin: 20px 0;
}

.modal-default-button {
    float: right;
}

.modal-player-btn {
    background-color: transparent;
    display: flex;
    place-content: center;
    align-items: center;
    width: 50px;
    height: 50px;
    margin: 0 auto 10px auto;
    border-radius: 50px;
    border: 1px #424242 solid;
    color: #424242;
}

.modal-player-btn:enabled:active {
    border: 1px #ee5253 solid;
    background-color: #ee5253;
    color: white;
}

.modal-player-btn.selected {
    border: 1px #ee5253 solid;
    background-color: #ee5253;
    color: white;
}

.modal-player-btn.disable {
    border: 1px #bdc3c7 solid;
    background-color: #efefef;
    color: #bdc3c7;
}

.modal-btn {
    width: 40%;
    height: 40px;
    border: none;
    border-radius: 12px;
    margin-left: 10px;
    margin-right: 10px;
}


/* modal end */


/* setting page */

.wolves-bg-color {
    color: white;
    background: #ee5253;
    /* background: -webkit-linear-gradient(310deg, #be5568, #ee5253, #ee5253);
    background: linear-gradient(310deg, #be5568, #ee5253, #ee5253); */
    /* text-shadow: 0px 1px 1px black; */
}

.wolves-bg-color.n-high-light {
    background: #ed9596;
}

.priesthood-bg-color {
    color: white;
    background: #3867d6;
    /* background: -webkit-linear-gradient(310deg, #355ebd, #3867d6, #3867d6);
    background: linear-gradient(310deg, #355ebd, #3867d6, #3867d6); */
    /* text-shadow: 0px 1px 1px black; */
}

.priesthood-bg-color.n-high-light {
    background: #819ee1;
}

.villagers-bg-color {
    color: #424949;
    background: white;
    /* background: -webkit-linear-gradient(310deg, rgb(233, 233, 233), white, white);
    background: linear-gradient(310deg, rgb(233, 233, 233), white, white); */
}

.villagers-bg-color.n-high-light {
    color: #a0a0a0;
    background: white;
}

.role-dot-tag {
    margin-left: -2px;
    width: 24px;
    height: 24px;
    border-radius: 20px;
    display: flex;
    align-content: center;
    justify-content: center;
    align-items: center;
    box-shadow: 0px 1px 1px 0px #000000;
    /* text-shadow: 0px 1px 1px black; */
}

.n-high-light {
    font-weight: 200 !important;
}

.role-dot-tag.high-light {
    width: 26px;
    height: 26px;
    margin-left: 3px;
    font-size: 1rem;
}

.board {
    border-radius: 12px;
    box-shadow: 0px 5px 20px 0px #00000063;
    -webkit-transform-style: preserve-3d;
    transform-style: preserve-3d;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
}

.board.selected {
    border: 3px #ee5253 solid;
    box-shadow: 0px 3px 0px 0px #963535;
}

.board-modal-title {
    height: 130px;
    position: fixed;
    z-index: 2000;
}

.board-modal-content {
    height: 100vh;
    overflow: scroll;
}

.board-modal-bottom {
    background-color: rgba(0, 0, 0, 0.15);
    position: fixed;
    bottom: -1px;
}

.select-btn {
    border: 1px solid #424949;
    border-radius: 7px;
    height: 35px;
    position: relative;
}

.select-btn>i {
    position: absolute;
    right: 10px;
}

.select-btn-icon {
    position: absolute;
    right: 5px;
}

.role-btn {
    border: 1px #424949 solid;
    max-width: 90px;
    width: 100%;
    min-height: 35px;
    border-radius: 15px;
    position: relative;
    /* box-shadow: 0px 3px 0px 0px #525c5c; */
}

.role-btn:enabled:active {
    top: 2px!important;
}

.role-btn.disabled {
    border: 1px #bdc3c7 solid;
    background-color: #efefef;
    color: #bdc3c7;
}

.role-btn.wolves-bg-color {
    border: 1px solid #00000000;
    /* box-shadow: 0px 3px 0px 0px #923131; */
}

.role-btn.priesthood-bg-color {
    border: 1px solid #00000000;
    /* box-shadow: 0px 3px 0px 0px #1d356d; */
}

.role-btn.villagers-bg-color {
    border: 1px solid #00000000;
    /* box-shadow: 0px 3px 0px 0px #858585; */
}

.role-num-tag,
.add-tag,
.subtract-tag {
    color: black;
    position: absolute;
}

.role-num-tag {
    box-shadow: 0px 1px 1px 0px #000000;
    background-color: white;
    border-radius: 30px;
    height: 30px;
    width: 30px;
    bottom: -25px;
}

.add-tag {
    right: 5px;
    background-color: white;
    box-shadow: 0px 1px 1px 0px #000000;
    width: 25px;
    height: 25px;
    min-height: 25px;
    min-width: 25px;
    border-radius: 30px;
}

.add-tag:enabled:active {
    background-color: #b8b8b8;
    box-shadow: 0px 0px 0px 0px #000000;
}

.add-tag.disabled {
    color: #858585 !important;
    background-color: #b8b8b8;
}

.subtract-tag {
    right: 5px;
    background-color: white;
    box-shadow: 0px 1px 1px 0px #000000;
    width: 25px;
    height: 25px;
    min-height: 25px;
    min-width: 25px;
    border-radius: 30px;
}

.subtract-tag:enabled:active {
    background-color: #b8b8b8;
    box-shadow: 0px 0px 0px 0px #000000;
}

.subtract-tag.disabled {
    color: #858585 !important;
    background-color: #b8b8b8;
}

.count-btn {
    padding: 0;
    /* width: 100%; */
    /* max-width: 50px; */
    width: 30px;
    height: 30px;
    border: none;
    border-radius: 15px;
}

.count-btn:disabled {
    color: #e0e0e0 !important;
    background-color: #d0d0d0;
    box-shadow: 0px 3px 0px 0px #a9a9a9;
}

.count-btn>i {
    margin-left: 1px;
}

.flex-center {
    display: flex;
    align-items: center;
    justify-content: center;
    align-content: center;
}

.flex-left {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    align-content: center;
}

.under-line {
    -webkit-text-decoration-line: underline;
    /* Safari */
    text-decoration-line: underline;
}

.rule-line {
    font-size: 0.7rem;
}

.submit-bar {
    box-shadow: 0px -3px 3px 0px #00000061;
    position: fixed;
    bottom: -1px;
    width: 100%;
}

.btn-submit {
    width: 100%;
    font-size: 1.2rem;
    font-weight: 500;
    border-radius: 12px;
    height: 44px;
    border: none;
}

.pay-img {
    border-radius: 12px;
    width: 217px !important;
}

@keyframes rolling {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(360deg);
    }
}

@-webkit-keyframes rolling {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(360deg);
    }
}

@-moz-keyframes rolling {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(360deg);
    }
}

.circle {
    width: 100%;
    height: 100%;
    border-radius: 500px;
    border: 1px dashed rgba(255, 255, 255, 0.486);
    /* background: #1ABC9C;
    background: -webkit-linear-gradient(to right, #556270, #4ECDC4);
    background: linear-gradient(to right, #556270, #4ECDC4); */
}

.circle.counting {
    animation: rolling 5s infinite linear;
}

.circle.counting.final {
    animation: rolling 0.5s infinite linear;
}

.circle.counting.final {
    background: #ee5253;
    background: -webkit-linear-gradient(290deg, #ab5565, #ee5253);
    background: linear-gradient(290deg, #ab5565, #ee5253);
}

.circle>div {
    width: 92%;
    height: 92%;
    border-radius: 500px;
    margin: auto;
}

.timer {
    position: absolute;
}

.card {
    width: 85vw;
    height: 119vw;
    min-width: 252px;
    min-height: 352px;
    max-width: 319px;
    max-height: 447px;
    overflow-y: scroll;
}

.more-btn {
    height: 40px;
    width: 40px;
    border-radius: 30px;
    position: absolute;
    left: calc(50vw - 20px);
    top: 350px;
    animation: float 3s ease infinite !important;
}

.name-text-input {
    width: 100%;
    border: 1px solid #c1c1c1;
}


/* note */

.note-btn {
    width: 100%;
    box-shadow: 0px 5px 0px 0px #00000094;
    background-color: #686c768f;
    border-radius: 7px;
    position: relative;
    min-height: 50px;
}

.day-tag {
    min-width: fit-content;
}

.note-number-tag {
    z-index: 15;
    height: 30px;
    width: 30px;
    background-color: #ffffffe5;
    box-shadow: 0px 2px 1px 0px #00000086;
    color: black;
    border-radius: 25px;
    position: absolute;
    left: -7px;
    top: -9px;
}

.day-title-tag {
    position: relative;
    text-align: right;
    bottom: 15px;
    height: 0;
}

.common-words-btn {
    display: inline-block;
    font-size: 0.7rem;
    width: max-content;
    height: 30px;
    border-radius: 50px;
    margin: 0 5px 3px 5px;
    padding: 0 15px;
}

.vote-select-input {
    color: black;
    border: 1px solid #424949;
    background-color: white;
    border-radius: 7px;
}`,"",{version:3,sources:["webpack://./src/styles/custom.css"],names:[],mappings:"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",sourcesContent:[`[v-cloak] {
    display: none;
}

#hostSettingPage,
#hostPage,
#gameRoom,
#note {
    overflow-x: hidden;
    background-color: rgb(47 47 47);
    touch-action: manipulation;
}

button {
    border: none;
}

select,
option {
    -webkit-appearance: none;
}


/* common */

body {
    letter-spacing: 0.05em;
}

button {
    letter-spacing: 0.05em;
}


/* theme background color */


/* button color */

.day .btn-color-green {
    color: #f7f7f7 !important;
    background-color: #1ABC9C!important;
    box-shadow: 0px 3px 0px 0px rgb(12, 131, 101)!important;
}

.day .btn-color-green:enabled:active {
    margin-top: 2px!important;
    background-color: #0f7561!important;
    box-shadow: 0px 1px 0px 0px rgb(12, 131, 101)!important;
}

.day .btn-color-green:disabled {
    color: #d8d8d8!important;
    background-color: #bbbbbb!important;
    box-shadow: 0px 3px 0px 0px rgb(146 146 146)!important;
}

.night .btn-color-green {
    color: white;
    background-color: #368B85;
    box-shadow: 0px 3px 0px 0px #173b39;
}

.night .btn-color-green:enabled:active {
    margin-top: 2px;
    background-color: #26635e;
    box-shadow: 0px 1px 0px 0px #26635e;
}

.night .btn-color-green:disabled {
    color: #b1b1b1;
    background-color: #759493;
    box-shadow: 0px 3px 0px 0px #465a58;
}

.btn-color-gold {
    border: none;
    color: white;
    background: linear-gradient(-60deg, #FFE998, #bb7820, #FFE998, #bd7516);
    box-shadow: 0px 3px 0px 0px #db8f2b;
    background-size: 400% 400%;
    animation: gradient 10s ease infinite !important;
    height: 100vh;
}

.btn-color-transparent {
    border: 1px #424949 solid;
    background: none;
}

@keyframes gradient {
    0% {
        background-position: 0% 50%;
    }
    50% {
        background-position: 100% 50%;
    }
    100% {
        background-position: 0% 50%;
    }
}

@keyframes toNight {
    0% {
        background-position: 0% 50%;
    }
    100% {
        background-position: 100% 50%;
    }
}

@keyframes toDay {
    0% {
        background-position: 100% 50%;
    }
    100% {
        background-position: 0% 50%;
    }
}

.main-bg-color {
    background: #380807;
    background: -webkit-linear-gradient(290deg, #771e18, #311c1e, #410a09, #771e18);
    background: linear-gradient(290deg, #771e18, #311c1e, #410a09, #771e18);
    /* background: -webkit-linear-gradient(290deg, #101114, #313744, #555365, #775464);
    background: linear-gradient(290deg, #101114, #313744, #555365, #775464); */
    background-size: 200% 120%;
    /* animation: gradient 21s ease infinite !important; */
}

.day .main-bg-color-2 {
    background: #e0dada;
    background: -webkit-linear-gradient(290deg, #410a09, #101114, #555365, #e0dada);
    background: linear-gradient(290deg, #410a09, #101114, #555365, #e0dada);
    background-size: 500% 120%;
    background-position: 0% 50%;
    animation: toDay 2s ease 1 !important;
}

.night .main-bg-color-2 {
    background: #101114;
    background: -webkit-linear-gradient(290deg, #410a09, #101114, #555365, #e0dada);
    background: linear-gradient(290deg, #410a09, #101114, #555365, #e0dada);
    background-size: 500% 120%;
    background-position: 100% 50%;
    animation: toNight 2s ease 1 !important;
}


/* box-shadow */

.b-shadow-1 {
    box-shadow: 0px 5px 20px 0px #00000063;
}

.b-shadow-2 {
    box-shadow: 0px 3px 5px 0px #00000063;
}

.b-shadow-3 {
    box-shadow: 0px 1px 1px 0px #00000063;
}

.b-shadow-4 {
    box-shadow: 0px 5px 0px 0px #b1a9aa !important;
}

.b-shadow-5 {
    box-shadow: 0px -3px 3px 0px #00000061;
}

.t-shadow-1 {
    text-shadow: 0px 1px 1px black;
}


/* background color */

.bg-color-white-t-lv1 {
    background-color: #ffffff3d;
}

.bg-color-white-t-lv2 {
    background-color: #ffffffe3;
}

.bg-color-theme-white {
    background-color: #e1e4eb;
}

.bg-color-black {
    background-color: rgba(37, 37, 37, 1);
}

.bg-color-black-t-lv1 {
    background-color: rgba(37, 37, 37, 0.9);
}

.color-gray {
    color: #4d4c4c;
}

.color-light-gray {
    color: #b9b9b9d8;
}

.bg-color-gray {
    background-color: #4d4c4c;
}

.bg-color-light-red {
    background: #ede5e5;
    background: -webkit-linear-gradient(290deg, #e0dada, #ede5e5);
    background: linear-gradient(290deg, #e0dada, #ede5e5);
}

.bg-color-red {
    background: #ee5253;
    background: -webkit-linear-gradient(290deg, #ab5565, #ee5253);
    background: linear-gradient(290deg, #ab5565, #ee5253);
}

.bg-color-red:enabled:active {
    background: #7f474c!important;
}

.bg-color-red:disabled {
    color: #a0a0a082!important;
    background: #5c5c5c!important;
}

.bg-color-white-g {
    background: #e1e4eb;
    background: -webkit-linear-gradient(290deg, #b4bac7, white);
    background: linear-gradient(290deg, #b4bac7, white);
}

.bg-color-black-g {
    color: white;
    background: rgba(37, 37, 37, 1);
    background: -webkit-linear-gradient(290deg, rgba(37, 37, 37, 1), rgb(73, 73, 73));
    background: linear-gradient(290deg, rgba(37, 37, 37, 1), rgb(73, 73, 73));
}

.bg-color-radial-gradient {
    background: radial-gradient(ellipse at center, yellow, red);
}

.bg-color-black-t-lv1 {
    background-color: rgba(37, 37, 37, 0.8);
}

.bdr-7 {
    border-radius: 7px;
}

.bdr-12 {
    border-radius: 12px;
}

.btn-color-light-red {
    background: #ede5e5;
    background: -webkit-linear-gradient(290deg, #e0dada, #ede5e5);
    background: linear-gradient(290deg, #e0dada, #ede5e5);
    box-shadow: 0px 3px 0px 0px #bdadb3!important;
}

.bg-color-wine-red {
    /* background: -webkit-linear-gradient(290deg, #54444a, #5f4a4e);
    background: linear-gradient(290deg, #54444a, #5f4a4e); */
    background: #917076;
    background: -webkit-linear-gradient(290deg, #7e666f, #917076);
    background: linear-gradient(290deg, #7e666f, #917076);
}

.btn-color-wine-red {
    /* background: -webkit-linear-gradient(290deg, #54444a, #5f4a4e);
    background: linear-gradient(290deg, #54444a, #5f4a4e); */
    background: #917076;
    background: -webkit-linear-gradient(290deg, #7e666f, #917076);
    background: linear-gradient(290deg, #7e666f, #917076);
    box-shadow: 0px 3px 0px 0px #42353a!important;
}

.btn-color-wine-red:enabled:active {
    margin-top: 2px!important;
    background-color: #bdbdbd!important;
    box-shadow: 0px 0px 0px 0px rgb(117, 117, 117)!important;
}

.btn-color-wine-red:disabled {
    color: #d8d8d8!important;
    background-color: #bbbbbb!important;
    /* background: -webkit-linear-gradient(290deg, #c2c2c2, #bbbbbb, #bbbbbb);
    background: linear-gradient(290deg, #c2c2c2, #bbbbbb, #bbbbbb); */
    box-shadow: 0px 3px 0px 0px rgb(146 146 146)!important;
}

.btn-color-white {
    border: none;
    color: #424949 !important;
    background-color: white!important;
    /* background: -webkit-linear-gradient(290deg, #dadada, #ffffff, #ffffff);
    background: linear-gradient(290deg, #dadada, #ffffff, #ffffff); */
    box-shadow: 0px 2px 0px 0px rgb(182, 182, 182)!important;
}

.btn-color-white:enabled:active {
    margin-top: 2px!important;
    background-color: #bdbdbd!important;
    box-shadow: 0px 0px 0px 0px rgb(117, 117, 117)!important;
}

.btn-color-white:disabled {
    color: #d8d8d8!important;
    background-color: #bbbbbb!important;
    /* background: -webkit-linear-gradient(290deg, #c2c2c2, #bbbbbb, #bbbbbb);
    background: linear-gradient(290deg, #c2c2c2, #bbbbbb, #bbbbbb); */
    box-shadow: 0px 2px 0px 0px rgb(146 146 146)!important;
}

.btn-color-gray {
    border: none;
    color: #424949 !important;
    background-color: rgb(202, 202, 202)!important;
    box-shadow: 0px 2px 0px 0px rgb(136, 136, 136)!important;
}

.btn-color-red {
    background-color: #ff4757;
    box-shadow: 0px 3px 0px 0px #963535;
    color: white;
}

.btn-color-yellow {
    background-color: #fdcb6e;
    box-shadow: 0px 3px 0px 0px #947741;
    color: rgb(44, 44, 44);
}

.bg-color-deep-gray {
    background-color: #424949;
}

.bg-color-red-mask {
    background: linear-gradient(#ff4757, #c53a46f5);
}

.bg-color-black-mask {
    background: linear-gradient(#727272, #242424ec);
}

.bg-color-black-mask-2 {
    background: linear-gradient(rgba(25, 28, 23, 0.5), rgba(25, 28, 23, 0.6));
}

.bg-color-yellow-mask {
    background: linear-gradient(rgba(254, 202, 87, 0.95), rgba(254, 202, 87, 0.8));
}

.bg-color-white-mask {
    background: linear-gradient(rgba(255, 255, 255, 0.95), rgba(255, 255, 255, 0.99));
}

.color-black {
    color: black !important;
}

.color-deep-gray {
    color: #424949;
}

.color-white {
    color: white;
}

.color-clould {
    color: #ecf0f1;
}

.bg-color-clould {
    background-color: #ecf0f1;
}

.color-green {
    color: #1dd1a1;
}

.color-good {
    color: #1abc9c;
}

.bg-color-green {
    background-color: #1dd1a1;
}

.color-purple {
    color: #9b59b6;
}

.bg-color-purple {
    background-color: #9b59b6;
}

.color-yellow {
    color: #feca57;
}

.wolves-color {
    color: #ee5253;
}

.priesthood-color {
    /* color: #feca57; */
    color: #3867d6;
}

.villagers-color {
    color: white;
}

.tune_svg_width {
    width: 217px !important;
}

.lock-mobile-width {
    max-width: 540px !important;
    margin: auto;
}

.ht-10 {
    height: 10px;
}

.ht-20 {
    height: 20px;
}

.ht-30 {
    height: 30px !important;
}

.ht-40 {
    height: 40px;
}

.ht-50 {
    height: 50px;
}

.ht-60 {
    height: 60px;
}

.ht-100 {
    height: 100px;
}

.ht-120 {
    height: 120px;
}

.ht-130 {
    height: 130px;
}

.wd-10 {
    width: 10px;
}

.wd-20 {
    width: 20px;
}

.wd-25 {
    width: 25px;
}

.wd-30 {
    width: 30px;
}

.wd-40 {
    width: 40px;
}

.wd-50 {
    width: 50px;
}

.wd-60 {
    width: 60px;
}

.fs-7 {
    font-size: 0.8rem !important;
}

.fs-8 {
    font-size: 0.5rem !important;
}


/* header */


/* fixed to center */

.main-menu-btn,
.host-bar,
.tips-bar,
.error-message,
.function-bar,
.bottom-bar {
    position: fixed;
    left: 0;
    right: 0;
    margin: 0 auto;
}

.main-menu-btn {
    top: 0;
    height: 50px;
    z-index: 2000;
    width: 100%;
    display: flex;
    justify-content: flex-end;
    align-items: center;
    align-content: center;
}

.main-menu-btn-click {
    color: #424242;
    width: 30px;
    height: 30px;
    background-color: #ffffffe5;
    border-radius: 25px;
    box-shadow: 0px 1.5px 0.5px 0px rgb(146 145 145 / 90%);
}

.host-bar {
    display: block;
    top: 0px;
    width: 100%;
    height: 125px;
    /* border-bottom: 0.1em dashed #9e9e9e; */
    border-bottom: 2px solid #424949;
    z-index: 1000;
    overflow: hidden;
}

.tips-bar {
    display: block;
    top: 125px;
    width: 100%;
    min-height: 40px;
    z-index: 1000;
}


/* 
.host-message {
    position: relative;
    display: flex;
    vertical-align: middle;
    align-content: center;
    justify-content: center;
    flex-direction: column;
    height: 80px;
    margin: 10px 10px 0px 10px;
    border-radius: 30px;
    background-color: #ffffffd4;
} */

.host-message-item {
    letter-spacing: 0.1em;
    border-top: 1px rgb(121, 121, 121) solid;
    height: 90px;
}

.host-message-item.past {
    margin-top: -55px;
    color: rgb(165, 165, 165);
}

.host-text-arrow {
    position: absolute;
    bottom: -15px;
    left: 40px;
    width: 0;
    height: 0;
    border-left: 0px solid transparent;
    border-right: 15px solid transparent;
    border-top: 15px solid #ffffffd4;
}

.judge-icon {
    display: flex;
    position: absolute;
    left: 5px;
    top: 30px;
    align-content: flex-start;
    flex-direction: column;
    animation: float 4s infinite;
}

.floating {
    animation: float 2s infinite;
}

.now-arrow-icon {
    text-shadow: 2px 2px 2px #00000042;
    font-size: 50px;
    margin-bottom: -15px;
}

.now-tips-tag {
    width: fit-content;
    padding: 0 4px;
    border-radius: 50px;
    box-shadow: 2px 2px 2px #00000042;
}

.fade-in {
    animation: fadein 0.2s 1;
}

@keyframes fadein {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@-moz-keyframes fadein {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

@-webkit-keyframes fadein {
    from {
        opacity: 0;
    }
    to {
        opacity: 1;
    }
}

.host-tips {
    display: inline-flex;
    vertical-align: middle;
    align-content: center;
    justify-content: center;
    flex-direction: column;
    font-size: 1rem;
    color: white;
    text-shadow: 0px 1px 1px black;
    animation: bounceAfter 5s infinite;
}

@keyframes bounceAfter {
    0% {
        transform: translateY(0);
    }
    92% {
        transform: translateY(0);
    }
    93% {
        transform: translateY(-5px);
    }
    95% {
        transform: translateY(3px);
    }
    97% {
        transform: translateY(-2px);
    }
    100% {
        transform: translateY(0);
    }
}

@-moz-keyframes bounceAfter {
    0% {
        transform: translateY(0);
    }
    90% {
        transform: translateY(0);
    }
    92% {
        transform: translateY(-4px);
    }
    94% {
        transform: translateY(2px);
    }
    96% {
        transform: translateY(-1px);
    }
    100% {
        transform: translateY(0);
    }
}

@-webkit-keyframes bounceAfter {
    0% {
        transform: translateY(0);
    }
    90% {
        transform: translateY(0);
    }
    92% {
        transform: translateY(-4px);
    }
    94% {
        transform: translateY(2px);
    }
    96% {
        transform: translateY(-1px);
    }
    100% {
        transform: translateY(0);
    }
}

@keyframes bounce {
    0% {
        transform: translateY(0);
    }
    20% {
        transform: translateY(-5px);
    }
    40% {
        transform: translateY(3px);
    }
    60% {
        transform: translateY(-2px);
    }
    80% {
        transform: translateY(0);
    }
    100% {
        transform: translateY(0);
    }
}

@-moz-keyframes bounce {
    0% {
        transform: translateY(0);
    }
    20% {
        transform: translateY(-5px);
    }
    40% {
        transform: translateY(3px);
    }
    60% {
        transform: translateY(-2px);
    }
    80% {
        transform: translateY(0);
    }
    100% {
        transform: translateY(0);
    }
}

@-webkit-keyframes bounce {
    0% {
        transform: translateY(0);
    }
    20% {
        transform: translateY(-5px);
    }
    40% {
        transform: translateY(3px);
    }
    60% {
        transform: translateY(-2px);
    }
    80% {
        transform: translateY(0);
    }
    100% {
        transform: translateY(0);
    }
}

@keyframes float {
    0% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(5px);
    }
    100% {
        transform: translateY(0);
    }
}

@-moz-keyframes float {
    0% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(5px);
    }
    100% {
        transform: translateY(0);
    }
}

@-webkit-keyframes float {
    0% {
        transform: translateY(0);
    }
    50% {
        transform: translateY(5px);
    }
    100% {
        transform: translateY(0);
    }
}

.error-message {
    /* text-shadow: 0px 1px 1px rgba(63, 63, 63, 0.527); */
    width: 100%;
    top: 200px;
    z-index: 2000;
}

.error-message>div {
    border-radius: 12px;
    width: 100%;
    height: 100%;
    min-height: 65px;
    position: relative;
}

.function-bar {
    display: inline-flex;
    align-content: center;
    justify-content: flex-start;
    align-items: center;
    overflow-x: scroll;
    bottom: 50px;
    width: 100%;
    height: 45px;
    z-index: 500;
}

.function-bar::-webkit-scrollbar {
    display: none;
}

.function-bar-wapper {
    /* display: flex;
    align-items: flex-start;
    justify-content: center;
    align-content: center; */
    height: 45px;
}

.function-btn {
    display: inline-block;
    font-size: 0.7rem;
    width: max-content;
    height: 30px;
    border: none;
    border-radius: 50px;
    margin: 0 5px 3px 5px;
    padding: 0 15px;
    animation: slidein 0.5s 1;
}


/* todo 修正破匡問題 */

.function-bar-mask {
    position: fixed;
    right: 0;
    bottom: 50px;
    height: 45px;
    width: 30px;
    align-items: center;
}

@keyframes slidein {
    from {
        opacity: 0;
        margin-left: 70px;
    }
    to {
        opacity: 1;
    }
}

@-moz-keyframes slidein {
    from {
        opacity: 0;
        margin-left: 70px;
    }
    to {
        opacity: 1;
    }
}

@-webkit-keyframes slidein {
    from {
        opacity: 0;
        margin-left: 70px;
    }
    to {
        opacity: 1;
    }
}

@keyframes slideDown {
    from {
        opacity: 0;
        margin-bottom: 40px;
    }
    to {
        opacity: 1;
    }
}

@-moz-keyframes slideDown {
    from {
        opacity: 0;
        margin-bottom: 40px;
    }
    to {
        opacity: 1;
    }
}

@-webkit-keyframes slideDown {
    from {
        opacity: 0;
        margin-bottom: 40px;
    }
    to {
        opacity: 1;
    }
}

.function-btn.special {
    font-size: 1rem;
    font-weight: 500;
}


/* content */


/* player button */

.player-btn-container {
    position: relative;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
}

.player-btn {
    width: 100%;
    height: 50px;
    box-shadow: 0px 5px 0px 0px #00000094;
    background-color: #686c768f;
    border-radius: 7px;
}

.player-btn.disabled {
    border: 1px #313131 solid;
    background-color: #313131;
    color: #636363;
}

.player-btn.selected {
    background-color: #ff4757;
    box-shadow: 0px 5px 0px 0px #963535;
}

.player-btn.click-animation {
    background-color: #ff4757;
    box-shadow: 0px 1px 0px 0px #963535;
}

.selected-btn {
    top: 4px;
}

.number {
    font-weight: 800;
}

.death-tag {
    position: absolute;
    top: 0px;
    width: 100%;
    height: 50px;
    z-index: 10;
}

.death-tag>div {
    display: flex;
    align-content: center;
    justify-content: center;
    align-items: center;
    height: 50px;
    background-color: #5a000086;
    box-shadow: 0px 5px 0px 0px #5a000086;
    border-radius: 7px;
}

.name-tag {
    height: 25px;
    /* background-color: #242424c4; */
    border-top-left-radius: 9px;
    border-top-right-radius: 9px;
}

.number-tag {
    z-index: 15;
    height: 25px;
    width: 25px;
    background-color: #ffffffe5;
    box-shadow: 0px 2px 1px 0px #00000086;
    color: black;
    border-radius: 25px;
}

.number-tag.fiexd-top {
    position: absolute;
    left: 3px;
    top: -4px;
}

.number-tag.is-dead {
    color: #9f7374;
    background-color: #5a0000bf;
}

.role-tag {
    width: fit-content;
}

.role-tag.bad {
    box-shadow: 0px 3px 0px -1px #ee5253;
}

.mark-tag {
    position: absolute;
    height: 33px;
    top: -3px;
    right: 0px;
}

.mark-tag>div {
    height: 100%;
}

.mark {
    margin-top: -1px;
    text-align: center;
    padding: auto;
    margin-left: -3px;
    margin-right: -3px;
    height: 20px;
    min-width: 20px;
    border-radius: 20px;
    box-shadow: 0px 1px 1px 0px #000000;
}

.mark.used {
    background-color: rgb(138 138 138) !important;
    color: #a0a0a0;
}

.change-tag {
    height: 25px;
    min-width: 35px;
    border-radius: 20px;
    box-shadow: 0px 1px 1px 0px #000000;
    background-color: white;
    color: black;
}

.expired {
    background-color: rgb(154 153 153) !important;
    color: rgb(103 103 103) !important;
}

.disable-tag {
    position: absolute;
    width: 100%;
    height: 100px;
    z-index: 11;
}

.disable-tag>div {
    background-color: #212529c2;
    border-radius: 12px;
    top: 0;
    height: 100px;
    box-shadow: 0px 5px 0px 0px #1d1d1de7;
}

.border-tag {
    position: absolute;
    width: 100%;
    height: 100px;
    z-index: 11;
}

.border-tag>div {
    top: 0;
    border-radius: 12px;
    height: 100px;
}

.border-tag>div {
    top: 0;
    border-radius: 12px;
    height: 100px;
}

.border-tag.kill-tag>div {
    border: 3px #ee5253 solid;
    box-shadow: 0px 5px 0px 0px #963535;
}


/* bottom bar */

.bottom-bar {
    bottom: 0px;
    width: 100%;
    height: 50px;
    z-index: 1000;
}

.next-btn {
    width: 100%;
    height: 50px;
    background: none;
    border: none;
    color: white;
}

.next-btn:enabled:active {
    background-color: #3a3a3a81!important;
}

.next-btn:disabled {
    color: #46464682!important;
    background-color: #afafafa1!important;
}

.next-btn.hint {
    animation: bounce 0.5s 1;
}


/* modal */

.modal-mask {
    position: fixed;
    z-index: 999;
    top: 0;
    left: 0;
    width: 100%;
    height: 120%;
    background-color: rgba(0, 0, 0, 0.5);
    display: table;
    transition: opacity 0.3s ease;
    -moz-transition: opacity 0.3s ease;
    -webkit-transition: opacity 0.3s ease;
}

.modal-mask.level-1 {
    background: none !important;
    z-index: 400;
}

.modal-mask.level-2 {
    z-index: 2000;
}

.modal-mask.level-5 {
    z-index: 9999;
}

.donate-modal-wapper {
    margin: auto;
    background-color: white;
    width: 100%;
    max-height: calc(100vh - 100px);
    border-radius: 12px;
    overflow-y: scroll;
    overflow-x: hidden;
}

.main-menu {
    background-color: white;
    width: 100%;
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    max-height: calc(100vh - 200px);
    overflow-y: scroll;
}

.menu-item {
    height: 50px;
}

.timer-modal {
    border-radius: 12px;
    bottom: 100px;
    width: calc(100vw - 20px);
    position: fixed;
    left: 50%;
    transform: translateX(-50%);
    min-height: 70px;
    max-height: calc(100vh - 360px);
    overflow-y: scroll;
    z-index: 5000;
}

.modal-enter {
    opacity: 0;
}

.modal-leave-active {
    opacity: 0;
}


/* .modal-wrapper {} */

.modal-header-custom {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    height: 50px;
    font-size: 1.2rem;
    letter-spacing: 0.1em;
}

.modal-body-custom {
    max-height: calc(100vh - 450px);
    overflow-y: scroll;
}

.modal-body-custom::-webkit-scrollbar {
    display: none;
}

.modal-body-mask {
    background: linear-gradient(rgba(255, 255, 255, 0), rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.97), rgb(255, 255, 255));
    position: absolute;
    bottom: 70px;
    left: 0px;
    width: 100%;
    height: 20px;
}

.name-title {
    color: #424242;
}

.name-input {
    border-radius: 4px;
    border: 1px solid #c1c1c1;
    color: #737373;
}

.modal-footer-custom {
    height: 50px;
    margin-top: 10px;
}

.modal-container {
    position: absolute;
    top: 175px;
    width: 100%;
    max-width: 300px;
    max-height: calc(100vh - 280px);
    margin: 0px auto;
    padding: 15px 20px;
    border-radius: 7px;
    box-shadow: 0 2px 8px rgb(0 0 0 / 33%);
    transition: opacity 0.3s ease;
    -o-transition: opacity 0.3s ease;
    -ms-transition: opacity 0.3s ease;
    -moz-transition: opacity 0.3s ease;
    -webkit-transition: opacity 0.3s ease;
    font-family: Helvetica, Arial, sans-serif;
}

.introduce-modal-container {
    top: 10px;
    max-width: calc(100vw - 20px);
    max-height: calc(100vh - 100px);
    margin: 0px auto;
    padding: 20px 20px;
    background-color: #fff;
    border-radius: 7px;
    box-shadow: 0 2px 8px rgb(0 0 0 / 33%);
    transition: opacity 0.3s ease;
    -o-transition: opacity 0.3s ease;
    -ms-transition: opacity 0.3s ease;
    -moz-transition: opacity 0.3s ease;
    -webkit-transition: opacity 0.3s ease;
    font-family: Helvetica, Arial, sans-serif;
}

.introduce-modal-body-custom {
    max-height: calc(100vh - 230px);
    overflow-y: scroll;
}

.modal-header h3 {
    margin-top: 0;
    color: #42b983;
}

.modal-body {
    margin: 20px 0;
}

.modal-default-button {
    float: right;
}

.modal-player-btn {
    background-color: transparent;
    display: flex;
    place-content: center;
    align-items: center;
    width: 50px;
    height: 50px;
    margin: 0 auto 10px auto;
    border-radius: 50px;
    border: 1px #424242 solid;
    color: #424242;
}

.modal-player-btn:enabled:active {
    border: 1px #ee5253 solid;
    background-color: #ee5253;
    color: white;
}

.modal-player-btn.selected {
    border: 1px #ee5253 solid;
    background-color: #ee5253;
    color: white;
}

.modal-player-btn.disable {
    border: 1px #bdc3c7 solid;
    background-color: #efefef;
    color: #bdc3c7;
}

.modal-btn {
    width: 40%;
    height: 40px;
    border: none;
    border-radius: 12px;
    margin-left: 10px;
    margin-right: 10px;
}


/* modal end */


/* setting page */

.wolves-bg-color {
    color: white;
    background: #ee5253;
    /* background: -webkit-linear-gradient(310deg, #be5568, #ee5253, #ee5253);
    background: linear-gradient(310deg, #be5568, #ee5253, #ee5253); */
    /* text-shadow: 0px 1px 1px black; */
}

.wolves-bg-color.n-high-light {
    background: #ed9596;
}

.priesthood-bg-color {
    color: white;
    background: #3867d6;
    /* background: -webkit-linear-gradient(310deg, #355ebd, #3867d6, #3867d6);
    background: linear-gradient(310deg, #355ebd, #3867d6, #3867d6); */
    /* text-shadow: 0px 1px 1px black; */
}

.priesthood-bg-color.n-high-light {
    background: #819ee1;
}

.villagers-bg-color {
    color: #424949;
    background: white;
    /* background: -webkit-linear-gradient(310deg, rgb(233, 233, 233), white, white);
    background: linear-gradient(310deg, rgb(233, 233, 233), white, white); */
}

.villagers-bg-color.n-high-light {
    color: #a0a0a0;
    background: white;
}

.role-dot-tag {
    margin-left: -2px;
    width: 24px;
    height: 24px;
    border-radius: 20px;
    display: flex;
    align-content: center;
    justify-content: center;
    align-items: center;
    box-shadow: 0px 1px 1px 0px #000000;
    /* text-shadow: 0px 1px 1px black; */
}

.n-high-light {
    font-weight: 200 !important;
}

.role-dot-tag.high-light {
    width: 26px;
    height: 26px;
    margin-left: 3px;
    font-size: 1rem;
}

.board {
    border-radius: 12px;
    box-shadow: 0px 5px 20px 0px #00000063;
    -webkit-transform-style: preserve-3d;
    transform-style: preserve-3d;
    -webkit-backface-visibility: hidden;
    backface-visibility: hidden;
}

.board.selected {
    border: 3px #ee5253 solid;
    box-shadow: 0px 3px 0px 0px #963535;
}

.board-modal-title {
    height: 130px;
    position: fixed;
    z-index: 2000;
}

.board-modal-content {
    height: 100vh;
    overflow: scroll;
}

.board-modal-bottom {
    background-color: rgba(0, 0, 0, 0.15);
    position: fixed;
    bottom: -1px;
}

.select-btn {
    border: 1px solid #424949;
    border-radius: 7px;
    height: 35px;
    position: relative;
}

.select-btn>i {
    position: absolute;
    right: 10px;
}

.select-btn-icon {
    position: absolute;
    right: 5px;
}

.role-btn {
    border: 1px #424949 solid;
    max-width: 90px;
    width: 100%;
    min-height: 35px;
    border-radius: 15px;
    position: relative;
    /* box-shadow: 0px 3px 0px 0px #525c5c; */
}

.role-btn:enabled:active {
    top: 2px!important;
}

.role-btn.disabled {
    border: 1px #bdc3c7 solid;
    background-color: #efefef;
    color: #bdc3c7;
}

.role-btn.wolves-bg-color {
    border: 1px solid #00000000;
    /* box-shadow: 0px 3px 0px 0px #923131; */
}

.role-btn.priesthood-bg-color {
    border: 1px solid #00000000;
    /* box-shadow: 0px 3px 0px 0px #1d356d; */
}

.role-btn.villagers-bg-color {
    border: 1px solid #00000000;
    /* box-shadow: 0px 3px 0px 0px #858585; */
}

.role-num-tag,
.add-tag,
.subtract-tag {
    color: black;
    position: absolute;
}

.role-num-tag {
    box-shadow: 0px 1px 1px 0px #000000;
    background-color: white;
    border-radius: 30px;
    height: 30px;
    width: 30px;
    bottom: -25px;
}

.add-tag {
    right: 5px;
    background-color: white;
    box-shadow: 0px 1px 1px 0px #000000;
    width: 25px;
    height: 25px;
    min-height: 25px;
    min-width: 25px;
    border-radius: 30px;
}

.add-tag:enabled:active {
    background-color: #b8b8b8;
    box-shadow: 0px 0px 0px 0px #000000;
}

.add-tag.disabled {
    color: #858585 !important;
    background-color: #b8b8b8;
}

.subtract-tag {
    right: 5px;
    background-color: white;
    box-shadow: 0px 1px 1px 0px #000000;
    width: 25px;
    height: 25px;
    min-height: 25px;
    min-width: 25px;
    border-radius: 30px;
}

.subtract-tag:enabled:active {
    background-color: #b8b8b8;
    box-shadow: 0px 0px 0px 0px #000000;
}

.subtract-tag.disabled {
    color: #858585 !important;
    background-color: #b8b8b8;
}

.count-btn {
    padding: 0;
    /* width: 100%; */
    /* max-width: 50px; */
    width: 30px;
    height: 30px;
    border: none;
    border-radius: 15px;
}

.count-btn:disabled {
    color: #e0e0e0 !important;
    background-color: #d0d0d0;
    box-shadow: 0px 3px 0px 0px #a9a9a9;
}

.count-btn>i {
    margin-left: 1px;
}

.flex-center {
    display: flex;
    align-items: center;
    justify-content: center;
    align-content: center;
}

.flex-left {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    align-content: center;
}

.under-line {
    -webkit-text-decoration-line: underline;
    /* Safari */
    text-decoration-line: underline;
}

.rule-line {
    font-size: 0.7rem;
}

.submit-bar {
    box-shadow: 0px -3px 3px 0px #00000061;
    position: fixed;
    bottom: -1px;
    width: 100%;
}

.btn-submit {
    width: 100%;
    font-size: 1.2rem;
    font-weight: 500;
    border-radius: 12px;
    height: 44px;
    border: none;
}

.pay-img {
    border-radius: 12px;
    width: 217px !important;
}

@keyframes rolling {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(360deg);
    }
}

@-webkit-keyframes rolling {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(360deg);
    }
}

@-moz-keyframes rolling {
    0% {
        transform: rotate(0);
    }
    100% {
        transform: rotate(360deg);
    }
}

.circle {
    width: 100%;
    height: 100%;
    border-radius: 500px;
    border: 1px dashed rgba(255, 255, 255, 0.486);
    /* background: #1ABC9C;
    background: -webkit-linear-gradient(to right, #556270, #4ECDC4);
    background: linear-gradient(to right, #556270, #4ECDC4); */
}

.circle.counting {
    animation: rolling 5s infinite linear;
}

.circle.counting.final {
    animation: rolling 0.5s infinite linear;
}

.circle.counting.final {
    background: #ee5253;
    background: -webkit-linear-gradient(290deg, #ab5565, #ee5253);
    background: linear-gradient(290deg, #ab5565, #ee5253);
}

.circle>div {
    width: 92%;
    height: 92%;
    border-radius: 500px;
    margin: auto;
}

.timer {
    position: absolute;
}

.card {
    width: 85vw;
    height: 119vw;
    min-width: 252px;
    min-height: 352px;
    max-width: 319px;
    max-height: 447px;
    overflow-y: scroll;
}

.more-btn {
    height: 40px;
    width: 40px;
    border-radius: 30px;
    position: absolute;
    left: calc(50vw - 20px);
    top: 350px;
    animation: float 3s ease infinite !important;
}

.name-text-input {
    width: 100%;
    border: 1px solid #c1c1c1;
}


/* note */

.note-btn {
    width: 100%;
    box-shadow: 0px 5px 0px 0px #00000094;
    background-color: #686c768f;
    border-radius: 7px;
    position: relative;
    min-height: 50px;
}

.day-tag {
    min-width: fit-content;
}

.note-number-tag {
    z-index: 15;
    height: 30px;
    width: 30px;
    background-color: #ffffffe5;
    box-shadow: 0px 2px 1px 0px #00000086;
    color: black;
    border-radius: 25px;
    position: absolute;
    left: -7px;
    top: -9px;
}

.day-title-tag {
    position: relative;
    text-align: right;
    bottom: 15px;
    height: 0;
}

.common-words-btn {
    display: inline-block;
    font-size: 0.7rem;
    width: max-content;
    height: 30px;
    border-radius: 50px;
    margin: 0 5px 3px 5px;
    padding: 0 15px;
}

.vote-select-input {
    color: black;
    border: 1px solid #424949;
    background-color: white;
    border-radius: 7px;
}`],sourceRoot:""}]),e.d(t,["A",0,i])},6262(n,t,e){e.r(t),e.d(t,{default:()=>q}),e(6378),e(2217);var A=e(5072),o=e.n(A),a=e(7825),i=e.n(a),r=e(7659),l=e.n(r),s=e(5056),d=e.n(s),c=e(540),p=e.n(c),b=e(1113),C=e.n(b),x=e(7323),g={};g.styleTagTransform=C(),g.setAttributes=d(),g.insert=l().bind(null,"head"),g.domAPI=i(),g.insertStyleElement=p(),o()(x.A,g),x.A&&x.A.locals&&x.A.locals;let m={name:"countBtn",props:{value:{type:Number,default:12},max:{type:Number,default:1},min:{type:Number,default:0},disableAdd:{type:Boolean,default:!1}},methods:{add:function(){this.$emit("input",this.value+1)},subtract:function(){this.$emit("input",this.value-1)}}};var h=e(4486);let B=h.A(m,function(){var n=this,t=n.$createElement,e=n._self._c||t;return e("div",{staticClass:"flex-center ht-30"},[e("div",{staticClass:"col-4 p-0"},[e("button",{staticClass:"count-btn btn-color-white fs-5",attrs:{disabled:n.value<=n.min},on:{click:n.subtract}},[e("i",{staticClass:"bi bi-dash"})])]),n._v(" "),e("div",{staticClass:"col-4 p-0 fs-5"},[n._v(n._s(n.value))]),n._v(" "),e("div",{staticClass:"col-4 p-0"},[e("button",{staticClass:"count-btn btn-color-white fs-5",attrs:{disabled:n.value>=n.max||n.disableAdd},on:{click:n.add}},[e("i",{staticClass:"bi bi-plus"})])])])},[],!1,null,null,null).exports,I={name:"setPlayerModal",components:{countBtn:B},props:{value:{type:Number,default:12}},watch:{value:function(n,t){if(n!=t)this.playerNum=n}},data:function(){return{playerNum:12}},mounted:function(){this.playerNum=this.value},methods:{close:function(){this.$emit("savePlayerNum",this.playerNum),this.$parent.isShowSetPlayerModal=!1}}},u=h.A(I,function(){var n=this,t=n.$createElement,e=n._self._c||t;return e("div",{},[e("div",{staticClass:"modal-mask day level-2"},[e("div",{staticClass:"modal-wrapper flex-center p-3 lock-mobile-width",staticStyle:{"margin-top":"20vh"}},[e("div",{staticClass:"introduce-modal-container bg-color-light-red",staticStyle:{width:"calc(90vw - 30px)"}},[n._m(0),n._v(" "),e("hr",{staticClass:"my-2"}),n._v(" "),e("div",{staticClass:"introduce-modal-body-custom"},[e("div",{staticClass:"col-12 flex-center mt-2 mb-3"},[e("div",{staticClass:"col-8 text-center"},[e("div",{staticClass:"my-3"},[n._v("共有幾位玩家？")]),n._v(" "),e("count-btn",{attrs:{max:20,min:3},model:{value:n.playerNum,callback:function(t){n.playerNum=t},expression:"playerNum"}})],1)]),n._v(" "),e("div",{staticClass:"col-12 flex-center"})]),n._v(" "),e("div",{staticClass:"modal-footer-custom m-1"},[e("div",{staticClass:"ht-50 flex-center"},[e("div",{staticClass:"col-4 mx-1"},[e("button",{staticClass:"btn-color-yellow bdr-7 ht-30 w-100",on:{click:n.close}},[e("i",{staticClass:"bi bi-check-circle-fill"}),n._v(` 確定
\t\t\t\t\t\t\t`)])])])])])])])])},[function(){var n=this.$createElement,t=this._self._c||n;return t("div",{staticClass:"modal-header-custom"},[t("div",{staticClass:"flex-center fs-7"},[this._v("歡迎使用 狼人殺輔助程式 筆記功能")])])}],!1,null,null,null).exports,f={name:"changeDayBtn",props:{value:{type:Number,default:12},max:{type:Number,default:1},min:{type:Number,default:0},disableAdd:{type:Boolean,default:!1}},methods:{add:function(){this.$emit("input",this.value+1)},subtract:function(){this.$emit("input",this.value-1)}}},w=h.A(f,function(){var n=this,t=n.$createElement,e=n._self._c||t;return e("div",{staticClass:"flex-center ht-50"},[e("div",{staticClass:"col-3 p-0 flex-center justify-content-end ht-50"},[e("button",{staticClass:"count-btn btn-color-white fs-5",attrs:{disabled:n.value<=n.min},on:{click:n.subtract}},[e("i",{staticClass:"bi bi-caret-left-fill"})])]),n._v(" "),n.value==0?e("div",{staticClass:"col-6 p-0 fs-5 flex-center ht-50"},[n._v("警長競選階段")]):e("div",{staticClass:"col-6 p-0 fs-5 flex-center ht-50"},[n._v("第 "+n._s(n.value)+" 天")]),n._v(" "),e("div",{staticClass:"col-3 p-0 flex-center justify-content-start ht-50"},[e("button",{staticClass:"count-btn btn-color-white fs-5",attrs:{disabled:n.value>=n.max||n.disableAdd},on:{click:n.add}},[e("i",{staticClass:"bi bi-caret-right-fill"})])])])},[],!1,null,null,null).exports;var k=e(1314).A;let v={name:"voteModal",components:{changeDayBtn:w},props:{playerNum:{isRequired:!0},voteData:{isRequired:!0},propDay:{type:Number,isRequired:!0,default:1}},data:function(){return{day:1,voteOption:{},emptyOptionTemp:{}}},watch:{playerNum:function(){this.initOptionTemplate()},propDay:function(n,t){if(n!=t)this.day=n},day:function(n,t){if(n!=t)this.$emit("saveDay",n),this.initOption()}},mounted:function(){this.initOptionTemplate(),this.initOption()},methods:{initOptionTemplate:function(){for(var n={},t=1;t<=this.playerNum;t++)n[t]="";this.emptyOptionTemp=n},initOption:function(){this.voteOption=k.cloneDeep(k.get(this.voteData,[this.day],this.emptyOptionTemp))},close:function(){var n=k.cloneDeep(this.voteData);n[this.day]=k.cloneDeep(this.voteOption),this.$emit("saveVote",n),this.$parent.isShowVoteModal=!1},cancel:function(){this.$parent.isShowVoteModal=!1}}},y=h.A(v,function(){var n=this,t=n.$createElement,e=n._self._c||t;return e("div",{},[e("div",{staticClass:"modal-mask day level-2"},[e("div",{staticClass:"modal-wrapper flex-center p-3 lock-mobile-width"},[e("div",{staticClass:"introduce-modal-container bg-color-light-red",staticStyle:{width:"calc(100vw - 30px)",height:"calc(100vh - 150px)"}},[n._m(0),n._v(" "),e("hr",{staticClass:"my-1"}),n._v(" "),e("change-day-btn",{attrs:{max:9},model:{value:n.day,callback:function(t){n.day=t},expression:"day"}}),n._v(" "),e("div",{staticClass:"introduce-modal-body-custom",staticStyle:{height:"calc(100vh - 320px)"}},[e("div",{staticClass:"col-12 p-2"},n._l(n.playerNum,function(t){return e("div",{key:t,staticClass:"col-12 ht-40 flex-center px-2"},[e("div",{staticClass:"col-4 text-end"},[n._v(n._s(t)+"號 投")]),n._v(" "),e("div",{staticClass:"col-6 p-1 mx-1"},[e("div",{staticClass:"text-start flex-center",staticStyle:{position:"relative"}},[e("select",{directives:[{name:"model",rawName:"v-model",value:n.voteOption[t],expression:"voteOption[i]"}],ref:"myBtn",refInFor:!0,staticClass:"vote-select-input ht-30 w-100 px-2",on:{change:function(e){var A=Array.prototype.filter.call(e.target.options,function(n){return n.selected}).map(function(n){return"_value"in n?n._value:n.value});n.$set(n.voteOption,t,e.target.multiple?A:A[0])}}},[e("option",{attrs:{value:"pass"}},[n._v("pass")]),n._v(" "),n._l(n.playerNum,function(A){return e("option",{key:t+"-"+A,attrs:{disabled:t==A},domProps:{value:n._.toString(A)}},[n._v(n._s(A))])})],2),n._v(" "),n._m(1,!0)])])])}),0)]),n._v(" "),e("div",{staticClass:"modal-footer-custom m-1"},[e("div",{staticClass:"ht-50 flex-center"},[e("div",{staticClass:"col-4 mx-1"},[e("button",{staticClass:"btn-color-yellow bdr-7 ht-30 w-100",on:{click:n.cancel}},[e("i",{staticClass:"bi bi-x-circle"}),n._v(` 取消
\t\t\t\t\t\t\t`)])]),n._v(" "),e("div",{staticClass:"col-4 mx-1"},[e("button",{staticClass:"btn-color-yellow bdr-7 ht-30 w-100",on:{click:n.close}},[e("i",{staticClass:"bi bi-check-circle-fill"}),n._v(` 儲存
\t\t\t\t\t\t\t`)])])])])],1)])])])},[function(){var n=this.$createElement,t=this._self._c||n;return t("div",{staticClass:"modal-header-custom ht-30"},[t("div",{staticClass:"row fs-6 ht-30"},[this._v(`
\t\t\t\t\t\t記錄投票
\t\t\t\t\t`)])])},function(){var n=this.$createElement,t=this._self._c||n;return t("div",{staticClass:"select-btn-icon flex-center",staticStyle:{"background-color":"#ffffff",width:"20px"}},[t("i",{staticClass:"bi bi-caret-down-fill"})])}],!1,null,null,null).exports;var E=e(1314).A;let _={name:"editNoteModal",components:{changeDayBtn:w},props:{propDay:{type:Number,isRequired:!0,default:1},propNoteData:{type:Object,isRequired:!0,default:{}}},watch:{propDay:function(n,t){if(n!=t)this.day=n},propNoteData:{handler:function(n){this.noteData=n},deep:!0,immediate:!0},day:function(n,t){if(n!=t)this.$emit("saveDay",n),this.syncNoteContent()}},data:function(){return{playerIndex:1,day:E.clone(this.propDay),noteContent:"",noteData:E.cloneDeep(this.propNoteData),commonTextBtn:[{text:"跳預言家",type:"identity"},{text:"金水",type:"action"},{text:"跳女巫",type:"identity"},{text:"銀水",type:"action"},{text:"警徽流",type:"action"},{text:"保",type:"action"},{text:"踩",type:"action"},{text:"：",type:"symbol"},{text:"，",type:"symbol"},{text:"0",type:"number"},{text:"1",type:"number"},{text:"2",type:"number"},{text:"3",type:"number"},{text:"4",type:"number"},{text:"5",type:"number"},{text:"6",type:"number"},{text:"7",type:"number"},{text:"8",type:"number"},{text:"9",type:"number"}]}},methods:{vote:function(){this.$parent.isShowEditNoteModal=!1,this.$parent.isShowVoteModal=!0},cancel:function(){this.$parent.isShowEditNoteModal=!1},close:function(){this.noteData[this.playerIndex][this.day]=E.cloneDeep(this.noteContent),this.$emit("saveNote",this.noteData),this.$parent.isShowEditNoteModal=!1},open:function(n){this.playerIndex=n,this.syncNoteContent()},syncNoteContent:function(){this.noteContent=E.get(this,["noteData",this.playerIndex,this.day],"")},commonTextClick:function(n){this.noteContent+=n}}},Y=h.A(_,function(){var n=this,t=n.$createElement,e=n._self._c||t;return e("div",{},[e("div",{staticClass:"modal-mask day level-2"},[e("div",{staticClass:"modal-wrapper flex-center p-3 lock-mobile-width"},[e("div",{staticClass:"introduce-modal-container bg-color-light-red",staticStyle:{width:"calc(100vw - 30px)",height:"calc(100vh - 140px)"}},[e("div",{staticClass:"modal-header-custom ht-30"},[e("div",{staticClass:"row fs-6 ht-30"},[n._v(n._s(n.playerIndex)+" 號玩家筆記欄")])]),n._v(" "),e("change-day-btn",{attrs:{max:9},model:{value:n.day,callback:function(t){n.day=t},expression:"day"}}),n._v(" "),e("div",{staticClass:"introduce-modal-body-custom",staticStyle:{height:"calc(100vh - 300px)"}},[e("div",{staticClass:"col-12 flex-center ht-100"},[e("textarea",{directives:[{name:"model",rawName:"v-model",value:n.noteContent,expression:"noteContent"}],staticClass:"ht-100 w-100 name-input color-black",attrs:{rows:"5",placeholder:"（可以直接打字唷）"},domProps:{value:n.noteContent},on:{input:function(t){t.target.composing||(n.noteContent=t.target.value)}}})]),n._v(" "),e("div",{staticClass:"col-12 p-2"},[e("span",{staticClass:"fs-7"},[n._v("常用：")]),n._v(" "),n._l(n.commonTextBtn,function(t){return e("button",{key:t.text,staticClass:"my-1 common-words-btn btn-color-transparent color-deep-gray fs-6",on:{click:function(e){return n.commonTextClick(t.text)}}},[n._v(`
\t\t\t\t\t\t\t`+n._s(t.text)+`
\t\t\t\t\t\t`)])})],2)]),n._v(" "),e("div",{staticClass:"modal-footer-custom m-1"},[e("div",{staticClass:"ht-50 flex-center"},[e("div",{staticClass:"col-4 mx-1"},[e("button",{staticClass:"btn-color-yellow bdr-7 ht-30 w-100",on:{click:n.cancel}},[e("i",{staticClass:"bi bi-x-circle"}),n._v(` 取消
\t\t\t\t\t\t\t`)])]),n._v(" "),e("div",{staticClass:"col-4 mx-1"},[e("button",{staticClass:"btn-color-yellow bdr-7 ht-30 w-100",on:{click:n.close}},[e("i",{staticClass:"bi bi-check-circle-fill"}),n._v(` 儲存
\t\t\t\t\t\t\t`)])])])])],1)])])])},[],!1,null,null,null).exports,D=h.A({name:"donateModal",data:function(){return{jkospayImg:e(5249).A}},methods:{close:function(){this.$parent.isShowDonateModal=!1}}},function(){var n=this,t=n.$createElement,e=n._self._c||t;return e("div",{},[e("div",{staticClass:"modal-mask level-5 p-3"},[e("div",{staticClass:"donate-modal-wapper lock-mobile-width"},[e("div",{staticClass:"container-sm p-2"},[n._m(0),n._v(" "),n._m(1),n._v(" "),e("div",{staticClass:"ht-40"}),n._v(" "),n._m(2),n._v(" "),e("div",{staticClass:"ht-10"}),n._v(" "),e("div",{staticClass:"row"},[e("div",{staticClass:"w-100 text-center"},[e("div",[e("a",{staticClass:"pay-img",attrs:{href:"https://www.jkopay.com/transfer?j=Transfer:900533530",target:"_blank"}},[e("img",{staticClass:"pay-img",attrs:{src:n.jkospayImg}})])]),n._v(" "),n._m(3)])]),n._v(" "),e("div",{staticClass:"ht-20"}),n._v(" "),n._m(4),n._v(" "),e("div",{staticClass:"w-100 text-center flex-center my-4",on:{click:n.close}},[e("button",{staticClass:"bdr-12 w-50 ht-40 btn-color-light-red"},[n._v("關閉")])])])])])])},[function(){var n=this.$createElement,t=this._self._c||n;return t("div",{staticClass:"row flex-center"},[t("div",{staticClass:"mt-4 col-12 text-center fs-4"},[this._v("贊助支持")]),this._v(" "),t("hr",{staticClass:"m-1"})])},function(){var n=this.$createElement,t=this._self._c||n;return t("div",{staticClass:"row"},[t("div",{staticClass:"w-100 fs-7 text-center mt-1"},[this._v(`
\t\t\t\t\t\t你喜歡這個程式嗎？`),t("br"),this._v("歡迎透過一杯咖啡的錢"),t("br"),this._v("來贊助支持我們"),t("br"),this._v(`我們會繼續努力
\t\t\t\t\t`)])])},function(){var n=this.$createElement,t=this._self._c||n;return t("div",{staticClass:"row"},[t("div",{staticClass:"w-100 text-center fs-6"},[this._v(`
\t\t\t\t\t\t小額贊助方式
\t\t\t\t\t`)])])},function(){var n=this.$createElement,t=this._self._c||n;return t("div",{staticClass:"mt-1"},[t("span",{staticClass:"fs-7"},[this._v("（不限金額，10塊也能贊助哦！）")])])},function(){var n=this.$createElement,t=this._self._c||n;return t("div",{staticClass:"row"},[t("div",{staticClass:"w-100 text-center"},[t("div",[t("a",{attrs:{href:"https://www.buymeacoffee.com/johnkuo",target:"_blank"}},[t("img",{staticStyle:{height:"60px !important",width:"217px !important"},attrs:{src:"https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png",alt:"Buy Me A Coffee"}})])]),this._v(" "),t("div",{staticClass:"mt-1"},[t("span",{staticClass:"fs-7"},[this._v("（透過PayPal使用信用卡，最低1美元）")])])])])}],!1,null,null,null).exports,z=h.A({name:"mainMenu",methods:{open:function(){this.$emit("click")}}},function(){var n=this.$createElement,t=this._self._c||n;return t("div",{staticClass:"main-menu-btn lock-mobile-width"},[t("div",{staticClass:"ht-50 flex-center",staticStyle:{width:"50px"}},[t("div",{staticClass:"flex-center main-menu-btn-click",on:{click:this.open}},[t("i",{staticClass:"bi bi-list",staticStyle:{"margin-left":"1px"}})])])])},[],!1,null,null,null).exports,S=h.A({methods:{close:function(n){if(n.target.className.indexOf("modal-mask")>=0)this.$emit("close")}},computed:{items:function(){var n=this;return[{icon:'<i class="bi bi-caret-down-fill"></i>',text:"關閉主選單",isShow:!0,click:function(){n.$emit("close")}},{icon:`
					<div
								class="btn-color-gold flex-center"
								style="width: 25px; height:25px; background-color: red; border-radius: 30px; box-shadow: none;"
							>
								<i class="bi bi-currency-dollar"></i>
							</div>
					`,text:"Donate 贊助支持",isShow:!0,click:function(){n.$parent.isShowDonateModal=!0}},{icon:'<i class="bi bi-facebook"></i>',text:"Facebook",isShow:!0,click:function(){window.open("https://www.facebook.com/wkap.fun","_blank")}},{icon:'<i class="bi bi-arrow-counterclockwise"></i>',text:"重新開局",isShow:!0,click:function(){sessionStorage.clear(),window.onbeforeunload=null,window.location.href=window.location.origin+window.location.pathname+"#/",n.$emit("close")}},{icon:'<i class="bi bi-pencil-square"></i>',text:"玩家筆記（測試中）",isShow:!0,click:function(){window.location.href=window.location.origin+window.location.pathname+"#/note",n.$emit("close")}}]}}},function(){var n=this,t=n.$createElement,e=n._self._c||t;return e("div",{staticClass:"modal-mask level-2",on:{click:n.close}},[e("div",{staticClass:"main-menu lock-mobile-width"},[e("div",{staticClass:"container-sm"},n._l(n.items,function(t,A){return e("div",{key:A},[t.isShow?e("div",{staticClass:"row flex-center menu-item",on:{click:t.click}},[e("div",{staticClass:"col-2 text-center flex-center",domProps:{innerHTML:n._s(t.icon)}}),n._v(" "),e("div",{staticClass:"col-10 p-0",domProps:{innerHTML:n._s(t.text)}})]):n._e()])}),0)])])},[],!1,null,null,null).exports,W=h.A({methods:{facebook:function(){window.open("https://www.facebook.com/wkap.fun","_blank")},donate:function(){this.$parent.isShowDonateModal=!0}}},function(){var n=this,t=n.$createElement,e=n._self._c||t;return e("div",[e("div",{staticClass:"col-12 color-clould flex-center fs-8"},[n._v("by")]),n._v(" "),e("div",{staticClass:"col-12 color-clould flex-center fs-7"},[n._v("狼人殺 輔助程式")]),n._v(" "),n._m(0),n._v(" "),e("div",{staticClass:"ht-20"}),n._v(" "),e("div",{staticClass:"col-12 flex-center"},[e("div",{staticClass:"col-3 offset-3 flex-center color-clould"},[e("div",{staticClass:"flex-center",staticStyle:{width:"40px",height:"40px","border-radius":"30px","box-shadow":"none"},on:{click:n.facebook}},[e("i",{staticClass:"bi bi-facebook",staticStyle:{"font-size":"39px"}})])]),n._v(" "),e("div",{staticClass:"col-3 flex-center"},[e("div",{staticClass:"btn-color-gold flex-center",staticStyle:{width:"40px",height:"40px","border-radius":"30px","box-shadow":"none"},on:{click:n.donate}},[e("i",{staticClass:"bi bi-currency-dollar",staticStyle:{"font-size":"20px"}})])]),n._v(" "),e("div",{staticClass:"col-3 flex-center"})]),n._v(" "),e("div",{staticClass:"ht-60"})])},[function(){var n=this.$createElement,t=this._self._c||n;return t("div",{staticClass:"col-12 flex-center color-clould"},[t("span",{staticClass:"fs-7"},[this._v("https://wkap.fun")])])}],!1,null,null,null).exports;var j=e(1314).A;let N=h.A({props:{functionBarBtns:{isRequired:!0}},mounted:function(){},computed:{showBtnNum:function(){return j.reject(this.functionBarBtns,function(n){return!n.isShow}).length}}},function(){var n=this,t=n.$createElement,e=n._self._c||t;return n.showBtnNum>=1?e("div",{staticClass:"function-bar flex-center lock-mobile-width bg-color-black-mask-2"},[e("div",{staticClass:"function-bar-wapper flex-center"},n._l(n.functionBarBtns,function(t,A){return e("button",{directives:[{name:"show",rawName:"v-show",value:t.isShow,expression:"btn.isShow"}],key:A,class:t.class,attrs:{disabled:t.disable},domProps:{innerHTML:n._s(t.html)},on:{click:t.click}})}),0)]):n._e()},[],!1,null,null,null).exports;var M=e(1314).A;let Q={components:{voteModal:y,editNoteModal:Y,setPlayerModal:u,donateModal:D,MainMenuBtn:z,MainMenu:S,customFooter:W,FunctionBar:N},data:function(){return{gid:"",isShowSetPlayerModal:!0,isShowVoteModal:!1,isShowEditNoteModal:!1,isShowMainMenu:!1,isShowDonateModal:!1,isShowNote:!0,isShowVote:!0,day:1,playerNum:9,noteData:{},voteData:{}}},mounted:function(){var n=this;window.onbeforeunload=function(){return!1},document.addEventListener("gesturestart",function(n){n.preventDefault()});var t=sessionStorage.getItem("noteSessionData");t!=null?(t=JSON.parse(t),M.forEach(this.$data,function(e,A){n.$data[A]=t[A]})):(this.playerNum=M.toNumber(M.get(this.$route,["query","player"],9)),this.initNoteData())},watch:{noteData:{handler:function(){this.saveSession()},deep:!0},voteData:{handler:function(){this.saveSession()},deep:!0}},computed:{voteObj:function(){var n={};return M.forEach(this.voteData,function(t,e){n[e]=M.reduce(t,function(n,t,e){return(n[t]||(n[t]=[])).push(e),n},{})}),n},functionBarBtns:function(){var n=this;return[{class:"function-btn btn-color-wine-red color-white t-shadow-1",click:function(){n.isShowNote=!0,n.isShowVote=!0},disable:!1,html:(n.isShowNote==1&&n.isShowVote==1?'<i class="bi bi-check2-circle"></i>':'<i class="bi bi-circle"></i>')+" 顯示全部",isShow:!M.isEmpty(n.voteData)},{class:"function-btn btn-color-wine-red color-white t-shadow-1",click:function(){n.isShowNote=!1,n.isShowVote=!0},disable:!1,html:(n.isShowNote!=1&&n.isShowVote==1?'<i class="bi bi-check2-circle"></i>':'<i class="bi bi-circle"></i>')+" 只顯示票型",isShow:!M.isEmpty(n.voteData)},{class:"function-btn btn-color-wine-red color-white t-shadow-1",click:function(){n.isShowNote=!0,n.isShowVote=!1},disable:!1,html:(n.isShowNote==1&&n.isShowVote!=1?'<i class="bi bi-check2-circle"></i>':'<i class="bi bi-circle"></i>')+" 只顯示筆記",isShow:!M.isEmpty(n.voteData)}]}},methods:{saveSession:function(){sessionStorage.setItem("noteSessionData",JSON.stringify(this.$data))},initNoteData:function(){for(var n={},t=1;t<=this.playerNum;t++)n[t]={isAlive:!0};this.noteData=n},saveDay:function(n){this.day=n},editNote:function(n){this.isShowEditNoteModal=!0,this.$refs.editNoteModal.open(n)},voting:function(){this.isShowVoteModal=!0},savePlayerNum:function(n){this.playerNum=M.cloneDeep(n),this.initNoteData()},saveVote:function(n){this.voteData=M.cloneDeep(n)},saveNote:function(n){this.noteData=M.cloneDeep(n)},isBlank:function(n){for(var t=1;t<=n;t++)if(M.get(this.noteData,[n,t],!1)||this.beVotedByHtml(t,n)!="")return!1;return!0},beVotedByHtml:function(n,t){var e="",A=M.get(this,["voteData",n,t],!1),o=M.get(this,["voteObj",n,t],!1);if(A||o){e+="<div class='col-3 pe-0 fs-7'>";if(A)e+='投給<i class="bi bi-caret-right-fill"></i>'+A;e+="</div>";if(o)e+="<div class='col-9 fs-7'>｜被投票<i class=\"bi bi-caret-left-fill\"></i>"+M.join(o,", ")+"</div>"}return e}}},q=h.A(Q,function(){var n=this,t=n.$createElement,e=n._self._c||t;return e("div",{staticClass:"color-deep-gray day",attrs:{id:"note"}},[e("div",{staticClass:"container-sm lock-mobile-width main-bg-color min-vh-100"},[e("main-menu-btn",{on:{click:function(t){n.isShowMainMenu=!0}}}),n._v(" "),e("main-menu",{directives:[{name:"show",rawName:"v-show",value:n.isShowMainMenu,expression:"isShowMainMenu"}],on:{close:function(t){n.isShowMainMenu=!1}}}),n._v(" "),n._m(0),n._v(" "),e("div",{staticClass:"row"},[e("div",{staticClass:"contaner p-3"},[e("div",{staticClass:"ht-130"}),n._v(" "),n._l(n.noteData,function(t,A){return e("div",{key:A,staticClass:"note-btn color-clould p-2 mb-3",on:{click:function(t){return n.editNote(A)}}},[e("div",{staticClass:"note-number-tag flex-center"},[n._v(`
\t\t\t\t\t\t`+n._s(A)+`
\t\t\t\t\t`)]),n._v(" "),e("div",{staticClass:"col-12 flex-left"},[e("div",{staticClass:"ms-3 fs-6 w-100"},[n.isBlank(A)?e("div",{staticClass:"flex-center color-light-gray"},[n._v(`
\t\t\t\t\t\t\t\t（ 點擊開始筆記 `),e("i",{staticClass:"bi bi-pencil-square"}),n._v(` ）
\t\t\t\t\t\t\t`)]):n._e(),n._v(" "),n._l(n.playerNum,function(t,o){return e("div",{key:A+"-day"+o},[n._.get(n.noteData,[A,o],!1)||n.beVotedByHtml(o,A)!=""?[e("div",{directives:[{name:"show",rawName:"v-show",value:n.isShowNote,expression:"isShowNote"}]},[n._v(`
\t\t\t\t\t\t\t\t\t\t`+n._s(n._.get(n.noteData,[A,o],""))+`
\t\t\t\t\t\t\t\t\t`)]),n._v(" "),e("div",{directives:[{name:"show",rawName:"v-show",value:n.isShowVote,expression:"isShowVote"}],staticClass:"row",domProps:{innerHTML:n._s(n.beVotedByHtml(o,A))}}),n._v(" "),e("div",{directives:[{name:"show",rawName:"v-show",value:n.isShowNote&&n._.get(n.noteData,[A,o],"")!=""||n.isShowVote&&n.beVotedByHtml(o,A)!="",expression:`
											(isShowNote && _.get(noteData, [playerIndex, day], '') != '') ||
												(isShowVote && beVotedByHtml(day, playerIndex) != '')
										`}]},[o==0?e("div",{staticClass:"day-title-tag color-light-gray fs-7"},[n._v(`
\t\t\t\t\t\t\t\t\t\t\t（警長競選階段）
\t\t\t\t\t\t\t\t\t\t`)]):e("div",{staticClass:"day-title-tag color-light-gray fs-7"},[n._v("（第 "+n._s(o)+" 天）")]),n._v(" "),e("hr",{staticClass:"my-1 color-light-gray"})])]:n._e()],2)})],2)])])})],2),n._v(" "),e("custom-footer"),n._v(" "),e("div",{staticClass:"ht-50"}),n._v(" "),e("function-bar",{attrs:{"function-bar-btns":n.functionBarBtns}}),n._v(" "),e("button",{staticClass:"submit-bar bottom-bar flex-center bg-color-red color-clould lock-mobile-width ht-50 p-2",on:{click:n.voting}},[n._m(1)])],1)],1),n._v(" "),e("set-player-modal",{directives:[{name:"show",rawName:"v-show",value:n.isShowSetPlayerModal,expression:"isShowSetPlayerModal"}],on:{savePlayerNum:n.savePlayerNum},model:{value:n.playerNum,callback:function(t){n.playerNum=t},expression:"playerNum"}}),n._v(" "),e("vote-modal",{directives:[{name:"show",rawName:"v-show",value:n.isShowVoteModal,expression:"isShowVoteModal"}],attrs:{"player-num":n.playerNum,"prop-day":n.day,"vote-data":n.voteData},on:{saveDay:n.saveDay,saveVote:n.saveVote}}),n._v(" "),e("edit-note-modal",{directives:[{name:"show",rawName:"v-show",value:n.isShowEditNoteModal,expression:"isShowEditNoteModal"}],ref:"editNoteModal",attrs:{"prop-day":n.day,"prop-note-data":n.noteData},on:{saveDay:n.saveDay,saveNote:n.saveNote}}),n._v(" "),e("donateModal",{directives:[{name:"show",rawName:"v-show",value:n.isShowDonateModal,expression:"isShowDonateModal"}],ref:"donateModal"})],1)},[function(){var n=this.$createElement,t=this._self._c||n;return t("div",{staticClass:"host-bar text-center lock-mobile-width bg-color-white-t-lv2"},[t("div",{staticClass:"container-sm p-0"},[t("div",{staticClass:"row"},[t("div",{staticClass:"col-10 offset-1 text-start pt-2 pb-1 fs-6"},[this._v(`
\t\t\t\t\t\t自由筆記區：
\t\t\t\t\t`)]),this._v(" "),t("div",{staticClass:"col-10 offset-1"},[t("textarea",{staticClass:"w-100",staticStyle:{border:"none",color:"black","border-radius":"3px",height:"80px"},attrs:{rows:"3"}})])])])])},function(){var n=this.$createElement,t=this._self._c||n;return t("span",{staticClass:"fs-4"},[t("i",{staticClass:"bi bi-ticket-perforated"}),this._v(" 記錄投票")])}],!1,null,null,null).exports},3385(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-4 -4 8 8%27%3e%3ccircle r=%272%27 fill=%27%23fff%27/%3e%3c/svg%3e"},5782(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-4 -4 8 8%27%3e%3ccircle r=%273%27 fill=%27%2386b7fe%27/%3e%3c/svg%3e"},4718(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-4 -4 8 8%27%3e%3ccircle r=%273%27 fill=%27%23fff%27/%3e%3c/svg%3e"},7154(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%27-4 -4 8 8%27%3e%3ccircle r=%273%27 fill=%27rgba%280, 0, 0, 0.25%29%27/%3e%3c/svg%3e"},5372(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 12 12%27 width=%2712%27 height=%2712%27 fill=%27none%27 stroke=%27%23dc3545%27%3e%3ccircle cx=%276%27 cy=%276%27 r=%274.5%27/%3e%3cpath stroke-linejoin=%27round%27 d=%27M5.8 3.6h.4L6 6.5z%27/%3e%3ccircle cx=%276%27 cy=%278.2%27 r=%27.6%27 fill=%27%23dc3545%27 stroke=%27none%27/%3e%3c/svg%3e"},7249(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27 fill=%27%23000%27%3e%3cpath d=%27M.293.293a1 1 0 0 1 1.414 0L8 6.586 14.293.293a1 1 0 1 1 1.414 1.414L9.414 8l6.293 6.293a1 1 0 0 1-1.414 1.414L8 9.414l-6.293 6.293a1 1 0 0 1-1.414-1.414L6.586 8 .293 1.707a1 1 0 0 1 0-1.414z%27/%3e%3c/svg%3e"},8832(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27 fill=%27%230c63e4%27%3e%3cpath fill-rule=%27evenodd%27 d=%27M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z%27/%3e%3c/svg%3e"},5932(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27 fill=%27%23fff%27%3e%3cpath d=%27M11.354 1.646a.5.5 0 0 1 0 .708L5.707 8l5.647 5.646a.5.5 0 0 1-.708.708l-6-6a.5.5 0 0 1 0-.708l6-6a.5.5 0 0 1 .708 0z%27/%3e%3c/svg%3e"},1144(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27 fill=%27%23fff%27%3e%3cpath d=%27M4.646 1.646a.5.5 0 0 1 .708 0l6 6a.5.5 0 0 1 0 .708l-6 6a.5.5 0 0 1-.708-.708L10.293 8 4.646 2.354a.5.5 0 0 1 0-.708z%27/%3e%3c/svg%3e"},5649(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27 fill=%27var%28--bs-body-color%29%27%3e%3cpath fill-rule=%27evenodd%27 d=%27M1.646 4.646a.5.5 0 0 1 .708 0L8 10.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708z%27/%3e%3c/svg%3e"},5531(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 16 16%27%3e%3cpath fill=%27none%27 stroke=%27%23343a40%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%272%27 d=%27m2 5 6 6 6-6%27/%3e%3c/svg%3e"},4274(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27%3e%3cpath fill=%27none%27 stroke=%27%23fff%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%273%27 d=%27M6 10h8%27/%3e%3c/svg%3e"},5419(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 20 20%27%3e%3cpath fill=%27none%27 stroke=%27%23fff%27 stroke-linecap=%27round%27 stroke-linejoin=%27round%27 stroke-width=%273%27 d=%27m6 10 3 3 6-6%27/%3e%3c/svg%3e"},7914(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 30 30%27%3e%3cpath stroke=%27rgba%280, 0, 0, 0.55%29%27 stroke-linecap=%27round%27 stroke-miterlimit=%2710%27 stroke-width=%272%27 d=%27M4 7h22M4 15h22M4 23h22%27/%3e%3c/svg%3e"},6366(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 30 30%27%3e%3cpath stroke=%27rgba%28255, 255, 255, 0.55%29%27 stroke-linecap=%27round%27 stroke-miterlimit=%2710%27 stroke-width=%272%27 d=%27M4 7h22M4 15h22M4 23h22%27/%3e%3c/svg%3e"},8487(n){n.exports="data:image/svg+xml,%3csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 8 8%27%3e%3cpath fill=%27%23198754%27 d=%27M2.3 6.73.6 4.53c-.4-1.04.46-1.4 1.1-.8l1.1 1.4 3.4-3.8c.6-.63 1.6-.27 1.2.7l-4 4.6c-.43.5-.8.4-1.1.1z%27/%3e%3c/svg%3e"}}]);