/*! For license information please see main.5f454766e7d526af.bundle.js.LICENSE.txt */
(()=>{var e={1314(e,n,t){"use strict";var r=t(1013),a=t.n(r),i=t(8659),o=t.n(i),s=t(3673),l=t.n(s),u=t(2078),c=t.n(u),d=t(4154),f=t.n(d),A=t(6245),p=t.n(A),h=t(6135),v=t.n(h),g=t(9747),m=t.n(g),x=t(7309),b=t.n(x),C=t(826),y=t.n(C),B=t(681),w=t.n(B),I=t(7307),_=t.n(I),k=t(9754),E=t.n(k),S=t(8156),$=t.n(S),j=t(1448),O=t.n(j),ee=t(5287),z=t.n(ee),ne=t(2193),te=t.n(ne),re=t(2404),ae=t.n(re),ie=t(5950),R=t.n(ie),oe=t(5378),T=t.n(oe),se=t(3916),le=t.n(se),ue=t(4506),ce=t.n(ue),de=t(179),fe=t.n(de),Ae=t(2037),P=t.n(Ae),pe=t(1086),he=t.n(pe),ve=t(3181),ge=t.n(ve),me=t(8081),L=t.n(me),xe=t(6944),be=t.n(xe),M=t(2426),Ce=t.n(M),ye=t(3031),Be=t.n(ye),we=t(6119),Ie=t.n(we),_e=t(1126),ke=t.n(_e),Ee=t(7779),Se=t.n(Ee),$e=t(6638),je=t.n($e),Oe=t(299),ze=t.n(Oe),Re=t(3375),Te=t.n(Re),Pe=t(5880),N=t.n(Pe),Le=t(1648),Me=t.n(Le);let Ne={chunk:a(),clamp:o(),compact:l(),concat:c(),countBy:f(),difference:p(),each:v(),every:m(),find:b(),findKey:y(),findLast:w(),flatMap:_(),forEach:E(),get:$(),has:O(),intersection:z(),isEmpty:te(),isEqual:ae(),keys:R(),map:T(),mapValues:le(),max:ce(),omit:fe(),padStart:P(),pickBy:he(),range:ge(),reject:L(),round:be(),some:Ce(),sortBy:Be(),sum:Ie(),sumBy:ke(),takeRight:Se(),times:je(),union:ze(),uniq:Te(),values:N(),without:Me()};t.d(n,["A",0,Ne])},1708(e,n,t){"use strict";var r=t(4991),a=t.n(r),i=t(6314),o=t.n(i)()(a());o.push([e.id,`/* 發牌流程：設定、主持人的 QR code、玩家入座與看牌 */

/* 基本樣式 */
*,
*::before,
*::after {
    box-sizing: border-box;
}

:root {
    --sans: "PingFang TC", "Noto Sans TC", "Noto Sans CJK TC", "Microsoft JhengHei", sans-serif;
}

:root:lang(zh-Hans) {
    --sans: "PingFang SC", "Noto Sans SC", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif;
}

:root:lang(ja) {
    --sans: "Hiragino Sans", "Noto Sans JP", "Noto Sans CJK JP", "Yu Gothic UI", sans-serif;
}

:root:lang(ko) {
    --sans: "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "Malgun Gothic", sans-serif;
}

:root:lang(en),
:root:lang(th) {
    --sans: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Noto Sans Thai", sans-serif;
}

body {
    margin: 0;
    -webkit-text-size-adjust: 100%;
    -webkit-tap-highlight-color: transparent;
}

h1,
h2,
p,
ol,
ul {
    margin: 0;
}

h1,
h2 {
    font-weight: 500;
    line-height: 1.2;
}

img,
svg {
    vertical-align: middle;
}

button:not(:disabled) {
    cursor: pointer;
}

label {
    display: inline-block;
}

textarea {
    resize: vertical;
}

table {
    border-collapse: collapse;
}

th {
    text-align: inherit;
}

small {
    font-size: 0.875em;
}

.deal-page {
    --bg: #3b0b0f;
    /* 電腦上，手機寬度以外的兩側 */
    --outside: #1f1b1c;
    --panel: #5a1a1e;
    --seat: #7d2d31;
    --line: #b87572;
    --text: #fdf3ef;
    --muted: #e6c8c2;
    --moon: #f4d77a;
    --ink: #231c06;
    --wolf: #d23435;
    --god: #3562cc;
    min-height: 100vh;
    min-height: 100dvh;
    background: var(--outside);
    color: var(--text);
    font-family: var(--sans);
    font-size: 16px;
    letter-spacing: 0;
    line-height: 1.45;
    touch-action: manipulation;
}

.deal-page h1,
.deal-page h2 {
    margin: 0;
}

.deal-page button {
    border: 0;
    padding: 0;
    color: inherit;
    font: inherit;
    letter-spacing: 0;
    box-shadow: none;
}

.deal-page button:focus-visible,
.deal-page a:focus-visible {
    outline: 3px solid #ffffff;
    outline-offset: 2px;
}

.deal-content {
    position: relative;
    width: 100%;
    max-width: 480px;
    min-height: 100vh;
    min-height: 100dvh;
    margin: 0 auto;
    padding: 28px 20px 0;
    background: var(--bg);
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.deal-title,
.deal-dialog h2,
.deal-sheet h2,
.deal-hero h1,
.deal-card-face h1 {
    font-family: "WKAP Title", "Songti TC", serif;
    font-weight: 900;
}

.deal-title {
    font-size: 28px;
    line-height: 1.45;
}

.deal-title.seat {
    margin-top: 10px;
}

.deal-page .center {
    text-align: center;
}

.deal-note {
    color: var(--muted);
}

.deal-small {
    font-size: 14px;
    color: var(--muted);
}

.deal-title.seat + .deal-small {
    margin-top: -8px;
}

/* 主要按鈕固定在畫面底部，內容比較長時也按得到 */
.deal-actions {
    position: sticky;
    bottom: 0;
    z-index: 1;
    margin: auto -20px 0;
    padding: 14px 20px 20px;
    padding-bottom: calc(20px + env(safe-area-inset-bottom));
    display: grid;
    gap: 10px;
    background: linear-gradient(transparent, var(--bg) 14px);
}

/* 主持人頁不固定，否則小螢幕會蓋住房號 */
.deal-actions.two {
    position: static;
    grid-template-columns: 1fr 1fr;
}

.deal-actions .deal-pair .deal-btn {
    padding: 0 4px;
    min-height: 56px;
    font-size: min(18px, 4.7vw);
    white-space: nowrap;
}

.deal-actions .wide {
    grid-column: 1 / 3;
}

.deal-page .deal-btn {
    min-height: 56px;
    border-radius: 16px;
    background: var(--moon);
    color: var(--ink);
    font-size: 20px;
    font-weight: 700;
}

.deal-page .deal-btn.secondary,
.deal-page .deal-btn.dark {
    min-height: 48px;
    border-radius: 14px;
    background: var(--panel);
    color: var(--text);
    font-size: 16px;
    font-weight: 400;
}

.deal-page .deal-btn.dark {
    background: var(--bg);
}

.deal-page .deal-btn:disabled {
    background: #5c4a48;
    color: #d0bcb8;
}

.deal-page .deal-link {
    min-height: 44px;
    padding: 0 12px;
    background: none;
    color: var(--muted);
    text-decoration: underline;
    text-underline-offset: 4px;
    justify-self: center;
}

.deal-dot {
    flex: none;
    width: 22px;
    height: 22px;
    border-radius: 11px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-size: 13px;
    font-style: normal;
    font-weight: 700;
}

.deal-dot.wolves {
    background: var(--wolf);
}

.deal-dot.priesthood {
    background: var(--god);
}

.deal-dot.villagers {
    background: #75605c;
}

/* 首頁 */
.deal-content.home {
    gap: 12px;
    padding-top: 0;
}

.deal-hero {
    position: relative;
    height: 210px;
    margin: 0 -20px 8px;
    padding: 40px 20px 0;
    overflow: hidden;
}

.deal-hero svg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.deal-hero h1,
.deal-hero div {
    position: relative;
}

.deal-hero h1 {
    font-size: 48px;
    line-height: 1.1;
}

.deal-hero div {
    margin-top: 6px;
}

.deal-players {
    display: flex;
    align-items: center;
    gap: 14px;
}

.deal-players b,
.deal-page .deal-subtitle {
    flex: 1;
    font-size: 18px;
    font-weight: 700;
}

.deal-page .deal-subtitle {
    flex: none;
    margin-top: 4px;
}

.deal-players span {
    width: 40px;
    font-size: 28px;
    font-weight: 700;
    text-align: center;
}

.deal-players button,
.deal-pick-row button,
.deal-page .deal-back,
.deal-page .deal-menu-btn {
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 22px;
    background: var(--panel);
    font-size: 24px;
    line-height: 1;
}

.deal-players button:disabled,
.deal-pick-row button:disabled {
    opacity: 0.4;
}

.deal-page .deal-menu-btn {
    position: absolute;
    top: 8px;
    right: max(8px, calc(50% - 232px));
    display: flex;
    align-items: center;
    justify-content: center;
}

.deal-page .deal-preset {
    padding: 10px 16px;
    border-radius: 16px;
    background: var(--panel);
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
}

.deal-page .deal-preset[aria-pressed="true"] {
    background: #74262a;
    box-shadow: inset 0 0 0 2px var(--moon);
}

.deal-preset-text {
    flex: 1;
    display: grid;
    gap: 2px;
    font-size: 14px;
    line-height: 24px;
}

.deal-preset-text b {
    font-size: 18px;
}

.deal-preset-text > span {
    display: flex;
    align-items: flex-start;
    gap: 8px;
}

.deal-check {
    flex: none;
    fill: none;
    stroke: var(--muted);
    stroke-width: 2;
}

.deal-check path {
    display: none;
    stroke: var(--ink);
    stroke-width: 2.6;
}

[aria-pressed="true"] > .deal-check circle {
    fill: var(--moon);
    stroke: var(--moon);
}

[aria-pressed="true"] > .deal-check path {
    display: block;
}

/* 自己挑角色 */
.deal-bar {
    display: flex;
    align-items: center;
    gap: 12px;
}

.deal-overlay .deal-bar {
    margin-top: -8px;
}

.deal-bar .deal-title {
    flex: 1;
    font-size: 26px;
}

.deal-bar .deal-link {
    padding: 0;
    color: var(--text);
}

.deal-content.picker {
    gap: 22px;
}

.deal-content.picker section {
    display: grid;
    gap: 12px;
}

.deal-content.picker h2 {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 18px;
    font-weight: 700;
}

.deal-content.picker small {
    margin-left: -8px;
    font-size: 16px;
    font-weight: 400;
    color: var(--muted);
}

.deal-picks {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
}

.deal-picks.two {
    grid-template-columns: repeat(2, minmax(0, 1fr));
}

.deal-page .deal-picks button {
    min-height: 48px;
    border-radius: 14px;
    background: none;
    box-shadow: inset 0 0 0 2px #a06360;
    color: var(--muted);
    font-size: 18px;
    font-weight: 700;
}

.deal-page .deal-picks button:disabled {
    opacity: 0.45;
}

.deal-page .deal-picks button[aria-pressed="true"] {
    box-shadow: none;
    color: #ffffff;
}

.deal-page .deal-picks .wolves[aria-pressed="true"] {
    background: var(--wolf);
}

.deal-page .deal-picks .priesthood[aria-pressed="true"] {
    background: var(--god);
}

.deal-pick-row {
    min-height: 56px;
    padding: 6px 8px 6px 16px;
    border-radius: 14px;
    background: var(--panel);
    display: flex;
    align-items: center;
}

.deal-pick-row b {
    flex: 1;
    font-size: 18px;
}

.deal-pick-row button {
    background: var(--seat);
}

.deal-pick-row.wolves {
    background: var(--wolf);
    color: #ffffff;
}

.deal-pick-row.wolves button {
    background: #8f1d20;
}

.deal-pick-row.villagers {
    background: #ffffff;
    color: #3a3a3a;
}

.deal-pick-row .deal-small {
    padding-right: 8px;
}

.deal-pick-row.villagers .deal-small {
    color: #5c5c5c;
}

.deal-pick-num {
    width: 48px;
    font-size: 22px;
    font-weight: 700;
    text-align: center;
}

.deal-sum {
    font-size: 18px;
    font-weight: 700;
    text-align: center;
}

.deal-warn {
    color: var(--moon);
    text-align: center;
}

/* 主持人：記錄出局 */
.deal-page button.deal-role {
    padding: 0 14px 0 16px;
    background: var(--panel);
    text-align: left;
}

.deal-page button.deal-role.dead {
    background: #2a0709;
    box-shadow: inset 0 0 0 1px #74383a;
}

.deal-role.dead b {
    color: #a5807b;
}

.deal-role.dead .deal-role-name > span:first-child {
    padding: 0;
    border: 0;
    font-size: 17px;
    color: #c9a7a2;
    text-decoration: line-through;
}

.deal-role-name > span:first-child {
    display: inline-block;
    vertical-align: top;
    line-height: 1.25;
}

.deal-role-player {
    display: block;
    margin-top: 3px;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 15px;
    font-weight: 400;
    line-height: 1.3;
}

.deal-role-player.long {
    font-size: 13px;
}

.deal-role.dead .deal-role-player {
    margin-top: 0;
    color: #c9a7a2;
}

.deal-role-death {
    display: block;
    font-size: 14px;
    font-weight: 400;
    line-height: 1.35;
    color: var(--moon);
    white-space: normal;
}

.deal-role-death span {
    display: inline-block;
}

.deal-alive {
    font-size: 18px;
}

.deal-death {
    width: 100%;
    max-width: 366px;
    margin-top: auto;
    padding: 24px 20px 20px;
    border-radius: 24px;
    background: var(--panel);
    display: grid;
    gap: 14px;
    outline: none;
}

.deal-death h2 {
    font-family: "WKAP Title", "Songti TC", serif;
    font-size: 26px;
    font-weight: 900;
    text-align: center;
}

.deal-death > b,
.deal-death-day b {
    font-size: 18px;
}

.deal-death-day {
    display: flex;
    align-items: center;
    gap: 14px;
}

.deal-death-day b {
    flex: 1;
    white-space: nowrap;
}

.deal-death-day span {
    min-width: 32px;
    text-align: center;
    font-size: 28px;
    font-weight: 900;
    line-height: 1;
    color: var(--moon);
}

.deal-page .deal-death-day button {
    width: 48px;
    height: 48px;
    border-radius: 24px;
    background: var(--seat);
    font-size: 24px;
    line-height: 1;
}

.deal-page .deal-death-day button:disabled {
    opacity: 0.4;
}

.deal-death-causes {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
}

.deal-page .deal-death-causes button {
    min-height: 48px;
    border-radius: 14px;
    background: var(--bg);
    font-size: 17px;
    font-weight: 700;
}

.deal-page .deal-death-causes button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
}

.deal-death-more {
    margin-top: -4px;
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 10px;
}

/* 主持人：全部身份，最底下可以展開讀稿 */
.deal-content.host-roles {
    padding-top: 24px;
}

.deal-top {
    position: relative;
}

.deal-page .deal-top button {
    position: absolute;
    top: 50%;
    left: -10px;
    width: 48px;
    height: 48px;
    margin-top: -24px;
    padding-left: 10px;
    background: none;
    display: flex;
    align-items: center;
}

.deal-top path {
    fill: none;
    stroke: currentColor;
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.deal-host-list {
    display: grid;
    gap: 14px;
}

.deal-role-day {
    display: none;
}

.deal-page .deal-fold {
    position: sticky;
    bottom: 0;
    z-index: 1;
    flex: none;
    margin: auto -20px 0;
    min-height: 64px;
    padding: 0 20px;
    padding-bottom: env(safe-area-inset-bottom);
    background: var(--seat);
    font-size: 18px;
    font-weight: 700;
    text-align: left;
    display: flex;
    align-items: center;
    gap: 12px;
}

.deal-page .deal-fold:focus-visible {
    outline-offset: -4px;
}

.deal-fold path {
    fill: var(--moon);
}

.deal-fold span {
    flex: 1;
}

.deal-fold small {
    font-size: 14px;
    font-weight: 400;
    color: var(--muted);
}

/* 讀稿展開：名單縮小，讓號碼盡量一次看完 */
.deal-content.host-roles.reading {
    height: 100vh;
    height: 100dvh;
    min-height: 0;
    padding-top: 8px;
    gap: 6px;
}

.reading .deal-title {
    font-size: 22px;
    line-height: 40px;
}

.reading .deal-host-list {
    flex: none;
    max-height: calc(50vh - 54px);
    max-height: calc(50dvh - 54px);
    margin: 0 -20px;
    padding: 2px 20px 4px;
    overflow-y: auto;
    overscroll-behavior: contain;
}

.reading .deal-note,
.reading [role="status"],
.reading .deal-role-death {
    display: none;
}

.reading .deal-role-list {
    gap: 6px 10px;
}

.deal-page .reading button.deal-role {
    min-height: 48px;
    padding: 0 12px 0 14px;
    border-radius: 12px;
}

.reading .deal-role b {
    width: 38px;
    font-size: 24px;
}

.reading .deal-role-name .wolves,
.reading .deal-role-name .priesthood {
    padding-bottom: 0;
}

.reading .deal-role.dead .deal-role-name > span:first-child {
    font-size: 15px;
}

.reading .deal-role-name {
    font-size: 17px;
    line-height: 1.25;
}

.reading .deal-role-player {
    margin-top: 0;
    font-size: 13px;
    line-height: 1.25;
}

.reading .deal-role-day {
    display: block;
    font-size: 14px;
    color: var(--moon);
}

.deal-reader {
    flex: 1;
    min-height: 0;
    margin: 0 -20px -6px;
    padding: 12px 12px 0;
    border-radius: 20px 20px 0 0;
    background: var(--panel);
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.deal-reader-scroll {
    flex: 1;
    min-height: 0;
    padding-bottom: 14px;
    overflow-y: auto;
    overscroll-behavior: contain;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.deal-tabs.three {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
}

.deal-page .deal-reader .deal-tabs button[aria-pressed="false"] {
    background: var(--bg);
}

.deal-script {
    padding: 14px 16px 16px;
    border-radius: 16px;
    background: var(--bg);
    display: grid;
    gap: 8px;
}

.deal-script-head > div {
    text-align: right;
}

.deal-script-say span {
    display: inline-block;
}

.deal-script-head s {
    text-decoration: line-through 2px #ff6a60;
}

.deal-script-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    font-size: 15px;
    color: var(--moon);
}

.deal-script-head h2 {
    font-size: 15px;
    font-weight: 700;
    white-space: nowrap;
}

.deal-script-say {
    font-size: 22px;
    font-weight: 700;
    line-height: 1.5;
}

.deal-script-tip {
    font-size: 15px;
    color: var(--muted);
}

/* 角色介紹 */
.deal-tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
}

.deal-page .deal-tabs button {
    min-height: 44px;
    border-radius: 14px;
    background: var(--panel);
}

.deal-page .deal-tabs button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
    font-weight: 700;
}

.deal-intro {
    padding: 14px 16px 16px;
    border-radius: 16px;
    background: var(--panel);
}

.deal-intro:last-child {
    margin-bottom: 24px;
}

.deal-intro-head {
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.deal-intro h2 {
    flex: 1;
    font-size: 20px;
    font-weight: 700;
}

.deal-intro-text {
    font-size: 15px;
    line-height: 1.6;
}

.deal-intro-text p {
    margin: 0;
    font-size: 14px;
    font-weight: 400 !important;
    color: var(--muted);
}

/* 主持人的 QR code */
.deal-qrcode {
    align-self: center;
    max-width: 100%;
    padding: 16px;
    border-radius: 24px;
    background: #ffffff;
}

.deal-qrcode canvas {
    display: block;
    width: 214px;
    max-width: 100%;
    margin: 0 auto;
}

.deal-pin-block {
    display: grid;
    gap: 4px;
    text-align: center;
    color: var(--muted);
}

.deal-pin {
    padding-left: 10px;
    font-size: 76px;
    line-height: 1;
    font-weight: 900;
    letter-spacing: 10px;
    color: var(--moon);
}

/* 座位登記 */
.deal-seats {
    display: grid;
    gap: 10px;
}

.deal-seats-head {
    min-height: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.deal-seats-head b {
    font-size: 18px;
}

.deal-page .deal-seats-head .deal-link {
    padding: 0;
}

.deal-seat-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 6px 4px;
}

.deal-seat-grid > div {
    display: grid;
    justify-items: center;
    gap: 2px;
}

.deal-seat-grid span {
    height: 15px;
    font-size: 11px;
    line-height: 15px;
    white-space: nowrap;
}

.deal-seat-grid .length-5 {
    font-size: 10px;
}

.deal-seat-grid .length-6 {
    font-size: 8.5px;
}

.deal-page .deal-seat-grid button {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    font-size: 18px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
}

.deal-page .deal-seat-grid .empty,
.deal-legend .empty {
    box-shadow: inset 0 0 0 2px #a06360;
    background: none;
    color: var(--muted);
}

.deal-page .deal-seat-grid .seated,
.deal-legend .seated {
    background: var(--seat);
}

.deal-page .deal-seat-grid .viewed,
.deal-legend .viewed {
    background: var(--moon);
    color: var(--ink);
}

.deal-legend {
    display: flex;
    justify-content: center;
    gap: 20px;
    font-size: 14px;
    color: var(--muted);
}

.deal-legend span {
    display: flex;
    align-items: center;
    gap: 6px;
}

.deal-legend i {
    width: 14px;
    height: 14px;
    border-radius: 7px;
}

.deal-legend .taken {
    background: #4c1418;
    box-shadow: inset 0 0 0 1px #a5807b;
}

/* 全部身份 */
.deal-role-list {
    display: grid;
    grid-auto-flow: column;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 10px;
}

.deal-role {
    min-height: 72px;
    padding: 0 14px 0 16px;
    border-radius: 16px;
    background: var(--panel);
    display: flex;
    align-items: center;
    white-space: nowrap;
}

.deal-role b {
    width: 42px;
    font-size: 28px;
    font-weight: 900;
    color: var(--moon);
}

.deal-role-name {
    flex: 1;
    min-width: 0;
    font-size: 19px;
    font-weight: 700;
}

.deal-role-name .wolves,
.deal-role-name .priesthood {
    padding-bottom: 2px;
    border-bottom: 3px solid #ff6a60;
}

.deal-role-name .priesthood {
    border-color: #7aa2ff;
}

/* 玩家入座 */
.deal-actions.join {
    position: static;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
}

.deal-name-input {
    min-height: 56px;
    padding: 0 16px;
    border-radius: 16px;
    background: var(--panel);
    box-shadow: inset 0 0 0 2px var(--line);
    display: flex;
    align-items: center;
    gap: 14px;
    color: var(--muted);
}

.deal-name-input.filled,
.deal-name-input:focus-within {
    box-shadow: inset 0 0 0 2px var(--moon);
}

.deal-name-input span,
.deal-name-input small {
    flex: none;
}

.deal-name-input input {
    flex: 1;
    min-width: 0;
    height: 56px;
    padding: 0;
    border: 0;
    outline: 0;
    background: none;
    font: inherit;
    font-size: 20px;
    font-weight: 700;
    color: var(--text);
}

.deal-name-input input::placeholder {
    font-size: 18px;
    font-weight: 400;
    color: #c9a7a2;
    opacity: 1;
}

.deal-name-input small {
    font-size: 14px;
}

.deal-pin-input {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

.deal-page button.deal-pin-input {
    background: none;
}

.deal-pin-input span {
    height: 68px;
    border-radius: 16px;
    background: var(--panel);
    box-shadow: inset 0 0 0 2px var(--line);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 36px;
    font-weight: 700;
}

/* 輸入房號的小視窗，靠近螢幕下方才好按 */
.deal-mask.pad {
    padding: 12px;
    padding-bottom: calc(12px + env(safe-area-inset-bottom));
    align-items: flex-end;
}

.deal-pad {
    width: 100%;
    max-width: 366px;
    margin-top: auto;
    padding: 26px 20px 16px;
    border-radius: 24px;
    background: var(--panel);
    text-align: center;
    outline: none;
}

.deal-pad h2 {
    font-family: "WKAP Title", "Songti TC", serif;
    font-size: 28px;
    font-weight: 900;
}

.deal-pad-text {
    margin: 8px 0 18px;
    color: var(--muted);
}

.deal-pad-text.warn {
    color: var(--moon);
}

.deal-pad .deal-pin-input {
    margin-bottom: 18px;
}

.deal-pad .deal-pin-input span {
    background: var(--bg);
}

.deal-pad .deal-pin-input .next {
    box-shadow: inset 0 0 0 3px var(--moon);
}

.deal-pad-keys {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
}

.deal-page .deal-pad-keys button {
    min-height: 60px;
    border-radius: 16px;
    background: var(--seat);
    font-size: 28px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    user-select: none;
    -webkit-user-select: none;
}

.deal-page .deal-pad-keys button:active {
    background: var(--line);
}

.deal-page .deal-pad-keys .plain {
    background: none;
    font-size: 18px;
}

.deal-table {
    position: relative;
    width: 100%;
    max-width: 322px;
    aspect-ratio: 1;
    margin: 0 auto;
}

.deal-table-center {
    position: absolute;
    top: 20%;
    right: 20%;
    bottom: 20%;
    left: 20%;
    border-radius: 50%;
    background: var(--panel);
    color: var(--muted);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.deal-table-center b {
    font-size: 76px;
    line-height: 1;
    font-weight: 900;
    color: var(--moon);
}

.deal-page .deal-table button {
    position: absolute;
    width: 46px;
    height: 46px;
    margin: -23px 0 0 -23px;
    border-radius: 23px;
    background: var(--seat);
    font-size: 19px;
    font-weight: 700;
}

.deal-page .deal-table .taken,
.deal-page .deal-table button:disabled {
    background: #4c1418;
    color: #a5807b;
}

.deal-page .deal-table button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
}

/* 選座位：有厚度，看得出來可以按 */
.deal-page .deal-table.seats button {
    --glow: 0 0 0 0 transparent;
    background: #8f383c;
    box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.28), 0 4px 0 #4f1f21, 0 8px 9px rgba(0, 0, 0, 0.45), var(--glow);
}

.deal-page .deal-table.seats button:active {
    transform: translateY(3px);
}

.deal-page .deal-table.seats .taken,
.deal-page .deal-table.seats button:disabled {
    background: #4c1418;
    box-shadow: none;
}

.deal-page .deal-table.seats button[aria-pressed="true"] {
    background: var(--moon);
    box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.5), 0 4px 0 #867643, 0 8px 9px rgba(0, 0, 0, 0.45);
    transform: scale(1.18);
}

.deal-table.seats .deal-table-center strong {
    font-size: min(22px, 5.6vw);
    line-height: 1.35;
    white-space: pre-line;
    text-align: center;
    color: var(--moon);
}

/* 沒選就按入座：閃兩下，之後亮著等他選 */
.deal-page .deal-table.seats.hint button:not(.taken):not(:disabled) {
    --glow: 0 0 0 4px var(--moon), 0 0 20px 6px rgba(244, 215, 122, 0.7);
    animation: seat-hint 0.45s ease-in-out 2;
}

@keyframes seat-hint {
    50% {
        box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.28), 0 4px 0 #4f1f21, 0 8px 9px rgba(0, 0, 0, 0.45), 0 0 0 0 transparent;
    }
}

/* 投票 */
.deal-content.vote {
    --top: 28px;
    padding-top: var(--top);
    gap: 16px;
}

/* 往下滑的時候，標題和每一天固定在頂端 */
.deal-vote-top {
    position: sticky;
    top: 0;
    z-index: 2;
    margin: calc(var(--top) * -1) -20px 0;
    padding: var(--top) 20px 8px;
    background: linear-gradient(var(--bg) calc(100% - 8px), transparent);
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
}

.deal-rounds {
    flex: none;
    margin: 0 -20px;
    padding: 3px 20px;
    display: flex;
    gap: 8px;
    overflow-x: auto;
    scrollbar-width: none;
}

.deal-rounds::-webkit-scrollbar {
    display: none;
}

.deal-round-day {
    flex: 1 0 auto;
    border-radius: 14px;
    background: var(--panel);
    display: flex;
}

/* 平票接在同一天後面，框起來才看得出是一組 */
.deal-round-day.grouped {
    flex-grow: 0;
    box-shadow: 0 0 0 2px var(--line);
}

.deal-page .deal-rounds button {
    flex: 1 0 auto;
    min-height: 48px;
    min-width: 60px;
    padding: 0 11px;
    border-radius: 14px;
    background: var(--panel);
    font-size: 17px;
    font-weight: 700;
    white-space: nowrap;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
}

.deal-page .deal-rounds button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
}

.deal-table.vote {
    --seat-size: 50px;
    --me-size: 64px;
    max-width: 342px;
}

/* 有暱稱時上下拉開一點，圓圈底下才放得下 */
.deal-table.vote.named {
    aspect-ratio: 342 / 410;
}

.deal-table.vote .deal-table-center {
    top: 50%;
    right: auto;
    bottom: auto;
    left: 50%;
    width: 52%;
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
}

/* 上下兩行一樣高，數字才會在正中央 */
.deal-table.vote .deal-table-center span {
    height: 23px;
    line-height: 23px;
}

.deal-table.vote .deal-table-name {
    font-size: 20px;
    font-weight: 700;
    color: var(--text);
    white-space: nowrap;
}

.deal-table.vote .deal-table-name.long {
    font-size: 17px;
}

/* 實際是 8px。有些瀏覽器會限制最小字級，所以用 16px 再縮一半 */
.deal-seat-name {
    position: absolute;
    top: calc(100% + 2px);
    left: 50%;
    font-size: 16px;
    font-weight: 400;
    line-height: 1.2;
    white-space: nowrap;
    color: var(--text);
    transform: translateX(-50%) scale(0.5);
    transform-origin: top center;
    /* 人多又寫得長時，不要被旁邊的圓圈擋住 */
    z-index: 1;
}

.deal-page .deal-table.vote button[aria-pressed="true"] .deal-seat-name {
    font-weight: 700;
    color: var(--moon);
}

.deal-page .deal-table.vote button {
    width: var(--seat-size);
    height: var(--seat-size);
    margin: calc(var(--seat-size) / -2) 0 0 calc(var(--seat-size) / -2);
    border-radius: 50%;
    background: var(--seat);
    color: var(--text);
    font-size: 21px;
}

.deal-page .deal-table.vote button.me {
    width: var(--me-size);
    height: var(--me-size);
    margin: calc(var(--me-size) / -2) 0 0 calc(var(--me-size) / -2);
    background: var(--text);
    color: var(--panel);
    font-size: 28px;
    font-weight: 900;
}

.deal-page .deal-table.vote button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
}

.deal-page .deal-table.vote button:disabled:not([aria-pressed="true"]) {
    opacity: 0.45;
}

.deal-vote-me {
    margin-top: -6px;
    font-size: 18px;
    font-weight: 700;
    line-height: 1.2;
    text-align: center;
}

.deal-page .deal-abstain {
    flex: none;
    align-self: center;
    width: 150px;
    min-height: 52px;
    margin-top: -2px;
    border-radius: 26px;
    background: var(--panel);
    font-size: 18px;
    font-weight: 700;
}

.deal-page .deal-abstain:disabled {
    opacity: 0.45;
}

.deal-page .deal-abstain[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
    opacity: 1;
}

.deal-lock-warn {
    font-size: 19px;
    color: var(--moon);
}

/* 等主持人喊 3、2、1 */
.deal-waiting {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.deal-waiting-lock {
    padding: 8px 18px;
    border-radius: 22px;
    background: var(--panel);
    font-size: 17px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
}

.deal-waiting-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}

.deal-waiting-links .deal-link {
    font-size: 15px;
}

.deal-page .deal-link.peek {
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
}

.deal-waiting-call {
    margin-top: 6%;
    font-size: 24px;
    font-weight: 700;
}

.deal-waiting-call b {
    display: block;
    padding-left: 14px;
    font-size: 92px;
    line-height: 1.15;
    font-weight: 900;
    letter-spacing: 14px;
    color: var(--line);
}

.deal-waiting-call strong {
    display: block;
    padding-left: 6px;
    font-size: 40px;
    line-height: 1.2;
    font-weight: 900;
    letter-spacing: 6px;
    color: var(--line);
}

.deal-waiting.ready .deal-waiting-call b,
.deal-waiting.ready .deal-waiting-call strong {
    color: var(--moon);
}

.deal-waiting ol {
    margin: 22px 0 0;
    padding: 0;
    list-style: none;
    counter-reset: step;
    font-size: min(20px, 5.4vw);
    font-weight: 700;
    text-align: left;
    display: grid;
    gap: 14px;
}

.deal-waiting li {
    counter-increment: step;
    display: flex;
    align-items: center;
    gap: 12px;
}

.deal-waiting li::before {
    content: counter(step);
    flex: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--panel);
    color: var(--moon);
    font-size: 17px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.deal-waiting-status,
.deal-open-result [role="status"] span {
    white-space: pre-line;
}

.deal-waiting-status {
    font-size: 17px;
    font-weight: 700;
    text-align: center;
}

.deal-waiting-dots {
    margin-bottom: 4px;
    display: grid;
    grid-template-columns: repeat(6, 34px);
    justify-content: center;
    gap: 8px 14px;
}

.deal-waiting-dots.many {
    grid-template-columns: repeat(8, 30px);
    gap: 8px;
}

.deal-waiting-dots span {
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--moon);
    color: var(--ink);
    font-size: 15px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
}

.deal-waiting-dots .waiting {
    background: none;
    box-shadow: inset 0 0 0 2px var(--line);
    color: var(--text);
}

.deal-waiting-dots .dead {
    background: #2a0709;
    color: #a5807b;
    text-decoration: line-through 2px #ff6a60;
}

/* 還是同一場嗎 */
.deal-same-game {
    margin-top: 14px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
}

.deal-same-game > div {
    padding: 12px 0 14px;
    border-radius: 16px;
    background: var(--bg);
    display: grid;
    gap: 4px;
}

.deal-same-game span {
    font-size: 15px;
    color: var(--muted);
}

.deal-same-game b {
    font-size: 40px;
    line-height: 1;
    font-weight: 900;
    color: var(--moon);
}

.deal-same-game small {
    font-size: 20px;
    font-weight: 700;
}

.deal-page .deal-btn.show.strong {
    font-size: 24px;
}

.deal-page .deal-btn.show {
    min-height: 84px;
    border-radius: 24px;
    font-size: 24px;
}

.deal-overlay.show {
    padding: 32px 20px 20px;
    padding-bottom: calc(20px + env(safe-area-inset-bottom));
    background: var(--moon);
    color: var(--ink);
    font-size: 26px;
    font-weight: 700;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    overflow: hidden;
}

.deal-overlay.show b {
    font-size: min(480px, 122vw, 60vh);
    line-height: 1;
    font-weight: 900;
}

.deal-overlay.show b.small {
    font-size: min(480px, 78vw, 60vh);
    letter-spacing: -0.04em;
}

.deal-overlay.show b.word {
    font-size: min(420px, 84vw, 56vh);
}

.deal-page .deal-overlay.show button {
    width: 100%;
    max-width: 440px;
    background: var(--ink);
    color: var(--moon);
}

.deal-open-result {
    display: grid;
    gap: 8px;
    font-size: 16px;
    color: var(--muted);
    text-align: center;
}

.deal-open-result .deal-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.deal-page .deal-open-result .deal-btn:disabled {
    background: #2a0709;
    box-shadow: inset 0 0 0 1px #74383a;
    color: #a5807b;
}

/* 投票結果 */
.deal-result {
    padding: 14px 16px 4px;
    border-radius: 16px;
    background: var(--panel);
}

.deal-content.vote > .deal-result:last-child {
    margin-bottom: 20px;
}

.deal-result-head {
    padding-bottom: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

.deal-result h2 {
    font-size: 20px;
    font-weight: 700;
}

.deal-result-row {
    padding: 12px 0;
    border-top: 1px solid var(--seat);
    display: flex;
    gap: 10px;
}

.deal-result-row > div {
    flex: none;
    width: 54px;
}

.deal-result-target {
    font-weight: 700;
    white-space: nowrap;
}

.deal-result-target b {
    font-size: 26px;
    font-weight: 900;
    line-height: 1.1;
    color: var(--moon);
}

.deal-result-target.none {
    font-size: 17px;
    color: var(--muted);
}

.deal-result ul {
    flex: 1;
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    align-content: center;
    gap: 5px;
}

.deal-result li {
    position: relative;
    min-width: 36px;
    height: 36px;
    padding: 0 4px;
    border-radius: 18px;
    background: var(--bg);
    font-size: 18px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
}

.deal-result-target b.sheriff {
    position: relative;
    display: inline-block;
    margin-right: 8px;
}

/* 圖像／文字 */
.deal-page .deal-switch {
    flex: none;
    min-height: 44px;
    margin: -8px 0;
    background: none;
    font-size: 15px;
    color: #c99d97;
    display: flex;
    align-items: center;
    gap: 7px;
}

.deal-switch .on {
    font-weight: 700;
    color: var(--text);
}

.deal-switch i {
    width: 46px;
    height: 26px;
    border-radius: 13px;
    background: #2a0709;
    box-shadow: inset 0 0 0 1px var(--line);
}

.deal-switch i::before {
    content: "";
    display: block;
    width: 20px;
    height: 20px;
    margin: 3px;
    border-radius: 50%;
    background: var(--moon);
    transition: transform 0.15s;
}

.deal-switch i.right::before {
    transform: translateX(20px);
}

.deal-graph {
    display: block;
    width: calc(100% + 32px);
    margin: 0 -16px 8px;
    -webkit-user-select: none;
    user-select: none;
}

.deal-graph .line {
    pointer-events: none;
}

.deal-graph [role="button"] {
    cursor: pointer;
    outline: none;
}

.deal-graph [role="button"]:focus-visible .node {
    stroke: #ffffff;
    stroke-width: 3;
}

.deal-graph text {
    fill: var(--text);
    font-weight: 700;
    text-anchor: middle;
}

.deal-graph text.small {
    font-weight: 400;
}

.deal-graph .number.voted {
    fill: var(--ink);
}

.deal-graph .number.dead {
    fill: #a5807b;
}

.deal-graph .node.none {
    fill: var(--bg);
}

.deal-graph .node.dead {
    fill: #2a0709;
}

.deal-graph .node.waiting {
    fill: var(--panel);
    stroke: var(--line);
    stroke-width: 2;
}

.deal-graph .strike {
    stroke: #ff6a60;
    stroke-width: 2.6;
    stroke-linecap: round;
}

.deal-graph .medal {
    stroke: var(--panel);
    stroke-width: 2;
}

/* 警長的金色星星 */
.deal-star {
    --star-size: 18px;
    flex: none;
    width: var(--star-size);
    height: var(--star-size);
    border-radius: 50%;
    background: linear-gradient(145deg, #fffbe0, #ffe27a 22%, #e9ae2c 48%, #fff0a8 62%, #c98a1a 82%, #8f5a0c);
    box-shadow: inset 0 0 0 1px rgba(255, 248, 205, 0.75);
    color: #4a2a00;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.deal-star svg {
    width: 68%;
    height: 68%;
}

.deal-star.corner {
    position: absolute;
    right: -4px;
    bottom: -4px;
    box-shadow: inset 0 0 0 1px rgba(255, 248, 205, 0.75), 0 0 0 2px var(--bg);
}

.deal-result .deal-star.corner {
    --star-size: 15px;
    box-shadow: inset 0 0 0 1px rgba(255, 248, 205, 0.75), 0 0 0 2px var(--panel);
}

.deal-result-target .deal-star.corner {
    right: -9px;
    bottom: 0;
}

.deal-table .me .deal-star.corner,
.deal-ballots .deal-star.corner,
.deal-sheriff-row .deal-star {
    --star-size: 21px;
}

/* 投票歷程 */
.deal-result.deal-history {
    padding: 14px 12px 12px;
}

.deal-history .deal-result-head {
    padding: 0 4px;
}

.deal-history-scroll {
    margin-top: 4px;
    overflow-x: auto;
    scrollbar-width: none;
}

.deal-history-scroll::-webkit-scrollbar {
    display: none;
}

.deal-history table {
    width: 100%;
    table-layout: fixed;
    border-collapse: separate;
    border-spacing: 0;
    text-align: center;
}

.deal-history table.wide {
    width: max-content;
}

.deal-history th,
.deal-history td {
    --row: var(--panel);
    height: 38px;
    padding: 0;
    background: var(--row);
    font-size: 15px;
    vertical-align: middle;
}

.deal-history thead th {
    font-weight: 700;
    white-space: nowrap;
    color: var(--muted);
}

.deal-history tr > :first-child {
    position: sticky;
    left: 0;
    z-index: 1;
    width: 52px;
}

.deal-history .wide thead th:not(:first-child) {
    width: 60px;
}

.deal-history tbody tr:nth-child(odd) > * {
    --row: #4a1418;
}

.deal-history tbody tr.me > * {
    --row: var(--seat);
}

.deal-history tr > :first-child {
    border-radius: 8px 0 0 8px;
}

.deal-history tr > :last-child {
    border-radius: 0 8px 8px 0;
}

.deal-history th span:not(.deal-star) {
    position: relative;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    font-size: 17px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.deal-history .me th > span {
    background: var(--text);
    color: var(--panel);
}

.deal-history .deal-star.corner {
    --star-size: 13px;
}

.deal-history td {
    color: var(--muted);
}

.deal-history td.vote {
    font-size: 19px;
    font-weight: 700;
    color: var(--moon);
}

.deal-history td.dead {
    font-size: 14px;
    color: #ff8a80;
}

.deal-history td.none {
    color: #a5605e;
}

/* 筆記區 */
.deal-page .deal-memo-bar {
    min-height: 48px;
    padding: 0 4px;
    background: none;
    font-size: 17px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.deal-page .deal-memo-bar.closed {
    padding: 0 16px;
    border-radius: 14px;
    background: var(--bg);
    box-shadow: inset 0 0 0 2px var(--line);
}

.deal-content.with-memo {
    padding-bottom: 50vh;
    padding-bottom: 50dvh;
}

.deal-memo {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 2;
    height: 50vh;
    height: 50dvh;
    max-width: 480px;
    margin: 0 auto;
    padding: 4px 20px 20px;
    padding-bottom: calc(20px + env(safe-area-inset-bottom));
    border-radius: 24px 24px 0 0;
    background: var(--panel);
    box-shadow: 0 -12px 28px rgba(0, 0, 0, 0.45);
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.deal-memo.typing {
    padding-bottom: 14px;
}

.deal-memo textarea {
    flex: 1;
    width: 100%;
    min-height: 0;
    padding: 14px 16px;
    border: 0;
    border-radius: 16px;
    background: var(--bg);
    box-shadow: inset 0 0 0 2px var(--seat);
    color: inherit;
    font: inherit;
    font-size: 18px;
    line-height: 1.6;
    resize: none;
    outline: none;
    overscroll-behavior: contain;
}

.deal-memo textarea:focus {
    box-shadow: inset 0 0 0 2px var(--moon);
}

.deal-memo textarea::placeholder {
    color: #c99d97;
}

.deal-memo .deal-btn {
    width: 100%;
}

/* 主持人看誰還沒投 */
.deal-ballots {
    padding-top: 4px;
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    justify-items: center;
    gap: 12px 4px;
}

.deal-page .deal-ballots button {
    position: relative;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    font-size: 19px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
}

.deal-page .deal-ballots .waiting,
.deal-legend .waiting {
    background: none;
    box-shadow: inset 0 0 0 2px var(--line);
}

.deal-page .deal-ballots .empty {
    background: none;
    color: var(--muted);
    opacity: 0.6;
}

.deal-page .deal-ballots .viewed {
    background: var(--moon);
    color: var(--ink);
}

.deal-page .deal-ballots .dead,
.deal-legend .dead {
    background: #2a0709;
    box-shadow: inset 0 0 0 1px #74383a;
    color: #a5807b;
}

.deal-page .deal-ballots .dead {
    text-decoration: line-through 3px #ff6a60;
}

.deal-sheriff-row {
    min-height: 52px;
    padding: 0 6px 0 16px;
    border-radius: 14px;
    background: var(--panel);
    font-size: 18px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.deal-sheriff-row b {
    flex: 1;
}

.deal-sheriff-row b span {
    color: var(--moon);
}

.deal-sheriff-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    justify-items: center;
    gap: 10px;
}

.deal-page .deal-sheriff-grid button {
    position: relative;
    width: 54px;
    height: 54px;
    border-radius: 50%;
    background: var(--bg);
    font-size: 20px;
    font-weight: 700;
}

.deal-page .deal-sheriff-grid button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
}

.deal-page .deal-btn.strong {
    background: var(--panel);
    font-size: min(18px, 4.7vw);
    font-weight: 700;
}

.deal-pair {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 10px;
}

/* 看牌 */
.deal-page.looking {
    --bg: #170405;
}

.deal-content.look {
    -webkit-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
}

.deal-card-area {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
}

.deal-card {
    position: relative;
    width: 310px;
    max-width: 100%;
    height: 470px;
    height: clamp(280px, 100dvh - 350px, 470px);
    margin: 20px 0 0;
}

.deal-card-face,
.deal-card-back {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    border-radius: 24px;
}

/* 字故意調暗，旁邊的人比較難看到 */
.deal-card-face {
    padding: 0 24px 20px;
    background: #33100f;
    color: #d3b2ac80;
    font-size: 14px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 4px;
}

.deal-card-face h1 {
    font-size: 34px;
    line-height: 1.2;
    color: #ecd6d180;
}

.deal-card-back {
    background: #6b1b20;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 7%;
    overflow: hidden;
    transform-origin: 0 100%;
    transition: bottom 0.15s, top 0.15s, transform 0.15s;
}

.deal-card-back::before {
    content: "";
    position: absolute;
    top: 12px;
    right: 12px;
    bottom: 12px;
    left: 12px;
    border: 2px solid var(--line);
    border-radius: 16px;
}

.looking .deal-card-back {
    top: -24px;
    bottom: 160px;
    transform: rotate(-3deg);
}

.deal-moon {
    height: 28%;
}

.looking .deal-moon {
    height: 40%;
}

.deal-card-number {
    font-size: 20px;
    font-weight: 700;
    text-align: center;
}

.deal-card-number b {
    display: block;
    margin-bottom: 6px;
    font-size: 96px;
    line-height: 1;
    font-weight: 900;
}

.deal-page .deal-btn.hold {
    min-height: 84px;
    border-radius: 24px;
    font-size: 22px;
    touch-action: none;
    -webkit-user-select: none;
    user-select: none;
}

.looking .deal-btn.hold {
    background: #c9ac52;
    box-shadow: 0 0 0 6px #4c4527;
}

/* 選單、確認視窗、整頁畫面 */
.deal-overlay,
.deal-mask {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 2000;
    overflow-y: auto;
    overscroll-behavior: contain;
}

.deal-overlay {
    background: var(--outside);
}

.deal-mask {
    padding: 20px;
    background: rgba(0, 0, 0, 0.65);
    display: flex;
    align-items: center;
    justify-content: center;
}

.deal-mask.bottom {
    padding: 0;
    align-items: flex-end;
}

.deal-dialog {
    width: 100%;
    max-width: 330px;
    padding: 28px 20px 20px;
    border-radius: 24px;
    background: var(--panel);
    display: grid;
    gap: 10px;
    text-align: center;
}

.deal-dialog h2 {
    font-size: 24px;
}

.deal-dialog > div {
    margin-bottom: 12px;
}

.deal-sheet {
    width: 100%;
    max-width: 480px;
    border-radius: 24px 24px 0 0;
    background: var(--panel);
    display: grid;
}

.deal-sheet h2 {
    padding: 20px;
    font-size: 24px;
}

.deal-page .deal-sheet > button,
.deal-page .deal-sheet > a {
    min-height: 60px;
    padding: 0 20px;
    border-top: 1px solid var(--seat);
    background: none;
    color: inherit;
    font-size: 18px;
    text-decoration: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.deal-sheet-close {
    padding: 12px 20px 20px;
    padding-bottom: calc(20px + env(safe-area-inset-bottom));
    display: grid;
}

/* 比較矮的手機畫面 */
@media (max-height: 720px) {
    .deal-content.vote {
        --top: 8px;
        gap: 10px;
    }

    .deal-content.vote .deal-actions {
        padding-top: 10px;
        padding-bottom: calc(10px + env(safe-area-inset-bottom));
        gap: 8px;
    }

    .deal-page .deal-memo-bar.closed {
        min-height: 42px;
    }

    .deal-table.vote {
        max-width: 280px;
        --seat-size: 46px;
        --me-size: 54px;
    }

    .deal-table.vote.named {
        max-width: 310px;
        aspect-ratio: 310 / 325;
    }

    .deal-table.vote .deal-table-center b {
        font-size: 56px;
    }

    .deal-table.vote .deal-table-name {
        font-size: 17px;
    }

    .deal-table.vote .deal-table-name.long {
        font-size: 15px;
    }

    .deal-page .deal-abstain {
        min-height: 44px;
    }

    .deal-page .deal-ballots button,
    .deal-page .deal-sheriff-grid button {
        width: 46px;
        height: 46px;
    }

    .deal-content.waiting-page {
        padding-top: 14px;
        gap: 6px;
    }

    .deal-waiting-call b {
        font-size: 64px;
    }

    .deal-waiting-call strong {
        font-size: 28px;
    }

    .deal-waiting-call {
        margin-top: 0;
        font-size: 20px;
    }

    .deal-waiting ol {
        margin-top: 6px;
        gap: 8px;
    }

    .deal-page .deal-btn.show {
        min-height: 64px;
    }

    form.deal-content {
        padding-top: 14px;
        gap: 10px;
    }

    .deal-pin-input span {
        height: 56px;
    }

    .deal-title.seat {
        margin-top: 0;
    }

    .deal-table {
        max-width: 296px;
    }

    .deal-content.picker {
        gap: 14px;
    }

    .deal-content.picker section {
        gap: 8px;
    }

    .looking .deal-card-back {
        top: -12px;
    }

    .deal-content.look {
        padding-top: 16px;
        gap: 6px;
    }

    .deal-actions.still {
        gap: 6px;
        padding-top: 4px;
    }

    .deal-page .deal-btn.hold {
        min-height: 72px;
    }

    .deal-card {
        height: clamp(280px, 100dvh - 310px, 470px);
    }

    .deal-card-number b {
        font-size: 72px;
    }

    .reading .deal-role-list {
        gap: 4px 10px;
    }

    .deal-page .reading button.deal-role {
        min-height: 42px;
    }

    .deal-death {
        padding: 16px 20px;
        gap: 10px;
    }

    .deal-death-causes {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .deal-page .deal-death-causes button {
        font-size: 15px;
    }
}

/* 電腦上放在中間 */
@media (min-width: 600px) and (min-height: 600px) {
    .deal-mask.pad {
        align-items: center;
    }

    .deal-pad {
        margin-top: 0;
    }

    .deal-death {
        margin: auto;
    }
}

@media (max-width: 380px) {
    .deal-death-day {
        gap: 8px;
    }

    .deal-role {
        padding: 0 10px;
    }

    .deal-role b {
        width: 34px;
        font-size: 24px;
    }

    .deal-role-name {
        font-size: 16px;
    }

    .deal-page .reading button.deal-role {
        padding: 0 8px;
    }

    .reading .deal-role b {
        width: 30px;
        font-size: 20px;
    }

    .reading .deal-role.dead .deal-role-name > span:first-child {
        font-size: 14px;
    }

    .reading .deal-role-day {
        font-size: 12px;
    }

    .deal-title.seat + .deal-small {
        font-size: 13px;
    }

    .deal-table-center b {
        font-size: 60px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .deal-card-back {
        transition: none;
    }

    .deal-page .deal-table.seats.hint button {
        animation: none;
    }
}

/* 很矮的手機 */
@media (max-height: 600px) {
    .deal-table.vote.named {
        max-width: 280px;
        aspect-ratio: 1;
    }

    .deal-table.vote.named.many {
        --seat-size: 38px;
    }
}

/* 很窄的手機，留多一點位置給暱稱 */
@media (max-width: 374px) {
    .deal-page button.deal-role,
    .deal-page .reading button.deal-role {
        padding: 0 10px;
    }

    .deal-role b,
    .reading .deal-role b {
        width: 34px;
        font-size: 24px;
    }
}

/* 標題第二行的暱稱、贊助 */
.deal-dialog-name {
    display: block;
    font-family: var(--sans);
    font-size: 0.8em;
    font-weight: 700;
}

.deal-dialog-text {
    white-space: pre-line;
}

.deal-donate {
    display: block;
    color: inherit;
    text-align: center;
    text-decoration: none;
}

.deal-donate img {
    max-width: 200px;
    border-radius: 12px;
}

/* 角色介紹 */
.deal-intro-text .main::before {
    content: "▸ ";
}

.deal-intro-text .detail {
    padding-left: 1.2em;
    color: var(--muted);
}

.deal-intro-text .head {
    margin-top: 8px;
    font-weight: 700;
}

.deal-intro-text .example {
    padding-left: 1em;
    text-indent: -1em;
}

.deal-intro-text .example::before {
    content: "・";
}

/* 其他語言的字比較長：標題縮小才不會蓋到月亮，斷行盡量平均 */
:root:lang(en) .deal-hero h1 {
    font-size: 33px;
}

:root:lang(th) .deal-hero h1 {
    font-size: 26px;
    line-height: 1.4;
}

:root:lang(ko) .deal-hero h1 {
    font-size: 36px;
}

:root:lang(ko) .deal-page {
    word-break: keep-all;
}

:root:not(:lang(zh)) .deal-page h1,
:root:not(:lang(zh)) .deal-page h2,
:root:not(:lang(zh)) .deal-note,
:root:not(:lang(zh)) .deal-dialog-text {
    text-wrap: balance;
}

/* 英文和泰文的角色名稱最長，全部身份頁放小一點，還放不下就換行 */
:root:lang(en) .deal-role-name,
:root:lang(th) .deal-role-name {
    font-size: 16px;
    line-height: 1.2;
}

:root:lang(en) .reading .deal-role-name,
:root:lang(th) .reading .deal-role-name {
    font-size: 14px;
}

:root:lang(en) .deal-role-name > span:first-child,
:root:lang(th) .deal-role-name > span:first-child {
    white-space: normal;
    line-height: 1.15;
}
`,"",{version:3,sources:["webpack://./src/styles/deal.css"],names:[],mappings:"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",sourcesContent:[`/* 發牌流程：設定、主持人的 QR code、玩家入座與看牌 */

/* 基本樣式 */
*,
*::before,
*::after {
    box-sizing: border-box;
}

:root {
    --sans: "PingFang TC", "Noto Sans TC", "Noto Sans CJK TC", "Microsoft JhengHei", sans-serif;
}

:root:lang(zh-Hans) {
    --sans: "PingFang SC", "Noto Sans SC", "Noto Sans CJK SC", "Microsoft YaHei", sans-serif;
}

:root:lang(ja) {
    --sans: "Hiragino Sans", "Noto Sans JP", "Noto Sans CJK JP", "Yu Gothic UI", sans-serif;
}

:root:lang(ko) {
    --sans: "Apple SD Gothic Neo", "Noto Sans KR", "Noto Sans CJK KR", "Malgun Gothic", sans-serif;
}

:root:lang(en),
:root:lang(th) {
    --sans: system-ui, -apple-system, "Segoe UI", Roboto, "Noto Sans", "Noto Sans Thai", sans-serif;
}

body {
    margin: 0;
    -webkit-text-size-adjust: 100%;
    -webkit-tap-highlight-color: transparent;
}

h1,
h2,
p,
ol,
ul {
    margin: 0;
}

h1,
h2 {
    font-weight: 500;
    line-height: 1.2;
}

img,
svg {
    vertical-align: middle;
}

button:not(:disabled) {
    cursor: pointer;
}

label {
    display: inline-block;
}

textarea {
    resize: vertical;
}

table {
    border-collapse: collapse;
}

th {
    text-align: inherit;
}

small {
    font-size: 0.875em;
}

.deal-page {
    --bg: #3b0b0f;
    /* 電腦上，手機寬度以外的兩側 */
    --outside: #1f1b1c;
    --panel: #5a1a1e;
    --seat: #7d2d31;
    --line: #b87572;
    --text: #fdf3ef;
    --muted: #e6c8c2;
    --moon: #f4d77a;
    --ink: #231c06;
    --wolf: #d23435;
    --god: #3562cc;
    min-height: 100vh;
    min-height: 100dvh;
    background: var(--outside);
    color: var(--text);
    font-family: var(--sans);
    font-size: 16px;
    letter-spacing: 0;
    line-height: 1.45;
    touch-action: manipulation;
}

.deal-page h1,
.deal-page h2 {
    margin: 0;
}

.deal-page button {
    border: 0;
    padding: 0;
    color: inherit;
    font: inherit;
    letter-spacing: 0;
    box-shadow: none;
}

.deal-page button:focus-visible,
.deal-page a:focus-visible {
    outline: 3px solid #ffffff;
    outline-offset: 2px;
}

.deal-content {
    position: relative;
    width: 100%;
    max-width: 480px;
    min-height: 100vh;
    min-height: 100dvh;
    margin: 0 auto;
    padding: 28px 20px 0;
    background: var(--bg);
    display: flex;
    flex-direction: column;
    gap: 14px;
}

.deal-title,
.deal-dialog h2,
.deal-sheet h2,
.deal-hero h1,
.deal-card-face h1 {
    font-family: "WKAP Title", "Songti TC", serif;
    font-weight: 900;
}

.deal-title {
    font-size: 28px;
    line-height: 1.45;
}

.deal-title.seat {
    margin-top: 10px;
}

.deal-page .center {
    text-align: center;
}

.deal-note {
    color: var(--muted);
}

.deal-small {
    font-size: 14px;
    color: var(--muted);
}

.deal-title.seat + .deal-small {
    margin-top: -8px;
}

/* 主要按鈕固定在畫面底部，內容比較長時也按得到 */
.deal-actions {
    position: sticky;
    bottom: 0;
    z-index: 1;
    margin: auto -20px 0;
    padding: 14px 20px 20px;
    padding-bottom: calc(20px + env(safe-area-inset-bottom));
    display: grid;
    gap: 10px;
    background: linear-gradient(transparent, var(--bg) 14px);
}

/* 主持人頁不固定，否則小螢幕會蓋住房號 */
.deal-actions.two {
    position: static;
    grid-template-columns: 1fr 1fr;
}

.deal-actions .deal-pair .deal-btn {
    padding: 0 4px;
    min-height: 56px;
    font-size: min(18px, 4.7vw);
    white-space: nowrap;
}

.deal-actions .wide {
    grid-column: 1 / 3;
}

.deal-page .deal-btn {
    min-height: 56px;
    border-radius: 16px;
    background: var(--moon);
    color: var(--ink);
    font-size: 20px;
    font-weight: 700;
}

.deal-page .deal-btn.secondary,
.deal-page .deal-btn.dark {
    min-height: 48px;
    border-radius: 14px;
    background: var(--panel);
    color: var(--text);
    font-size: 16px;
    font-weight: 400;
}

.deal-page .deal-btn.dark {
    background: var(--bg);
}

.deal-page .deal-btn:disabled {
    background: #5c4a48;
    color: #d0bcb8;
}

.deal-page .deal-link {
    min-height: 44px;
    padding: 0 12px;
    background: none;
    color: var(--muted);
    text-decoration: underline;
    text-underline-offset: 4px;
    justify-self: center;
}

.deal-dot {
    flex: none;
    width: 22px;
    height: 22px;
    border-radius: 11px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: #ffffff;
    font-size: 13px;
    font-style: normal;
    font-weight: 700;
}

.deal-dot.wolves {
    background: var(--wolf);
}

.deal-dot.priesthood {
    background: var(--god);
}

.deal-dot.villagers {
    background: #75605c;
}

/* 首頁 */
.deal-content.home {
    gap: 12px;
    padding-top: 0;
}

.deal-hero {
    position: relative;
    height: 210px;
    margin: 0 -20px 8px;
    padding: 40px 20px 0;
    overflow: hidden;
}

.deal-hero svg {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
}

.deal-hero h1,
.deal-hero div {
    position: relative;
}

.deal-hero h1 {
    font-size: 48px;
    line-height: 1.1;
}

.deal-hero div {
    margin-top: 6px;
}

.deal-players {
    display: flex;
    align-items: center;
    gap: 14px;
}

.deal-players b,
.deal-page .deal-subtitle {
    flex: 1;
    font-size: 18px;
    font-weight: 700;
}

.deal-page .deal-subtitle {
    flex: none;
    margin-top: 4px;
}

.deal-players span {
    width: 40px;
    font-size: 28px;
    font-weight: 700;
    text-align: center;
}

.deal-players button,
.deal-pick-row button,
.deal-page .deal-back,
.deal-page .deal-menu-btn {
    flex: none;
    width: 44px;
    height: 44px;
    border-radius: 22px;
    background: var(--panel);
    font-size: 24px;
    line-height: 1;
}

.deal-players button:disabled,
.deal-pick-row button:disabled {
    opacity: 0.4;
}

.deal-page .deal-menu-btn {
    position: absolute;
    top: 8px;
    right: max(8px, calc(50% - 232px));
    display: flex;
    align-items: center;
    justify-content: center;
}

.deal-page .deal-preset {
    padding: 10px 16px;
    border-radius: 16px;
    background: var(--panel);
    display: flex;
    align-items: center;
    gap: 12px;
    text-align: left;
}

.deal-page .deal-preset[aria-pressed="true"] {
    background: #74262a;
    box-shadow: inset 0 0 0 2px var(--moon);
}

.deal-preset-text {
    flex: 1;
    display: grid;
    gap: 2px;
    font-size: 14px;
    line-height: 24px;
}

.deal-preset-text b {
    font-size: 18px;
}

.deal-preset-text > span {
    display: flex;
    align-items: flex-start;
    gap: 8px;
}

.deal-check {
    flex: none;
    fill: none;
    stroke: var(--muted);
    stroke-width: 2;
}

.deal-check path {
    display: none;
    stroke: var(--ink);
    stroke-width: 2.6;
}

[aria-pressed="true"] > .deal-check circle {
    fill: var(--moon);
    stroke: var(--moon);
}

[aria-pressed="true"] > .deal-check path {
    display: block;
}

/* 自己挑角色 */
.deal-bar {
    display: flex;
    align-items: center;
    gap: 12px;
}

.deal-overlay .deal-bar {
    margin-top: -8px;
}

.deal-bar .deal-title {
    flex: 1;
    font-size: 26px;
}

.deal-bar .deal-link {
    padding: 0;
    color: var(--text);
}

.deal-content.picker {
    gap: 22px;
}

.deal-content.picker section {
    display: grid;
    gap: 12px;
}

.deal-content.picker h2 {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 18px;
    font-weight: 700;
}

.deal-content.picker small {
    margin-left: -8px;
    font-size: 16px;
    font-weight: 400;
    color: var(--muted);
}

.deal-picks {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
}

.deal-picks.two {
    grid-template-columns: repeat(2, minmax(0, 1fr));
}

.deal-page .deal-picks button {
    min-height: 48px;
    border-radius: 14px;
    background: none;
    box-shadow: inset 0 0 0 2px #a06360;
    color: var(--muted);
    font-size: 18px;
    font-weight: 700;
}

.deal-page .deal-picks button:disabled {
    opacity: 0.45;
}

.deal-page .deal-picks button[aria-pressed="true"] {
    box-shadow: none;
    color: #ffffff;
}

.deal-page .deal-picks .wolves[aria-pressed="true"] {
    background: var(--wolf);
}

.deal-page .deal-picks .priesthood[aria-pressed="true"] {
    background: var(--god);
}

.deal-pick-row {
    min-height: 56px;
    padding: 6px 8px 6px 16px;
    border-radius: 14px;
    background: var(--panel);
    display: flex;
    align-items: center;
}

.deal-pick-row b {
    flex: 1;
    font-size: 18px;
}

.deal-pick-row button {
    background: var(--seat);
}

.deal-pick-row.wolves {
    background: var(--wolf);
    color: #ffffff;
}

.deal-pick-row.wolves button {
    background: #8f1d20;
}

.deal-pick-row.villagers {
    background: #ffffff;
    color: #3a3a3a;
}

.deal-pick-row .deal-small {
    padding-right: 8px;
}

.deal-pick-row.villagers .deal-small {
    color: #5c5c5c;
}

.deal-pick-num {
    width: 48px;
    font-size: 22px;
    font-weight: 700;
    text-align: center;
}

.deal-sum {
    font-size: 18px;
    font-weight: 700;
    text-align: center;
}

.deal-warn {
    color: var(--moon);
    text-align: center;
}

/* 主持人：記錄出局 */
.deal-page button.deal-role {
    padding: 0 14px 0 16px;
    background: var(--panel);
    text-align: left;
}

.deal-page button.deal-role.dead {
    background: #2a0709;
    box-shadow: inset 0 0 0 1px #74383a;
}

.deal-role.dead b {
    color: #a5807b;
}

.deal-role.dead .deal-role-name > span:first-child {
    padding: 0;
    border: 0;
    font-size: 17px;
    color: #c9a7a2;
    text-decoration: line-through;
}

.deal-role-name > span:first-child {
    display: inline-block;
    vertical-align: top;
    line-height: 1.25;
}

.deal-role-player {
    display: block;
    margin-top: 3px;
    overflow: hidden;
    text-overflow: ellipsis;
    font-size: 15px;
    font-weight: 400;
    line-height: 1.3;
}

.deal-role-player.long {
    font-size: 13px;
}

.deal-role.dead .deal-role-player {
    margin-top: 0;
    color: #c9a7a2;
}

.deal-role-death {
    display: block;
    font-size: 14px;
    font-weight: 400;
    line-height: 1.35;
    color: var(--moon);
    white-space: normal;
}

.deal-role-death span {
    display: inline-block;
}

.deal-alive {
    font-size: 18px;
}

.deal-death {
    width: 100%;
    max-width: 366px;
    margin-top: auto;
    padding: 24px 20px 20px;
    border-radius: 24px;
    background: var(--panel);
    display: grid;
    gap: 14px;
    outline: none;
}

.deal-death h2 {
    font-family: "WKAP Title", "Songti TC", serif;
    font-size: 26px;
    font-weight: 900;
    text-align: center;
}

.deal-death > b,
.deal-death-day b {
    font-size: 18px;
}

.deal-death-day {
    display: flex;
    align-items: center;
    gap: 14px;
}

.deal-death-day b {
    flex: 1;
    white-space: nowrap;
}

.deal-death-day span {
    min-width: 32px;
    text-align: center;
    font-size: 28px;
    font-weight: 900;
    line-height: 1;
    color: var(--moon);
}

.deal-page .deal-death-day button {
    width: 48px;
    height: 48px;
    border-radius: 24px;
    background: var(--seat);
    font-size: 24px;
    line-height: 1;
}

.deal-page .deal-death-day button:disabled {
    opacity: 0.4;
}

.deal-death-causes {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 10px;
}

.deal-page .deal-death-causes button {
    min-height: 48px;
    border-radius: 14px;
    background: var(--bg);
    font-size: 17px;
    font-weight: 700;
}

.deal-page .deal-death-causes button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
}

.deal-death-more {
    margin-top: -4px;
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 10px;
}

/* 主持人：全部身份，最底下可以展開讀稿 */
.deal-content.host-roles {
    padding-top: 24px;
}

.deal-top {
    position: relative;
}

.deal-page .deal-top button {
    position: absolute;
    top: 50%;
    left: -10px;
    width: 48px;
    height: 48px;
    margin-top: -24px;
    padding-left: 10px;
    background: none;
    display: flex;
    align-items: center;
}

.deal-top path {
    fill: none;
    stroke: currentColor;
    stroke-width: 2.6;
    stroke-linecap: round;
    stroke-linejoin: round;
}

.deal-host-list {
    display: grid;
    gap: 14px;
}

.deal-role-day {
    display: none;
}

.deal-page .deal-fold {
    position: sticky;
    bottom: 0;
    z-index: 1;
    flex: none;
    margin: auto -20px 0;
    min-height: 64px;
    padding: 0 20px;
    padding-bottom: env(safe-area-inset-bottom);
    background: var(--seat);
    font-size: 18px;
    font-weight: 700;
    text-align: left;
    display: flex;
    align-items: center;
    gap: 12px;
}

.deal-page .deal-fold:focus-visible {
    outline-offset: -4px;
}

.deal-fold path {
    fill: var(--moon);
}

.deal-fold span {
    flex: 1;
}

.deal-fold small {
    font-size: 14px;
    font-weight: 400;
    color: var(--muted);
}

/* 讀稿展開：名單縮小，讓號碼盡量一次看完 */
.deal-content.host-roles.reading {
    height: 100vh;
    height: 100dvh;
    min-height: 0;
    padding-top: 8px;
    gap: 6px;
}

.reading .deal-title {
    font-size: 22px;
    line-height: 40px;
}

.reading .deal-host-list {
    flex: none;
    max-height: calc(50vh - 54px);
    max-height: calc(50dvh - 54px);
    margin: 0 -20px;
    padding: 2px 20px 4px;
    overflow-y: auto;
    overscroll-behavior: contain;
}

.reading .deal-note,
.reading [role="status"],
.reading .deal-role-death {
    display: none;
}

.reading .deal-role-list {
    gap: 6px 10px;
}

.deal-page .reading button.deal-role {
    min-height: 48px;
    padding: 0 12px 0 14px;
    border-radius: 12px;
}

.reading .deal-role b {
    width: 38px;
    font-size: 24px;
}

.reading .deal-role-name .wolves,
.reading .deal-role-name .priesthood {
    padding-bottom: 0;
}

.reading .deal-role.dead .deal-role-name > span:first-child {
    font-size: 15px;
}

.reading .deal-role-name {
    font-size: 17px;
    line-height: 1.25;
}

.reading .deal-role-player {
    margin-top: 0;
    font-size: 13px;
    line-height: 1.25;
}

.reading .deal-role-day {
    display: block;
    font-size: 14px;
    color: var(--moon);
}

.deal-reader {
    flex: 1;
    min-height: 0;
    margin: 0 -20px -6px;
    padding: 12px 12px 0;
    border-radius: 20px 20px 0 0;
    background: var(--panel);
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.deal-reader-scroll {
    flex: 1;
    min-height: 0;
    padding-bottom: 14px;
    overflow-y: auto;
    overscroll-behavior: contain;
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.deal-tabs.three {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 8px;
}

.deal-page .deal-reader .deal-tabs button[aria-pressed="false"] {
    background: var(--bg);
}

.deal-script {
    padding: 14px 16px 16px;
    border-radius: 16px;
    background: var(--bg);
    display: grid;
    gap: 8px;
}

.deal-script-head > div {
    text-align: right;
}

.deal-script-say span {
    display: inline-block;
}

.deal-script-head s {
    text-decoration: line-through 2px #ff6a60;
}

.deal-script-head {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
    font-size: 15px;
    color: var(--moon);
}

.deal-script-head h2 {
    font-size: 15px;
    font-weight: 700;
    white-space: nowrap;
}

.deal-script-say {
    font-size: 22px;
    font-weight: 700;
    line-height: 1.5;
}

.deal-script-tip {
    font-size: 15px;
    color: var(--muted);
}

/* 角色介紹 */
.deal-tabs {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
}

.deal-page .deal-tabs button {
    min-height: 44px;
    border-radius: 14px;
    background: var(--panel);
}

.deal-page .deal-tabs button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
    font-weight: 700;
}

.deal-intro {
    padding: 14px 16px 16px;
    border-radius: 16px;
    background: var(--panel);
}

.deal-intro:last-child {
    margin-bottom: 24px;
}

.deal-intro-head {
    margin-bottom: 8px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.deal-intro h2 {
    flex: 1;
    font-size: 20px;
    font-weight: 700;
}

.deal-intro-text {
    font-size: 15px;
    line-height: 1.6;
}

.deal-intro-text p {
    margin: 0;
    font-size: 14px;
    font-weight: 400 !important;
    color: var(--muted);
}

/* 主持人的 QR code */
.deal-qrcode {
    align-self: center;
    max-width: 100%;
    padding: 16px;
    border-radius: 24px;
    background: #ffffff;
}

.deal-qrcode canvas {
    display: block;
    width: 214px;
    max-width: 100%;
    margin: 0 auto;
}

.deal-pin-block {
    display: grid;
    gap: 4px;
    text-align: center;
    color: var(--muted);
}

.deal-pin {
    padding-left: 10px;
    font-size: 76px;
    line-height: 1;
    font-weight: 900;
    letter-spacing: 10px;
    color: var(--moon);
}

/* 座位登記 */
.deal-seats {
    display: grid;
    gap: 10px;
}

.deal-seats-head {
    min-height: 24px;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.deal-seats-head b {
    font-size: 18px;
}

.deal-page .deal-seats-head .deal-link {
    padding: 0;
}

.deal-seat-grid {
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    gap: 6px 4px;
}

.deal-seat-grid > div {
    display: grid;
    justify-items: center;
    gap: 2px;
}

.deal-seat-grid span {
    height: 15px;
    font-size: 11px;
    line-height: 15px;
    white-space: nowrap;
}

.deal-seat-grid .length-5 {
    font-size: 10px;
}

.deal-seat-grid .length-6 {
    font-size: 8.5px;
}

.deal-page .deal-seat-grid button {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    font-size: 18px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
}

.deal-page .deal-seat-grid .empty,
.deal-legend .empty {
    box-shadow: inset 0 0 0 2px #a06360;
    background: none;
    color: var(--muted);
}

.deal-page .deal-seat-grid .seated,
.deal-legend .seated {
    background: var(--seat);
}

.deal-page .deal-seat-grid .viewed,
.deal-legend .viewed {
    background: var(--moon);
    color: var(--ink);
}

.deal-legend {
    display: flex;
    justify-content: center;
    gap: 20px;
    font-size: 14px;
    color: var(--muted);
}

.deal-legend span {
    display: flex;
    align-items: center;
    gap: 6px;
}

.deal-legend i {
    width: 14px;
    height: 14px;
    border-radius: 7px;
}

.deal-legend .taken {
    background: #4c1418;
    box-shadow: inset 0 0 0 1px #a5807b;
}

/* 全部身份 */
.deal-role-list {
    display: grid;
    grid-auto-flow: column;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px 10px;
}

.deal-role {
    min-height: 72px;
    padding: 0 14px 0 16px;
    border-radius: 16px;
    background: var(--panel);
    display: flex;
    align-items: center;
    white-space: nowrap;
}

.deal-role b {
    width: 42px;
    font-size: 28px;
    font-weight: 900;
    color: var(--moon);
}

.deal-role-name {
    flex: 1;
    min-width: 0;
    font-size: 19px;
    font-weight: 700;
}

.deal-role-name .wolves,
.deal-role-name .priesthood {
    padding-bottom: 2px;
    border-bottom: 3px solid #ff6a60;
}

.deal-role-name .priesthood {
    border-color: #7aa2ff;
}

/* 玩家入座 */
.deal-actions.join {
    position: static;
    grid-template-columns: minmax(0, 1fr);
    gap: 12px;
}

.deal-name-input {
    min-height: 56px;
    padding: 0 16px;
    border-radius: 16px;
    background: var(--panel);
    box-shadow: inset 0 0 0 2px var(--line);
    display: flex;
    align-items: center;
    gap: 14px;
    color: var(--muted);
}

.deal-name-input.filled,
.deal-name-input:focus-within {
    box-shadow: inset 0 0 0 2px var(--moon);
}

.deal-name-input span,
.deal-name-input small {
    flex: none;
}

.deal-name-input input {
    flex: 1;
    min-width: 0;
    height: 56px;
    padding: 0;
    border: 0;
    outline: 0;
    background: none;
    font: inherit;
    font-size: 20px;
    font-weight: 700;
    color: var(--text);
}

.deal-name-input input::placeholder {
    font-size: 18px;
    font-weight: 400;
    color: #c9a7a2;
    opacity: 1;
}

.deal-name-input small {
    font-size: 14px;
}

.deal-pin-input {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
}

.deal-page button.deal-pin-input {
    background: none;
}

.deal-pin-input span {
    height: 68px;
    border-radius: 16px;
    background: var(--panel);
    box-shadow: inset 0 0 0 2px var(--line);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 36px;
    font-weight: 700;
}

/* 輸入房號的小視窗，靠近螢幕下方才好按 */
.deal-mask.pad {
    padding: 12px;
    padding-bottom: calc(12px + env(safe-area-inset-bottom));
    align-items: flex-end;
}

.deal-pad {
    width: 100%;
    max-width: 366px;
    margin-top: auto;
    padding: 26px 20px 16px;
    border-radius: 24px;
    background: var(--panel);
    text-align: center;
    outline: none;
}

.deal-pad h2 {
    font-family: "WKAP Title", "Songti TC", serif;
    font-size: 28px;
    font-weight: 900;
}

.deal-pad-text {
    margin: 8px 0 18px;
    color: var(--muted);
}

.deal-pad-text.warn {
    color: var(--moon);
}

.deal-pad .deal-pin-input {
    margin-bottom: 18px;
}

.deal-pad .deal-pin-input span {
    background: var(--bg);
}

.deal-pad .deal-pin-input .next {
    box-shadow: inset 0 0 0 3px var(--moon);
}

.deal-pad-keys {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 10px;
}

.deal-page .deal-pad-keys button {
    min-height: 60px;
    border-radius: 16px;
    background: var(--seat);
    font-size: 28px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    user-select: none;
    -webkit-user-select: none;
}

.deal-page .deal-pad-keys button:active {
    background: var(--line);
}

.deal-page .deal-pad-keys .plain {
    background: none;
    font-size: 18px;
}

.deal-table {
    position: relative;
    width: 100%;
    max-width: 322px;
    aspect-ratio: 1;
    margin: 0 auto;
}

.deal-table-center {
    position: absolute;
    top: 20%;
    right: 20%;
    bottom: 20%;
    left: 20%;
    border-radius: 50%;
    background: var(--panel);
    color: var(--muted);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
}

.deal-table-center b {
    font-size: 76px;
    line-height: 1;
    font-weight: 900;
    color: var(--moon);
}

.deal-page .deal-table button {
    position: absolute;
    width: 46px;
    height: 46px;
    margin: -23px 0 0 -23px;
    border-radius: 23px;
    background: var(--seat);
    font-size: 19px;
    font-weight: 700;
}

.deal-page .deal-table .taken,
.deal-page .deal-table button:disabled {
    background: #4c1418;
    color: #a5807b;
}

.deal-page .deal-table button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
}

/* 選座位：有厚度，看得出來可以按 */
.deal-page .deal-table.seats button {
    --glow: 0 0 0 0 transparent;
    background: #8f383c;
    box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.28), 0 4px 0 #4f1f21, 0 8px 9px rgba(0, 0, 0, 0.45), var(--glow);
}

.deal-page .deal-table.seats button:active {
    transform: translateY(3px);
}

.deal-page .deal-table.seats .taken,
.deal-page .deal-table.seats button:disabled {
    background: #4c1418;
    box-shadow: none;
}

.deal-page .deal-table.seats button[aria-pressed="true"] {
    background: var(--moon);
    box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.5), 0 4px 0 #867643, 0 8px 9px rgba(0, 0, 0, 0.45);
    transform: scale(1.18);
}

.deal-table.seats .deal-table-center strong {
    font-size: min(22px, 5.6vw);
    line-height: 1.35;
    white-space: pre-line;
    text-align: center;
    color: var(--moon);
}

/* 沒選就按入座：閃兩下，之後亮著等他選 */
.deal-page .deal-table.seats.hint button:not(.taken):not(:disabled) {
    --glow: 0 0 0 4px var(--moon), 0 0 20px 6px rgba(244, 215, 122, 0.7);
    animation: seat-hint 0.45s ease-in-out 2;
}

@keyframes seat-hint {
    50% {
        box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.28), 0 4px 0 #4f1f21, 0 8px 9px rgba(0, 0, 0, 0.45), 0 0 0 0 transparent;
    }
}

/* 投票 */
.deal-content.vote {
    --top: 28px;
    padding-top: var(--top);
    gap: 16px;
}

/* 往下滑的時候，標題和每一天固定在頂端 */
.deal-vote-top {
    position: sticky;
    top: 0;
    z-index: 2;
    margin: calc(var(--top) * -1) -20px 0;
    padding: var(--top) 20px 8px;
    background: linear-gradient(var(--bg) calc(100% - 8px), transparent);
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 14px;
}

.deal-rounds {
    flex: none;
    margin: 0 -20px;
    padding: 3px 20px;
    display: flex;
    gap: 8px;
    overflow-x: auto;
    scrollbar-width: none;
}

.deal-rounds::-webkit-scrollbar {
    display: none;
}

.deal-round-day {
    flex: 1 0 auto;
    border-radius: 14px;
    background: var(--panel);
    display: flex;
}

/* 平票接在同一天後面，框起來才看得出是一組 */
.deal-round-day.grouped {
    flex-grow: 0;
    box-shadow: 0 0 0 2px var(--line);
}

.deal-page .deal-rounds button {
    flex: 1 0 auto;
    min-height: 48px;
    min-width: 60px;
    padding: 0 11px;
    border-radius: 14px;
    background: var(--panel);
    font-size: 17px;
    font-weight: 700;
    white-space: nowrap;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
}

.deal-page .deal-rounds button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
}

.deal-table.vote {
    --seat-size: 50px;
    --me-size: 64px;
    max-width: 342px;
}

/* 有暱稱時上下拉開一點，圓圈底下才放得下 */
.deal-table.vote.named {
    aspect-ratio: 342 / 410;
}

.deal-table.vote .deal-table-center {
    top: 50%;
    right: auto;
    bottom: auto;
    left: 50%;
    width: 52%;
    aspect-ratio: 1;
    transform: translate(-50%, -50%);
}

/* 上下兩行一樣高，數字才會在正中央 */
.deal-table.vote .deal-table-center span {
    height: 23px;
    line-height: 23px;
}

.deal-table.vote .deal-table-name {
    font-size: 20px;
    font-weight: 700;
    color: var(--text);
    white-space: nowrap;
}

.deal-table.vote .deal-table-name.long {
    font-size: 17px;
}

/* 實際是 8px。有些瀏覽器會限制最小字級，所以用 16px 再縮一半 */
.deal-seat-name {
    position: absolute;
    top: calc(100% + 2px);
    left: 50%;
    font-size: 16px;
    font-weight: 400;
    line-height: 1.2;
    white-space: nowrap;
    color: var(--text);
    transform: translateX(-50%) scale(0.5);
    transform-origin: top center;
    /* 人多又寫得長時，不要被旁邊的圓圈擋住 */
    z-index: 1;
}

.deal-page .deal-table.vote button[aria-pressed="true"] .deal-seat-name {
    font-weight: 700;
    color: var(--moon);
}

.deal-page .deal-table.vote button {
    width: var(--seat-size);
    height: var(--seat-size);
    margin: calc(var(--seat-size) / -2) 0 0 calc(var(--seat-size) / -2);
    border-radius: 50%;
    background: var(--seat);
    color: var(--text);
    font-size: 21px;
}

.deal-page .deal-table.vote button.me {
    width: var(--me-size);
    height: var(--me-size);
    margin: calc(var(--me-size) / -2) 0 0 calc(var(--me-size) / -2);
    background: var(--text);
    color: var(--panel);
    font-size: 28px;
    font-weight: 900;
}

.deal-page .deal-table.vote button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
}

.deal-page .deal-table.vote button:disabled:not([aria-pressed="true"]) {
    opacity: 0.45;
}

.deal-vote-me {
    margin-top: -6px;
    font-size: 18px;
    font-weight: 700;
    line-height: 1.2;
    text-align: center;
}

.deal-page .deal-abstain {
    flex: none;
    align-self: center;
    width: 150px;
    min-height: 52px;
    margin-top: -2px;
    border-radius: 26px;
    background: var(--panel);
    font-size: 18px;
    font-weight: 700;
}

.deal-page .deal-abstain:disabled {
    opacity: 0.45;
}

.deal-page .deal-abstain[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
    opacity: 1;
}

.deal-lock-warn {
    font-size: 19px;
    color: var(--moon);
}

/* 等主持人喊 3、2、1 */
.deal-waiting {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
}

.deal-waiting-lock {
    padding: 8px 18px;
    border-radius: 22px;
    background: var(--panel);
    font-size: 17px;
    font-weight: 700;
    display: flex;
    align-items: center;
    gap: 8px;
}

.deal-waiting-links {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
}

.deal-waiting-links .deal-link {
    font-size: 15px;
}

.deal-page .deal-link.peek {
    touch-action: none;
    user-select: none;
    -webkit-user-select: none;
}

.deal-waiting-call {
    margin-top: 6%;
    font-size: 24px;
    font-weight: 700;
}

.deal-waiting-call b {
    display: block;
    padding-left: 14px;
    font-size: 92px;
    line-height: 1.15;
    font-weight: 900;
    letter-spacing: 14px;
    color: var(--line);
}

.deal-waiting-call strong {
    display: block;
    padding-left: 6px;
    font-size: 40px;
    line-height: 1.2;
    font-weight: 900;
    letter-spacing: 6px;
    color: var(--line);
}

.deal-waiting.ready .deal-waiting-call b,
.deal-waiting.ready .deal-waiting-call strong {
    color: var(--moon);
}

.deal-waiting ol {
    margin: 22px 0 0;
    padding: 0;
    list-style: none;
    counter-reset: step;
    font-size: min(20px, 5.4vw);
    font-weight: 700;
    text-align: left;
    display: grid;
    gap: 14px;
}

.deal-waiting li {
    counter-increment: step;
    display: flex;
    align-items: center;
    gap: 12px;
}

.deal-waiting li::before {
    content: counter(step);
    flex: none;
    width: 32px;
    height: 32px;
    border-radius: 50%;
    background: var(--panel);
    color: var(--moon);
    font-size: 17px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.deal-waiting-status,
.deal-open-result [role="status"] span {
    white-space: pre-line;
}

.deal-waiting-status {
    font-size: 17px;
    font-weight: 700;
    text-align: center;
}

.deal-waiting-dots {
    margin-bottom: 4px;
    display: grid;
    grid-template-columns: repeat(6, 34px);
    justify-content: center;
    gap: 8px 14px;
}

.deal-waiting-dots.many {
    grid-template-columns: repeat(8, 30px);
    gap: 8px;
}

.deal-waiting-dots span {
    aspect-ratio: 1;
    border-radius: 50%;
    background: var(--moon);
    color: var(--ink);
    font-size: 15px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
}

.deal-waiting-dots .waiting {
    background: none;
    box-shadow: inset 0 0 0 2px var(--line);
    color: var(--text);
}

.deal-waiting-dots .dead {
    background: #2a0709;
    color: #a5807b;
    text-decoration: line-through 2px #ff6a60;
}

/* 還是同一場嗎 */
.deal-same-game {
    margin-top: 14px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
}

.deal-same-game > div {
    padding: 12px 0 14px;
    border-radius: 16px;
    background: var(--bg);
    display: grid;
    gap: 4px;
}

.deal-same-game span {
    font-size: 15px;
    color: var(--muted);
}

.deal-same-game b {
    font-size: 40px;
    line-height: 1;
    font-weight: 900;
    color: var(--moon);
}

.deal-same-game small {
    font-size: 20px;
    font-weight: 700;
}

.deal-page .deal-btn.show.strong {
    font-size: 24px;
}

.deal-page .deal-btn.show {
    min-height: 84px;
    border-radius: 24px;
    font-size: 24px;
}

.deal-overlay.show {
    padding: 32px 20px 20px;
    padding-bottom: calc(20px + env(safe-area-inset-bottom));
    background: var(--moon);
    color: var(--ink);
    font-size: 26px;
    font-weight: 700;
    text-align: center;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: center;
    overflow: hidden;
}

.deal-overlay.show b {
    font-size: min(480px, 122vw, 60vh);
    line-height: 1;
    font-weight: 900;
}

.deal-overlay.show b.small {
    font-size: min(480px, 78vw, 60vh);
    letter-spacing: -0.04em;
}

.deal-overlay.show b.word {
    font-size: min(420px, 84vw, 56vh);
}

.deal-page .deal-overlay.show button {
    width: 100%;
    max-width: 440px;
    background: var(--ink);
    color: var(--moon);
}

.deal-open-result {
    display: grid;
    gap: 8px;
    font-size: 16px;
    color: var(--muted);
    text-align: center;
}

.deal-open-result .deal-btn {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
}

.deal-page .deal-open-result .deal-btn:disabled {
    background: #2a0709;
    box-shadow: inset 0 0 0 1px #74383a;
    color: #a5807b;
}

/* 投票結果 */
.deal-result {
    padding: 14px 16px 4px;
    border-radius: 16px;
    background: var(--panel);
}

.deal-content.vote > .deal-result:last-child {
    margin-bottom: 20px;
}

.deal-result-head {
    padding-bottom: 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
}

.deal-result h2 {
    font-size: 20px;
    font-weight: 700;
}

.deal-result-row {
    padding: 12px 0;
    border-top: 1px solid var(--seat);
    display: flex;
    gap: 10px;
}

.deal-result-row > div {
    flex: none;
    width: 54px;
}

.deal-result-target {
    font-weight: 700;
    white-space: nowrap;
}

.deal-result-target b {
    font-size: 26px;
    font-weight: 900;
    line-height: 1.1;
    color: var(--moon);
}

.deal-result-target.none {
    font-size: 17px;
    color: var(--muted);
}

.deal-result ul {
    flex: 1;
    margin: 0;
    padding: 0;
    list-style: none;
    display: flex;
    flex-wrap: wrap;
    align-content: center;
    gap: 5px;
}

.deal-result li {
    position: relative;
    min-width: 36px;
    height: 36px;
    padding: 0 4px;
    border-radius: 18px;
    background: var(--bg);
    font-size: 18px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
}

.deal-result-target b.sheriff {
    position: relative;
    display: inline-block;
    margin-right: 8px;
}

/* 圖像／文字 */
.deal-page .deal-switch {
    flex: none;
    min-height: 44px;
    margin: -8px 0;
    background: none;
    font-size: 15px;
    color: #c99d97;
    display: flex;
    align-items: center;
    gap: 7px;
}

.deal-switch .on {
    font-weight: 700;
    color: var(--text);
}

.deal-switch i {
    width: 46px;
    height: 26px;
    border-radius: 13px;
    background: #2a0709;
    box-shadow: inset 0 0 0 1px var(--line);
}

.deal-switch i::before {
    content: "";
    display: block;
    width: 20px;
    height: 20px;
    margin: 3px;
    border-radius: 50%;
    background: var(--moon);
    transition: transform 0.15s;
}

.deal-switch i.right::before {
    transform: translateX(20px);
}

.deal-graph {
    display: block;
    width: calc(100% + 32px);
    margin: 0 -16px 8px;
    -webkit-user-select: none;
    user-select: none;
}

.deal-graph .line {
    pointer-events: none;
}

.deal-graph [role="button"] {
    cursor: pointer;
    outline: none;
}

.deal-graph [role="button"]:focus-visible .node {
    stroke: #ffffff;
    stroke-width: 3;
}

.deal-graph text {
    fill: var(--text);
    font-weight: 700;
    text-anchor: middle;
}

.deal-graph text.small {
    font-weight: 400;
}

.deal-graph .number.voted {
    fill: var(--ink);
}

.deal-graph .number.dead {
    fill: #a5807b;
}

.deal-graph .node.none {
    fill: var(--bg);
}

.deal-graph .node.dead {
    fill: #2a0709;
}

.deal-graph .node.waiting {
    fill: var(--panel);
    stroke: var(--line);
    stroke-width: 2;
}

.deal-graph .strike {
    stroke: #ff6a60;
    stroke-width: 2.6;
    stroke-linecap: round;
}

.deal-graph .medal {
    stroke: var(--panel);
    stroke-width: 2;
}

/* 警長的金色星星 */
.deal-star {
    --star-size: 18px;
    flex: none;
    width: var(--star-size);
    height: var(--star-size);
    border-radius: 50%;
    background: linear-gradient(145deg, #fffbe0, #ffe27a 22%, #e9ae2c 48%, #fff0a8 62%, #c98a1a 82%, #8f5a0c);
    box-shadow: inset 0 0 0 1px rgba(255, 248, 205, 0.75);
    color: #4a2a00;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.deal-star svg {
    width: 68%;
    height: 68%;
}

.deal-star.corner {
    position: absolute;
    right: -4px;
    bottom: -4px;
    box-shadow: inset 0 0 0 1px rgba(255, 248, 205, 0.75), 0 0 0 2px var(--bg);
}

.deal-result .deal-star.corner {
    --star-size: 15px;
    box-shadow: inset 0 0 0 1px rgba(255, 248, 205, 0.75), 0 0 0 2px var(--panel);
}

.deal-result-target .deal-star.corner {
    right: -9px;
    bottom: 0;
}

.deal-table .me .deal-star.corner,
.deal-ballots .deal-star.corner,
.deal-sheriff-row .deal-star {
    --star-size: 21px;
}

/* 投票歷程 */
.deal-result.deal-history {
    padding: 14px 12px 12px;
}

.deal-history .deal-result-head {
    padding: 0 4px;
}

.deal-history-scroll {
    margin-top: 4px;
    overflow-x: auto;
    scrollbar-width: none;
}

.deal-history-scroll::-webkit-scrollbar {
    display: none;
}

.deal-history table {
    width: 100%;
    table-layout: fixed;
    border-collapse: separate;
    border-spacing: 0;
    text-align: center;
}

.deal-history table.wide {
    width: max-content;
}

.deal-history th,
.deal-history td {
    --row: var(--panel);
    height: 38px;
    padding: 0;
    background: var(--row);
    font-size: 15px;
    vertical-align: middle;
}

.deal-history thead th {
    font-weight: 700;
    white-space: nowrap;
    color: var(--muted);
}

.deal-history tr > :first-child {
    position: sticky;
    left: 0;
    z-index: 1;
    width: 52px;
}

.deal-history .wide thead th:not(:first-child) {
    width: 60px;
}

.deal-history tbody tr:nth-child(odd) > * {
    --row: #4a1418;
}

.deal-history tbody tr.me > * {
    --row: var(--seat);
}

.deal-history tr > :first-child {
    border-radius: 8px 0 0 8px;
}

.deal-history tr > :last-child {
    border-radius: 0 8px 8px 0;
}

.deal-history th span:not(.deal-star) {
    position: relative;
    width: 30px;
    height: 30px;
    border-radius: 50%;
    font-size: 17px;
    font-weight: 700;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.deal-history .me th > span {
    background: var(--text);
    color: var(--panel);
}

.deal-history .deal-star.corner {
    --star-size: 13px;
}

.deal-history td {
    color: var(--muted);
}

.deal-history td.vote {
    font-size: 19px;
    font-weight: 700;
    color: var(--moon);
}

.deal-history td.dead {
    font-size: 14px;
    color: #ff8a80;
}

.deal-history td.none {
    color: #a5605e;
}

/* 筆記區 */
.deal-page .deal-memo-bar {
    min-height: 48px;
    padding: 0 4px;
    background: none;
    font-size: 17px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.deal-page .deal-memo-bar.closed {
    padding: 0 16px;
    border-radius: 14px;
    background: var(--bg);
    box-shadow: inset 0 0 0 2px var(--line);
}

.deal-content.with-memo {
    padding-bottom: 50vh;
    padding-bottom: 50dvh;
}

.deal-memo {
    position: fixed;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 2;
    height: 50vh;
    height: 50dvh;
    max-width: 480px;
    margin: 0 auto;
    padding: 4px 20px 20px;
    padding-bottom: calc(20px + env(safe-area-inset-bottom));
    border-radius: 24px 24px 0 0;
    background: var(--panel);
    box-shadow: 0 -12px 28px rgba(0, 0, 0, 0.45);
    display: flex;
    flex-direction: column;
    gap: 10px;
}

.deal-memo.typing {
    padding-bottom: 14px;
}

.deal-memo textarea {
    flex: 1;
    width: 100%;
    min-height: 0;
    padding: 14px 16px;
    border: 0;
    border-radius: 16px;
    background: var(--bg);
    box-shadow: inset 0 0 0 2px var(--seat);
    color: inherit;
    font: inherit;
    font-size: 18px;
    line-height: 1.6;
    resize: none;
    outline: none;
    overscroll-behavior: contain;
}

.deal-memo textarea:focus {
    box-shadow: inset 0 0 0 2px var(--moon);
}

.deal-memo textarea::placeholder {
    color: #c99d97;
}

.deal-memo .deal-btn {
    width: 100%;
}

/* 主持人看誰還沒投 */
.deal-ballots {
    padding-top: 4px;
    display: grid;
    grid-template-columns: repeat(6, minmax(0, 1fr));
    justify-items: center;
    gap: 12px 4px;
}

.deal-page .deal-ballots button {
    position: relative;
    width: 50px;
    height: 50px;
    border-radius: 50%;
    font-size: 19px;
    font-weight: 700;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 2px;
}

.deal-page .deal-ballots .waiting,
.deal-legend .waiting {
    background: none;
    box-shadow: inset 0 0 0 2px var(--line);
}

.deal-page .deal-ballots .empty {
    background: none;
    color: var(--muted);
    opacity: 0.6;
}

.deal-page .deal-ballots .viewed {
    background: var(--moon);
    color: var(--ink);
}

.deal-page .deal-ballots .dead,
.deal-legend .dead {
    background: #2a0709;
    box-shadow: inset 0 0 0 1px #74383a;
    color: #a5807b;
}

.deal-page .deal-ballots .dead {
    text-decoration: line-through 3px #ff6a60;
}

.deal-sheriff-row {
    min-height: 52px;
    padding: 0 6px 0 16px;
    border-radius: 14px;
    background: var(--panel);
    font-size: 18px;
    display: flex;
    align-items: center;
    gap: 8px;
}

.deal-sheriff-row b {
    flex: 1;
}

.deal-sheriff-row b span {
    color: var(--moon);
}

.deal-sheriff-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    justify-items: center;
    gap: 10px;
}

.deal-page .deal-sheriff-grid button {
    position: relative;
    width: 54px;
    height: 54px;
    border-radius: 50%;
    background: var(--bg);
    font-size: 20px;
    font-weight: 700;
}

.deal-page .deal-sheriff-grid button[aria-pressed="true"] {
    background: var(--moon);
    color: var(--ink);
}

.deal-page .deal-btn.strong {
    background: var(--panel);
    font-size: min(18px, 4.7vw);
    font-weight: 700;
}

.deal-pair {
    display: grid;
    grid-auto-flow: column;
    grid-auto-columns: minmax(0, 1fr);
    gap: 10px;
}

/* 看牌 */
.deal-page.looking {
    --bg: #170405;
}

.deal-content.look {
    -webkit-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
}

.deal-card-area {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
}

.deal-card {
    position: relative;
    width: 310px;
    max-width: 100%;
    height: 470px;
    height: clamp(280px, 100dvh - 350px, 470px);
    margin: 20px 0 0;
}

.deal-card-face,
.deal-card-back {
    position: absolute;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    border-radius: 24px;
}

/* 字故意調暗，旁邊的人比較難看到 */
.deal-card-face {
    padding: 0 24px 20px;
    background: #33100f;
    color: #d3b2ac80;
    font-size: 14px;
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 4px;
}

.deal-card-face h1 {
    font-size: 34px;
    line-height: 1.2;
    color: #ecd6d180;
}

.deal-card-back {
    background: #6b1b20;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 7%;
    overflow: hidden;
    transform-origin: 0 100%;
    transition: bottom 0.15s, top 0.15s, transform 0.15s;
}

.deal-card-back::before {
    content: "";
    position: absolute;
    top: 12px;
    right: 12px;
    bottom: 12px;
    left: 12px;
    border: 2px solid var(--line);
    border-radius: 16px;
}

.looking .deal-card-back {
    top: -24px;
    bottom: 160px;
    transform: rotate(-3deg);
}

.deal-moon {
    height: 28%;
}

.looking .deal-moon {
    height: 40%;
}

.deal-card-number {
    font-size: 20px;
    font-weight: 700;
    text-align: center;
}

.deal-card-number b {
    display: block;
    margin-bottom: 6px;
    font-size: 96px;
    line-height: 1;
    font-weight: 900;
}

.deal-page .deal-btn.hold {
    min-height: 84px;
    border-radius: 24px;
    font-size: 22px;
    touch-action: none;
    -webkit-user-select: none;
    user-select: none;
}

.looking .deal-btn.hold {
    background: #c9ac52;
    box-shadow: 0 0 0 6px #4c4527;
}

/* 選單、確認視窗、整頁畫面 */
.deal-overlay,
.deal-mask {
    position: fixed;
    top: 0;
    right: 0;
    bottom: 0;
    left: 0;
    z-index: 2000;
    overflow-y: auto;
    overscroll-behavior: contain;
}

.deal-overlay {
    background: var(--outside);
}

.deal-mask {
    padding: 20px;
    background: rgba(0, 0, 0, 0.65);
    display: flex;
    align-items: center;
    justify-content: center;
}

.deal-mask.bottom {
    padding: 0;
    align-items: flex-end;
}

.deal-dialog {
    width: 100%;
    max-width: 330px;
    padding: 28px 20px 20px;
    border-radius: 24px;
    background: var(--panel);
    display: grid;
    gap: 10px;
    text-align: center;
}

.deal-dialog h2 {
    font-size: 24px;
}

.deal-dialog > div {
    margin-bottom: 12px;
}

.deal-sheet {
    width: 100%;
    max-width: 480px;
    border-radius: 24px 24px 0 0;
    background: var(--panel);
    display: grid;
}

.deal-sheet h2 {
    padding: 20px;
    font-size: 24px;
}

.deal-page .deal-sheet > button,
.deal-page .deal-sheet > a {
    min-height: 60px;
    padding: 0 20px;
    border-top: 1px solid var(--seat);
    background: none;
    color: inherit;
    font-size: 18px;
    text-decoration: none;
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.deal-sheet-close {
    padding: 12px 20px 20px;
    padding-bottom: calc(20px + env(safe-area-inset-bottom));
    display: grid;
}

/* 比較矮的手機畫面 */
@media (max-height: 720px) {
    .deal-content.vote {
        --top: 8px;
        gap: 10px;
    }

    .deal-content.vote .deal-actions {
        padding-top: 10px;
        padding-bottom: calc(10px + env(safe-area-inset-bottom));
        gap: 8px;
    }

    .deal-page .deal-memo-bar.closed {
        min-height: 42px;
    }

    .deal-table.vote {
        max-width: 280px;
        --seat-size: 46px;
        --me-size: 54px;
    }

    .deal-table.vote.named {
        max-width: 310px;
        aspect-ratio: 310 / 325;
    }

    .deal-table.vote .deal-table-center b {
        font-size: 56px;
    }

    .deal-table.vote .deal-table-name {
        font-size: 17px;
    }

    .deal-table.vote .deal-table-name.long {
        font-size: 15px;
    }

    .deal-page .deal-abstain {
        min-height: 44px;
    }

    .deal-page .deal-ballots button,
    .deal-page .deal-sheriff-grid button {
        width: 46px;
        height: 46px;
    }

    .deal-content.waiting-page {
        padding-top: 14px;
        gap: 6px;
    }

    .deal-waiting-call b {
        font-size: 64px;
    }

    .deal-waiting-call strong {
        font-size: 28px;
    }

    .deal-waiting-call {
        margin-top: 0;
        font-size: 20px;
    }

    .deal-waiting ol {
        margin-top: 6px;
        gap: 8px;
    }

    .deal-page .deal-btn.show {
        min-height: 64px;
    }

    form.deal-content {
        padding-top: 14px;
        gap: 10px;
    }

    .deal-pin-input span {
        height: 56px;
    }

    .deal-title.seat {
        margin-top: 0;
    }

    .deal-table {
        max-width: 296px;
    }

    .deal-content.picker {
        gap: 14px;
    }

    .deal-content.picker section {
        gap: 8px;
    }

    .looking .deal-card-back {
        top: -12px;
    }

    .deal-content.look {
        padding-top: 16px;
        gap: 6px;
    }

    .deal-actions.still {
        gap: 6px;
        padding-top: 4px;
    }

    .deal-page .deal-btn.hold {
        min-height: 72px;
    }

    .deal-card {
        height: clamp(280px, 100dvh - 310px, 470px);
    }

    .deal-card-number b {
        font-size: 72px;
    }

    .reading .deal-role-list {
        gap: 4px 10px;
    }

    .deal-page .reading button.deal-role {
        min-height: 42px;
    }

    .deal-death {
        padding: 16px 20px;
        gap: 10px;
    }

    .deal-death-causes {
        grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    .deal-page .deal-death-causes button {
        font-size: 15px;
    }
}

/* 電腦上放在中間 */
@media (min-width: 600px) and (min-height: 600px) {
    .deal-mask.pad {
        align-items: center;
    }

    .deal-pad {
        margin-top: 0;
    }

    .deal-death {
        margin: auto;
    }
}

@media (max-width: 380px) {
    .deal-death-day {
        gap: 8px;
    }

    .deal-role {
        padding: 0 10px;
    }

    .deal-role b {
        width: 34px;
        font-size: 24px;
    }

    .deal-role-name {
        font-size: 16px;
    }

    .deal-page .reading button.deal-role {
        padding: 0 8px;
    }

    .reading .deal-role b {
        width: 30px;
        font-size: 20px;
    }

    .reading .deal-role.dead .deal-role-name > span:first-child {
        font-size: 14px;
    }

    .reading .deal-role-day {
        font-size: 12px;
    }

    .deal-title.seat + .deal-small {
        font-size: 13px;
    }

    .deal-table-center b {
        font-size: 60px;
    }
}

@media (prefers-reduced-motion: reduce) {
    .deal-card-back {
        transition: none;
    }

    .deal-page .deal-table.seats.hint button {
        animation: none;
    }
}

/* 很矮的手機 */
@media (max-height: 600px) {
    .deal-table.vote.named {
        max-width: 280px;
        aspect-ratio: 1;
    }

    .deal-table.vote.named.many {
        --seat-size: 38px;
    }
}

/* 很窄的手機，留多一點位置給暱稱 */
@media (max-width: 374px) {
    .deal-page button.deal-role,
    .deal-page .reading button.deal-role {
        padding: 0 10px;
    }

    .deal-role b,
    .reading .deal-role b {
        width: 34px;
        font-size: 24px;
    }
}

/* 標題第二行的暱稱、贊助 */
.deal-dialog-name {
    display: block;
    font-family: var(--sans);
    font-size: 0.8em;
    font-weight: 700;
}

.deal-dialog-text {
    white-space: pre-line;
}

.deal-donate {
    display: block;
    color: inherit;
    text-align: center;
    text-decoration: none;
}

.deal-donate img {
    max-width: 200px;
    border-radius: 12px;
}

/* 角色介紹 */
.deal-intro-text .main::before {
    content: "▸ ";
}

.deal-intro-text .detail {
    padding-left: 1.2em;
    color: var(--muted);
}

.deal-intro-text .head {
    margin-top: 8px;
    font-weight: 700;
}

.deal-intro-text .example {
    padding-left: 1em;
    text-indent: -1em;
}

.deal-intro-text .example::before {
    content: "・";
}

/* 其他語言的字比較長：標題縮小才不會蓋到月亮，斷行盡量平均 */
:root:lang(en) .deal-hero h1 {
    font-size: 33px;
}

:root:lang(th) .deal-hero h1 {
    font-size: 26px;
    line-height: 1.4;
}

:root:lang(ko) .deal-hero h1 {
    font-size: 36px;
}

:root:lang(ko) .deal-page {
    word-break: keep-all;
}

:root:not(:lang(zh)) .deal-page h1,
:root:not(:lang(zh)) .deal-page h2,
:root:not(:lang(zh)) .deal-note,
:root:not(:lang(zh)) .deal-dialog-text {
    text-wrap: balance;
}

/* 英文和泰文的角色名稱最長，全部身份頁放小一點，還放不下就換行 */
:root:lang(en) .deal-role-name,
:root:lang(th) .deal-role-name {
    font-size: 16px;
    line-height: 1.2;
}

:root:lang(en) .reading .deal-role-name,
:root:lang(th) .reading .deal-role-name {
    font-size: 14px;
}

:root:lang(en) .deal-role-name > span:first-child,
:root:lang(th) .deal-role-name > span:first-child {
    white-space: normal;
    line-height: 1.15;
}
`],sourceRoot:""}]),t.d(n,["A",0,o])},6314(e){"use strict";e.exports=function(e){var n=[];return n.toString=function(){return this.map(function(n){var t=e(n);return n[2]?`@media ${n[2]} {${t}}`:t}).join("")},n.i=function(e,t,r){if("string"==typeof e)e=[[null,e,""]];var a={};if(r)for(var i=0;i<this.length;i++){var o=this[i][0];if(o!=null)a[o]=!0}for(var s=0;s<e.length;s++){var l=[].concat(e[s]);if(r&&a[l[0]])continue;if(t)l[2]?l[2]=`${t} and ${l[2]}`:l[2]=t;n.push(l)}},n}},4991(e){"use strict";function n(e,n){if(n==null||n>e.length)n=e.length;for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}e.exports=function(e){var t=function(e){if(Array.isArray(e))return e}(e)||function(e){var t=e==null?null:e[Symbol.iterator]||e["@@iterator"];if(t!=null){var r=[],a=!0,i=!1,o,s;try{for(t=t.call(e);!(a=(o=t.next()).done);a=!0){r.push(o.value);if(r.length===4)break}}catch(e){i=!0,s=e}finally{try{if(!a&&t.return!=null)t.return()}finally{if(i)throw s}}return r}}(e)||function(e){if(e){if("string"==typeof e)return n(e,4);var r=Object.prototype.toString.call(e).slice(8,-1);if(r==="Object"&&e.constructor)r=e.constructor.name;if(r==="Map"||r==="Set")return Array.from(e);if(r==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))return n(e,4)}}(e)||function(){throw TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}(),r=t[1],a=t[3];if(!a)return r;if("function"==typeof btoa){var i=btoa(unescape(encodeURIComponent(JSON.stringify(a)))),o=`sourceMappingURL=data:application/json;charset=utf-8;base64,${i}`,s=`/*# ${o} */`,l=a.sources.map(function(e){return`/*# sourceURL=${a.sourceRoot||""}${e} */`});return[r].concat(l).concat([s]).join(`
`)}return[r].join(`
`)}},5580(e,n,t){e.exports=t(6110)(t(9325),"DataView")},1549(e,n,t){var r=t(2032),a=t(3862),i=t(6721),o=t(2749),s=t(5749);function l(e){var n=-1,t=e==null?0:e.length;this.clear();while(++n<t){var r=e[n];this.set(r[0],r[1])}}l.prototype.clear=r,l.prototype.delete=a,l.prototype.get=i,l.prototype.has=o,l.prototype.set=s,e.exports=l},79(e,n,t){var r=t(3702),a=t(80),i=t(4739),o=t(8655),s=t(1175);function l(e){var n=-1,t=e==null?0:e.length;this.clear();while(++n<t){var r=e[n];this.set(r[0],r[1])}}l.prototype.clear=r,l.prototype.delete=a,l.prototype.get=i,l.prototype.has=o,l.prototype.set=s,e.exports=l},8223(e,n,t){e.exports=t(6110)(t(9325),"Map")},3661(e,n,t){var r=t(3040),a=t(7670),i=t(289),o=t(4509),s=t(2949);function l(e){var n=-1,t=e==null?0:e.length;this.clear();while(++n<t){var r=e[n];this.set(r[0],r[1])}}l.prototype.clear=r,l.prototype.delete=a,l.prototype.get=i,l.prototype.has=o,l.prototype.set=s,e.exports=l},2804(e,n,t){e.exports=t(6110)(t(9325),"Promise")},6545(e,n,t){e.exports=t(6110)(t(9325),"Set")},8859(e,n,t){var r=t(3661),a=t(1380),i=t(1459);function o(e){var n=-1,t=e==null?0:e.length;this.__data__=new r;while(++n<t)this.add(e[n])}o.prototype.add=o.prototype.push=a,o.prototype.has=i,e.exports=o},7217(e,n,t){var r=t(79),a=t(1420),i=t(938),o=t(3605),s=t(9817),l=t(945);function u(e){this.size=(this.__data__=new r(e)).size}u.prototype.clear=a,u.prototype.delete=i,u.prototype.get=o,u.prototype.has=s,u.prototype.set=l,e.exports=u},1873(e,n,t){e.exports=t(9325).Symbol},7828(e,n,t){e.exports=t(9325).Uint8Array},8303(e,n,t){e.exports=t(6110)(t(9325),"WeakMap")},1033(e){e.exports=function(e,n,t){switch(t.length){case 0:return e.call(n);case 1:return e.call(n,t[0]);case 2:return e.call(n,t[0],t[1]);case 3:return e.call(n,t[0],t[1],t[2])}return e.apply(n,t)}},3945(e){e.exports=function(e,n,t,r){var a=-1,i=e==null?0:e.length;while(++a<i){var o=e[a];n(r,o,t(o),e)}return r}},3729(e){e.exports=function(e,n){var t=-1,r=e==null?0:e.length;while(++t<r&&n(e[t],t,e)!==!1);return e}},7277(e){e.exports=function(e,n){var t=-1,r=e==null?0:e.length;while(++t<r)if(!n(e[t],t,e))return!1;return!0}},9770(e){e.exports=function(e,n){var t=-1,r=e==null?0:e.length,a=0,i=[];while(++t<r){var o=e[t];if(n(o,t,e))i[a++]=o}return i}},5325(e,n,t){var r=t(6131);e.exports=function(e,n){return!!(e==null?0:e.length)&&r(e,n,0)>-1}},9905(e){e.exports=function(e,n,t){var r=-1,a=e==null?0:e.length;while(++r<a)if(t(n,e[r]))return!0;return!1}},695(e,n,t){var r=t(8096),a=t(2428),i=t(6449),o=t(3656),s=t(361),l=t(7167),u=Object.prototype.hasOwnProperty;e.exports=function(e,n){var t=i(e),c=!t&&a(e),d=!t&&!c&&o(e),f=!t&&!c&&!d&&l(e),A=t||c||d||f,p=A?r(e.length,String):[],h=p.length;for(var v in e)if((n||u.call(e,v))&&!(A&&(v=="length"||d&&(v=="offset"||v=="parent")||f&&(v=="buffer"||v=="byteLength"||v=="byteOffset")||s(v,h))))p.push(v);return p}},4932(e){e.exports=function(e,n){var t=-1,r=e==null?0:e.length,a=Array(r);while(++t<r)a[t]=n(e[t],t,e);return a}},4528(e){e.exports=function(e,n){var t=-1,r=n.length,a=e.length;while(++t<r)e[a+t]=n[t];return e}},4248(e){e.exports=function(e,n){var t=-1,r=e==null?0:e.length;while(++t<r)if(n(e[t],t,e))return!0;return!1}},9811(e,n,t){e.exports=t(7237)("length")},1074(e){e.exports=function(e){return e.split("")}},6547(e,n,t){var r=t(3360),a=t(5288),i=Object.prototype.hasOwnProperty;e.exports=function(e,n,t){var o=e[n];if(!i.call(e,n)||!a(o,t)||t===void 0&&!(n in e))r(e,n,t)}},6025(e,n,t){var r=t(5288);e.exports=function(e,n){var t=e.length;while(t--)if(r(e[t][0],n))return t;return-1}},2429(e,n,t){var r=t(909);e.exports=function(e,n,t,a){return r(e,function(e,r,i){n(a,e,t(e),i)}),a}},4733(e,n,t){var r=t(1791),a=t(5950);e.exports=function(e,n){return e&&r(n,a(n),e)}},3838(e,n,t){var r=t(1791),a=t(7241);e.exports=function(e,n){return e&&r(n,a(n),e)}},3360(e,n,t){var r=t(3243);e.exports=function(e,n,t){n=="__proto__"&&r?r(e,n,{configurable:!0,enumerable:!0,value:t,writable:!0}):e[n]=t}},7133(e){e.exports=function(e,n,t){if(e==e){if(t!==void 0)e=e<=t?e:t;if(n!==void 0)e=e>=n?e:n}return e}},9999(e,n,t){var r=t(7217),a=t(3729),i=t(6547),o=t(4733),s=t(3838),l=t(3290),u=t(3007),c=t(2271),d=t(8948),f=t(2),A=t(3349),p=t(5861),h=t(6189),v=t(7199),g=t(5529),m=t(6449),x=t(3656),b=t(7730),C=t(3805),y=t(8440),B=t(5950),w=t(7241),I={};I["[object Arguments]"]=I["[object Array]"]=I["[object ArrayBuffer]"]=I["[object DataView]"]=I["[object Boolean]"]=I["[object Date]"]=I["[object Float32Array]"]=I["[object Float64Array]"]=I["[object Int8Array]"]=I["[object Int16Array]"]=I["[object Int32Array]"]=I["[object Map]"]=I["[object Number]"]=I["[object Object]"]=I["[object RegExp]"]=I["[object Set]"]=I["[object String]"]=I["[object Symbol]"]=I["[object Uint8Array]"]=I["[object Uint8ClampedArray]"]=I["[object Uint16Array]"]=I["[object Uint32Array]"]=!0,I["[object Error]"]=I["[object Function]"]=I["[object WeakMap]"]=!1;function _(e,n,t,k,E,S){var $,j=n&1,O=n&2,ee=n&4;if(t)$=E?t(e,k,E,S):t(e);if($!==void 0)return $;if(!C(e))return e;var z=m(e);if(z){$=h(e);if(!j)return u(e,$)}else{var ne=p(e),te=ne=="[object Function]"||ne=="[object GeneratorFunction]";if(x(e))return l(e,j);if(ne=="[object Object]"||ne=="[object Arguments]"||te&&!E){$=O||te?{}:g(e);if(!j)return O?d(e,s($,e)):c(e,o($,e))}else{if(!I[ne])return E?e:{};$=v(e,ne,j)}}S||(S=new r);var re=S.get(e);if(re)return re;S.set(e,$);if(y(e))e.forEach(function(r){$.add(_(r,n,t,r,e,S))});else if(b(e))e.forEach(function(r,a){$.set(a,_(r,n,t,a,e,S))});var ae=ee?O?A:f:O?w:B,ie=z?void 0:ae(e);return a(ie||e,function(r,a){if(ie)r=e[a=r];i($,a,_(r,n,t,a,e,S))}),$}e.exports=_},9344(e,n,t){var r=t(3805),a=Object.create;e.exports=function(){function e(){}return function(n){if(!r(n))return{};if(a)return a(n);e.prototype=n;var t=new e;return e.prototype=void 0,t}}()},3915(e,n,t){var r=t(8859),a=t(5325),i=t(9905),o=t(4932),s=t(7301),l=t(9219);e.exports=function(e,n,t,u){var c=-1,d=a,f=!0,A=e.length,p=[],h=n.length;if(!A)return p;if(t)n=o(n,s(t));if(u)d=i,f=!1;else if(n.length>=200)d=l,f=!1,n=new r(n);e:while(++c<A){var v=e[c],g=t==null?v:t(v);v=u||v!==0?v:0;if(f&&g==g){var m=h;while(m--)if(n[m]===g)continue e;p.push(v)}else if(!d(n,g,u))p.push(v)}return p}},909(e,n,t){e.exports=t(8329)(t(641))},3777(e,n,t){var r=t(909);e.exports=function(e,n){var t=!0;return r(e,function(e,r,a){return t=!!n(e,r,a)}),t}},3599(e,n,t){var r=t(4394);e.exports=function(e,n,t){var a=-1,i=e.length;while(++a<i){var o=e[a],s=n(o);if(s!=null&&(l===void 0?s==s&&!r(s):t(s,l)))var l=s,u=o}return u}},6574(e,n,t){var r=t(909);e.exports=function(e,n){var t=[];return r(e,function(e,r,a){if(n(e,r,a))t.push(e)}),t}},2523(e){e.exports=function(e,n,t,r){var a=e.length,i=t+(r?1:-1);while(r?i--:++i<a)if(n(e[i],i,e))return i;return-1}},3220(e){e.exports=function(e,n,t){var r;return t(e,function(e,t,a){if(n(e,t,a))return r=t,!1}),r}},3120(e,n,t){var r=t(4528),a=t(5891);function i(e,n,t,o,s){var l=-1,u=e.length;t||(t=a),s||(s=[]);while(++l<u){var c=e[l];if(n>0&&t(c))n>1?i(c,n-1,t,o,s):r(s,c);else if(!o)s[s.length]=c}return s}e.exports=i},6649(e,n,t){e.exports=t(3221)()},641(e,n,t){var r=t(6649),a=t(5950);e.exports=function(e,n){return e&&r(e,n,a)}},7422(e,n,t){var r=t(1769),a=t(7797);e.exports=function(e,n){n=r(n,e);var t=0,i=n.length;while(e!=null&&t<i)e=e[a(n[t++])];return t&&t==i?e:void 0}},2199(e,n,t){var r=t(4528),a=t(6449);e.exports=function(e,n,t){var i=n(e);return a(e)?i:r(i,t(e))}},2552(e,n,t){var r=t(1873),a=t(659),i=t(9350),o=r?r.toStringTag:void 0;e.exports=function(e){return e==null?e===void 0?"[object Undefined]":"[object Null]":o&&o in Object(e)?a(e):i(e)}},3335(e){e.exports=function(e,n){return e>n}},426(e){var n=Object.prototype.hasOwnProperty;e.exports=function(e,t){return e!=null&&n.call(e,t)}},8077(e){e.exports=function(e,n){return e!=null&&n in Object(e)}},6131(e,n,t){var r=t(2523),a=t(5463),i=t(6959);e.exports=function(e,n,t){return n==n?i(e,n,t):r(e,a,t)}},7185(e,n,t){var r=t(8859),a=t(5325),i=t(9905),o=t(4932),s=t(7301),l=t(9219),u=Math.min;e.exports=function(e,n,t){var c=t?i:a,d=e[0].length,f=e.length,A=f,p=Array(f),h=1/0,v=[];while(A--){var g=e[A];if(A&&n)g=o(g,s(n));h=u(g.length,h),p[A]=!t&&(n||d>=120&&g.length>=120)?new r(A&&g):void 0}g=e[0];var m=-1,x=p[0];e:while(++m<d&&v.length<h){var b=g[m],C=n?n(b):b;b=t||b!==0?b:0;if(!(x?l(x,C):c(v,C,t))){A=f;while(--A){var y=p[A];if(!(y?l(y,C):c(e[A],C,t)))continue e}if(x)x.push(C);v.push(b)}}return v}},7534(e,n,t){var r=t(2552),a=t(346);e.exports=function(e){return a(e)&&r(e)=="[object Arguments]"}},270(e,n,t){var r=t(7068),a=t(346);function i(e,n,t,o,s){return e===n?!0:e==null||n==null||!a(e)&&!a(n)?e!=e&&n!=n:r(e,n,t,o,i,s)}e.exports=i},7068(e,n,t){var r=t(7217),a=t(5911),i=t(1986),o=t(689),s=t(5861),l=t(6449),u=t(3656),c=t(7167),d="[object Object]",f=Object.prototype.hasOwnProperty;e.exports=function(e,n,t,A,p,h){var v=l(e),g=l(n),m=v?"[object Array]":s(e),x=g?"[object Array]":s(n);m=m=="[object Arguments]"?d:m,x=x=="[object Arguments]"?d:x;var b=m==d,C=x==d,y=m==x;if(y&&u(e)){if(!u(n))return!1;v=!0,b=!1}if(y&&!b)return h||(h=new r),v||c(e)?a(e,n,t,A,p,h):i(e,n,m,t,A,p,h);if(!(t&1)){var B=b&&f.call(e,"__wrapped__"),w=C&&f.call(n,"__wrapped__");if(B||w){var I=B?e.value():e,_=w?n.value():n;return h||(h=new r),p(I,_,t,A,h)}}return!!y&&(h||(h=new r),o(e,n,t,A,p,h))}},9172(e,n,t){var r=t(5861),a=t(346);e.exports=function(e){return a(e)&&r(e)=="[object Map]"}},1799(e,n,t){var r=t(7217),a=t(270);e.exports=function(e,n,t,i){var o=t.length,s=o,l=!i;if(e==null)return!s;e=Object(e);while(o--){var u=t[o];if(l&&u[2]?u[1]!==e[u[0]]:!(u[0]in e))return!1}while(++o<s){var c=(u=t[o])[0],d=e[c],f=u[1];if(l&&u[2]){if(d===void 0&&!(c in e))return!1}else{var A=new r;if(i)var p=i(d,f,c,e,n,A);if(!(p===void 0?a(f,d,3,i,A):p))return!1}}return!0}},5463(e){e.exports=function(e){return e!=e}},5083(e,n,t){var r=t(1882),a=t(7296),i=t(3805),o=t(7473),s=/[\\^$.*+?()[\]{}|]/g,l=/^\[object .+?Constructor\]$/,u=Function.prototype,c=Object.prototype,d=u.toString,f=c.hasOwnProperty,A=RegExp("^"+d.call(f).replace(s,"\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,"$1.*?")+"$");e.exports=function(e){return!i(e)||a(e)?!1:(r(e)?A:l).test(o(e))}},6038(e,n,t){var r=t(5861),a=t(346);e.exports=function(e){return a(e)&&r(e)=="[object Set]"}},4901(e,n,t){var r=t(2552),a=t(294),i=t(346),o={};o["[object Float32Array]"]=o["[object Float64Array]"]=o["[object Int8Array]"]=o["[object Int16Array]"]=o["[object Int32Array]"]=o["[object Uint8Array]"]=o["[object Uint8ClampedArray]"]=o["[object Uint16Array]"]=o["[object Uint32Array]"]=!0,o["[object Arguments]"]=o["[object Array]"]=o["[object ArrayBuffer]"]=o["[object Boolean]"]=o["[object DataView]"]=o["[object Date]"]=o["[object Error]"]=o["[object Function]"]=o["[object Map]"]=o["[object Number]"]=o["[object Object]"]=o["[object RegExp]"]=o["[object Set]"]=o["[object String]"]=o["[object WeakMap]"]=!1,e.exports=function(e){return i(e)&&a(e.length)&&!!o[r(e)]}},5389(e,n,t){var r=t(3663),a=t(7978),i=t(3488),o=t(6449),s=t(583);e.exports=function(e){return"function"==typeof e?e:e==null?i:"object"==typeof e?o(e)?a(e[0],e[1]):r(e):s(e)}},8984(e,n,t){var r=t(5527),a=t(3650),i=Object.prototype.hasOwnProperty;e.exports=function(e){if(!r(e))return a(e);var n=[];for(var t in Object(e))if(i.call(e,t)&&t!="constructor")n.push(t);return n}},2903(e,n,t){var r=t(3805),a=t(5527),i=t(181),o=Object.prototype.hasOwnProperty;e.exports=function(e){if(!r(e))return i(e);var n=a(e),t=[];for(var s in e)if(s!="constructor"||!n&&o.call(e,s))t.push(s);return t}},5128(e,n,t){var r=t(909),a=t(4894);e.exports=function(e,n){var t=-1,i=a(e)?Array(e.length):[];return r(e,function(e,r,a){i[++t]=n(e,r,a)}),i}},3663(e,n,t){var r=t(1799),a=t(776),i=t(7197);e.exports=function(e){var n=a(e);return n.length==1&&n[0][2]?i(n[0][0],n[0][1]):function(t){return t===e||r(t,e,n)}}},7978(e,n,t){var r=t(270),a=t(8156),i=t(631),o=t(8586),s=t(756),l=t(7197),u=t(7797);e.exports=function(e,n){return o(e)&&s(n)?l(u(e),n):function(t){var o=a(t,e);return o===void 0&&o===n?i(t,e):r(n,o,3)}}},6155(e,n,t){var r=t(4932),a=t(7422),i=t(5389),o=t(5128),s=t(3937),l=t(7301),u=t(3714),c=t(3488),d=t(6449);e.exports=function(e,n,t){n=n.length?r(n,function(e){return d(e)?function(n){return a(n,e.length===1?e[0]:e)}:e}):[c];var f=-1;return n=r(n,l(i)),s(o(e,function(e,t,a){return{criteria:r(n,function(n){return n(e)}),index:++f,value:e}}),function(e,n){return u(e,n,t)})}},7420(e,n,t){var r=t(7422),a=t(3170),i=t(1769);e.exports=function(e,n,t){var o=-1,s=n.length,l={};while(++o<s){var u=n[o],c=r(e,u);if(t(c,u))a(l,i(u,e),c)}return l}},7237(e){e.exports=function(e){return function(n){return n?.[e]}}},7255(e,n,t){var r=t(7422);e.exports=function(e){return function(n){return r(n,e)}}},6151(e){var n=Math.ceil,t=Math.max;e.exports=function(e,r,a,i){var o=-1,s=t(n((r-e)/(a||1)),0),l=Array(s);while(s--)l[i?s:++o]=e,e+=a;return l}},4051(e){var n=Math.floor;e.exports=function(e,t){var r="";if(!e||t<1||t>0x1fffffffffffff)return r;do{if(t%2)r+=e;if(t=n(t/2))e+=e}while(t);return r}},9302(e,n,t){var r=t(3488),a=t(6757),i=t(2865);e.exports=function(e,n){return i(a(e,n,r),e+"")}},3170(e,n,t){var r=t(6547),a=t(1769),i=t(361),o=t(3805),s=t(7797);e.exports=function(e,n,t,l){if(!o(e))return e;n=a(n,e);var u=-1,c=n.length,d=c-1,f=e;while(f!=null&&++u<c){var A=s(n[u]),p=t;if(A==="__proto__"||A==="constructor"||A==="prototype")return e;if(u!=d){var h=f[A];if((p=l?l(h,A,f):void 0)===void 0)p=o(h)?h:i(n[u+1])?[]:{}}r(f,A,p),f=f[A]}return e}},9570(e,n,t){var r=t(7334),a=t(3243),i=t(3488);e.exports=a?function(e,n){return a(e,"toString",{configurable:!0,enumerable:!1,value:r(n),writable:!0})}:i},5160(e){e.exports=function(e,n,t){var r=-1,a=e.length;if(n<0)n=-n>a?0:a+n;if((t=t>a?a:t)<0)t+=a;a=n>t?0:t-n>>>0,n>>>=0;var i=Array(a);while(++r<a)i[r]=e[r+n];return i}},916(e,n,t){var r=t(909);e.exports=function(e,n){var t;r(e,function(e,r,a){return!(t=n(e,r,a))});return!!t}},3937(e){e.exports=function(e,n){var t=e.length;e.sort(n);while(t--)e[t]=e[t].value;return e}},7721(e){e.exports=function(e,n){var t,r=-1,a=e.length;while(++r<a){var i=n(e[r]);if(i!==void 0)t=t===void 0?i:t+i}return t}},8096(e){e.exports=function(e,n){var t=-1,r=Array(e);while(++t<e)r[t]=n(t);return r}},7556(e,n,t){var r=t(1873),a=t(4932),i=t(6449),o=t(4394),s=1/0,l=r?r.prototype:void 0,u=l?l.toString:void 0;function c(e){if("string"==typeof e)return e;if(i(e))return a(e,c)+"";if(o(e))return u?u.call(e):"";var n=e+"";return n=="0"&&1/e==-s?"-0":n}e.exports=c},4128(e,n,t){var r=t(1800),a=/^\s+/;e.exports=function(e){return e&&e.slice(0,r(e)+1).replace(a,"")}},7301(e){e.exports=function(e){return function(n){return e(n)}}},5765(e,n,t){var r=t(8859),a=t(5325),i=t(9905),o=t(9219),s=t(4517),l=t(4247);e.exports=function(e,n,t){var u=-1,c=a,d=e.length,f=!0,A=[],p=A;if(t)f=!1,c=i;else if(d>=200){var h=n?null:s(e);if(h)return l(h);f=!1,c=o,p=new r}else p=n?[]:A;e:while(++u<d){var v=e[u],g=n?n(v):v;v=t||v!==0?v:0;if(f&&g==g){var m=p.length;while(m--)if(p[m]===g)continue e;if(n)p.push(g);A.push(v)}else if(!c(p,g,t)){if(p!==A)p.push(g);A.push(v)}}return A}},9931(e,n,t){var r=t(1769),a=t(8090),i=t(8969),o=t(7797);e.exports=function(e,n){n=r(n,e);return(e=i(e,n))==null||delete e[o(a(n))]}},514(e,n,t){var r=t(4932);e.exports=function(e,n){return r(n,function(n){return e[n]})}},9219(e){e.exports=function(e,n){return e.has(n)}},741(e,n,t){var r=t(3693);e.exports=function(e){return r(e)?e:[]}},4066(e,n,t){var r=t(3488);e.exports=function(e){return"function"==typeof e?e:r}},1769(e,n,t){var r=t(6449),a=t(8586),i=t(1802),o=t(3222);e.exports=function(e,n){return r(e)?e:a(e,n)?[e]:i(o(e))}},8754(e,n,t){var r=t(5160);e.exports=function(e,n,t){var a=e.length;t=t===void 0?a:t;return!n&&t>=a?e:r(e,n,t)}},9653(e,n,t){var r=t(7828);e.exports=function(e){var n=new e.constructor(e.byteLength);return new r(n).set(new r(e)),n}},3290(e,n,t){e=t.nmd(e);var r=t(9325),a=n&&!n.nodeType&&n,i=a&&e&&!e.nodeType&&e,o=i&&i.exports===a?r.Buffer:void 0,s=o?o.allocUnsafe:void 0;e.exports=function(e,n){if(n)return e.slice();var t=e.length,r=s?s(t):new e.constructor(t);return e.copy(r),r}},6169(e,n,t){var r=t(9653);e.exports=function(e,n){var t=n?r(e.buffer):e.buffer;return new e.constructor(t,e.byteOffset,e.byteLength)}},3201(e){var n=/\w*$/;e.exports=function(e){var t=new e.constructor(e.source,n.exec(e));return t.lastIndex=e.lastIndex,t}},3736(e,n,t){var r=t(1873),a=r?r.prototype:void 0,i=a?a.valueOf:void 0;e.exports=function(e){return i?Object(i.call(e)):{}}},1961(e,n,t){var r=t(9653);e.exports=function(e,n){var t=n?r(e.buffer):e.buffer;return new e.constructor(t,e.byteOffset,e.length)}},3730(e,n,t){var r=t(4394);e.exports=function(e,n){if(e!==n){var t=e!==void 0,a=e===null,i=e==e,o=r(e),s=n!==void 0,l=n===null,u=n==n,c=r(n);if(!l&&!c&&!o&&e>n||o&&s&&u&&!l&&!c||a&&s&&u||!t&&u||!i)return 1;if(!a&&!o&&!c&&e<n||c&&t&&i&&!a&&!o||l&&t&&i||!s&&i||!u)return-1}return 0}},3714(e,n,t){var r=t(3730);e.exports=function(e,n,t){var a=-1,i=e.criteria,o=n.criteria,s=i.length,l=t.length;while(++a<s){var u=r(i[a],o[a]);if(u)return a>=l?u:u*(t[a]=="desc"?-1:1)}return e.index-n.index}},3007(e){e.exports=function(e,n){var t=-1,r=e.length;n||(n=Array(r));while(++t<r)n[t]=e[t];return n}},1791(e,n,t){var r=t(6547),a=t(3360);e.exports=function(e,n,t,i){var o=!t;t||(t={});var s=-1,l=n.length;while(++s<l){var u=n[s],c=i?i(t[u],e[u],u,t,e):void 0;if(c===void 0)c=e[u];o?a(t,u,c):r(t,u,c)}return t}},2271(e,n,t){var r=t(1791),a=t(4664);e.exports=function(e,n){return r(e,a(e),n)}},8948(e,n,t){var r=t(1791),a=t(6375);e.exports=function(e,n){return r(e,a(e),n)}},5481(e,n,t){e.exports=t(9325)["__core-js_shared__"]},2e3(e,n,t){var r=t(3945),a=t(2429),i=t(5389),o=t(6449);e.exports=function(e,n){return function(t,s){var l=o(t)?r:a,u=n?n():{};return l(t,e,i(s,2),u)}}},8329(e,n,t){var r=t(4894);e.exports=function(e,n){return function(t,a){if(t==null)return t;if(!r(t))return e(t,a);var i=t.length,o=n?i:-1,s=Object(t);while((n?o--:++o<i)&&a(s[o],o,s)!==!1);return t}}},3221(e){e.exports=function(e){return function(n,t,r){var a=-1,i=Object(n),o=r(n),s=o.length;while(s--){var l=o[e?s:++a];if(t(i[l],l,i)===!1)break}return n}}},2006(e,n,t){var r=t(5389),a=t(4894),i=t(5950);e.exports=function(e){return function(n,t,o){var s=Object(n);if(!a(n)){var l=r(t,3);n=i(n),t=function(e){return l(s[e],e,s)}}var u=e(n,t,o);return u>-1?s[l?n[u]:u]:void 0}}},7216(e,n,t){var r=t(4051),a=t(7556),i=t(8754),o=t(9698),s=t(1993),l=t(3912),u=Math.ceil;e.exports=function(e,n){var t=(n=n===void 0?" ":a(n)).length;if(t<2)return t?r(n,e):n;var c=r(n,u(e/s(n)));return o(n)?i(l(c),0,e).join(""):c.slice(0,e)}},5508(e,n,t){var r=t(6151),a=t(6800),i=t(7400);e.exports=function(e){return function(n,t,o){if(o&&"number"!=typeof o&&a(n,t,o))t=o=void 0;return n=i(n),t===void 0?(t=n,n=0):t=i(t),o=o===void 0?n<t?1:-1:i(o),r(n,t,o,e)}}},3893(e,n,t){var r=t(9325),a=t(1489),i=t(9374),o=t(3222),s=r.isFinite,l=Math.min;e.exports=function(e){var n=Math[e];return function(e,t){e=i(e);if((t=t==null?0:l(a(t),292))&&s(e)){var r=(o(e)+"e").split("e");return+((r=(o(n(r[0]+"e"+(+r[1]+t)))+"e").split("e"))[0]+"e"+(+r[1]-t))}return n(e)}}},4517(e,n,t){var r=t(6545),a=t(3950),i=t(4247),o=1/0;e.exports=r&&1/i(new r([,-0]))[1]==o?function(e){return new r(e)}:a},3138(e,n,t){var r=t(1331);e.exports=function(e){return r(e)?void 0:e}},3243(e,n,t){var r=t(6110);e.exports=function(){try{var e=r(Object,"defineProperty");return e({},"",{}),e}catch{}}()},5911(e,n,t){var r=t(8859),a=t(4248),i=t(9219);e.exports=function(e,n,t,o,s,l){var u=t&1,c=e.length,d=n.length;if(c!=d&&!(u&&d>c))return!1;var f=l.get(e),A=l.get(n);if(f&&A)return f==n&&A==e;var p=-1,h=!0,v=t&2?new r:void 0;l.set(e,n),l.set(n,e);while(++p<c){var g=e[p],m=n[p];if(o)var x=u?o(m,g,p,n,e,l):o(g,m,p,e,n,l);if(x!==void 0){if(x)continue;h=!1;break}if(v){if(!a(n,function(e,n){if(!i(v,n)&&(g===e||s(g,e,t,o,l)))return v.push(n)})){h=!1;break}}else if(!(g===m||s(g,m,t,o,l))){h=!1;break}}return l.delete(e),l.delete(n),h}},1986(e,n,t){var r=t(1873),a=t(7828),i=t(5288),o=t(5911),s=t(317),l=t(4247),u=r?r.prototype:void 0,c=u?u.valueOf:void 0;e.exports=function(e,n,t,r,u,d,f){switch(t){case"[object DataView]":if(e.byteLength!=n.byteLength||e.byteOffset!=n.byteOffset)return!1;e=e.buffer,n=n.buffer;case"[object ArrayBuffer]":if(e.byteLength!=n.byteLength||!d(new a(e),new a(n)))return!1;return!0;case"[object Boolean]":case"[object Date]":case"[object Number]":return i(+e,+n);case"[object Error]":return e.name==n.name&&e.message==n.message;case"[object RegExp]":case"[object String]":return e==n+"";case"[object Map]":var A=s;case"[object Set]":var p=r&1;A||(A=l);if(e.size!=n.size&&!p)return!1;var h=f.get(e);if(h)return h==n;r|=2,f.set(e,n);var v=o(A(e),A(n),r,u,d,f);f.delete(e);return v;case"[object Symbol]":if(c)return c.call(e)==c.call(n)}return!1}},689(e,n,t){var r=t(2),a=Object.prototype.hasOwnProperty;e.exports=function(e,n,t,i,o,s){var l=t&1,u=r(e),c=u.length;if(c!=r(n).length&&!l)return!1;var d=c;while(d--){var f=u[d];if(!(l?f in n:a.call(n,f)))return!1}var A=s.get(e),p=s.get(n);if(A&&p)return A==n&&p==e;var h=!0;s.set(e,n),s.set(n,e);var v=l;while(++d<c){var g=e[f=u[d]],m=n[f];if(i)var x=l?i(m,g,f,n,e,s):i(g,m,f,e,n,s);if(!(x===void 0?g===m||o(g,m,t,i,s):x)){h=!1;break}v||(v=f=="constructor")}if(h&&!v){var b=e.constructor,C=n.constructor;if(b!=C&&"constructor"in e&&"constructor"in n&&!("function"==typeof b&&b instanceof b&&"function"==typeof C&&C instanceof C))h=!1}return s.delete(e),s.delete(n),h}},8816(e,n,t){var r=t(5970),a=t(6757),i=t(2865);e.exports=function(e){return i(a(e,void 0,r),e+"")}},4840(e,n,t){e.exports="object"==typeof t.g&&t.g&&t.g.Object===Object&&t.g},2(e,n,t){var r=t(2199),a=t(4664),i=t(5950);e.exports=function(e){return r(e,i,a)}},3349(e,n,t){var r=t(2199),a=t(6375),i=t(7241);e.exports=function(e){return r(e,i,a)}},2651(e,n,t){var r=t(4218);e.exports=function(e,n){var t=e.__data__;return r(n)?t["string"==typeof n?"string":"hash"]:t.map}},776(e,n,t){var r=t(756),a=t(5950);e.exports=function(e){var n=a(e),t=n.length;while(t--){var i=n[t],o=e[i];n[t]=[i,o,r(o)]}return n}},6110(e,n,t){var r=t(5083),a=t(392);e.exports=function(e,n){var t=a(e,n);return r(t)?t:void 0}},8879(e,n,t){e.exports=t(4335)(Object.getPrototypeOf,Object)},659(e,n,t){var r=t(1873),a=Object.prototype,i=a.hasOwnProperty,o=a.toString,s=r?r.toStringTag:void 0;e.exports=function(e){var n=i.call(e,s),t=e[s];try{e[s]=void 0;var r=!0}catch{}var a=o.call(e);if(r)n?e[s]=t:delete e[s];return a}},4664(e,n,t){var r=t(9770),a=t(3345),i=Object.prototype.propertyIsEnumerable,o=Object.getOwnPropertySymbols;e.exports=o?function(e){return e==null?[]:r(o(e=Object(e)),function(n){return i.call(e,n)})}:a},6375(e,n,t){var r=t(4528),a=t(8879),i=t(4664),o=t(3345);e.exports=Object.getOwnPropertySymbols?function(e){var n=[];while(e)r(n,i(e)),e=a(e);return n}:o},5861(e,n,t){var r=t(5580),a=t(8223),i=t(2804),o=t(6545),s=t(8303),l=t(2552),u=t(7473),c=u(r),d=u(a),f=u(i),A=u(o),p=u(s),h=l;if(r&&h(new r(new ArrayBuffer(1)))!="[object DataView]"||a&&h(new a)!="[object Map]"||i&&h(i.resolve())!="[object Promise]"||o&&h(new o)!="[object Set]"||s&&h(new s)!="[object WeakMap]")h=function(e){var n=l(e),t=n=="[object Object]"?e.constructor:void 0,r=t?u(t):"";if(r)switch(r){case c:return"[object DataView]";case d:return"[object Map]";case f:return"[object Promise]";case A:return"[object Set]";case p:return"[object WeakMap]"}return n};e.exports=h},392(e){e.exports=function(e,n){return e?.[n]}},9326(e,n,t){var r=t(1769),a=t(2428),i=t(6449),o=t(361),s=t(294),l=t(7797);e.exports=function(e,n,t){n=r(n,e);var u=-1,c=n.length,d=!1;while(++u<c){var f=l(n[u]);if(!(d=e!=null&&t(e,f)))break;e=e[f]}return d||++u!=c?d:!!(c=e==null?0:e.length)&&s(c)&&o(f,c)&&(i(e)||a(e))}},9698(e){var n=RegExp("[\\u200d\\ud800-\\udfff\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\ufe0e\\ufe0f]");e.exports=function(e){return n.test(e)}},2032(e,n,t){var r=t(1042);e.exports=function(){this.__data__=r?r(null):{},this.size=0}},3862(e){e.exports=function(e){var n=this.has(e)&&delete this.__data__[e];return this.size-=+!!n,n}},6721(e,n,t){var r=t(1042),a=Object.prototype.hasOwnProperty;e.exports=function(e){var n=this.__data__;if(r){var t=n[e];return t==="__lodash_hash_undefined__"?void 0:t}return a.call(n,e)?n[e]:void 0}},2749(e,n,t){var r=t(1042),a=Object.prototype.hasOwnProperty;e.exports=function(e){var n=this.__data__;return r?n[e]!==void 0:a.call(n,e)}},5749(e,n,t){var r=t(1042);e.exports=function(e,n){var t=this.__data__;return this.size+=+!this.has(e),t[e]=r&&n===void 0?"__lodash_hash_undefined__":n,this}},6189(e){var n=Object.prototype.hasOwnProperty;e.exports=function(e){var t=e.length,r=new e.constructor(t);if(t&&"string"==typeof e[0]&&n.call(e,"index"))r.index=e.index,r.input=e.input;return r}},7199(e,n,t){var r=t(9653),a=t(6169),i=t(3201),o=t(3736),s=t(1961);e.exports=function(e,n,t){var l=e.constructor;switch(n){case"[object ArrayBuffer]":return r(e);case"[object Boolean]":case"[object Date]":return new l(+e);case"[object DataView]":return a(e,t);case"[object Float32Array]":case"[object Float64Array]":case"[object Int8Array]":case"[object Int16Array]":case"[object Int32Array]":case"[object Uint8Array]":case"[object Uint8ClampedArray]":case"[object Uint16Array]":case"[object Uint32Array]":return s(e,t);case"[object Map]":return new l;case"[object Number]":case"[object String]":return new l(e);case"[object RegExp]":return i(e);case"[object Set]":return new l;case"[object Symbol]":return o(e)}}},5529(e,n,t){var r=t(9344),a=t(8879),i=t(5527);e.exports=function(e){return"function"==typeof e.constructor&&!i(e)?r(a(e)):{}}},5891(e,n,t){var r=t(1873),a=t(2428),i=t(6449),o=r?r.isConcatSpreadable:void 0;e.exports=function(e){return i(e)||a(e)||!!(o&&e&&e[o])}},361(e){var n=/^(?:0|[1-9]\d*)$/;e.exports=function(e,t){var r=typeof e;return!!(t=t??0x1fffffffffffff)&&(r=="number"||r!="symbol"&&n.test(e))&&e>-1&&e%1==0&&e<t}},6800(e,n,t){var r=t(5288),a=t(4894),i=t(361),o=t(3805);e.exports=function(e,n,t){if(!o(t))return!1;var s=typeof n;return(s=="number"?a(t)&&i(n,t.length):s=="string"&&n in t)?r(t[n],e):!1}},8586(e,n,t){var r=t(6449),a=t(4394),i=/\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,o=/^\w*$/;e.exports=function(e,n){if(r(e))return!1;var t=typeof e;return t=="number"||t=="symbol"||t=="boolean"||e==null||a(e)?!0:o.test(e)||!i.test(e)||n!=null&&e in Object(n)}},4218(e){e.exports=function(e){var n=typeof e;return n=="string"||n=="number"||n=="symbol"||n=="boolean"?e!=="__proto__":e===null}},7296(e,n,t){var r=t(5481),a=(e=>e?"Symbol(src)_1."+e:"")(/[^.]+$/.exec(r&&r.keys&&r.keys.IE_PROTO||""));e.exports=function(e){return!!a&&a in e}},5527(e){var n=Object.prototype;e.exports=function(e){var t=e&&e.constructor;return e===("function"==typeof t&&t.prototype||n)}},756(e,n,t){var r=t(3805);e.exports=function(e){return e==e&&!r(e)}},3702(e){e.exports=function(){this.__data__=[],this.size=0}},80(e,n,t){var r=t(6025),a=Array.prototype.splice;e.exports=function(e){var n=this.__data__,t=r(n,e);if(t<0)return!1;t==n.length-1?n.pop():a.call(n,t,1),--this.size;return!0}},4739(e,n,t){var r=t(6025);e.exports=function(e){var n=this.__data__,t=r(n,e);return t<0?void 0:n[t][1]}},8655(e,n,t){var r=t(6025);e.exports=function(e){return r(this.__data__,e)>-1}},1175(e,n,t){var r=t(6025);e.exports=function(e,n){var t=this.__data__,a=r(t,e);return a<0?(++this.size,t.push([e,n])):t[a][1]=n,this}},3040(e,n,t){var r=t(1549),a=t(79),i=t(8223);e.exports=function(){this.size=0,this.__data__={hash:new r,map:new(i||a),string:new r}}},7670(e,n,t){var r=t(2651);e.exports=function(e){var n=r(this,e).delete(e);return this.size-=+!!n,n}},289(e,n,t){var r=t(2651);e.exports=function(e){return r(this,e).get(e)}},4509(e,n,t){var r=t(2651);e.exports=function(e){return r(this,e).has(e)}},2949(e,n,t){var r=t(2651);e.exports=function(e,n){var t=r(this,e),a=t.size;return t.set(e,n),this.size+=t.size==a?0:1,this}},317(e){e.exports=function(e){var n=-1,t=Array(e.size);return e.forEach(function(e,r){t[++n]=[r,e]}),t}},7197(e){e.exports=function(e,n){return function(t){return t!=null&&t[e]===n&&(n!==void 0||e in Object(t))}}},2224(e,n,t){var r=t(104);e.exports=function(e){var n=r(e,function(e){if(t.size===500)t.clear();return e}),t=n.cache;return n}},1042(e,n,t){e.exports=t(6110)(Object,"create")},3650(e,n,t){e.exports=t(4335)(Object.keys,Object)},181(e){e.exports=function(e){var n=[];if(e!=null)for(var t in Object(e))n.push(t);return n}},6009(e,n,t){e=t.nmd(e);var r=t(4840),a=n&&!n.nodeType&&n,i=a&&e&&!e.nodeType&&e,o=i&&i.exports===a&&r.process,s=function(){try{var e=i&&i.require&&i.require("util").types;return e?e:o&&o.binding&&o.binding("util")}catch{}}();e.exports=s},9350(e){var n=Object.prototype.toString;e.exports=function(e){return n.call(e)}},4335(e){e.exports=function(e,n){return function(t){return e(n(t))}}},6757(e,n,t){var r=t(1033),a=Math.max;e.exports=function(e,n,t){return n=a(n===void 0?e.length-1:n,0),function(){var i=-1,o=a(arguments.length-n,0),s=Array(o);while(++i<o)s[i]=arguments[n+i];i=-1;var l=Array(n+1);while(++i<n)l[i]=arguments[i];return l[n]=t(s),r(e,this,l)}}},8969(e,n,t){var r=t(7422),a=t(5160);e.exports=function(e,n){return n.length<2?e:r(e,a(n,0,-1))}},9325(e,n,t){e.exports=t(4840)||"object"==typeof self&&self&&self.Object===Object&&self||Function("return this")()},1380(e){e.exports=function(e){return this.__data__.set(e,"__lodash_hash_undefined__"),this}},1459(e){e.exports=function(e){return this.__data__.has(e)}},4247(e){e.exports=function(e){var n=-1,t=Array(e.size);return e.forEach(function(e){t[++n]=e}),t}},2865(e,n,t){e.exports=t(1811)(t(9570))},1811(e){var n=Date.now;e.exports=function(e){var t=0,r=0;return function(){var a=n(),i=16-(a-r);r=a;if(i>0){if(++t>=800)return arguments[0]}else t=0;return e.apply(void 0,arguments)}}},1420(e,n,t){var r=t(79);e.exports=function(){this.__data__=new r,this.size=0}},938(e){e.exports=function(e){var n=this.__data__,t=n.delete(e);return this.size=n.size,t}},3605(e){e.exports=function(e){return this.__data__.get(e)}},9817(e){e.exports=function(e){return this.__data__.has(e)}},945(e,n,t){var r=t(79),a=t(8223),i=t(3661);e.exports=function(e,n){var t=this.__data__;if(t instanceof r){var o=t.__data__;if(!a||o.length<199)return o.push([e,n]),this.size=++t.size,this;t=this.__data__=new i(o)}return t.set(e,n),this.size=t.size,this}},6959(e){e.exports=function(e,n,t){var r=t-1,a=e.length;while(++r<a)if(e[r]===n)return r;return-1}},1993(e,n,t){var r=t(9811),a=t(9698),i=t(7927);e.exports=function(e){return a(e)?i(e):r(e)}},3912(e,n,t){var r=t(1074),a=t(9698),i=t(2054);e.exports=function(e){return a(e)?i(e):r(e)}},1802(e,n,t){var r=t(2224),a=/[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,i=/\\(\\)?/g;e.exports=r(function(e){var n=[];if(e.charCodeAt(0)===46)n.push("");return e.replace(a,function(e,t,r,a){n.push(r?a.replace(i,"$1"):t||e)}),n})},7797(e,n,t){var r=t(4394),a=1/0;e.exports=function(e){if("string"==typeof e||r(e))return e;var n=e+"";return n=="0"&&1/e==-a?"-0":n}},7473(e){var n=Function.prototype.toString;e.exports=function(e){if(e!=null){try{return n.call(e)}catch{}try{return e+""}catch{}}return""}},1800(e){var n=/\s/;e.exports=function(e){var t=e.length;while(t--&&n.test(e.charAt(t)));return t}},7927(e){var n="[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",t="\\ud83c[\\udffb-\\udfff]",r="(?:\\ud83c[\\udde6-\\uddff]){2}",a="[\\ud800-\\udbff][\\udc00-\\udfff]",i="(?:[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]|\\ud83c[\\udffb-\\udfff])?",o="(?:\\u200d(?:"+["[^\\ud800-\\udfff]",r,a].join("|")+")"+"[\\ufe0e\\ufe0f]?"+i+")*",s="[\\ufe0e\\ufe0f]?"+i+o,l="(?:"+["[^\\ud800-\\udfff]"+n+"?",n,r,a,"[\\ud800-\\udfff]"].join("|")+")",u=RegExp(t+"(?="+t+")|"+l+s,"g");e.exports=function(e){for(var n=u.lastIndex=0;u.test(e);)++n;return n}},2054(e){var n="[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]",t="\\ud83c[\\udffb-\\udfff]",r="(?:\\ud83c[\\udde6-\\uddff]){2}",a="[\\ud800-\\udbff][\\udc00-\\udfff]",i="(?:[\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff]|\\ud83c[\\udffb-\\udfff])?",o="(?:\\u200d(?:"+["[^\\ud800-\\udfff]",r,a].join("|")+")"+"[\\ufe0e\\ufe0f]?"+i+")*",s="[\\ufe0e\\ufe0f]?"+i+o,l="(?:"+["[^\\ud800-\\udfff]"+n+"?",n,r,a,"[\\ud800-\\udfff]"].join("|")+")",u=RegExp(t+"(?="+t+")|"+l+s,"g");e.exports=function(e){return e.match(u)||[]}},1013(e,n,t){var r=t(5160),a=t(6800),i=t(1489),o=Math.ceil,s=Math.max;e.exports=function(e,n,t){n=(t?a(e,n,t):n===void 0)?1:s(i(n),0);var l=e==null?0:e.length;if(!l||n<1)return[];var u=0,c=0,d=Array(o(l/n));while(u<l)d[c++]=r(e,u,u+=n);return d}},8659(e,n,t){var r=t(7133),a=t(9374);e.exports=function(e,n,t){if(t===void 0)t=n,n=void 0;if(t!==void 0)t=a(t),t=t==t?t:0;if(n!==void 0)n=a(n),n=n==n?n:0;return r(a(e),n,t)}},3673(e){e.exports=function(e){var n=-1,t=e==null?0:e.length,r=0,a=[];while(++n<t){var i=e[n];if(i)a[r++]=i}return a}},2078(e,n,t){var r=t(4528),a=t(3120),i=t(3007),o=t(6449);e.exports=function(){var e=arguments.length;if(!e)return[];var n=Array(e-1),t=arguments[0],s=e;while(s--)n[s-1]=arguments[s];return r(o(t)?i(t):[t],a(n,1))}},7334(e){e.exports=function(e){return function(){return e}}},4154(e,n,t){var r=t(3360),a=t(2e3),i=Object.prototype.hasOwnProperty;e.exports=a(function(e,n,t){i.call(e,t)?++e[t]:r(e,t,1)})},6245(e,n,t){var r=t(3915),a=t(3120),i=t(9302),o=t(3693);e.exports=i(function(e,n){return o(e)?r(e,a(n,1,o,!0)):[]})},6135(e,n,t){e.exports=t(9754)},5288(e){e.exports=function(e,n){return e===n||e!=e&&n!=n}},9747(e,n,t){var r=t(7277),a=t(3777),i=t(5389),o=t(6449),s=t(6800);e.exports=function(e,n,t){var l=o(e)?r:a;if(t&&s(e,n,t))n=void 0;return l(e,i(n,3))}},7309(e,n,t){e.exports=t(2006)(t(4713))},4713(e,n,t){var r=t(2523),a=t(5389),i=t(1489),o=Math.max;e.exports=function(e,n,t){var s=e==null?0:e.length;if(!s)return-1;var l=t==null?0:i(t);if(l<0)l=o(s+l,0);return r(e,a(n,3),l)}},826(e,n,t){var r=t(3220),a=t(641),i=t(5389);e.exports=function(e,n){return r(e,i(n,3),a)}},681(e,n,t){e.exports=t(2006)(t(4469))},4469(e,n,t){var r=t(2523),a=t(5389),i=t(1489),o=Math.max,s=Math.min;e.exports=function(e,n,t){var l=e==null?0:e.length;if(!l)return-1;var u=l-1;if(t!==void 0)u=i(t),u=t<0?o(l+u,0):s(u,l-1);return r(e,a(n,3),u,!0)}},7307(e,n,t){var r=t(3120),a=t(5378);e.exports=function(e,n){return r(a(e,n),1)}},5970(e,n,t){var r=t(3120);e.exports=function(e){return(e==null?0:e.length)?r(e,1):[]}},9754(e,n,t){var r=t(3729),a=t(909),i=t(4066),o=t(6449);e.exports=function(e,n){return(o(e)?r:a)(e,i(n))}},8156(e,n,t){var r=t(7422);e.exports=function(e,n,t){var a=e==null?void 0:r(e,n);return a===void 0?t:a}},1448(e,n,t){var r=t(426),a=t(9326);e.exports=function(e,n){return e!=null&&a(e,n,r)}},631(e,n,t){var r=t(8077),a=t(9326);e.exports=function(e,n){return e!=null&&a(e,n,r)}},3488(e){e.exports=function(e){return e}},5287(e,n,t){var r=t(4932),a=t(7185),i=t(9302),o=t(741);e.exports=i(function(e){var n=r(e,o);return n.length&&n[0]===e[0]?a(n):[]})},2428(e,n,t){var r=t(7534),a=t(346),i=Object.prototype,o=i.hasOwnProperty,s=i.propertyIsEnumerable;e.exports=r(function(){return arguments}())?r:function(e){return a(e)&&o.call(e,"callee")&&!s.call(e,"callee")}},6449(e){e.exports=Array.isArray},4894(e,n,t){var r=t(1882),a=t(294);e.exports=function(e){return e!=null&&a(e.length)&&!r(e)}},3693(e,n,t){var r=t(4894),a=t(346);e.exports=function(e){return a(e)&&r(e)}},3656(e,n,t){e=t.nmd(e);var r=t(9325),a=t(9935),i=n&&!n.nodeType&&n,o=i&&e&&!e.nodeType&&e,s=o&&o.exports===i?r.Buffer:void 0,l=(s?s.isBuffer:void 0)||a;e.exports=l},2193(e,n,t){var r=t(8984),a=t(5861),i=t(2428),o=t(6449),s=t(4894),l=t(3656),u=t(5527),c=t(7167),d=Object.prototype.hasOwnProperty;e.exports=function(e){if(e==null)return!0;if(s(e)&&(o(e)||"string"==typeof e||"function"==typeof e.splice||l(e)||c(e)||i(e)))return!e.length;var n=a(e);if(n=="[object Map]"||n=="[object Set]")return!e.size;if(u(e))return!r(e).length;for(var t in e)if(d.call(e,t))return!1;return!0}},2404(e,n,t){var r=t(270);e.exports=function(e,n){return r(e,n)}},1882(e,n,t){var r=t(2552),a=t(3805);e.exports=function(e){if(!a(e))return!1;var n=r(e);return n=="[object Function]"||n=="[object GeneratorFunction]"||n=="[object AsyncFunction]"||n=="[object Proxy]"}},294(e){e.exports=function(e){return"number"==typeof e&&e>-1&&e%1==0&&e<=0x1fffffffffffff}},7730(e,n,t){var r=t(9172),a=t(7301),i=t(6009),o=i&&i.isMap;e.exports=o?a(o):r},3805(e){e.exports=function(e){var n=typeof e;return e!=null&&(n=="object"||n=="function")}},346(e){e.exports=function(e){return!!e&&"object"==typeof e}},1331(e,n,t){var r=t(2552),a=t(8879),i=t(346),o=Function.prototype,s=Object.prototype,l=o.toString,u=s.hasOwnProperty,c=l.call(Object);e.exports=function(e){if(!i(e)||r(e)!="[object Object]")return!1;var n=a(e);if(n===null)return!0;var t=u.call(n,"constructor")&&n.constructor;return"function"==typeof t&&t instanceof t&&l.call(t)==c}},8440(e,n,t){var r=t(6038),a=t(7301),i=t(6009),o=i&&i.isSet;e.exports=o?a(o):r},4394(e,n,t){var r=t(2552),a=t(346);e.exports=function(e){return"symbol"==typeof e||a(e)&&r(e)=="[object Symbol]"}},7167(e,n,t){var r=t(4901),a=t(7301),i=t(6009),o=i&&i.isTypedArray;e.exports=o?a(o):r},5950(e,n,t){var r=t(695),a=t(8984),i=t(4894);e.exports=function(e){return i(e)?r(e):a(e)}},7241(e,n,t){var r=t(695),a=t(2903),i=t(4894);e.exports=function(e){return i(e)?r(e,!0):a(e)}},8090(e){e.exports=function(e){var n=e==null?0:e.length;if(n)return e[n-1]}},5378(e,n,t){var r=t(4932),a=t(5389),i=t(5128),o=t(6449);e.exports=function(e,n){return(o(e)?r:i)(e,a(n,3))}},3916(e,n,t){var r=t(3360),a=t(641),i=t(5389);e.exports=function(e,n){var t={};return n=i(n,3),a(e,function(e,a,i){r(t,a,n(e,a,i))}),t}},4506(e,n,t){var r=t(3599),a=t(3335),i=t(3488);e.exports=function(e){return e&&e.length?r(e,i,a):void 0}},104(e,n,t){var r=t(3661);function a(e,n){if("function"!=typeof e||n!=null&&"function"!=typeof n)throw TypeError("Expected a function");var t=function(){var r=n?n.apply(this,arguments):arguments[0],a=t.cache;if(a.has(r))return a.get(r);var i=e.apply(this,arguments);return t.cache=a.set(r,i)||a,i};return t.cache=new(a.Cache||r),t}a.Cache=r,e.exports=a},6048(e){e.exports=function(e){if("function"!=typeof e)throw TypeError("Expected a function");return function(){switch(arguments.length){case 0:return!e.call(this);case 1:return!e.call(this,arguments[0]);case 2:return!e.call(this,arguments[0],arguments[1]);case 3:return!e.call(this,arguments[0],arguments[1],arguments[2])}return!e.apply(this,arguments)}}},3950(e){e.exports=function(){}},179(e,n,t){var r=t(4932),a=t(9999),i=t(9931),o=t(1769),s=t(1791),l=t(3138),u=t(8816),c=t(3349);e.exports=u(function(e,n){var t={};if(e==null)return t;var u=!1;n=r(n,function(n){return n=o(n,e),u||(u=n.length>1),n}),s(e,c(e),t);if(u)t=a(t,7,l);var d=n.length;while(d--)i(t,n[d]);return t})},2037(e,n,t){var r=t(7216),a=t(1993),i=t(1489),o=t(3222);e.exports=function(e,n,t){e=o(e);var s=(n=i(n))?a(e):0;return n&&s<n?r(n-s,t)+e:e}},1086(e,n,t){var r=t(4932),a=t(5389),i=t(7420),o=t(3349);e.exports=function(e,n){if(e==null)return{};var t=r(o(e),function(e){return[e]});return n=a(n),i(e,t,function(e,t){return n(e,t[0])})}},583(e,n,t){var r=t(7237),a=t(7255),i=t(8586),o=t(7797);e.exports=function(e){return i(e)?r(o(e)):a(e)}},3181(e,n,t){e.exports=t(5508)()},8081(e,n,t){var r=t(9770),a=t(6574),i=t(5389),o=t(6449),s=t(6048);e.exports=function(e,n){return(o(e)?r:a)(e,s(i(n,3)))}},6944(e,n,t){e.exports=t(3893)("round")},2426(e,n,t){var r=t(4248),a=t(5389),i=t(916),o=t(6449),s=t(6800);e.exports=function(e,n,t){var l=o(e)?r:i;if(t&&s(e,n,t))n=void 0;return l(e,a(n,3))}},3031(e,n,t){var r=t(3120),a=t(6155),i=t(9302),o=t(6800);e.exports=i(function(e,n){if(e==null)return[];var t=n.length;if(t>1&&o(e,n[0],n[1]))n=[];else if(t>2&&o(n[0],n[1],n[2]))n=[n[0]];return a(e,r(n,1),[])})},3345(e){e.exports=function(){return[]}},9935(e){e.exports=function(){return!1}},6119(e,n,t){var r=t(7721),a=t(3488);e.exports=function(e){return e&&e.length?r(e,a):0}},1126(e,n,t){var r=t(5389),a=t(7721);e.exports=function(e,n){return e&&e.length?a(e,r(n,2)):0}},7779(e,n,t){var r=t(5160),a=t(1489);e.exports=function(e,n,t){var i=e==null?0:e.length;return!i?[]:(n=t||n===void 0?1:a(n),r(e,(n=i-n)<0?0:n,i))}},6638(e,n,t){var r=t(8096),a=t(4066),i=t(1489),o=Math.min;e.exports=function(e,n){if((e=i(e))<1||e>0x1fffffffffffff)return[];var t=0xffffffff,s=o(e,0xffffffff);n=a(n),e-=0xffffffff;var l=r(s,n);while(++t<e)n(t);return l}},7400(e,n,t){var r=t(9374),a=1/0;e.exports=function(e){return!e?e===0?e:0:(e=r(e))===a||e===-a?(e<0?-1:1)*17976931348623157e292:e==e?e:0}},1489(e,n,t){var r=t(7400);e.exports=function(e){var n=r(e),t=n%1;return n==n?t?n-t:n:0}},9374(e,n,t){var r=t(4128),a=t(3805),i=t(4394),o=/^[-+]0x[0-9a-f]+$/i,s=/^0b[01]+$/i,l=/^0o[0-7]+$/i,u=parseInt;e.exports=function(e){if("number"==typeof e)return e;if(i(e))return NaN;if(a(e)){var n="function"==typeof e.valueOf?e.valueOf():e;e=a(n)?n+"":n}if("string"!=typeof e)return e===0?e:+e;e=r(e);var t=s.test(e);return t||l.test(e)?u(e.slice(2),t?2:8):o.test(e)?NaN:+e}},3222(e,n,t){var r=t(7556);e.exports=function(e){return e==null?"":r(e)}},299(e,n,t){var r=t(3120),a=t(9302),i=t(5765),o=t(3693);e.exports=a(function(e){return i(r(e,1,o,!0))})},3375(e,n,t){var r=t(5765);e.exports=function(e){return e&&e.length?r(e):[]}},5880(e,n,t){var r=t(514),a=t(5950);e.exports=function(e){return e==null?[]:r(e,a(e))}},1648(e,n,t){var r=t(3915),a=t(9302),i=t(3693);e.exports=a(function(e,n){return i(e)?r(e,n):[]})},7452(e){var n=function(e){"use strict";var n=Object.prototype,t=n.hasOwnProperty,r=Object.defineProperty||function(e,n,t){e[n]=t.value},a,i=Symbol,o=i.iterator||"@@iterator",s=i.asyncIterator||"@@asyncIterator",l=i.toStringTag||"@@toStringTag";function u(e,n,t){return Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}),e[n]}try{u({},"")}catch{u=function(e,n,t){return e[n]=t}}function c(e,n,t,a){var i=Object.create((n&&n.prototype instanceof g?n:g).prototype);return r(i,"_invoke",{value:function(e,n,t){var r=f;return function(a,i){if(r===p)throw Error("Generator is already running");if(r===h){if(a==="throw")throw i;return j()}for(t.method=a,t.arg=i;;){var o=t.delegate;if(o){var s=_(o,t);if(s){if(s===v)continue;return s}}if(t.method==="next")t.sent=t._sent=t.arg;else if(t.method==="throw"){if(r===f){r=h;throw t.arg}t.dispatchException(t.arg)}else if(t.method==="return")t.abrupt("return",t.arg);r=p;var l=d(e,n,t);if(l.type==="normal"){r=t.done?h:A;if(l.arg===v)continue;return{value:l.arg,done:t.done}}if(l.type==="throw")r=h,t.method="throw",t.arg=l.arg}}}(e,t,new S(a||[]))}),i}e.wrap=c;function d(e,n,t){try{return{type:"normal",arg:e.call(n,t)}}catch(e){return{type:"throw",arg:e}}}var f="suspendedStart",A="suspendedYield",p="executing",h="completed",v={};function g(){}function m(){}function x(){}var b={};u(b,o,function(){return this});var C=Object.getPrototypeOf,y=C&&C(C($([])));if(y&&y!==n&&t.call(y,o))b=y;var B=x.prototype=g.prototype=Object.create(b);m.prototype=x,r(B,"constructor",{value:x,configurable:!0}),r(x,"constructor",{value:m,configurable:!0}),m.displayName=u(x,l,"GeneratorFunction");function w(e){["next","throw","return"].forEach(function(n){u(e,n,function(e){return this._invoke(n,e)})})}e.isGeneratorFunction=function(e){var n="function"==typeof e&&e.constructor;return n?n===m||(n.displayName||n.name)==="GeneratorFunction":!1},e.mark=function(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,x):(e.__proto__=x,u(e,l,"GeneratorFunction")),e.prototype=Object.create(B),e},e.awrap=function(e){return{__await:e}};function I(e,n){function a(r,i,o,s){var l=d(e[r],e,i);if(l.type==="throw")s(l.arg);else{var u=l.arg,c=u.value;return c&&"object"==typeof c&&t.call(c,"__await")?n.resolve(c.__await).then(function(e){a("next",e,o,s)},function(e){a("throw",e,o,s)}):n.resolve(c).then(function(e){u.value=e,o(u)},function(e){return a("throw",e,o,s)})}}var i;r(this,"_invoke",{value:function(e,t){function r(){return new n(function(n,r){a(e,t,n,r)})}return i=i?i.then(r,r):r()}})}w(I.prototype),u(I.prototype,s,function(){return this}),e.AsyncIterator=I,e.async=function(n,t,r,a,i){if(i===void 0)i=Promise;var o=new I(c(n,t,r,a),i);return e.isGeneratorFunction(t)?o:o.next().then(function(e){return e.done?e.value:o.next()})};function _(e,n){var t=n.method,r=e.iterator[t];if(r===a){n.delegate=null;if(t==="throw"&&e.iterator.return){n.method="return",n.arg=a,_(e,n);if(n.method==="throw")return v}if(t!=="return")n.method="throw",n.arg=TypeError("The iterator does not provide a '"+t+"' method");return v}var i=d(r,e.iterator,n.arg);if(i.type==="throw")return n.method="throw",n.arg=i.arg,n.delegate=null,v;var o=i.arg;if(!o)return n.method="throw",n.arg=TypeError("iterator result is not an object"),n.delegate=null,v;if(!o.done)return o;n[e.resultName]=o.value,n.next=e.nextLoc;if(n.method!=="return")n.method="next",n.arg=a;return n.delegate=null,v}w(B),u(B,l,"Generator"),u(B,o,function(){return this}),u(B,"toString",function(){return"[object Generator]"});function k(e){var n={tryLoc:e[0]};if(1 in e)n.catchLoc=e[1];if(2 in e)n.finallyLoc=e[2],n.afterLoc=e[3];this.tryEntries.push(n)}function E(e){var n=e.completion||{};n.type="normal",delete n.arg,e.completion=n}function S(e){this.tryEntries=[{tryLoc:"root"}],e.forEach(k,this),this.reset(!0)}e.keys=function(e){var n=Object(e),t=[];for(var r in n)t.push(r);return t.reverse(),function e(){while(t.length){var r=t.pop();if(r in n)return e.value=r,e.done=!1,e}return e.done=!0,e}};function $(e){if(e){var n=e[o];if(n)return n.call(e);if("function"==typeof e.next)return e;if(!isNaN(e.length)){var r=-1,i=function n(){while(++r<e.length)if(t.call(e,r))return n.value=e[r],n.done=!1,n;return n.value=a,n.done=!0,n};return i.next=i}}return{next:j}}e.values=$;function j(){return{value:a,done:!0}}return S.prototype={constructor:S,reset:function(e){this.prev=0,this.next=0,this.sent=this._sent=a,this.done=!1,this.delegate=null,this.method="next",this.arg=a,this.tryEntries.forEach(E);if(!e)for(var n in this)if(n.charAt(0)==="t"&&t.call(this,n)&&!isNaN(+n.slice(1)))this[n]=a},stop:function(){this.done=!0;var e=this.tryEntries[0].completion;if(e.type==="throw")throw e.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var n=this;function r(t,r){s.type="throw",s.arg=e,n.next=t;if(r)n.method="next",n.arg=a;return!!r}for(var i=this.tryEntries.length-1;i>=0;--i){var o=this.tryEntries[i],s=o.completion;if(o.tryLoc==="root")return r("end");if(o.tryLoc<=this.prev){var l=t.call(o,"catchLoc"),u=t.call(o,"finallyLoc");if(l&&u){if(this.prev<o.catchLoc)return r(o.catchLoc,!0);if(this.prev<o.finallyLoc)return r(o.finallyLoc)}else if(l){if(this.prev<o.catchLoc)return r(o.catchLoc,!0)}else if(u){if(this.prev<o.finallyLoc)return r(o.finallyLoc)}else throw Error("try statement without catch or finally")}}},abrupt:function(e,n){for(var r=this.tryEntries.length-1;r>=0;--r){var a=this.tryEntries[r];if(a.tryLoc<=this.prev&&t.call(a,"finallyLoc")&&this.prev<a.finallyLoc){var i=a;break}}if(i&&(e==="break"||e==="continue")&&i.tryLoc<=n&&n<=i.finallyLoc)i=null;var o=i?i.completion:{};return o.type=e,o.arg=n,i?(this.method="next",this.next=i.finallyLoc,v):this.complete(o)},complete:function(e,n){if(e.type==="throw")throw e.arg;if(e.type==="break"||e.type==="continue")this.next=e.arg;else if(e.type==="return")this.rval=this.arg=e.arg,this.method="return",this.next="end";else if(e.type==="normal"&&n)this.next=n;return v},finish:function(e){for(var n=this.tryEntries.length-1;n>=0;--n){var t=this.tryEntries[n];if(t.finallyLoc===e)return this.complete(t.completion,t.afterLoc),E(t),v}},catch:function(e){for(var n=this.tryEntries.length-1;n>=0;--n){var t=this.tryEntries[n];if(t.tryLoc===e){var r=t.completion;if(r.type==="throw"){var a=r.arg;E(t)}return a}}throw Error("illegal catch attempt")},delegateYield:function(e,n,t){this.delegate={iterator:$(e),resultName:n,nextLoc:t};if(this.method==="next")this.arg=a;return v}},e}(e.exports);try{regeneratorRuntime=n}catch{"object"==typeof globalThis?globalThis.regeneratorRuntime=n:Function("r","regeneratorRuntime = r")(n)}},7747(e,n,t){let r={"./en.json":[5725,[981]],"./ja.json":[2755,[172]],"./ko.json":[7684,[375]],"./th.json":[7466,[566]],"./zh-Hans.json":[9519,[161]]};function a(e){try{if(!t.o(r,e))return Promise.resolve().then(()=>{let n=Error("Cannot find module '"+e+"'");n.code="MODULE_NOT_FOUND";throw n})}catch(e){return Promise.reject(e)}let n=r[e],a=n[0];return t.e(n[1][0]).then(()=>t.t(a,19))}a.keys=()=>Object.keys(r),a.id=7747,e.exports=a}},n={};function t(r){var a=n[r];if(a!==void 0)return a.exports;var i=n[r]={id:r,loaded:!1,exports:{}};return e[r](i,i.exports,t),i.loaded=!0,i.exports}t.m=e,t.n=e=>{var a=e&&e.__esModule?()=>e.default:()=>e;return t.d(a,{a}),a},t.cw=e=>{var n;return()=>{if(e){var t=e;e=0,n={exports:{}},t.call(n.exports,n,n.exports)}return n.exports}};var r=Object.getPrototypeOf,a;t.t=function(e,n){if(n&1)e=this(e);if(n&8)return e;if("object"==typeof e&&e)if(n&4&&e.__esModule||n&16&&"function"==typeof e.then)return e;var i=Object.create(null);t.r(i);var o=Object.create(null);a=a||[null,r({}),r([]),r(r)];for(var s=n&2&&e;("object"==typeof s||"function"==typeof s)&&!~a.indexOf(s);s=r(s))Object.getOwnPropertyNames(s).forEach(n=>o[n]=()=>e[n]);return o.default=()=>e,t.d(i,o),i},t.d=(e,n)=>{if(Array.isArray(n)){var r=0;while(r<n.length){var a=n[r++],i=n[r++],o={enumerable:!0,[i?"get":"value"]:i||n[r++]};if(!t.o(e,a))Object.defineProperty(e,a,o)}}else for(var a in n)if(t.o(n,a)&&!t.o(e,a))Object.defineProperty(e,a,{enumerable:!0,get:n[a]})},t.f={},t.e=e=>{var n=[];return t.f.j(e,n),Promise.all(n)},t.u=e=>({161:"lang4",172:"lang1",375:"lang2",566:"lang3",981:"lang0"}[e]+"."+{161:"03512bd3306d0260",172:"5ca3750eac63d38a",375:"45e3f39528345c56",566:"022e520bd06f39a8",981:"417f92ba7d12814f"}[e]+".bundle.js"),t.g=function(){if("object"==typeof globalThis)return globalThis;try{return this||Function("return this")()}catch{if("object"==typeof window)return window}}(),t.o=(e,n)=>Object.prototype.hasOwnProperty.call(e,n);var i={};t.l=(e,n,r,a)=>{if(i[e]){i[e].push(n);return}var o,s;if(r!==void 0){var l=document.getElementsByTagName("script");for(var u=0;u<l.length;u++){var c=l[u];if((c.getAttribute("src")==e||c.getAttribute("data-webpack")=="werewolfkiller:"+r)&&/^(module|(text|application)\/(x-)?(java|ecma)script)?$/i.test(c.type)){o=c;break}}}if(!o){s=!0,(o=document.createElement("script")).charset="utf-8";if(t.nc)o.setAttribute("nonce",t.nc);o.setAttribute("data-webpack","werewolfkiller:"+r),o.src=e}i[e]=[n];var d=(n,t)=>{o.onerror=o.onload=null,clearTimeout(f);var r=i[e];delete i[e],r?.forEach(e=>e(t)),o.parentNode?.removeChild(o);if(n)return n(t)},f=setTimeout(d.bind(0,0,{type:"timeout",target:o}),12e4);o.onerror=d.bind(0,o.onerror),o.onload=d.bind(0,o.onload),s&&document.head.appendChild(o)},t.r=e=>Object.defineProperties(e,{[Symbol.toStringTag]:{value:"Module"},__esModule:{value:!0}}),t.nmd=e=>{e.paths=[];if(!e.children)e.children=[];return e};var o;if(typeof document<"u"){var s=document.currentScript;o=s&&/^script$/i.test(s.tagName)&&s.src||document.baseURI}else if(typeof importScripts<"u")o=location+"";if(!o)throw Error("Automatic publicPath is not supported in this browser");t.p=o.replace(/^blob:|[?#].*$/g,"").replace(/\/[^/]+$/,"/");var l={792:0};t.f.j=(e,n)=>{var r=t.o(l,e)?l[e]:void 0;if(r!==0)if(r)n.push(r[2]);else{var a=new Promise((n,t)=>r=l[e]=[n,t]);n.push(r[2]=a);var i=Error();t.l(t.p+t.u(e),n=>{if(t.o(l,e)){if((r=l[e])!==0)l[e]=void 0;if(r){var a=n&&(n.type==="load"?"missing":n.type),o=n?.target?.src;i.message="Loading chunk "+e+` failed.
(`+a+": "+o+")",i.name="ChunkLoadError",i.type=a,i.request=o,i.event=n,r[1](i)}}},"chunk-"+e,e)}};var u=(e,n)=>{let[r,a,i]=n;var o,s;if(r.some(e=>l[e]!==0)){for(o in a)if(t.o(a,o))t.m[o]=a[o];if(i)i(t)}if(e)e(n);for(s of r){if(t.o(l,s)&&l[s])l[s][0]();l[s]=0}},c=self.webpackChunkwerewolfkiller;if(!Array.isArray(c))c=self.webpackChunkwerewolfkiller=[];c.forEach(u.bind(0,0)),c.push=u.bind(0,c.push.bind(c)),t.nc=void 0,(()=>{"use strict";var e=t.cw((e,n)=>{let r=t.p+"d7443dc0885b2385d64760a2483d4f24.png";t.d(n,["A",0,r])}),Bn,yt,Dr,Hr,Yi,n=t.cw(e=>{var n=[];function t(e){for(var t=-1,r=0;r<n.length;r++)if(n[r].identifier===e){t=r;break}return t}function r(e,r){var i={},o=[];for(var s=0;s<e.length;s++){var l=e[s],u=r.base?l[0]+r.base:l[0],c=i[u]||0,d=`${u} ${c}`;i[u]=c+1;var f=t(d),A={css:l[1],media:l[2],sourceMap:l[3]};f!==-1?(n[f].references++,n[f].updater(A)):n.push({identifier:d,updater:a(A,r),references:1}),o.push(d)}return o}function a(e,n){var t=n.domAPI(n);return t.update(e),function(n){if(n){if(n.css===e.css&&n.media===e.media&&n.sourceMap===e.sourceMap)return;t.update(e=n)}else t.remove()}}e.exports=function(e,a){a=a||{};var i=r(e||[],a);return function(e){e=e||[];for(var o=0;o<i.length;o++)n[t(i[o])].references--;var s=r(e,a);for(var l=0;l<i.length;l++){var u=t(i[l]);if(n[u].references===0)n[u].updater(),n.splice(u,1)}i=s}}}),r=t.cw(e=>{var n={};e.exports=function(e,t){var r=function(e){if(typeof n[e]>"u"){var t=document.querySelector(e);if(window.HTMLIFrameElement&&t instanceof window.HTMLIFrameElement)try{t=t.contentDocument.head}catch{t=null}n[e]=t}return n[e]}(e);if(!r)throw Error("Couldn't find a style target. This probably means that the value for the 'insert' parameter is invalid.");r.appendChild(t)}}),a=t.cw(e=>{e.exports=function(e){var n=document.createElement("style");return e.setAttributes(n,e.attributes),e.insert(n),n}}),i=t.cw(e=>{e.exports=function(e){var n=t.nc;if(n)e.setAttribute("nonce",n)}}),o=t.cw(e=>{e.exports=function(e){var n=e.insertStyleElement(e);return{update:function(t){!function(e,n,t){var r=t.css,a=t.media,i=t.sourceMap;a?e.setAttribute("media",a):e.removeAttribute("media");if(i&&typeof btoa<"u")r+=`\n/*# sourceMappingURL=data:application/json;base64,${btoa(unescape(encodeURIComponent(JSON.stringify(i))))} */`;n.styleTagTransform(r,e)}(n,e,t)},remove:function(){n.parentNode===null||n.parentNode.removeChild(n)}}}}),s=t.cw(e=>{e.exports=function(e,n){if(n.styleSheet)n.styleSheet.cssText=e;else{while(n.firstChild)n.removeChild(n.firstChild);n.appendChild(document.createTextNode(e))}}}),l=t.cw(e=>{e.exports=t.p+"en.36ce61fc393fea6d.woff2"}),u=t.cw(e=>{e.exports=t.p+"ja.d3f211dc704150a6.woff2"}),c=t.cw(e=>{e.exports=t.p+"ko.fd8f65894d28c699.woff2"}),d=t.cw(e=>{e.exports=t.p+"th.19ad218cd101ab2c.woff2"}),f=t.cw(e=>{e.exports=t.p+"zh-Hans.d22200e4fa36292f.woff2"}),A=t.cw(e=>{e.exports=t.p+"zh-Hant.dbd439e39696d262.woff2"});t(7452);var p=Object.freeze({});function h(e){return e==null}function v(e){return e!=null}function g(e){return e===!0}function m(e){return"string"==typeof e||"number"==typeof e||"symbol"==typeof e||"boolean"==typeof e}function x(e){return!!e&&"object"==typeof e}var b=Object.prototype.toString;function C(e){return b.call(e)==="[object Object]"}function y(e){return b.call(e)==="[object RegExp]"}function B(e){var n=parseFloat(String(e));return n>=0&&Math.floor(n)===n&&isFinite(e)}function w(e){return v(e)&&"function"==typeof e.then&&"function"==typeof e.catch}function I(e){return e==null?"":Array.isArray(e)||C(e)&&e.toString===b?JSON.stringify(e,null,2):String(e)}function _(e){var n=parseFloat(e);return isNaN(n)?e:n}function k(e,n){var t=Object.create(null),r=e.split(",");for(var a=0;a<r.length;a++)t[r[a]]=!0;return n?function(e){return t[e.toLowerCase()]}:function(e){return t[e]}}k("slot,component",!0);var E=k("key,ref,slot,slot-scope,is");function S(e,n){if(e.length){var t=e.indexOf(n);if(t>-1)return e.splice(t,1)}}var $=Object.prototype.hasOwnProperty;function j(e,n){return $.call(e,n)}function O(e){var n=Object.create(null);return function(t){return n[t]||(n[t]=e(t))}}var ee=/-(\w)/g,z=O(function(e){return e.replace(ee,function(e,n){return n?n.toUpperCase():""})}),ne=O(function(e){return e.charAt(0).toUpperCase()+e.slice(1)}),te=/\B([A-Z])/g,re=O(function(e){return e.replace(te,"-$1").toLowerCase()}),ae=Function.prototype.bind?function(e,n){return e.bind(n)}:function(e,n){function t(t){var r=arguments.length;return r?r>1?e.apply(n,arguments):e.call(n,t):e.call(n)}return t._length=e.length,t};function ie(e,n){n=n||0;var t=e.length-n,r=Array(t);while(t--)r[t]=e[t+n];return r}function R(e,n){for(var t in n)e[t]=n[t];return e}function oe(e){var n={};for(var t=0;t<e.length;t++)if(e[t])R(n,e[t]);return n}function T(e,n,t){}var se=function(e,n,t){return!1},le=function(e){return e};function ue(e,n){if(e===n)return!0;var t=x(e),r=x(n);if(t&&r)try{var a=Array.isArray(e),i=Array.isArray(n);if(a&&i)return e.length===n.length&&e.every(function(e,t){return ue(e,n[t])});if(e instanceof Date&&n instanceof Date)return e.getTime()===n.getTime();if(!a&&!i){var o=Object.keys(e),s=Object.keys(n);return o.length===s.length&&o.every(function(t){return ue(e[t],n[t])})}return!1}catch{return!1}return!t&&!r?String(e)===String(n):!1}function ce(e,n){for(var t=0;t<e.length;t++)if(ue(e[t],n))return t;return-1}function de(e){var n=!1;return function(){if(!n)n=!0,e.apply(this,arguments)}}var fe=["component","directive","filter"],Ae=["beforeCreate","created","beforeMount","mounted","beforeUpdate","updated","beforeDestroy","destroyed","activated","deactivated","errorCaptured","serverPrefetch"],P={optionMergeStrategies:Object.create(null),silent:!1,productionTip:!1,devtools:!1,performance:!1,errorHandler:null,warnHandler:null,ignoredElements:[],keyCodes:Object.create(null),isReservedTag:se,isReservedAttr:se,isUnknownElement:se,getTagNamespace:T,parsePlatformTagName:le,mustUseProp:se,async:!0,_lifecycleHooks:Ae},pe=/a-zA-Z\u00B7\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u037D\u037F-\u1FFF\u200C-\u200D\u203F-\u2040\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD/;function he(e){var n=(e+"").charCodeAt(0);return n===36||n===95}function ve(e,n,t,r){Object.defineProperty(e,n,{value:t,enumerable:!!r,writable:!0,configurable:!0})}var ge=new RegExp("[^"+pe.source+".$_\\d]"),me="__proto__"in{},L=typeof window<"u",xe=typeof WXEnvironment<"u"&&!!WXEnvironment.platform,be=xe&&WXEnvironment.platform.toLowerCase(),M=L&&window.navigator.userAgent.toLowerCase(),Ce=M&&/msie|trident/.test(M),ye=M&&M.indexOf("msie 9.0")>0,Be=M&&M.indexOf("edge/")>0,we=(M&&M.indexOf("android")>0,M&&/iphone|ipad|ipod|ios/.test(M)||be==="ios"),Ie=(M&&/chrome\/\d+/.test(M),M&&/phantomjs/.test(M),M&&M.match(/firefox\/(\d+)/));var _e={}.watch,ke=!1;if(L)try{var Ee={};Object.defineProperty(Ee,"passive",{get:function(){ke=!0}}),window.addEventListener("test-passive",null,Ee)}catch{}var Se,$e=function(){if(Se===void 0)Se=!L&&!xe&&typeof t.g<"u"?t.g.process&&t.g.process.env.VUE_ENV==="server":!1;return Se},je=L&&window.__VUE_DEVTOOLS_GLOBAL_HOOK__;function Oe(e){return"function"==typeof e&&/native code/.test(e.toString())}var ze=Oe(Symbol)&&typeof Reflect<"u"&&Oe(Reflect.ownKeys),Re;Re=Oe(Set)?Set:function(){function e(){this.set=Object.create(null)}return e.prototype.has=function(e){return this.set[e]===!0},e.prototype.add=function(e){this.set[e]=!0},e.prototype.clear=function(){this.set=Object.create(null)},e}();var Te=T,Pe=0,N=function(){this.id=Pe++,this.subs=[]};N.prototype.addSub=function(e){this.subs.push(e)},N.prototype.removeSub=function(e){S(this.subs,e)},N.prototype.depend=function(){if(N.target)N.target.addDep(this)},N.prototype.notify=function(){var e=this.subs.slice();for(var n=0,t=e.length;n<t;n++)e[n].update()},N.target=null;var Le=[];function Me(e){Le.push(e),N.target=e}function Ne(){Le.pop(),N.target=Le[Le.length-1]}var D=function(e,n,t,r,a,i,o,s){this.tag=e,this.data=n,this.children=t,this.text=r,this.elm=a,this.ns=void 0,this.context=i,this.fnContext=void 0,this.fnOptions=void 0,this.fnScopeId=void 0,this.key=n&&n.key,this.componentOptions=o,this.componentInstance=void 0,this.parent=void 0,this.raw=!1,this.isStatic=!1,this.isRootInsert=!0,this.isComment=!1,this.isCloned=!1,this.isOnce=!1,this.asyncFactory=s,this.asyncMeta=void 0,this.isAsyncPlaceholder=!1},De={child:{configurable:!0}};De.child.get=function(){return this.componentInstance},Object.defineProperties(D.prototype,De);var qe=function(e){if(e===void 0)e="";var n=new D;return n.text=e,n.isComment=!0,n};function Ue(e){return new D(void 0,void 0,void 0,String(e))}function We(e){var n=new D(e.tag,e.data,e.children&&e.children.slice(),e.text,e.elm,e.context,e.componentOptions,e.asyncFactory);return n.ns=e.ns,n.isStatic=e.isStatic,n.key=e.key,n.isComment=e.isComment,n.fnContext=e.fnContext,n.fnOptions=e.fnOptions,n.fnScopeId=e.fnScopeId,n.asyncMeta=e.asyncMeta,n.isCloned=!0,n}var Qe=Array.prototype,Fe=Object.create(Qe);["push","pop","shift","unshift","splice","sort","reverse"].forEach(function(e){var n=Qe[e];ve(Fe,e,function(){var t=[],r=arguments.length;while(r--)t[r]=arguments[r];var a=n.apply(this,t),i=this.__ob__,o;switch(e){case"push":case"unshift":o=t;break;case"splice":o=t.slice(2)}if(o)i.observeArray(o);return i.dep.notify(),a})});var He=Object.getOwnPropertyNames(Fe),Ve=!0;function Ke(e){Ve=e}var Ye=function(e){this.value=e,this.dep=new N,this.vmCount=0,ve(e,"__ob__",this);if(Array.isArray(e)){if(me)e.__proto__=Fe;else for(var n=0,t=He.length;n<t;n++){var r=He[n];ve(e,r,Fe[r])}this.observeArray(e)}else this.walk(e)};Ye.prototype.walk=function(e){var n=Object.keys(e);for(var t=0;t<n.length;t++)Ze(e,n[t])},Ye.prototype.observeArray=function(e){for(var n=0,t=e.length;n<t;n++)Ge(e[n])};function Ge(e,n){if(!x(e)||e instanceof D)return;var t;if(j(e,"__ob__")&&e.__ob__ instanceof Ye)t=e.__ob__;else if(Ve&&!$e()&&(Array.isArray(e)||C(e))&&Object.isExtensible(e)&&!e._isVue)t=new Ye(e);if(n&&t)t.vmCount++;return t}function Ze(e,n,t,r,a){var i=new N,o=Object.getOwnPropertyDescriptor(e,n);if(o&&o.configurable===!1)return;var s=o&&o.get,l=o&&o.set;if((!s||l)&&arguments.length===2)t=e[n];var u=!a&&Ge(t);Object.defineProperty(e,n,{enumerable:!0,configurable:!0,get:function(){var n=s?s.call(e):t;if(N.target){i.depend();if(u)u.dep.depend(),Array.isArray(n)&&en(n)}return n},set:function(n){var r=s?s.call(e):t;if(n===r||n!=n&&r!=r)return;if(s&&!l)return;l?l.call(e,n):t=n,u=!a&&Ge(n),i.notify()}})}function Xe(e,n,t){if(Array.isArray(e)&&B(n))return e.length=Math.max(e.length,n),e.splice(n,1,t),t;if(n in e&&!(n in Object.prototype))return e[n]=t,t;var r=e.__ob__;return e._isVue||r&&r.vmCount?t:!r?(e[n]=t,t):(Ze(r.value,n,t),r.dep.notify(),t)}function Je(e,n){if(Array.isArray(e)&&B(n)){e.splice(n,1);return}var t=e.__ob__;if(e._isVue||t&&t.vmCount)return;if(j(e,n))delete e[n],t&&t.dep.notify()}function en(e){for(var n=void 0,t=0,r=e.length;t<r;t++)(n=e[t])&&n.__ob__&&n.__ob__.dep.depend(),Array.isArray(n)&&en(n)}var nn=P.optionMergeStrategies;function tn(e,n){if(!n)return e;var t,r,a,i=ze?Reflect.ownKeys(n):Object.keys(n);for(var o=0;o<i.length;o++)if((t=i[o])!=="__ob__"){r=e[t],a=n[t];if(!j(e,t))Xe(e,t,a);else if(r!==a&&C(r)&&C(a))tn(r,a)}return e}function rn(e,n,t){return!t?!n?e:e?function(){return tn("function"==typeof n?n.call(this,this):n,"function"==typeof e?e.call(this,this):e)}:n:function(){var r="function"==typeof n?n.call(t,t):n,a="function"==typeof e?e.call(t,t):e;return r?tn(r,a):a}}nn.data=function(e,n,t){return!t?n&&"function"!=typeof n?e:rn(e,n):rn(e,n,t)};function an(e,n){var t=n?e?e.concat(n):Array.isArray(n)?n:[n]:e;return t&&function(e){var n=[];for(var t=0;t<e.length;t++)if(n.indexOf(e[t])===-1)n.push(e[t]);return n}(t)}Ae.forEach(function(e){nn[e]=an});function on(e,n,t,r){var a=Object.create(e||null);return n?R(a,n):a}fe.forEach(function(e){nn[e+"s"]=on}),nn.watch=function(e,n,t,r){if(e===_e)e=void 0;if(n===_e)n=void 0;if(!n)return Object.create(e||null);if(!e)return n;var a={};R(a,e);for(var i in n){var o=a[i],s=n[i];if(o&&!Array.isArray(o))o=[o];a[i]=o?o.concat(s):Array.isArray(s)?s:[s]}return a},nn.props=nn.methods=nn.inject=nn.computed=function(e,n,t,r){if(!e)return n;var a=Object.create(null);R(a,e);if(n)R(a,n);return a},nn.provide=rn;var sn=function(e,n){return n===void 0?e:n};function ln(e,n,t){if("function"==typeof n)n=n.options;!function(e){var t=e.props;if(t){var r={},a,i;if(Array.isArray(t)){a=t.length;while(a--)if("string"==typeof(i=t[a]))r[z(i)]={type:null}}else if(C(t))for(var s in t)i=t[s],r[z(s)]=C(i)?i:{type:i};e.props=r}}(n),function(e){var t=e.inject;if(t){var r=e.inject={};if(Array.isArray(t))for(var a=0;a<t.length;a++)r[t[a]]={from:t[a]};else if(C(t))for(var i in t){var o=t[i];r[i]=C(o)?R({from:i},o):{from:o}}}}(n),function(e){var n=e.directives;if(n)for(var t in n){var r=n[t];if("function"==typeof r)n[t]={bind:r,update:r}}}(n);if(!n._base){if(n.extends)e=ln(e,n.extends,t);if(n.mixins)for(var r=0,a=n.mixins.length;r<a;r++)e=ln(e,n.mixins[r],t)}var i={},o;for(o in e)s(o);for(o in n)if(!j(e,o))s(o);function s(r){i[r]=(nn[r]||sn)(e[r],n[r],t,r)}return i}function un(e,n,t,r){if("string"==typeof t){var a=e[n];if(j(a,t))return a[t];var i=z(t);if(j(a,i))return a[i];var o=ne(i);if(j(a,o))return a[o];return a[t]||a[i]||a[o]}}function cn(e,n,t,r){var a=n[e],i=!j(t,e),o=t[e],s=pn(Boolean,a.type);if(s>-1)if(i&&!j(a,"default"))o=!1;else if(o===""||o===re(e)){var l=pn(String,a.type);if(l<0||s<l)o=!0}if(o===void 0){o=function(e,n,t){if(j(n,"default")){var r=n.default;return e&&e.$options.propsData&&e.$options.propsData[t]===void 0&&e._props[t]!==void 0?e._props[t]:"function"==typeof r&&fn(n.type)!=="Function"?r.call(e):r}}(r,a,e);var u=Ve;Ke(!0),Ge(o),Ke(u)}return o}var dn=/^\s*function (\w+)/;function fn(e){var n=e&&e.toString().match(dn);return n?n[1]:""}function An(e,n){return fn(e)===fn(n)}function pn(e,n){if(!Array.isArray(n))return An(n,e)?0:-1;for(var t=0,r=n.length;t<r;t++)if(An(n[t],e))return t;return-1}function hn(e,n,t){Me();try{if(n){var r=n;while(r=r.$parent){var a=r.$options.errorCaptured;if(a)for(var i=0;i<a.length;i++)try{if(a[i].call(r,e,n,t)===!1)return}catch(e){gn(e,r,"errorCaptured hook")}}}gn(e,n,t)}finally{Ne()}}function vn(e,n,t,r,a){var i;try{if((i=t?e.apply(n,t):e.call(n))&&!i._isVue&&w(i)&&!i._handled)i.catch(function(e){return hn(e,r,a+" (Promise/async)")}),i._handled=!0}catch(e){hn(e,r,a)}return i}function gn(e,n,t){if(P.errorHandler)try{return P.errorHandler.call(null,e,n,t)}catch(n){if(n!==e)mn(n)}mn(e)}function mn(e,n,t){if((L||xe)&&typeof console<"u")console.error(e);else throw e}var xn=!1,bn=[],Cn=!1;function yn(){Cn=!1;var e=bn.slice(0);bn.length=0;for(var n=0;n<e.length;n++)e[n]()}if(Oe(Promise)){var wn=Promise.resolve();Bn=function(){wn.then(yn);if(we)setTimeout(T)},xn=!0}else if(!Ce&&typeof MutationObserver<"u"&&(Oe(MutationObserver)||MutationObserver.toString()==="[object MutationObserverConstructor]")){var In=1,_n=new MutationObserver(yn),kn=document.createTextNode(String(In));_n.observe(kn,{characterData:!0}),Bn=function(){kn.data=String(In=(In+1)%2)},xn=!0}else Bn=typeof setImmediate<"u"&&Oe(setImmediate)?function(){setImmediate(yn)}:function(){setTimeout(yn,0)};function En(e,n){var t;bn.push(function(){if(e)try{e.call(n)}catch(e){hn(e,n,"nextTick")}else if(t)t(n)});if(!Cn)Cn=!0,Bn();if(!e)return new Promise(function(e){t=e})}var Sn=new Re;function $n(e){jn(e,Sn),Sn.clear()}function jn(e,n){var t,r,a=Array.isArray(e);if(!a&&!x(e)||Object.isFrozen(e)||e instanceof D)return;if(e.__ob__){var i=e.__ob__.dep.id;if(n.has(i))return;n.add(i)}if(a){t=e.length;while(t--)jn(e[t],n)}else{t=(r=Object.keys(e)).length;while(t--)jn(e[r[t]],n)}}var On=O(function(e){var n=e.charAt(0)==="&",t=(e=n?e.slice(1):e).charAt(0)==="~",r=(e=t?e.slice(1):e).charAt(0)==="!";return{name:e=r?e.slice(1):e,once:t,capture:r,passive:n}});function zn(e,n){function t(){var e=t.fns;if(!Array.isArray(e))return vn(e,null,arguments,n,"v-on handler");var r=e.slice();for(var a=0;a<r.length;a++)vn(r[a],null,arguments,n,"v-on handler")}return t.fns=e,t}function Rn(e,n,t,r,a,i){var o,l,u,c;for(o in e){l=e[o],u=n[o],c=On(o);if(!h(l))if(h(u)){if(h(l.fns))l=e[o]=zn(l,i);if(g(c.once))l=e[o]=a(c.name,l,c.capture);t(c.name,l,c.capture,c.passive,c.params)}else if(l!==u)u.fns=l,e[o]=u}for(o in n)if(h(e[o]))r((c=On(o)).name,n[o],c.capture)}function Tn(e,n,t){if(e instanceof D)e=e.data.hook||(e.data.hook={});var r,a=e[n];function i(){t.apply(this,arguments),S(r.fns,i)}h(a)?r=zn([i]):v(a.fns)&&g(a.merged)?(r=a).fns.push(i):r=zn([a,i]),r.merged=!0,e[n]=r}function Pn(e,n,t,r,a){if(v(n)){if(j(n,t)){e[t]=n[t];if(!a)delete n[t];return!0}if(j(n,r)){e[t]=n[r];if(!a)delete n[r];return!0}}return!1}function Ln(e){return m(e)?[Ue(e)]:Array.isArray(e)?Nn(e):void 0}function Mn(e){return v(e)&&v(e.text)&&e.isComment===!1}function Nn(e,n){var t=[],r,a,i,o;for(r=0;r<e.length;r++){if(h(a=e[r])||"boolean"==typeof a)continue;o=t[i=t.length-1];if(Array.isArray(a)){if(a.length>0){if(Mn((a=Nn(a,(n||"")+"_"+r))[0])&&Mn(o))t[i]=Ue(o.text+a[0].text),a.shift();t.push.apply(t,a)}}else if(m(a)){if(Mn(o))t[i]=Ue(o.text+a);else if(a!=="")t.push(Ue(a))}else if(Mn(a)&&Mn(o))t[i]=Ue(o.text+a.text);else{if(g(e._isVList)&&v(a.tag)&&h(a.key)&&v(n))a.key="__vlist"+n+"_"+r+"__";t.push(a)}}return t}function Dn(e,n){if(e){var t=Object.create(null),r=ze?Reflect.ownKeys(e):Object.keys(e);for(var a=0;a<r.length;a++){var i=r[a];if(i!=="__ob__"){var o=e[i].from,s=n;while(s){if(s._provided&&j(s._provided,o)){t[i]=s._provided[o];break}s=s.$parent}if(!s&&"default"in e[i]){var l=e[i].default;t[i]="function"==typeof l?l.call(n):l}}}return t}}function qn(e,n){if(!e||!e.length)return{};var t={};for(var r=0,a=e.length;r<a;r++){var i=e[r],o=i.data;if(o&&o.attrs&&o.attrs.slot)delete o.attrs.slot;if((i.context===n||i.fnContext===n)&&o&&o.slot!=null){var s=o.slot,l=t[s]||(t[s]=[]);i.tag==="template"?l.push.apply(l,i.children||[]):l.push(i)}else(t.default||(t.default=[])).push(i)}for(var u in t)if(t[u].every(Un))delete t[u];return t}function Un(e){return e.isComment&&!e.asyncFactory||e.text===" "}function Wn(e){return e.isComment&&e.asyncFactory}function Qn(e,n,t){var r,a=Object.keys(n).length>0,i=e?!!e.$stable:!a,o=e&&e.$key;if(!e)r={};else{if(e._normalized)return e._normalized;if(i&&t&&t!==p&&o===t.$key&&!a&&!t.$hasNormal)return t;else{r={};for(var s in e)if(e[s]&&s[0]!=="$")r[s]=Fn(n,s,e[s])}}for(var l in n)if(!(l in r))r[l]=Hn(n,l);if(e&&Object.isExtensible(e))e._normalized=r;return ve(r,"$stable",i),ve(r,"$key",o),ve(r,"$hasNormal",a),r}function Fn(e,n,t){var r=function(){var e=arguments.length?t.apply(null,arguments):t({}),n=(e=e&&"object"==typeof e&&!Array.isArray(e)?[e]:Ln(e))&&e[0];return e&&(!n||e.length===1&&n.isComment&&!Wn(n))?void 0:e};if(t.proxy)Object.defineProperty(e,n,{get:r,enumerable:!0,configurable:!0});return r}function Hn(e,n){return function(){return e[n]}}function Vn(e,n){var t,r,a,i,o;if(Array.isArray(e)||"string"==typeof e){for(t=Array(e.length),r=0,a=e.length;r<a;r++)t[r]=n(e[r],r)}else if("number"==typeof e){for(t=Array(e),r=0;r<e;r++)t[r]=n(r+1,r)}else if(x(e))if(ze&&e[Symbol.iterator]){t=[];var s=e[Symbol.iterator](),l=s.next();while(!l.done)t.push(n(l.value,t.length)),l=s.next()}else for(t=Array((i=Object.keys(e)).length),r=0,a=i.length;r<a;r++)o=i[r],t[r]=n(e[o],o,r);if(!v(t))t=[];return t._isVList=!0,t}function Kn(e,n,t,r){var a=this.$scopedSlots[e],i;if(a){t=t||{};if(r)t=R(R({},r),t);i=a(t)||("function"==typeof n?n():n)}else i=this.$slots[e]||("function"==typeof n?n():n);var o=t&&t.slot;return o?this.$createElement("template",{slot:o},i):i}function Yn(e){return un(this.$options,"filters",e)||le}function Gn(e,n){return Array.isArray(e)?e.indexOf(n)===-1:e!==n}function Zn(e,n,t,r,a){var i=P.keyCodes[n]||t;return a&&r&&!P.keyCodes[n]?Gn(a,r):i?Gn(i,e):r?re(r)!==n:e===void 0}function Xn(e,n,t,r,a){if(t)if(x(t)){if(Array.isArray(t))t=oe(t);var i,o=function(o){if(o==="class"||o==="style"||E(o))i=e;else{var s=e.attrs&&e.attrs.type;i=r||P.mustUseProp(n,s,o)?e.domProps||(e.domProps={}):e.attrs||(e.attrs={})}var l=z(o),u=re(o);if(!(l in i)&&!(u in i)){i[o]=t[o];if(a)(e.on||(e.on={}))["update:"+o]=function(e){t[o]=e}}};for(var s in t)o(s)}return e}function Jn(e,n){var t=this._staticTrees||(this._staticTrees=[]),r=t[e];return r&&!n||nt(r=t[e]=this.$options.staticRenderFns[e].call(this._renderProxy,null,this),"__static__"+e,!1),r}function et(e,n,t){return nt(e,"__once__"+n+(t?"_"+t:""),!0),e}function nt(e,n,t){if(Array.isArray(e)){for(var r=0;r<e.length;r++)if(e[r]&&"string"!=typeof e[r])tt(e[r],n+"_"+r,t)}else tt(e,n,t)}function tt(e,n,t){e.isStatic=!0,e.key=n,e.isOnce=t}function rt(e,n){if(n)if(C(n)){var t=e.on=e.on?R({},e.on):{};for(var r in n){var a=t[r],i=n[r];t[r]=a?[].concat(a,i):i}}return e}function at(e,n,t,r){n=n||{$stable:!t};for(var a=0;a<e.length;a++){var i=e[a];if(Array.isArray(i))at(i,n,t);else if(i){if(i.proxy)i.fn.proxy=!0;n[i.key]=i.fn}}if(r)n.$key=r;return n}function it(e,n){for(var t=0;t<n.length;t+=2){var r=n[t];if("string"==typeof r&&r)e[n[t]]=n[t+1]}return e}function ot(e,n){return"string"==typeof e?n+e:e}function st(e){e._o=et,e._n=_,e._s=I,e._l=Vn,e._t=Kn,e._q=ue,e._i=ce,e._m=Jn,e._f=Yn,e._k=Zn,e._b=Xn,e._v=Ue,e._e=qe,e._u=at,e._g=rt,e._d=it,e._p=ot}function lt(e,n,t,r,a){var i=this,o=a.options,s;j(r,"_uid")?(s=Object.create(r))._original=r:(s=r,r=r._original);var l=g(o._compiled),u=!l;this.data=e,this.props=n,this.children=t,this.parent=r,this.listeners=e.on||p,this.injections=Dn(o.inject,r),this.slots=function(){if(!i.$slots)Qn(e.scopedSlots,i.$slots=qn(t,r));return i.$slots},Object.defineProperty(this,"scopedSlots",{enumerable:!0,get:function(){return Qn(e.scopedSlots,this.slots())}});if(l)this.$options=o,this.$slots=this.slots(),this.$scopedSlots=Qn(e.scopedSlots,this.$slots);this._c=o._scopeId?function(e,n,t,a){var i=gt(s,e,n,t,a,u);if(i&&!Array.isArray(i))i.fnScopeId=o._scopeId,i.fnContext=r;return i}:function(e,n,t,r){return gt(s,e,n,t,r,u)}}st(lt.prototype);function ut(e,n,t,r,a){var i=We(e);i.fnContext=t,i.fnOptions=r;if(n.slot)(i.data||(i.data={})).slot=n.slot;return i}function ct(e,n){for(var t in n)e[z(t)]=n[t]}var dt={init:function(e,n){e.componentInstance&&!e.componentInstance._isDestroyed&&e.data.keepAlive?dt.prepatch(e,e):(e.componentInstance=function(e,n){var t={_isComponent:!0,_parentVnode:e,parent:n},r=e.data.inlineTemplate;if(v(r))t.render=r.render,t.staticRenderFns=r.staticRenderFns;return new e.componentOptions.Ctor(t)}(e,kt)).$mount(n?e.elm:void 0,n)},prepatch:function(e,n){var t=n.componentOptions;!function(e,n,t,r,a){var i=r.data.scopedSlots,o=e.$scopedSlots,s=!!(i&&!i.$stable||o!==p&&!o.$stable||i&&e.$scopedSlots.$key!==i.$key||!i&&e.$scopedSlots.$key),l=!!(a||e.$options._renderChildren||s);e.$options._parentVnode=r,e.$vnode=r;if(e._vnode)e._vnode.parent=r;e.$options._renderChildren=a,e.$attrs=r.data.attrs||p,e.$listeners=t||p;if(n&&e.$options.props){Ke(!1);var u=e._props,c=e.$options._propKeys||[];for(var d=0;d<c.length;d++){var f=c[d];u[f]=cn(f,e.$options.props,n,e)}Ke(!0),e.$options.propsData=n}t=t||p;var A=e.$options._parentListeners;e.$options._parentListeners=t,_t(e,t,A);if(l)e.$slots=qn(a,r.context),e.$forceUpdate()}(n.componentInstance=e.componentInstance,t.propsData,t.listeners,n,t.children)},insert:function(e){var n=e.context,t=e.componentInstance;if(!t._isMounted)t._isMounted=!0,q(t,"mounted");if(e.data.keepAlive)n._isMounted?(t._inactive=!1,zt.push(t)):$t(t,!0)},destroy:function(e){var n=e.componentInstance;if(!n._isDestroyed)e.data.keepAlive?jt(n,!0):n.$destroy()}},ft=Object.keys(dt);function At(e,n,t,r,a){if(!h(e)){var i=t.$options._base,o;if(x(e))e=i.extend(e);if("function"==typeof e){if(h(e.cid)&&(e=function(e,n){if(g(e.error)&&v(e.errorComp))return e.errorComp;if(v(e.resolved))return e.resolved;var t=xt;if(t&&v(e.owners)&&e.owners.indexOf(t)===-1)e.owners.push(t);if(g(e.loading)&&v(e.loadingComp))return e.loadingComp;if(t&&!v(e.owners)){var r=e.owners=[t],a=!0,i=null,o=null;t.$on("hook:destroyed",function(){return S(r,t)});var s=function(e){for(var n=0,t=r.length;n<t;n++)r[n].$forceUpdate();if(e){r.length=0;if(i!==null)clearTimeout(i),i=null;if(o!==null)clearTimeout(o),o=null}},l=de(function(t){e.resolved=bt(t,n),a?r.length=0:s(!0)}),u=de(function(n){if(v(e.errorComp))e.error=!0,s(!0)}),c=e(l,u);if(x(c))if(w(c)){if(h(e.resolved))c.then(l,u)}else if(w(c.component)){c.component.then(l,u);if(v(c.error))e.errorComp=bt(c.error,n);if(v(c.loading))e.loadingComp=bt(c.loading,n),c.delay===0?e.loading=!0:i=setTimeout(function(){i=null;if(h(e.resolved)&&h(e.error))e.loading=!0,s(!1)},c.delay||200);if(v(c.timeout))o=setTimeout(function(){o=null;if(h(e.resolved))u(null)},c.timeout)}return a=!1,e.loading?e.loadingComp:e.resolved}}(o=e,i))===void 0)return function(e,n,t,r,a){var i=qe();return i.asyncFactory=e,i.asyncMeta={data:n,context:t,children:r,tag:a},i}(o,n,t,r,a);n=n||{},Zt(e);if(v(n.model))!function(e,n){var t=e.model&&e.model.prop||"value",r=e.model&&e.model.event||"input";(n.attrs||(n.attrs={}))[t]=n.model.value;var a=n.on||(n.on={}),i=a[r],o=n.model.callback;if(v(i)){if(Array.isArray(i)?i.indexOf(o)===-1:i!==o)a[r]=[o].concat(i)}else a[r]=o}(e.options,n);var s=function(e,n){var r=n.options.props;if(!h(r)){var a={},i=e.attrs,o=e.props;if(v(i)||v(o))for(var s in r){var l=re(s);Pn(a,o,s,l,!0)||Pn(a,i,s,l,!1)}return a}}(n,e);if(g(e.options.functional))return function(e,n,t,r,a){var i=e.options,o={},s=i.props;if(v(s))for(var l in s)o[l]=cn(l,s,n||p);else{if(v(t.attrs))ct(o,t.attrs);if(v(t.props))ct(o,t.props)}var u=new lt(t,o,a,r,e),c=i.render.call(null,u._c,u);if(c instanceof D)return ut(c,t,u.parent,i);if(Array.isArray(c)){var d=Ln(c)||[],f=Array(d.length);for(var A=0;A<d.length;A++)f[A]=ut(d[A],t,u.parent,i);return f}}(e,s,n,t,r);var l=n.on;n.on=n.nativeOn;if(g(e.options.abstract)){var u=n.slot;n={};if(u)n.slot=u}var d=n.hook||(n.hook={});for(var f=0;f<ft.length;f++){var A=ft[f],m=d[A],b=dt[A];if(m!==b&&(!m||!m._merged))d[A]=m?pt(b,m):b}var c=e.options.name||a;return new D("vue-component-"+e.cid+(c?"-"+c:""),n,void 0,void 0,void 0,t,{Ctor:e,propsData:s,listeners:l,tag:a,children:r},o)}}}function pt(e,n){var t=function(t,r){e(t,r),n(t,r)};return t._merged=!0,t}var ht=1,vt=2;function gt(e,n,t,r,a,i){if(Array.isArray(t)||m(t))a=r,r=t,t=void 0;if(g(i))a=vt;return function(e,n,t,r,a){if(v(t)&&v(t.__ob__))return qe();if(v(t)&&v(t.is))n=t.is;if(!n)return qe();if(Array.isArray(r)&&"function"==typeof r[0])(t=t||{}).scopedSlots={default:r[0]},r.length=0;if(a===vt)r=Ln(r);else if(a===ht)r=function(e){for(var n=0;n<e.length;n++)if(Array.isArray(e[n]))return Array.prototype.concat.apply([],e);return e}(r);var i,o;if("string"==typeof n){var s;o=e.$vnode&&e.$vnode.ns||P.getTagNamespace(n),i=P.isReservedTag(n)?new D(P.parsePlatformTagName(n),t,r,void 0,void 0,e):(!t||!t.pre)&&v(s=un(e.$options,"components",n))?At(s,t,e,r,n):new D(n,t,r,void 0,void 0,e)}else i=At(n,t,e,r);if(Array.isArray(i))return i;if(v(i)){if(v(o))mt(i,o);if(v(t)){if(x(t.style))$n(t.style);if(x(t.class))$n(t.class)}return i}return qe()}(e,n,t,r,a)}function mt(e,n,t){e.ns=n;if(e.tag==="foreignObject")n=void 0,t=!0;if(v(e.children))for(var r=0,a=e.children.length;r<a;r++){var i=e.children[r];if(v(i.tag)&&(h(i.ns)||g(t)&&i.tag!=="svg"))mt(i,n,t)}}var xt=null;function bt(e,n){if(e.__esModule||ze&&e[Symbol.toStringTag]==="Module")e=e.default;return x(e)?n.extend(e):e}function Ct(e){if(Array.isArray(e))for(var n=0;n<e.length;n++){var t=e[n];if(v(t)&&(v(t.componentOptions)||Wn(t)))return t}}function Bt(e,n){yt.$on(e,n)}function wt(e,n){yt.$off(e,n)}function It(e,n){var t=yt;return function r(){if(n.apply(null,arguments)!==null)t.$off(e,r)}}function _t(e,n,t){yt=e,Rn(n,t||{},Bt,wt,It,e),yt=void 0}var kt=null;function Et(e){var n=kt;return kt=e,function(){kt=n}}function St(e){while(e&&(e=e.$parent))if(e._inactive)return!0;return!1}function $t(e,n){if(n){e._directInactive=!1;if(St(e))return}else if(e._directInactive)return;if(e._inactive||e._inactive===null){e._inactive=!1;for(var t=0;t<e.$children.length;t++)$t(e.$children[t]);q(e,"activated")}}function jt(e,n){if(n){e._directInactive=!0;if(St(e))return}if(!e._inactive){e._inactive=!0;for(var t=0;t<e.$children.length;t++)jt(e.$children[t]);q(e,"deactivated")}}function q(e,n){Me();var t=e.$options[n],r=n+" hook";if(t)for(var a=0,i=t.length;a<i;a++)vn(t[a],e,null,e,r);if(e._hasHookEvent)e.$emit("hook:"+n);Ne()}var Ot=[],zt=[],Rt={},Tt=!1,Pt=!1,Lt=0,Mt=0,Nt=Date.now;if(L&&!Ce){var Dt=window.performance;if(Dt&&"function"==typeof Dt.now&&Nt()>document.createEvent("Event").timeStamp)Nt=function(){return Dt.now()}}function qt(){Mt=Nt(),Pt=!0;var e,n;for(Ot.sort(function(e,n){return e.id-n.id}),Lt=0;Lt<Ot.length;Lt++){if((e=Ot[Lt]).before)e.before();n=e.id,Rt[n]=null,e.run()}var t=zt.slice(),r=Ot.slice();Lt=Ot.length=zt.length=0,Rt={},Tt=Pt=!1;for(var a=0;a<t.length;a++)t[a]._inactive=!0,$t(t[a],!0);!function(e){var n=e.length;while(n--){var t=e[n],r=t.vm;if(r._watcher===t&&r._isMounted&&!r._isDestroyed)q(r,"updated")}}(r);if(je&&P.devtools)je.emit("flush")}var Ut=0,U=function(e,n,t,r,a){this.vm=e;if(a)e._watcher=this;e._watchers.push(this),r?(this.deep=!!r.deep,this.user=!!r.user,this.lazy=!!r.lazy,this.sync=!!r.sync,this.before=r.before):this.deep=this.user=this.lazy=this.sync=!1,this.cb=t,this.id=++Ut,this.active=!0,this.dirty=this.lazy,this.deps=[],this.newDeps=[],this.depIds=new Re,this.newDepIds=new Re,this.expression="";if("function"==typeof n)this.getter=n;else this.getter=function(e){if(!ge.test(e)){var n=e.split(".");return function(e){for(var t=0;t<n.length;t++){if(!e)return;e=e[n[t]]}return e}}}(n),this.getter||(this.getter=T);this.value=this.lazy?void 0:this.get()};U.prototype.get=function(){Me(this);var e,n=this.vm;try{e=this.getter.call(n,n)}catch(e){if(this.user)hn(e,n,'getter for watcher "'+this.expression+'"');else throw e}finally{if(this.deep)$n(e);Ne(),this.cleanupDeps()}return e},U.prototype.addDep=function(e){var n=e.id;if(!this.newDepIds.has(n))this.newDepIds.add(n),this.newDeps.push(e),this.depIds.has(n)||e.addSub(this)},U.prototype.cleanupDeps=function(){var e=this.deps.length;while(e--){var n=this.deps[e];if(!this.newDepIds.has(n.id))n.removeSub(this)}var t=this.depIds;this.depIds=this.newDepIds,this.newDepIds=t,this.newDepIds.clear(),t=this.deps,this.deps=this.newDeps,this.newDeps=t,this.newDeps.length=0},U.prototype.update=function(){this.lazy?this.dirty=!0:this.sync?this.run():function(e){var n=e.id;if(Rt[n]==null){Rt[n]=!0;if(Pt){for(var t=Ot.length-1;t>Lt&&Ot[t].id>e.id;)t--;Ot.splice(t+1,0,e)}else Ot.push(e);if(!Tt)Tt=!0,En(qt)}}(this)},U.prototype.run=function(){if(this.active){var e=this.get();if(e!==this.value||x(e)||this.deep){var n=this.value;this.value=e;if(this.user){var t='callback for watcher "'+this.expression+'"';vn(this.cb,this.vm,[e,n],this.vm,t)}else this.cb.call(this.vm,e,n)}}},U.prototype.evaluate=function(){this.value=this.get(),this.dirty=!1},U.prototype.depend=function(){var e=this.deps.length;while(e--)this.deps[e].depend()},U.prototype.teardown=function(){if(this.active){if(!this.vm._isBeingDestroyed)S(this.vm._watchers,this);var e=this.deps.length;while(e--)this.deps[e].removeSub(this);this.active=!1}};var Wt={enumerable:!0,configurable:!0,get:T,set:T};function Qt(e,n,t){Wt.get=function(){return this[n][t]},Wt.set=function(e){this[n][t]=e},Object.defineProperty(e,t,Wt)}var Ft={lazy:!0};function Ht(e,n,t){var r=!$e();"function"==typeof t?(Wt.get=r?Vt(n):Kt(t),Wt.set=T):(Wt.get=t.get?r&&t.cache!==!1?Vt(n):Kt(t.get):T,Wt.set=t.set||T),Object.defineProperty(e,n,Wt)}function Vt(e){return function(){var n=this._computedWatchers&&this._computedWatchers[e];if(n){if(n.dirty)n.evaluate();if(N.target)n.depend();return n.value}}}function Kt(e){return function(){return e.call(this,this)}}function Yt(e,n,t,r){if(C(t))r=t,t=t.handler;if("string"==typeof t)t=e[t];return e.$watch(n,t,r)}var Gt=0;function Zt(e){var n=e.options;if(e.super){var t=Zt(e.super);if(t!==e.superOptions){e.superOptions=t;var r=function(e){var n,t=e.options,r=e.sealedOptions;for(var a in t)if(t[a]!==r[a]){if(!n)n={};n[a]=t[a]}return n}(e);if(r)R(e.extendOptions,r);if((n=e.options=ln(t,e.extendOptions)).name)n.components[n.name]=e}}return n}function W(e){this._init(e)}W.prototype._init=function(e){var n=this;n._uid=Gt++,n._isVue=!0,e&&e._isComponent?function(e,n){var t=e.$options=Object.create(e.constructor.options),r=n._parentVnode;t.parent=n.parent,t._parentVnode=r;var a=r.componentOptions;t.propsData=a.propsData,t._parentListeners=a.listeners,t._renderChildren=a.children,t._componentTag=a.tag;if(n.render)t.render=n.render,t.staticRenderFns=n.staticRenderFns}(n,e):n.$options=ln(Zt(n.constructor),e||{},n),n._renderProxy=n,n._self=n,function(e){var n=e.$options,t=n.parent;if(t&&!n.abstract){while(t.$options.abstract&&t.$parent)t=t.$parent;t.$children.push(e)}e.$parent=t,e.$root=t?t.$root:e,e.$children=[],e.$refs={},e._watcher=null,e._inactive=null,e._directInactive=!1,e._isMounted=!1,e._isDestroyed=!1,e._isBeingDestroyed=!1}(n),function(e){e._events=Object.create(null),e._hasHookEvent=!1;var n=e.$options._parentListeners;if(n)_t(e,n)}(n),function(e){e._vnode=null,e._staticTrees=null;var n=e.$options,t=e.$vnode=n._parentVnode,r=t&&t.context;e.$slots=qn(n._renderChildren,r),e.$scopedSlots=p,e._c=function(n,t,r,a){return gt(e,n,t,r,a,!1)},e.$createElement=function(n,t,r,a){return gt(e,n,t,r,a,!0)};var a=t&&t.data;Ze(e,"$attrs",a&&a.attrs||p,null,!0),Ze(e,"$listeners",n._parentListeners||p,null,!0)}(n),q(n,"beforeCreate"),function(e){var n=Dn(e.$options.inject,e);if(n)Ke(!1),Object.keys(n).forEach(function(t){Ze(e,t,n[t])}),Ke(!0)}(n),function(e){e._watchers=[];var n=e.$options;if(n.props)!function(e,n){var t=e.$options.propsData||{},r=e._props={},a=e.$options._propKeys=[];if(!!e.$parent)Ke(!1);var i=function(i){a.push(i);var o=cn(i,n,t,e);Ze(r,i,o);if(!(i in e))Qt(e,"_props",i)};for(var o in n)i(o);Ke(!0)}(e,n.props);if(n.methods)!function(e,n){e.$options.props;for(var t in n)e[t]="function"!=typeof n[t]?T:ae(n[t],e)}(e,n.methods);n.data?function(e){var n=e.$options.data;if(!C(n=e._data="function"==typeof n?function(e,n){Me();try{return e.call(n,n)}catch(e){hn(e,n,"data()");return{}}finally{Ne()}}(n,e):n||{}))n={};var t=Object.keys(n),r=e.$options.props,a=(e.$options.methods,t.length);while(a--){var i=t[a];if(!(r&&j(r,i)))if(!he(i))Qt(e,"_data",i)}Ge(n,!0)}(e):Ge(e._data={},!0);if(n.computed)!function(e,n){var t=e._computedWatchers=Object.create(null),r=$e();for(var a in n){var i=n[a],o="function"==typeof i?i:i.get;if(!r)t[a]=new U(e,o||T,T,Ft);if(!(a in e))Ht(e,a,i)}}(e,n.computed);if(n.watch&&n.watch!==_e)!function(e,n){for(var t in n){var r=n[t];if(Array.isArray(r))for(var a=0;a<r.length;a++)Yt(e,t,r[a]);else Yt(e,t,r)}}(e,n.watch)}(n);var t=n.$options.provide;if(t)n._provided="function"==typeof t?t.call(n):t;q(n,"created");if(n.$options.el)n.$mount(n.$options.el)},function(e){var n={};n.get=function(){return this._data};var t={};t.get=function(){return this._props},Object.defineProperty(e.prototype,"$data",n),Object.defineProperty(e.prototype,"$props",t),e.prototype.$set=Xe,e.prototype.$delete=Je,e.prototype.$watch=function(e,n,t){if(C(n))return Yt(this,e,n,t);(t=t||{}).user=!0;var r=new U(this,e,n,t);if(t.immediate){var a='callback for immediate watcher "'+r.expression+'"';Me(),vn(n,this,[r.value],this,a),Ne()}return function(){r.teardown()}}}(W),function(e){var n=/^hook:/;e.prototype.$on=function(e,t){var r=this;if(Array.isArray(e))for(var a=0,i=e.length;a<i;a++)r.$on(e[a],t);else{(r._events[e]||(r._events[e]=[])).push(t);if(n.test(e))r._hasHookEvent=!0}return r},e.prototype.$once=function(e,n){var t=this;function r(){t.$off(e,r),n.apply(t,arguments)}return r.fn=n,t.$on(e,r),t},e.prototype.$off=function(e,n){var t=this;if(!arguments.length)return t._events=Object.create(null),t;if(Array.isArray(e)){for(var r=0,a=e.length;r<a;r++)t.$off(e[r],n);return t}var i=t._events[e];if(!i)return t;if(!n)return t._events[e]=null,t;var o,s=i.length;while(s--)if((o=i[s])===n||o.fn===n){i.splice(s,1);break}return t},e.prototype.$emit=function(e){var n=this._events[e];if(n){n=n.length>1?ie(n):n;var t=ie(arguments,1),r='event handler for "'+e+'"';for(var a=0,i=n.length;a<i;a++)vn(n[a],this,t,this,r)}return this}}(W),W.prototype._update=function(e,n){var t=this,r=t.$el,a=t._vnode,i=Et(t);t._vnode=e,t.$el=a?t.__patch__(a,e):t.__patch__(t.$el,e,n,!1),i();if(r)r.__vue__=null;if(t.$el)t.$el.__vue__=t;if(t.$vnode&&t.$parent&&t.$vnode===t.$parent._vnode)t.$parent.$el=t.$el},W.prototype.$forceUpdate=function(){if(this._watcher)this._watcher.update()},W.prototype.$destroy=function(){var e=this;if(!e._isBeingDestroyed){q(e,"beforeDestroy"),e._isBeingDestroyed=!0;var n=e.$parent;if(n&&!n._isBeingDestroyed&&!e.$options.abstract)S(n.$children,e);if(e._watcher)e._watcher.teardown();var t=e._watchers.length;while(t--)e._watchers[t].teardown();if(e._data.__ob__)e._data.__ob__.vmCount--;e._isDestroyed=!0,e.__patch__(e._vnode,null),q(e,"destroyed"),e.$off();if(e.$el)e.$el.__vue__=null;if(e.$vnode)e.$vnode.parent=null}},st(W.prototype),W.prototype.$nextTick=function(e){return En(e,this)},W.prototype._render=function(){var e=this,n=e.$options,t=n.render,r=n._parentVnode,a;if(r)e.$scopedSlots=Qn(r.data.scopedSlots,e.$slots,e.$scopedSlots);e.$vnode=r;try{xt=e,a=t.call(e._renderProxy,e.$createElement)}catch(n){hn(n,e,"render");a=e._vnode}finally{xt=null}if(Array.isArray(a)&&a.length===1)a=a[0];if(!(a instanceof D))a=qe();return a.parent=r,a};function Xt(e){return e&&(e.Ctor.options.name||e.tag)}function Jt(e,n){return Array.isArray(e)?e.indexOf(n)>-1:"string"==typeof e?e.split(",").indexOf(n)>-1:y(e)?e.test(n):!1}function er(e,n){var t=e.cache,r=e.keys,a=e._vnode;for(var i in t){var o=t[i];if(o){var s=o.name;if(s&&!n(s))nr(t,i,r,a)}}}function nr(e,n,t,r){var a=e[n];if(a&&(!r||a.tag!==r.tag))a.componentInstance.$destroy();e[n]=null,S(t,n)}var tr=[String,RegExp,Array],rr={KeepAlive:{name:"keep-alive",abstract:!0,props:{include:tr,exclude:tr,max:[String,Number]},methods:{cacheVNode:function(){var e=this.cache,n=this.keys,t=this.vnodeToCache,r=this.keyToCache;if(t){var a=t.tag,i=t.componentInstance;e[r]={name:Xt(t.componentOptions),tag:a,componentInstance:i},n.push(r);if(this.max&&n.length>parseInt(this.max))nr(e,n[0],n,this._vnode);this.vnodeToCache=null}}},created:function(){this.cache=Object.create(null),this.keys=[]},destroyed:function(){for(var e in this.cache)nr(this.cache,e,this.keys)},mounted:function(){var e=this;this.cacheVNode(),this.$watch("include",function(n){er(e,function(e){return Jt(n,e)})}),this.$watch("exclude",function(n){er(e,function(e){return!Jt(n,e)})})},updated:function(){this.cacheVNode()},render:function(){var e=this.$slots.default,n=Ct(e),t=n&&n.componentOptions;if(t){var r=Xt(t),a=this,i=a.include,o=a.exclude;if(i&&(!r||!Jt(i,r))||o&&r&&Jt(o,r))return n;var s=this,l=s.cache,u=s.keys,c=n.key??t.Ctor.cid+(t.tag?"::"+t.tag:"");l[c]?(n.componentInstance=l[c].componentInstance,S(u,c),u.push(c)):(this.vnodeToCache=n,this.keyToCache=c),n.data.keepAlive=!0}return n||e&&e[0]}}};!function(e){var n={};n.get=function(){return P},Object.defineProperty(e,"config",n),e.util={warn:Te,extend:R,mergeOptions:ln,defineReactive:Ze},e.set=Xe,e.delete=Je,e.nextTick=En,e.observable=function(e){return Ge(e),e},e.options=Object.create(null),fe.forEach(function(n){e.options[n+"s"]=Object.create(null)}),e.options._base=e,R(e.options.components,rr),e.use=function(e){var n=this._installedPlugins||(this._installedPlugins=[]);if(n.indexOf(e)>-1)return this;var t=ie(arguments,1);t.unshift(this);if("function"==typeof e.install)e.install.apply(e,t);else if("function"==typeof e)e.apply(null,t);return n.push(e),this},e.mixin=function(e){return this.options=ln(this.options,e),this},function(e){e.cid=0;var n=1;e.extend=function(e){e=e||{};var t=this,r=t.cid,a=e._Ctor||(e._Ctor={});if(a[r])return a[r];var i=e.name||t.options.name,o=function(e){this._init(e)};o.prototype=Object.create(t.prototype),o.prototype.constructor=o,o.cid=n++,o.options=ln(t.options,e),o.super=t;if(o.options.props)for(var s in o.options.props)Qt(o.prototype,"_props",s);if(o.options.computed)!function(e){var n=e.options.computed;for(var t in n)Ht(e.prototype,t,n[t])}(o);o.extend=t.extend,o.mixin=t.mixin,o.use=t.use,fe.forEach(function(e){o[e]=t[e]});if(i)o.options.components[i]=o;return o.superOptions=t.options,o.extendOptions=e,o.sealedOptions=R({},o.options),a[r]=o,o}}(e),function(e){fe.forEach(function(n){e[n]=function(e,t){if(!t)return this.options[n+"s"][e];if(n==="component"&&C(t))t.name=t.name||e,t=this.options._base.extend(t);if(n==="directive"&&"function"==typeof t)t={bind:t,update:t};return this.options[n+"s"][e]=t,t}})}(e)}(W),Object.defineProperty(W.prototype,"$isServer",{get:$e}),Object.defineProperty(W.prototype,"$ssrContext",{get:function(){return this.$vnode&&this.$vnode.ssrContext}}),Object.defineProperty(W,"FunctionalRenderContext",{value:lt}),W.version="2.6.14";var ar=k("style,class"),ir=k("input,textarea,option,select,progress"),or=k("contenteditable,draggable,spellcheck"),sr=k("events,caret,typing,plaintext-only"),lr=function(e,n){return Ar(n)||n==="false"?"false":e==="contenteditable"&&sr(n)?n:"true"},ur=k("allowfullscreen,async,autofocus,autoplay,checked,compact,controls,declare,default,defaultchecked,defaultmuted,defaultselected,defer,disabled,enabled,formnovalidate,hidden,indeterminate,inert,ismap,itemscope,loop,multiple,muted,nohref,noresize,noshade,novalidate,nowrap,open,pauseonexit,readonly,required,reversed,scoped,seamless,selected,sortable,truespeed,typemustmatch,visible"),cr="http://www.w3.org/1999/xlink",dr=function(e){return e.charAt(5)===":"&&e.slice(0,5)==="xlink"},fr=function(e){return dr(e)?e.slice(6,e.length):""},Ar=function(e){return e==null||e===!1};function pr(e,n){return{staticClass:hr(e.staticClass,n.staticClass),class:v(e.class)?[e.class,n.class]:n.class}}function hr(e,n){return e?n?e+" "+n:e:n||""}function vr(e){return Array.isArray(e)?function(e){for(var n="",t,r=0,a=e.length;r<a;r++)if(v(t=vr(e[r]))&&t!==""){if(n)n+=" ";n+=t}return n}(e):x(e)?function(e){var n="";for(var t in e)if(e[t]){if(n)n+=" ";n+=t}return n}(e):"string"==typeof e?e:""}var gr={svg:"http://www.w3.org/2000/svg",math:"http://www.w3.org/1998/Math/MathML"},mr=k("html,body,base,head,link,meta,style,title,address,article,aside,footer,header,h1,h2,h3,h4,h5,h6,hgroup,nav,section,div,dd,dl,dt,figcaption,figure,picture,hr,img,li,main,ol,p,pre,ul,a,b,abbr,bdi,bdo,br,cite,code,data,dfn,em,i,kbd,mark,q,rp,rt,rtc,ruby,s,samp,small,span,strong,sub,sup,time,u,var,wbr,area,audio,map,track,video,embed,object,param,source,canvas,script,noscript,del,ins,caption,col,colgroup,table,thead,tbody,td,th,tr,button,datalist,fieldset,form,input,label,legend,meter,optgroup,option,output,progress,select,textarea,details,dialog,menu,menuitem,summary,content,element,shadow,template,blockquote,iframe,tfoot"),xr=k("svg,animate,circle,clippath,cursor,defs,desc,ellipse,filter,font-face,foreignobject,g,glyph,image,line,marker,mask,missing-glyph,path,pattern,polygon,polyline,rect,switch,symbol,text,textpath,tspan,use,view",!0),br=function(e){return mr(e)||xr(e)},Cr=Object.create(null),yr=k("text,number,password,search,email,tel,url"),Br=Object.freeze({createElement:function(e,n){var t=document.createElement(e);if(e!=="select")return t;if(n.data&&n.data.attrs&&n.data.attrs.multiple!==void 0)t.setAttribute("multiple","multiple");return t},createElementNS:function(e,n){return document.createElementNS(gr[e],n)},createTextNode:function(e){return document.createTextNode(e)},createComment:function(e){return document.createComment(e)},insertBefore:function(e,n,t){e.insertBefore(n,t)},removeChild:function(e,n){e.removeChild(n)},appendChild:function(e,n){e.appendChild(n)},parentNode:function(e){return e.parentNode},nextSibling:function(e){return e.nextSibling},tagName:function(e){return e.tagName},setTextContent:function(e,n){e.textContent=n},setStyleScope:function(e,n){e.setAttribute(n,"")}});function wr(e,n){var t=e.data.ref;if(v(t)){var r=e.context,a=e.componentInstance||e.elm,i=r.$refs;if(n){if(Array.isArray(i[t]))S(i[t],a);else if(i[t]===a)i[t]=void 0}else if(e.data.refInFor){if(!Array.isArray(i[t]))i[t]=[a];else if(i[t].indexOf(a)<0)i[t].push(a)}else i[t]=a}}var Ir=new D("",{},[]),_r=["create","activate","update","remove","destroy"];function kr(e,n){return e.key===n.key&&e.asyncFactory===n.asyncFactory&&(e.tag===n.tag&&e.isComment===n.isComment&&v(e.data)===v(n.data)&&function(e,n){if(e.tag!=="input")return!0;var t,r=v(t=e.data)&&v(t=t.attrs)&&t.type,a=v(t=n.data)&&v(t=t.attrs)&&t.type;return r===a||yr(r)&&yr(a)}(e,n)||g(e.isAsyncPlaceholder)&&h(n.asyncFactory.error))}function Er(e,n,t){var r,a,i={};for(r=n;r<=t;++r)if(v(a=e[r].key))i[a]=r;return i}function Sr(e,n){if(e.data.directives||n.data.directives)!function(e,n){var t=e===Ir,r=n===Ir,a=jr(e.data.directives,e.context),i=jr(n.data.directives,n.context),o=[],s=[],l,u,c;for(l in i){u=a[l],c=i[l];if(u)c.oldValue=u.value,c.oldArg=u.arg,zr(c,"update",n,e),c.def&&c.def.componentUpdated&&s.push(c);else zr(c,"bind",n,e),c.def&&c.def.inserted&&o.push(c)}if(o.length){var d=function(){for(var t=0;t<o.length;t++)zr(o[t],"inserted",n,e)};t?Tn(n,"insert",d):d()}if(s.length)Tn(n,"postpatch",function(){for(var t=0;t<s.length;t++)zr(s[t],"componentUpdated",n,e)});if(!t)for(l in a)if(!i[l])zr(a[l],"unbind",e,e,r)}(e,n)}var $r=Object.create(null);function jr(e,n){var t=Object.create(null),r,a;if(!e)return t;for(r=0;r<e.length;r++){if(!(a=e[r]).modifiers)a.modifiers=$r;t[Or(a)]=a,a.def=un(n.$options,"directives",a.name)}return t}function Or(e){return e.rawName||e.name+"."+Object.keys(e.modifiers||{}).join(".")}function zr(e,n,t,r,a){var i=e.def&&e.def[n];if(i)try{i(t.elm,e,t,r,a)}catch(r){hn(r,t.context,"directive "+e.name+" "+n+" hook")}}function Rr(e,n){var t=n.componentOptions;if(v(t)&&t.Ctor.options.inheritAttrs===!1||h(e.data.attrs)&&h(n.data.attrs))return;var r,a,o=n.elm,s=e.data.attrs||{},l=n.data.attrs||{};if(v(l.__ob__))l=n.data.attrs=R({},l);for(r in l){a=l[r];if(s[r]!==a)Tr(o,r,a,n.data.pre)}if((Ce||Be)&&l.value!==s.value)Tr(o,"value",l.value);for(r in s)if(h(l[r]))if(dr(r))o.removeAttributeNS(cr,fr(r));else if(!or(r))o.removeAttribute(r)}function Tr(e,n,t,r){r||e.tagName.indexOf("-")>-1?Pr(e,n,t):ur(n)?Ar(t)?e.removeAttribute(n):(t=n==="allowfullscreen"&&e.tagName==="EMBED"?"true":n,e.setAttribute(n,t)):or(n)?e.setAttribute(n,lr(n,t)):dr(n)?Ar(t)?e.removeAttributeNS(cr,fr(n)):e.setAttributeNS(cr,n,t):Pr(e,n,t)}function Pr(e,n,t){if(Ar(t))e.removeAttribute(n);else{if(Ce&&!ye&&e.tagName==="TEXTAREA"&&n==="placeholder"&&t!==""&&!e.__ieph){var r=function(n){n.stopImmediatePropagation(),e.removeEventListener("input",r)};e.addEventListener("input",r),e.__ieph=!0}e.setAttribute(n,t)}}function Lr(e,n){var t=n.elm,r=n.data,a=e.data;if(h(r.staticClass)&&h(r.class)&&(h(a)||h(a.staticClass)&&h(a.class)))return;var i=function(e){var n=e.data,t=e,r=e;while(v(r.componentInstance))if((r=r.componentInstance._vnode)&&r.data)n=pr(r.data,n);while(v(t=t.parent))if(t&&t.data)n=pr(n,t.data);return function(e,n){return v(e)||v(n)?hr(e,vr(n)):""}(n.staticClass,n.class)}(n),o=t._transitionClasses;if(v(o))i=hr(i,vr(o));if(i!==t._prevClass)t.setAttribute("class",i),t._prevClass=i}var Mr="__r",Nr="__c";function qr(e,n,t){var r=Dr;return function a(){if(n.apply(null,arguments)!==null)Qr(e,a,t,r)}}var Ur=xn&&!(Ie&&Number(Ie[1])<=53);function Wr(e,n,t,r){if(Ur){var a=Mt,i=n;n=i._wrapper=function(e){if(e.target===e.currentTarget||e.timeStamp>=a||e.timeStamp<=0||e.target.ownerDocument!==document)return i.apply(this,arguments)}}Dr.addEventListener(e,n,ke?{capture:t,passive:r}:t)}function Qr(e,n,t,r){(r||Dr).removeEventListener(e,n._wrapper||n,t)}function Fr(e,n){if(h(e.data.on)&&h(n.data.on))return;var t=n.data.on||{},r=e.data.on||{};Dr=n.elm;if(v(t[Mr])){var a=Ce?"change":"input";t[a]=[].concat(t[Mr],t[a]||[]),delete t[Mr]}if(v(t[Nr]))t.change=[].concat(t[Nr],t.change||[]),delete t[Nr];Rn(t,r,Wr,Qr,qr,n.context),Dr=void 0}function Vr(e,n){if(h(e.data.domProps)&&h(n.data.domProps))return;var t,r,a=n.elm,i=e.data.domProps||{},o=n.data.domProps||{};if(v(o.__ob__))o=n.data.domProps=R({},o);for(t in i)if(!(t in o))a[t]="";for(t in o){r=o[t];if(t==="textContent"||t==="innerHTML"){if(n.children)n.children.length=0;if(r===i[t])continue;if(a.childNodes.length===1)a.removeChild(a.childNodes[0])}if(t==="value"&&a.tagName!=="PROGRESS"){a._value=r;var s=h(r)?"":String(r);if(Kr(a,s))a.value=s}else if(t==="innerHTML"&&xr(a.tagName)&&h(a.innerHTML)){(Hr=Hr||document.createElement("div")).innerHTML="<svg>"+r+"</svg>";var l=Hr.firstChild;while(a.firstChild)a.removeChild(a.firstChild);while(l.firstChild)a.appendChild(l.firstChild)}else if(r!==i[t])try{a[t]=r}catch{}}}function Kr(e,n){return!e.composing&&(e.tagName==="OPTION"||function(e,n){var t=!0;try{t=document.activeElement!==e}catch{}return t&&e.value!==n}(e,n)||function(e,n){var t=e.value,r=e._vModifiers;if(v(r)){if(r.number)return _(t)!==_(n);if(r.trim)return t.trim()!==n.trim()}return t!==n}(e,n))}var Yr=O(function(e){var n={},t=/;(?![^(]*\))/g,r=/:(.+)/;return e.split(t).forEach(function(e){if(e){var t=e.split(r);t.length>1&&(n[t[0].trim()]=t[1].trim())}}),n});function Gr(e){var n=Zr(e.style);return e.staticStyle?R(e.staticStyle,n):n}function Zr(e){return Array.isArray(e)?oe(e):"string"==typeof e?Yr(e):e}var Xr=/^--/,Jr=/\s*!important$/,ea=function(e,n,t){if(Xr.test(n))e.style.setProperty(n,t);else if(Jr.test(t))e.style.setProperty(re(n),t.replace(Jr,""),"important");else{var r=ra(n);if(Array.isArray(t))for(var a=0,i=t.length;a<i;a++)e.style[r]=t[a];else e.style[r]=t}},na=["Webkit","Moz","ms"],ta,ra=O(function(e){ta=ta||document.createElement("div").style;if((e=z(e))!=="filter"&&e in ta)return e;var n=e.charAt(0).toUpperCase()+e.slice(1);for(var t=0;t<na.length;t++){var r=na[t]+n;if(r in ta)return r}});function aa(e,n){var t=n.data,r=e.data;if(h(t.staticStyle)&&h(t.style)&&h(r.staticStyle)&&h(r.style))return;var a,i,o=n.elm,s=r.staticStyle,l=r.normalizedStyle||r.style||{},u=s||l,c=Zr(n.data.style)||{};n.data.normalizedStyle=v(c.__ob__)?R({},c):c;var d=function(e){var t={},r;for(var a=e;a.componentInstance;)if((a=a.componentInstance._vnode)&&a.data&&(r=Gr(a.data)))R(t,r);if(r=Gr(e.data))R(t,r);var i=e;while(i=i.parent)if(i.data&&(r=Gr(i.data)))R(t,r);return t}(n);for(i in u)if(h(d[i]))ea(o,i,"");for(i in d)if((a=d[i])!==u[i])ea(o,i,a??"")}var ia=/\s+/;function oa(e,n){if(n&&(n=n.trim()))if(e.classList)n.indexOf(" ")>-1?n.split(ia).forEach(function(n){return e.classList.add(n)}):e.classList.add(n);else{var t=" "+(e.getAttribute("class")||"")+" ";if(t.indexOf(" "+n+" ")<0)e.setAttribute("class",(t+n).trim())}}function sa(e,n){if(n&&(n=n.trim()))if(e.classList){n.indexOf(" ")>-1?n.split(ia).forEach(function(n){return e.classList.remove(n)}):e.classList.remove(n);if(!e.classList.length)e.removeAttribute("class")}else{var t=" "+(e.getAttribute("class")||"")+" ",r=" "+n+" ";while(t.indexOf(r)>=0)t=t.replace(r," ");(t=t.trim())?e.setAttribute("class",t):e.removeAttribute("class")}}function la(e){if(e){if("object"==typeof e){var n={};if(e.css!==!1)R(n,ua(e.name||"v"));return R(n,e),n}if("string"==typeof e)return ua(e)}}var ua=O(function(e){return{enterClass:e+"-enter",enterToClass:e+"-enter-to",enterActiveClass:e+"-enter-active",leaveClass:e+"-leave",leaveToClass:e+"-leave-to",leaveActiveClass:e+"-leave-active"}}),ca=L&&!ye,da="transition",fa="animation",Aa="transition",pa="transitionend",ha="animation",va="animationend";if(ca){if(window.ontransitionend===void 0&&window.onwebkittransitionend!==void 0)Aa="WebkitTransition",pa="webkitTransitionEnd";if(window.onanimationend===void 0&&window.onwebkitanimationend!==void 0)ha="WebkitAnimation",va="webkitAnimationEnd"}var ga=L?window.requestAnimationFrame?window.requestAnimationFrame.bind(window):setTimeout:function(e){return e()};function ma(e){ga(function(){ga(e)})}function xa(e,n){var t=e._transitionClasses||(e._transitionClasses=[]);if(t.indexOf(n)<0)t.push(n),oa(e,n)}function ba(e,n){if(e._transitionClasses)S(e._transitionClasses,n);sa(e,n)}function Ca(e,n,t){var r=Ba(e,n),a=r.type,i=r.timeout,o=r.propCount;if(!a)return t();var s=a===da?pa:va,l=0,u=function(){e.removeEventListener(s,c),t()},c=function(n){if(n.target===e&&++l>=o)u()};setTimeout(function(){if(l<o)u()},i+1),e.addEventListener(s,c)}var ya=/\b(transform|all)(,|$)/;function Ba(e,n){var t=window.getComputedStyle(e),r=(t[Aa+"Delay"]||"").split(", "),a=(t[Aa+"Duration"]||"").split(", "),i=wa(r,a),o=(t[ha+"Delay"]||"").split(", "),s=(t[ha+"Duration"]||"").split(", "),l=wa(o,s),u,c=0,d=0;if(n===da){if(i>0)u=da,c=i,d=a.length}else if(n===fa){if(l>0)u=fa,c=l,d=s.length}else d=(u=(c=Math.max(i,l))>0?i>l?da:fa:null)?u===da?a.length:s.length:0;var f=u===da&&ya.test(t[Aa+"Property"]);return{type:u,timeout:c,propCount:d,hasTransform:f}}function wa(e,n){while(e.length<n.length)e=e.concat(e);return Math.max.apply(null,n.map(function(n,t){return Ia(n)+Ia(e[t])}))}function Ia(e){return Number(e.slice(0,-1).replace(",","."))*1e3}function _a(e,n){var t=e.elm;if(v(t._leaveCb))t._leaveCb.cancelled=!0,t._leaveCb();var r=la(e.data.transition);if(h(r)||v(t._enterCb)||t.nodeType!==1)return;var a=r.css,i=r.type,o=r.enterClass,s=r.enterToClass,l=r.enterActiveClass,u=r.appearClass,c=r.appearToClass,d=r.appearActiveClass,f=r.beforeEnter,A=r.enter,p=r.afterEnter,g=r.enterCancelled,m=r.beforeAppear,b=r.appear,C=r.afterAppear,y=r.appearCancelled,B=r.duration,w=kt,I=kt.$vnode;while(I&&I.parent)w=I.context,I=I.parent;var k=!w._isMounted||!e.isRootInsert;if(k&&!b&&b!=="")return;var E=k&&u?u:o,S=k&&d?d:l,$=k&&c?c:s,j=k&&m||f,O=k&&"function"==typeof b?b:A,ee=k&&C||p,z=k&&y||g,ne=_(x(B)?B.enter:B),te=a!==!1&&!ye,re=Sa(O),ae=t._enterCb=de(function(){if(te)ba(t,$),ba(t,S);if(ae.cancelled){if(te)ba(t,E);z&&z(t)}else ee&&ee(t);t._enterCb=null});if(!e.data.show)Tn(e,"insert",function(){var n=t.parentNode,r=n&&n._pending&&n._pending[e.key];if(r&&r.tag===e.tag&&r.elm._leaveCb)r.elm._leaveCb();O&&O(t,ae)});j&&j(t);if(te)xa(t,E),xa(t,S),ma(function(){ba(t,E);if(!ae.cancelled){xa(t,$);if(!re)Ea(ne)?setTimeout(ae,ne):Ca(t,i,ae)}});if(e.data.show)n&&n(),O&&O(t,ae);if(!te&&!re)ae()}function ka(e,n){var t=e.elm;if(v(t._enterCb))t._enterCb.cancelled=!0,t._enterCb();var r=la(e.data.transition);if(h(r)||t.nodeType!==1)return n();if(v(t._leaveCb))return;var a=r.css,i=r.type,o=r.leaveClass,s=r.leaveToClass,l=r.leaveActiveClass,u=r.beforeLeave,c=r.leave,d=r.afterLeave,f=r.leaveCancelled,A=r.delayLeave,p=r.duration,g=a!==!1&&!ye,m=Sa(c),b=_(x(p)?p.leave:p),C=t._leaveCb=de(function(){if(t.parentNode&&t.parentNode._pending)t.parentNode._pending[e.key]=null;if(g)ba(t,s),ba(t,l);if(C.cancelled){if(g)ba(t,o);f&&f(t)}else n(),d&&d(t);t._leaveCb=null});A?A(y):y();function y(){if(!C.cancelled){if(!e.data.show&&t.parentNode)(t.parentNode._pending||(t.parentNode._pending={}))[e.key]=e;u&&u(t);if(g)xa(t,o),xa(t,l),ma(function(){ba(t,o);if(!C.cancelled){xa(t,s);if(!m)Ea(b)?setTimeout(C,b):Ca(t,i,C)}});c&&c(t,C);if(!g&&!m)C()}}}function Ea(e){return"number"==typeof e&&!isNaN(e)}function Sa(e){if(h(e))return!1;var n=e.fns;return v(n)?Sa(Array.isArray(n)?n[0]:n):(e._length||e.length)>1}function $a(e,n){if(n.data.show!==!0)_a(n)}var ja=function(e){var n,t,r={},a=e.modules,i=e.nodeOps;for(n=0;n<5;++n)for(r[_r[n]]=[],t=0;t<a.length;++t)if(v(a[t][_r[n]]))r[_r[n]].push(a[t][_r[n]]);function o(e){return new D(i.tagName(e).toLowerCase(),{},[],void 0,e)}function s(e){var n=i.parentNode(e);if(v(n))i.removeChild(n,e)}function l(e,n,t,a,o,s,l){if(v(e.elm)&&v(s))e=s[l]=We(e);e.isRootInsert=!o;if(!function(e,n,t,a){var i=e.data;if(v(i)){var o=v(e.componentInstance)&&i.keepAlive;if(v(i=i.hook)&&v(i=i.init))i(e,!1);if(v(e.componentInstance)){u(e,n),c(t,e.elm,a);if(g(o))!function(e,n,t,a){var i,o=e;while(o.componentInstance)if(v(i=(o=o.componentInstance._vnode).data)&&v(i=i.transition)){for(i=0;i<r.activate.length;++i)r.activate[i](Ir,o);n.push(o);break}c(t,e.elm,a)}(e,n,t,a);return!0}}}(e,n,t,a)){var f=e.data,h=e.children,m=e.tag;if(v(m)){e.elm=e.ns?i.createElementNS(e.ns,m):i.createElement(m,e),p(e),d(e,h,n);if(v(f))A(e,n);c(t,e.elm,a)}else g(e.isComment)?(e.elm=i.createComment(e.text),c(t,e.elm,a)):(e.elm=i.createTextNode(e.text),c(t,e.elm,a))}}function u(e,n){if(v(e.data.pendingInsert))n.push.apply(n,e.data.pendingInsert),e.data.pendingInsert=null;e.elm=e.componentInstance.$el,f(e)?(A(e,n),p(e)):(wr(e),n.push(e))}function c(e,n,t){if(v(e))if(v(t)){if(i.parentNode(t)===e)i.insertBefore(e,n,t)}else i.appendChild(e,n)}function d(e,n,t){if(Array.isArray(n))for(var r=0;r<n.length;++r)l(n[r],t,e.elm,null,!0,n,r);else if(m(e.text))i.appendChild(e.elm,i.createTextNode(String(e.text)))}function f(e){while(e.componentInstance)e=e.componentInstance._vnode;return v(e.tag)}function A(e,t){for(var a=0;a<r.create.length;++a)r.create[a](Ir,e);if(v(n=e.data.hook)){if(v(n.create))n.create(Ir,e);if(v(n.insert))t.push(e)}}function p(e){var n;if(v(n=e.fnScopeId))i.setStyleScope(e.elm,n);else for(var t=e;t;){if(v(n=t.context)&&v(n=n.$options._scopeId))i.setStyleScope(e.elm,n);t=t.parent}if(v(n=kt)&&n!==e.context&&n!==e.fnContext&&v(n=n.$options._scopeId))i.setStyleScope(e.elm,n)}function x(e,n,t,r,a,i){for(;r<=a;++r)l(t[r],i,e,n,!1,t,r)}function b(e){var n,t,a=e.data;if(v(a)){if(v(n=a.hook)&&v(n=n.destroy))n(e);for(n=0;n<r.destroy.length;++n)r.destroy[n](e)}if(v(e.children))for(t=0;t<e.children.length;++t)b(e.children[t])}function C(e,n,t){for(;n<=t;++n){var r=e[n];if(v(r))v(r.tag)?(B(r),b(r)):s(r.elm)}}function B(e,n){if(v(n)||v(e.data)){var t,a=r.remove.length+1;v(n)?n.listeners+=a:n=function(e,n){function t(){if(--t.listeners===0)s(e)}return t.listeners=n,t}(e.elm,a);if(v(t=e.componentInstance)&&v(t=t._vnode)&&v(t.data))B(t,n);for(t=0;t<r.remove.length;++t)r.remove[t](e,n);v(t=e.data.hook)&&v(t=t.remove)?t(e,n):n()}else s(e.elm)}function w(e,n,t,r,a){var o=0,s=0,u=n.length-1,c=n[0],d=n[u],f=t.length-1,A=t[0],p=t[f],g,m,b,B=!a;while(o<=u&&s<=f)if(h(c))c=n[++o];else if(h(d))d=n[--u];else if(kr(c,A))_(c,A,r,t,s),c=n[++o],A=t[++s];else if(kr(d,p))_(d,p,r,t,f),d=n[--u],p=t[--f];else if(kr(c,p))_(c,p,r,t,f),B&&i.insertBefore(e,c.elm,i.nextSibling(d.elm)),c=n[++o],p=t[--f];else if(kr(d,A))_(d,A,r,t,s),B&&i.insertBefore(e,d.elm,c.elm),d=n[--u],A=t[++s];else{if(h(g))g=Er(n,o,u);h(m=v(A.key)?g[A.key]:I(A,n,o,u))?l(A,r,e,c.elm,!1,t,s):kr(b=n[m],A)?(_(b,A,r,t,s),n[m]=void 0,B&&i.insertBefore(e,b.elm,c.elm)):l(A,r,e,c.elm,!1,t,s),A=t[++s]}if(o>u)x(e,h(t[f+1])?null:t[f+1].elm,t,s,f,r);else if(s>f)C(n,o,u)}function I(e,n,t,r){for(var a=t;a<r;a++){var i=n[a];if(v(i)&&kr(e,i))return a}}function _(e,n,t,a,o,s){if(e!==n){if(v(n.elm)&&v(a))n=a[o]=We(n);var u=n.elm=e.elm;if(g(e.isAsyncPlaceholder)){v(n.asyncFactory.resolved)?$(e.elm,n,t):n.isAsyncPlaceholder=!0;return}if(g(n.isStatic)&&g(e.isStatic)&&n.key===e.key&&(g(n.isCloned)||g(n.isOnce))){n.componentInstance=e.componentInstance;return}var c,d=n.data;if(v(d)&&v(c=d.hook)&&v(c=c.prepatch))c(e,n);var A=e.children,p=n.children;if(v(d)&&f(n)){for(c=0;c<r.update.length;++c)r.update[c](e,n);if(v(c=d.hook)&&v(c=c.update))c(e,n)}if(h(n.text)){if(v(A)&&v(p)){if(A!==p)w(u,A,p,t,s)}else if(v(p)){if(v(e.text))i.setTextContent(u,"");x(u,null,p,0,p.length-1,t)}else if(v(A))C(A,0,A.length-1);else if(v(e.text))i.setTextContent(u,"")}else if(e.text!==n.text)i.setTextContent(u,n.text);if(v(d)&&v(c=d.hook)&&v(c=c.postpatch))c(e,n)}}function E(e,n,t){if(g(t)&&v(e.parent))e.parent.data.pendingInsert=n;else for(var r=0;r<n.length;++r)n[r].data.hook.insert(n[r])}var S=k("attrs,class,staticClass,staticStyle,key");function $(e,n,t,r){var a,i=n.tag,o=n.data,s=n.children;r=r||o&&o.pre,n.elm=e;if(g(n.isComment)&&v(n.asyncFactory))return n.isAsyncPlaceholder=!0,!0;if(v(o)){if(v(a=o.hook)&&v(a=a.init))a(n,!0);if(v(a=n.componentInstance))return u(n,t),!0}if(v(i)){if(v(s))if(e.hasChildNodes())if(v(a=o)&&v(a=a.domProps)&&v(a=a.innerHTML)){if(a!==e.innerHTML)return!1}else{for(var l=!0,c=e.firstChild,f=0;f<s.length;f++){if(!c||!$(c,s[f],t,r)){l=!1;break}c=c.nextSibling}if(!l||c)return!1}else d(n,s,t);if(v(o)){var p=!1;for(var h in o)if(!S(h)){p=!0,A(n,t);break}if(!p&&o.class)$n(o.class)}}else if(e.data!==n.text)e.data=n.text;return!0}return function(e,n,t,a){if(h(n)){if(v(e))b(e);return}var s=!1,u=[];if(h(e))s=!0,l(n,u);else{var c=v(e.nodeType);if(!c&&kr(e,n))_(e,n,u,null,null,a);else{if(c){if(e.nodeType===1&&e.hasAttribute("data-server-rendered"))e.removeAttribute("data-server-rendered"),t=!0;if(g(t)&&$(e,n,u))return E(n,u,!0),e;e=o(e)}var d=e.elm,A=i.parentNode(d);l(n,u,d._leaveCb?null:A,i.nextSibling(d));if(v(n.parent)){var p=n.parent,m=f(n);while(p){for(var x=0;x<r.destroy.length;++x)r.destroy[x](p);p.elm=n.elm;if(m){for(var y=0;y<r.create.length;++y)r.create[y](Ir,p);var B=p.data.hook.insert;if(B.merged)for(var w=1;w<B.fns.length;w++)B.fns[w]()}else wr(p);p=p.parent}}if(v(A))C([e],0,0);else if(v(e.tag))b(e)}}return E(n,u,s),n.elm}}({nodeOps:Br,modules:[{create:Rr,update:Rr},{create:Lr,update:Lr},{create:Fr,update:Fr},{create:Vr,update:Vr},{create:aa,update:aa},L?{create:$a,activate:$a,remove:function(e,n){e.data.show!==!0?ka(e,n):n()}}:{}].concat([{create:function(e,n){wr(n)},update:function(e,n){if(e.data.ref!==n.data.ref)wr(e,!0),wr(n)},destroy:function(e){wr(e,!0)}},{create:Sr,update:Sr,destroy:function(e){Sr(e,Ir)}}])});if(ye)document.addEventListener("selectionchange",function(){var e=document.activeElement;if(e&&e.vmodel)Na(e,"input")});var Oa={inserted:function(e,n,t,r){if(t.tag==="select")r.elm&&!r.elm._vOptions?Tn(t,"postpatch",function(){Oa.componentUpdated(e,n,t)}):za(e,n,t.context),e._vOptions=[].map.call(e.options,Pa);else if(t.tag==="textarea"||yr(e.type)){e._vModifiers=n.modifiers;if(!n.modifiers.lazy){e.addEventListener("compositionstart",La),e.addEventListener("compositionend",Ma),e.addEventListener("change",Ma);if(ye)e.vmodel=!0}}},componentUpdated:function(e,n,t){if(t.tag==="select"){za(e,n,t.context);var r=e._vOptions,a=e._vOptions=[].map.call(e.options,Pa);if(a.some(function(e,n){return!ue(e,r[n])}))if(e.multiple?n.value.some(function(e){return Ta(e,a)}):n.value!==n.oldValue&&Ta(n.value,a))Na(e,"change")}}};function za(e,n,t){Ra(e,n);if(Ce||Be)setTimeout(function(){Ra(e,n)},0)}function Ra(e,n,t){var r=n.value,a=e.multiple,i,o;if(a&&!Array.isArray(r))return;for(var s=0,l=e.options.length;s<l;s++){o=e.options[s];if(a){i=ce(r,Pa(o))>-1;if(o.selected!==i)o.selected=i}else if(ue(Pa(o),r)){if(e.selectedIndex!==s)e.selectedIndex=s;return}}if(!a)e.selectedIndex=-1}function Ta(e,n){return n.every(function(n){return!ue(n,e)})}function Pa(e){return"_value"in e?e._value:e.value}function La(e){e.target.composing=!0}function Ma(e){if(e.target.composing)e.target.composing=!1,Na(e.target,"input")}function Na(e,n){var t=document.createEvent("HTMLEvents");t.initEvent(n,!0,!0),e.dispatchEvent(t)}function Da(e){return e.componentInstance&&(!e.data||!e.data.transition)?Da(e.componentInstance._vnode):e}var qa={name:String,appear:Boolean,css:Boolean,mode:String,type:String,enterClass:String,leaveClass:String,enterToClass:String,leaveToClass:String,enterActiveClass:String,leaveActiveClass:String,appearClass:String,appearActiveClass:String,appearToClass:String,duration:[Number,String,Object]};function Ua(e){var n=e&&e.componentOptions;return n&&n.Ctor.options.abstract?Ua(Ct(n.children)):e}function Wa(e){var n={},t=e.$options;for(var r in t.propsData)n[r]=e[r];var a=t._parentListeners;for(var i in a)n[z(i)]=a[i];return n}function Qa(e,n){if(/\d-keep-alive$/.test(n.tag))return e("keep-alive",{props:n.componentOptions.propsData})}var Fa=function(e){return e.tag||Wn(e)},Ha=function(e){return e.name==="show"},Va=R({tag:String,moveClass:String},qa);delete Va.mode;function Ka(e){if(e.elm._moveCb)e.elm._moveCb();if(e.elm._enterCb)e.elm._enterCb()}function Ya(e){e.data.newPos=e.elm.getBoundingClientRect()}function Ga(e){var n=e.data.pos,t=e.data.newPos,r=n.left-t.left,a=n.top-t.top;if(r||a){e.data.moved=!0;var i=e.elm.style;i.transform=i.WebkitTransform="translate("+r+"px,"+a+"px)",i.transitionDuration="0s"}}W.config.mustUseProp=function(e,n,t){return t==="value"&&ir(e)&&n!=="button"||t==="selected"&&e==="option"||t==="checked"&&e==="input"||t==="muted"&&e==="video"},W.config.isReservedTag=br,W.config.isReservedAttr=ar,W.config.getTagNamespace=function(e){if(xr(e))return"svg";if(e==="math")return"math"},W.config.isUnknownElement=function(e){if(!L)return!0;if(br(e))return!1;if(Cr[e=e.toLowerCase()]!=null)return Cr[e];var n=document.createElement(e);return e.indexOf("-")>-1?Cr[e]=n.constructor===window.HTMLUnknownElement||n.constructor===window.HTMLElement:Cr[e]=/HTMLUnknownElement/.test(n.toString())},R(W.options.directives,{model:Oa,show:{bind:function(e,n,t){var r=n.value,a=(t=Da(t)).data&&t.data.transition,i=e.__vOriginalDisplay=e.style.display==="none"?"":e.style.display;r&&a?(t.data.show=!0,_a(t,function(){e.style.display=i})):e.style.display=r?i:"none"},update:function(e,n,t){var r=n.value;if(!r!=!n.oldValue)if((t=Da(t)).data&&t.data.transition)t.data.show=!0,r?_a(t,function(){e.style.display=e.__vOriginalDisplay}):ka(t,function(){e.style.display="none"});else e.style.display=r?e.__vOriginalDisplay:"none"},unbind:function(e,n,t,r,a){if(!a)e.style.display=e.__vOriginalDisplay}}}),R(W.options.components,{Transition:{name:"transition",props:qa,abstract:!0,render:function(e){var n=this,t=this.$slots.default;if(t&&(t=t.filter(Fa)).length){var r=this.mode,a=t[0];if(function(e){while(e=e.parent)if(e.data.transition)return!0}(this.$vnode))return a;var i=Ua(a);if(!i)return a;if(this._leaving)return Qa(e,a);var o="__transition-"+this._uid+"-";i.key=i.key==null?i.isComment?o+"comment":o+i.tag:m(i.key)?String(i.key).indexOf(o)===0?i.key:o+i.key:i.key;var s=(i.data||(i.data={})).transition=Wa(this),l=this._vnode,u=Ua(l);if(i.data.directives&&i.data.directives.some(Ha))i.data.show=!0;if(u&&u.data&&!(u.key===i.key&&u.tag===i.tag)&&!Wn(u)&&(!u.componentInstance||!u.componentInstance._vnode.isComment)){var c=u.data.transition=R({},s);if(r==="out-in")return this._leaving=!0,Tn(c,"afterLeave",function(){n._leaving=!1,n.$forceUpdate()}),Qa(e,a);if(r==="in-out"){if(Wn(i))return l;var d,f=function(){d()};Tn(s,"afterEnter",f),Tn(s,"enterCancelled",f),Tn(c,"delayLeave",function(e){d=e})}}return a}}},TransitionGroup:{props:Va,beforeMount:function(){var e=this,n=this._update;this._update=function(t,r){var a=Et(e);e.__patch__(e._vnode,e.kept,!1,!0),e._vnode=e.kept,a(),n.call(e,t,r)}},render:function(e){var n=this.tag||this.$vnode.data.tag||"span",t=Object.create(null),r=this.prevChildren=this.children,a=this.$slots.default||[],i=this.children=[],o=Wa(this);for(var s=0;s<a.length;s++){var l=a[s];if(l.tag&&l.key!=null&&String(l.key).indexOf("__vlist")!==0)i.push(l),t[l.key]=l,(l.data||(l.data={})).transition=o}if(r){var u=[],c=[];for(var d=0;d<r.length;d++){var f=r[d];f.data.transition=o,f.data.pos=f.elm.getBoundingClientRect(),t[f.key]?u.push(f):c.push(f)}this.kept=e(n,null,u),this.removed=c}return e(n,null,i)},updated:function(){var e=this.prevChildren,n=this.moveClass||(this.name||"v")+"-move";if(e.length&&this.hasMove(e[0].elm,n))e.forEach(Ka),e.forEach(Ya),e.forEach(Ga),this._reflow=document.body.offsetHeight,e.forEach(function(e){if(e.data.moved){var t=e.elm,r=t.style;xa(t,n),r.transform=r.WebkitTransform=r.transitionDuration="",t.addEventListener(pa,t._moveCb=function e(r){if(!(r&&r.target!==t)&&(!r||/transform$/.test(r.propertyName)))t.removeEventListener(pa,e),t._moveCb=null,ba(t,n)})}})},methods:{hasMove:function(e,n){if(!ca)return!1;if(this._hasMove)return this._hasMove;var t=e.cloneNode();if(e._transitionClasses)e._transitionClasses.forEach(function(e){sa(t,e)});oa(t,n),t.style.display="none",this.$el.appendChild(t);var r=Ba(t);return this.$el.removeChild(t),this._hasMove=r.hasTransform}}}}),W.prototype.__patch__=L?ja:T,W.prototype.$mount=function(e,n){return function(e,n,t){e.$el=n;if(!e.$options.render)e.$options.render=qe;q(e,"beforeMount");var r;return r=function(){e._update(e._render(),t)},new U(e,r,T,{before:function(){if(e._isMounted&&!e._isDestroyed)q(e,"beforeUpdate")}},!0),t=!1,e.$vnode??(e._isMounted=!0,q(e,"mounted")),e}(this,e&&L?function(e){if("string"==typeof e){var n=document.querySelector(e);return n?n:document.createElement("div")}return e}(e):void 0,n)};if(L)setTimeout(function(){if(P.devtools&&je)je.emit("init",W)},0);let Za=W;var Q=t(1314);n();function Xa(){return Xa.c||(Xa.c=t.n(n()))}o();function Ja(){return Ja.c||(Ja.c=t.n(o()))}r();function ei(){return ei.c||(ei.c=t.n(r()))}i();function ni(){return ni.c||(ni.c=t.n(i()))}a();function ti(){return ti.c||(ti.c=t.n(a()))}s();function ri(){return ri.c||(ri.c=t.n(s()))}var ai=t(1708),ii={};ii.styleTagTransform=ri()(),ii.setAttributes=ni()(),ii.insert=ei()().bind(null,"head"),ii.domAPI=Ja()(),ii.insertStyleElement=ti()(),Xa()()(ai.A,ii),ai.A&&ai.A.locals&&ai.A.locals;function F(e,n,t,r,a,i,o,s){var l="function"==typeof e?e.options:e,u;if(n)l.render=n,l.staticRenderFns=t,l._compiled=!0;if(r)l.functional=!0;if(i)l._scopeId="data-v-"+i;if(o)l._ssrRegister=u=function(e){if(!(e=e||this.$vnode&&this.$vnode.ssrContext||this.parent&&this.parent.$vnode&&this.parent.$vnode.ssrContext)&&typeof __VUE_SSR_CONTEXT__<"u")e=__VUE_SSR_CONTEXT__;if(a)a.call(this,e);if(e&&e._registeredComponents)e._registeredComponents.add(o)};else if(a)u=s?function(){a.call(this,(l.functional?this.parent:this).$root.$options.shadowRoot)}:a;if(u)if(l.functional){l._injectStyles=u;var c=l.render;l.render=function(e,n){return u.call(n),c(e,n)}}else{var d=l.beforeCreate;l.beforeCreate=d?[].concat(d,u):[u]}return{exports:e,options:l}}let oi=F({},function(){var e=this.$createElement;return(this._self._c||e)("router-view",{key:this.$route.fullPath})},[],!1,null,null,null).exports;function H(e,n){for(var t in n)e[t]=n[t];return e}var si=/[!'()*]/g,li=function(e){return"%"+e.charCodeAt(0).toString(16)},ui=/%2C/g,ci=function(e){return encodeURIComponent(e).replace(si,li).replace(ui,",")};function di(e){try{return decodeURIComponent(e)}catch{}return e}var fi=function(e){return e==null||"object"==typeof e?e:String(e)};function Ai(e){var n={};return!(e=e.trim().replace(/^(\?|#|&)/,""))||e.split("&").forEach(function(e){var t=e.replace(/\+/g," ").split("="),r=di(t.shift()),a=t.length>0?di(t.join("=")):null;n[r]===void 0?n[r]=a:Array.isArray(n[r])?n[r].push(a):n[r]=[n[r],a]}),n}function pi(e){var n=e?Object.keys(e).map(function(n){var t=e[n];if(t===void 0)return"";if(t===null)return ci(n);if(Array.isArray(t)){var r=[];return t.forEach(function(e){if(e!==void 0)e===null?r.push(ci(n)):r.push(ci(n)+"="+ci(e))}),r.join("&")}return ci(n)+"="+ci(t)}).filter(function(e){return e.length>0}).join("&"):null;return n?"?"+n:""}var hi=/\/?$/;function vi(e,n,t,r){var a=r&&r.options.stringifyQuery,i=n.query||{};try{i=gi(i)}catch{}var o={name:n.name||e&&e.name,meta:e&&e.meta||{},path:n.path||"/",hash:n.hash||"",query:i,params:n.params||{},fullPath:xi(n,a),matched:e?function(e){var n=[];while(e)n.unshift(e),e=e.parent;return n}(e):[]};if(t)o.redirectedFrom=xi(t,a);return Object.freeze(o)}function gi(e){if(Array.isArray(e))return e.map(gi);if(e&&"object"==typeof e){var n={};for(var t in e)n[t]=gi(e[t]);return n}return e}var mi=vi(null,{path:"/"});function xi(e,n){var t=e.path,r=e.query;if(r===void 0)r={};var a=e.hash;if(a===void 0)a="";return(t||"/")+(n||pi)(r)+a}function bi(e,n,t){return n===mi?e===n:!n?!1:e.path&&n.path?e.path.replace(hi,"")===n.path.replace(hi,"")&&(t||e.hash===n.hash&&Ci(e.query,n.query)):e.name&&n.name?e.name===n.name&&(t||e.hash===n.hash&&Ci(e.query,n.query)&&Ci(e.params,n.params)):!1}function Ci(e,n){if(e===void 0)e={};if(n===void 0)n={};if(!e||!n)return e===n;var t=Object.keys(e).sort(),r=Object.keys(n).sort();return t.length===r.length&&t.every(function(t,a){var i=e[t];if(r[a]!==t)return!1;var o=n[t];return i==null||o==null?i===o:"object"==typeof i&&"object"==typeof o?Ci(i,o):String(i)===String(o)})}function yi(e){for(var n=0;n<e.matched.length;n++){var t=e.matched[n];for(var r in t.instances){var a=t.instances[r],i=t.enteredCbs[r];if(a&&i){delete t.enteredCbs[r];for(var o=0;o<i.length;o++)if(!a._isBeingDestroyed)i[o](a)}}}}var Bi={name:"RouterView",functional:!0,props:{name:{type:String,default:"default"}},render:function(e,n){var t=n.props,r=n.children,a=n.parent,i=n.data;i.routerView=!0;var o=a.$createElement,s=t.name,l=a.$route,u=a._routerViewCache||(a._routerViewCache={}),c=0,d=!1;while(a&&a._routerRoot!==a){var f=a.$vnode?a.$vnode.data:{};if(f.routerView)c++;if(f.keepAlive&&a._directInactive&&a._inactive)d=!0;a=a.$parent}i.routerViewDepth=c;if(d){var A=u[s],p=A&&A.component;if(p){if(A.configProps)wi(p,i,A.route,A.configProps);return o(p,i,r)}return o()}var h=l.matched[c],v=h&&h.components[s];if(!h||!v)return u[s]=null,o();u[s]={component:v},i.registerRouteInstance=function(e,n){var t=h.instances[s];if(n&&t!==e||!n&&t===e)h.instances[s]=n},(i.hook||(i.hook={})).prepatch=function(e,n){h.instances[s]=n.componentInstance},i.hook.init=function(e){if(e.data.keepAlive&&e.componentInstance&&e.componentInstance!==h.instances[s])h.instances[s]=e.componentInstance;yi(l)};var g=h.props&&h.props[s];if(g)H(u[s],{route:l,configProps:g}),wi(v,i,l,g);return o(v,i,r)}};function wi(e,n,t,r){var a=n.props=function(e,n){switch(typeof n){case"undefined":return;case"object":return n;case"function":return n(e);case"boolean":return n?e.params:void 0}}(t,r);if(a){a=n.props=H({},a);var i=n.attrs=n.attrs||{};for(var o in a)if(!e.props||!(o in e.props))i[o]=a[o],delete a[o]}}function Ii(e,n,t){var r=e.charAt(0);if(r==="/")return e;if(r==="?"||r==="#")return n+e;var a=n.split("/");if(!t||!a[a.length-1])a.pop();var i=e.replace(/^\//,"").split("/");for(var o=0;o<i.length;o++){var s=i[o];if(s==="..")a.pop();else if(s!==".")a.push(s)}if(a[0]!=="")a.unshift("");return a.join("/")}function _i(e){return e.replace(/\/\//g,"/")}var ki=Array.isArray||function(e){return Object.prototype.toString.call(e)=="[object Array]"},Ei=Ni,Si=RegExp(["(\\\\.)","([\\/.])?(?:(?:\\:(\\w+)(?:\\(((?:\\\\.|[^\\\\()])+)\\))?|\\(((?:\\\\.|[^\\\\()])+)\\))([+*?])?|(\\*))"].join("|"),"g");function $i(e,n){var t=[],r=0,a=0,i="",o=n&&n.delimiter||"/",s;while((s=Si.exec(e))!=null){var l=s[0],u=s[1],c=s.index;i+=e.slice(a,c),a=c+l.length;if(u){i+=u[1];continue}var d=e[a],f=s[2],A=s[3],p=s[4],h=s[5],v=s[6],g=s[7];if(i)t.push(i),i="";var m=s[2]||o,x=p||h;t.push({name:A||r++,prefix:f||"",delimiter:m,optional:v==="?"||v==="*",repeat:v==="+"||v==="*",partial:f!=null&&d!=null&&d!==f,asterisk:!!g,pattern:x?Ti(x):g?".*":"[^"+Ri(m)+"]+?"})}if(a<e.length)i+=e.substr(a);if(i)t.push(i);return t}function ji(e){return encodeURI(e).replace(/[\/?#]/g,function(e){return"%"+e.charCodeAt(0).toString(16).toUpperCase()})}function Oi(e){return encodeURI(e).replace(/[?#]/g,function(e){return"%"+e.charCodeAt(0).toString(16).toUpperCase()})}function zi(e,n){var t=Array(e.length);for(var r=0;r<e.length;r++)if("object"==typeof e[r])t[r]=RegExp("^(?:"+e[r].pattern+")$",Li(n));return function(n,r){var a="",i=n||{},o=(r||{}).pretty?ji:encodeURIComponent;for(var s=0;s<e.length;s++){var l=e[s];if("string"==typeof l){a+=l;continue}var u=i[l.name],c;if(u==null){if(l.optional){if(l.partial)a+=l.prefix;continue}throw TypeError('Expected "'+l.name+'" to be defined')}if(ki(u)){if(!l.repeat)throw TypeError('Expected "'+l.name+'" to not repeat, but received `'+JSON.stringify(u)+"`");if(u.length===0){if(l.optional)continue;throw TypeError('Expected "'+l.name+'" to not be empty')}for(var d=0;d<u.length;d++){c=o(u[d]);if(!t[s].test(c))throw TypeError('Expected all "'+l.name+'" to match "'+l.pattern+'", but received `'+JSON.stringify(c)+"`");a+=(d===0?l.prefix:l.delimiter)+c}continue}c=l.asterisk?Oi(u):o(u);if(!t[s].test(c))throw TypeError('Expected "'+l.name+'" to match "'+l.pattern+'", but received "'+c+'"');a+=l.prefix+c}return a}}function Ri(e){return e.replace(/([.+*?=^!:${}()[\]|\/\\])/g,"\\$1")}function Ti(e){return e.replace(/([=!:$\/()])/g,"\\$1")}function Pi(e,n){return e.keys=n,e}function Li(e){return e&&e.sensitive?"":"i"}function Mi(e,n,t){if(!ki(n))t=n||t,n=[];var r=(t=t||{}).strict,a=t.end!==!1,i="";for(var o=0;o<e.length;o++){var s=e[o];if("string"==typeof s)i+=Ri(s);else{var l=Ri(s.prefix),u="(?:"+s.pattern+")";n.push(s);if(s.repeat)u+="(?:"+l+u+")*";u=s.optional?s.partial?l+"("+u+")?":"(?:"+l+"("+u+"))?":l+"("+u+")",i+=u}}var c=Ri(t.delimiter||"/"),d=i.slice(-c.length)===c;if(!r)i=(d?i.slice(0,-c.length):i)+"(?:"+c+"(?=$))?";return i+=a?"$":r&&d?"":"(?="+c+"|$)",Pi(RegExp("^"+i,Li(t)),n)}function Ni(e,n,t){if(!ki(n))t=n||t,n=[];return t=t||{},e instanceof RegExp?function(e,n){var t=e.source.match(/\((?!\?)/g);if(t)for(var r=0;r<t.length;r++)n.push({name:r,prefix:null,delimiter:null,optional:!1,repeat:!1,partial:!1,asterisk:!1,pattern:null});return Pi(e,n)}(e,n):ki(e)?function(e,n,t){var r=[];for(var a=0;a<e.length;a++)r.push(Ni(e[a],n,t).source);return Pi(RegExp("(?:"+r.join("|")+")",Li(t)),n)}(e,n,t):function(e,n,t){return Mi($i(e,t),n,t)}(e,n,t)}Ei.parse=$i,Ei.compile=function(e,n){return zi($i(e,n),n)},Ei.tokensToFunction=zi,Ei.tokensToRegExp=Mi;var Di=Object.create(null);function qi(e,n,t){n=n||{};try{var r=Di[e]||(Di[e]=Ei.compile(e));if("string"==typeof n.pathMatch)n[0]=n.pathMatch;return r(n,{pretty:!0})}catch{return""}finally{delete n[0]}}function Ui(e,n,t,r){var a="string"==typeof e?{path:e}:e;if(a._normalized)return a;if(a.name){var i=(a=H({},e)).params;if(i&&"object"==typeof i)a.params=H({},i);return a}if(!a.path&&a.params&&n){(a=H({},a))._normalized=!0;var o=H(H({},n.params),a.params);if(n.name)a.name=n.name,a.params=o;else if(n.matched.length){var s=n.matched[n.matched.length-1].path;a.path=qi(s,o,"path "+n.path)}return a}var l=function(e){var n="",t="",r=e.indexOf("#");if(r>=0)n=e.slice(r),e=e.slice(0,r);var a=e.indexOf("?");if(a>=0)t=e.slice(a+1),e=e.slice(0,a);return{path:e,query:t,hash:n}}(a.path||""),u=n&&n.path||"/",c=l.path?Ii(l.path,u,t||a.append):u,d=function(e,n,t){if(n===void 0)n={};var r=t||Ai,a;try{a=r(e||"")}catch{a={}}for(var i in n){var o=n[i];a[i]=Array.isArray(o)?o.map(fi):fi(o)}return a}(l.query,a.query,r&&r.options.parseQuery),f=a.hash||l.hash;if(f&&f.charAt(0)!=="#")f="#"+f;return{_normalized:!0,path:c,query:d,hash:f}}var Wi=[String,Object],Qi=[String,Array],Fi=function(){},Hi={name:"RouterLink",props:{to:{type:Wi,required:!0},tag:{type:String,default:"a"},custom:Boolean,exact:Boolean,exactPath:Boolean,append:Boolean,replace:Boolean,activeClass:String,exactActiveClass:String,ariaCurrentValue:{type:String,default:"page"},event:{type:Qi,default:"click"}},render:function(e){var n=this,t=this.$router,r=this.$route,a=t.resolve(this.to,r,this.append),i=a.location,o=a.route,s=a.href,l={},u=t.options.linkActiveClass,c=t.options.linkExactActiveClass,d=u??"router-link-active",f=c??"router-link-exact-active",A=this.activeClass??d,p=this.exactActiveClass??f,h=o.redirectedFrom?vi(null,Ui(o.redirectedFrom),null,t):o;l[p]=bi(r,h,this.exactPath),l[A]=this.exact||this.exactPath?l[p]:r.path.replace(hi,"/").indexOf(h.path.replace(hi,"/"))===0&&(!h.hash||r.hash===h.hash)&&function(e,n){for(var t in n)if(!(t in e))return!1;return!0}(r.query,h.query);var v=l[p]?this.ariaCurrentValue:null,g=function(e){if(Vi(e))n.replace?t.replace(i,Fi):t.push(i,Fi)},m={click:Vi};Array.isArray(this.event)?this.event.forEach(function(e){m[e]=g}):m[this.event]=g;var x={class:l},b=!this.$scopedSlots.$hasNormal&&this.$scopedSlots.default&&this.$scopedSlots.default({href:s,route:o,navigate:g,isActive:l[A],isExactActive:l[p]});if(b){if(b.length===1)return b[0];if(b.length>1||!b.length)return b.length===0?e():e("span",{},b)}if(this.tag==="a")x.on=m,x.attrs={href:s,"aria-current":v};else{var C=Ki(this.$slots.default);if(C){C.isStatic=!1;var y=C.data=H({},C.data);y.on=y.on||{};for(var B in y.on){var w=y.on[B];if(B in m)y.on[B]=Array.isArray(w)?w:[w]}for(var I in m)I in y.on?y.on[I].push(m[I]):y.on[I]=g;var _=C.data.attrs=H({},C.data.attrs);_.href=s,_["aria-current"]=v}else x.on=m}return e(this.tag,x,this.$slots.default)}};function Vi(e){if(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey||e.defaultPrevented||e.button!==void 0&&e.button!==0)return;if(e.currentTarget&&e.currentTarget.getAttribute){var n=e.currentTarget.getAttribute("target");if(/\b_blank\b/i.test(n))return}if(e.preventDefault)e.preventDefault();return!0}function Ki(e){if(e)for(var n,t=0;t<e.length;t++)if((n=e[t]).tag==="a"||n.children&&(n=Ki(n.children)))return n}function Gi(e){if(Gi.installed&&Yi===e)return;Gi.installed=!0,Yi=e;var n=function(e){return e!==void 0},t=function(e,t){var r=e.$options._parentVnode;if(n(r)&&n(r=r.data)&&n(r=r.registerRouteInstance))r(e,t)};e.mixin({beforeCreate:function(){n(this.$options.router)?(this._routerRoot=this,this._router=this.$options.router,this._router.init(this),e.util.defineReactive(this,"_route",this._router.history.current)):this._routerRoot=this.$parent&&this.$parent._routerRoot||this,t(this,this)},destroyed:function(){t(this)}}),Object.defineProperty(e.prototype,"$router",{get:function(){return this._routerRoot._router}}),Object.defineProperty(e.prototype,"$route",{get:function(){return this._routerRoot._route}}),e.component("RouterView",Bi),e.component("RouterLink",Hi);var r=e.config.optionMergeStrategies;r.beforeRouteEnter=r.beforeRouteLeave=r.beforeRouteUpdate=r.created}var Zi=typeof window<"u";function Xi(e,n,t,r,a){var i=n||[],o=t||Object.create(null),s=r||Object.create(null);e.forEach(function(e){Ji(i,o,s,e,a)});for(var l=0,u=i.length;l<u;l++)if(i[l]==="*")i.push(i.splice(l,1)[0]),u--,l--;return{pathList:i,pathMap:o,nameMap:s}}function Ji(e,n,t,r,a,i){var o=r.path,s=r.name,l=r.pathToRegexpOptions||{},u=function(e,n,t){if(!t)e=e.replace(/\/$/,"");return e[0]==="/"?e:n==null?e:_i(n.path+"/"+e)}(o,a,l.strict);if("boolean"==typeof r.caseSensitive)l.sensitive=r.caseSensitive;var c={path:u,regex:Ei(u,[],l),components:r.components||{default:r.component},alias:r.alias?"string"==typeof r.alias?[r.alias]:r.alias:[],instances:{},enteredCbs:{},name:s,parent:a,matchAs:i,redirect:r.redirect,beforeEnter:r.beforeEnter,meta:r.meta||{},props:r.props==null?{}:r.components?r.props:{default:r.props}};if(r.children)r.children.forEach(function(r){Ji(e,n,t,r,c,i?_i(i+"/"+r.path):void 0)});if(!n[c.path])e.push(c.path),n[c.path]=c;if(r.alias!==void 0){var d=Array.isArray(r.alias)?r.alias:[r.alias];for(var f=0;f<d.length;++f)Ji(e,n,t,{path:d[f],children:r.children},a,c.path||"/")}if(s&&!t[s])t[s]=c}function eo(e,n,t){var r=n.match(e);if(!r)return!1;if(!t)return!0;for(var a=1,i=r.length;a<i;++a){var o=e.keys[a-1];if(o)t[o.name||"pathMatch"]="string"==typeof r[a]?di(r[a]):r[a]}return!0}var no=Zi&&window.performance&&window.performance.now?window.performance:Date;function to(){return no.now().toFixed(3)}var ro=to();function ao(){return ro}function io(e){return ro=e}var oo=Object.create(null);function so(){if("scrollRestoration"in window.history)window.history.scrollRestoration="manual";var e=window.location.protocol+"//"+window.location.host,n=window.location.href.replace(e,""),t=H({},window.history.state);return t.key=ao(),window.history.replaceState(t,"",n),window.addEventListener("popstate",co),function(){window.removeEventListener("popstate",co)}}function lo(e,n,t,r){if(e.app){var a=e.options.scrollBehavior;a&&e.app.$nextTick(function(){var i=function(){var e=ao();if(e)return oo[e]}(),o=a.call(e,n,t,r?i:null);if(o)"function"==typeof o.then?o.then(function(e){vo(e,i)}).catch(function(e){}):vo(o,i)})}}function uo(){var e=ao();if(e)oo[e]={x:window.pageXOffset,y:window.pageYOffset}}function co(e){uo();if(e.state&&e.state.key)io(e.state.key)}function fo(e){return po(e.x)||po(e.y)}function Ao(e){return{x:po(e.x)?e.x:window.pageXOffset,y:po(e.y)?e.y:window.pageYOffset}}function po(e){return"number"==typeof e}var ho=/^#\d/;function vo(e,n){var t="object"==typeof e;if(t&&"string"==typeof e.selector){var r=ho.test(e.selector)?document.getElementById(e.selector.slice(1)):document.querySelector(e.selector);if(r){var a=e.offset&&"object"==typeof e.offset?e.offset:{};n=function(e,n){var t=document.documentElement.getBoundingClientRect(),r=e.getBoundingClientRect();return{x:r.left-t.left-n.x,y:r.top-t.top-n.y}}(r,a={x:po(a.x)?a.x:0,y:po(a.y)?a.y:0})}else if(fo(e))n=Ao(e)}else if(t&&fo(e))n=Ao(e);if(n)"scrollBehavior"in document.documentElement.style?window.scrollTo({left:n.x,top:n.y,behavior:e.behavior}):window.scrollTo(n.x,n.y)}var go=Zi&&function(){var e=window.navigator.userAgent;return(e.indexOf("Android 2.")!==-1||e.indexOf("Android 4.0")!==-1)&&e.indexOf("Mobile Safari")!==-1&&e.indexOf("Chrome")===-1&&e.indexOf("Windows Phone")===-1?!1:window.history&&"function"==typeof window.history.pushState}();function mo(e,n){uo();var t=window.history;try{if(n){var r=H({},t.state);r.key=ao(),t.replaceState(r,"",e)}else t.pushState({key:io(to())},"",e)}catch{window.location[n?"replace":"assign"](e)}}function xo(e){mo(e,!0)}function bo(e,n,t){var r=function(a){a>=e.length?t():e[a]?n(e[a],function(){r(a+1)}):r(a+1)};r(0)}var Co={redirected:2,aborted:4,cancelled:8,duplicated:16};function yo(e,n){return Bo(e,n,Co.cancelled,'Navigation cancelled from "'+e.fullPath+'" to "'+n.fullPath+'" with a new navigation.')}function Bo(e,n,t,r){var a=Error(r);return a._isRouter=!0,a.from=e,a.to=n,a.type=t,a}var wo=["params","query","hash"];function Io(e){return Object.prototype.toString.call(e).indexOf("Error")>-1}function _o(e,n){return Io(e)&&e._isRouter&&(n==null||e.type===n)}function ko(e,n){return Eo(e.map(function(e){return Object.keys(e.components).map(function(t){return n(e.components[t],e.instances[t],e,t)})}))}function Eo(e){return Array.prototype.concat.apply([],e)}var So="symbol"==typeof Symbol.toStringTag;function $o(e){var n=!1;return function(){var t=[],r=arguments.length;while(r--)t[r]=arguments[r];if(!n)return n=!0,e.apply(this,t)}}var jo=function(e,n){this.router=e,this.base=function(e){if(!e)if(Zi){var n=document.querySelector("base");e=n&&n.getAttribute("href")||"/",e=e.replace(/^https?:\/\/[^\/]+/,"")}else e="/";if(e.charAt(0)!=="/")e="/"+e;return e.replace(/\/$/,"")}(n),this.current=mi,this.pending=null,this.ready=!1,this.readyCbs=[],this.readyErrorCbs=[],this.errorCbs=[],this.listeners=[]};jo.prototype.listen=function(e){this.cb=e},jo.prototype.onReady=function(e,n){if(this.ready)e();else this.readyCbs.push(e),n&&this.readyErrorCbs.push(n)},jo.prototype.onError=function(e){this.errorCbs.push(e)},jo.prototype.transitionTo=function(e,n,t){var r=this,a;try{a=this.router.match(e,this.current)}catch(e){this.errorCbs.forEach(function(n){n(e)});throw e}var i=this.current;this.confirmTransition(a,function(){r.updateRoute(a),n&&n(a),r.ensureURL(),r.router.afterHooks.forEach(function(e){e&&e(a,i)});if(!r.ready)r.ready=!0,r.readyCbs.forEach(function(e){e(a)})},function(e){if(t)t(e);if(e&&!r.ready)if(!_o(e,Co.redirected)||i!==mi)r.ready=!0,r.readyErrorCbs.forEach(function(n){n(e)})})},jo.prototype.confirmTransition=function(e,n,t){var r=this,a=this.current;this.pending=e;var i=function(e){if(!_o(e)&&Io(e))r.errorCbs.length?r.errorCbs.forEach(function(n){n(e)}):console.error(e);t&&t(e)},o=e.matched.length-1,s=a.matched.length-1;if(bi(e,a)&&o===s&&e.matched[o]===a.matched[s])return this.ensureURL(),i(function(e,n){var t=Bo(e,n,Co.duplicated,'Avoided redundant navigation to current location: "'+e.fullPath+'".');return t.name="NavigationDuplicated",t}(a,e));var l=function(e,n){var t,r=Math.max(e.length,n.length);for(t=0;t<r&&e[t]===n[t];t++);return{updated:n.slice(0,t),activated:n.slice(t),deactivated:e.slice(t)}}(this.current.matched,e.matched),u=l.updated,c=l.deactivated,d=l.activated,f=[].concat(Oo(c,"beforeRouteLeave",zo,!0),this.router.beforeHooks,Oo(u,"beforeRouteUpdate",zo),d.map(function(e){return e.beforeEnter}),function(e){return function(n,t,r){var a=!1,i=0,o=null;ko(e,function(e,n,t,s){if("function"==typeof e&&e.cid===void 0){a=!0,i++;var l=$o(function(n){if(n.__esModule||So&&n[Symbol.toStringTag]==="Module")n=n.default;e.resolved="function"==typeof n?n:Yi.extend(n),t.components[s]=n,i--;if(i<=0)r()}),u=$o(function(e){var n="Failed to resolve async component "+s+": "+e;if(!o)r(o=Io(e)?e:Error(n))}),c;try{c=e(l,u)}catch(e){u(e)}if(c)if("function"==typeof c.then)c.then(l,u);else{var d=c.component;if(d&&"function"==typeof d.then)d.then(l,u)}}});if(!a)r()}}(d)),A=function(n,t){if(r.pending!==e)return i(yo(a,e));try{n(e,a,function(n){if(n===!1)r.ensureURL(!0),i(Bo(a,e,Co.aborted,'Navigation aborted from "'+a.fullPath+'" to "'+e.fullPath+'" via a navigation guard.'));else if(Io(n))r.ensureURL(!0),i(n);else if("string"==typeof n||"object"==typeof n&&("string"==typeof n.path||"string"==typeof n.name))i(Bo(a,e,Co.redirected,'Redirected when going from "'+a.fullPath+'" to "'+function(e){if("string"==typeof e)return e;if("path"in e)return e.path;var n={};return wo.forEach(function(t){if(t in e)n[t]=e[t]}),JSON.stringify(n,null,2)}(e)+'" via a navigation guard.')),"object"==typeof n&&n.replace?r.replace(n):r.push(n);else t(n)})}catch(e){i(e)}};bo(f,A,function(){bo(Oo(d,"beforeRouteEnter",function(e,n,t,r){return function(e,n,t){return function(r,a,i){return e(r,a,function(e){if("function"==typeof e){if(!n.enteredCbs[t])n.enteredCbs[t]=[];n.enteredCbs[t].push(e)}i(e)})}}(e,t,r)}).concat(r.router.resolveHooks),A,function(){if(r.pending!==e)return i(yo(a,e));r.pending=null,n(e);if(r.router.app)r.router.app.$nextTick(function(){yi(e)})})})},jo.prototype.updateRoute=function(e){this.current=e,this.cb&&this.cb(e)},jo.prototype.setupListeners=function(){},jo.prototype.teardown=function(){this.listeners.forEach(function(e){e()}),this.listeners=[],this.current=mi,this.pending=null};function Oo(e,n,t,r){var a=ko(e,function(e,r,a,i){var o=function(e,n){if("function"!=typeof e)e=Yi.extend(e);return e.options[n]}(e,n);if(o)return Array.isArray(o)?o.map(function(e){return t(e,r,a,i)}):t(o,r,a,i)});return Eo(r?a.reverse():a)}function zo(e,n){if(n)return function(){return e.apply(n,arguments)}}var Ro=function(e){function n(n,t){e.call(this,n,t),this._startLocation=To(this.base)}if(e)n.__proto__=e;return n.prototype=Object.create(e&&e.prototype),n.prototype.constructor=n,n.prototype.setupListeners=function(){var e=this;if(this.listeners.length>0)return;var n=this.router,t=n.options.scrollBehavior,r=go&&t;if(r)this.listeners.push(so());var a=function(){var t=e.current,a=To(e.base);e.current===mi&&a===e._startLocation||e.transitionTo(a,function(e){if(r)lo(n,e,t,!0)})};window.addEventListener("popstate",a),this.listeners.push(function(){window.removeEventListener("popstate",a)})},n.prototype.go=function(e){window.history.go(e)},n.prototype.push=function(e,n,t){var r=this,a=this.current;this.transitionTo(e,function(e){mo(_i(r.base+e.fullPath)),lo(r.router,e,a,!1),n&&n(e)},t)},n.prototype.replace=function(e,n,t){var r=this,a=this.current;this.transitionTo(e,function(e){xo(_i(r.base+e.fullPath)),lo(r.router,e,a,!1),n&&n(e)},t)},n.prototype.ensureURL=function(e){if(To(this.base)!==this.current.fullPath){var n=_i(this.base+this.current.fullPath);e?mo(n):xo(n)}},n.prototype.getCurrentLocation=function(){return To(this.base)},n}(jo);function To(e){var n=window.location.pathname,t=n.toLowerCase(),r=e.toLowerCase();if(e&&(t===r||t.indexOf(_i(r+"/"))===0))n=n.slice(e.length);return(n||"/")+window.location.search+window.location.hash}var Po=function(e){function n(n,t,r){e.call(this,n,t),r&&function(e){var n=To(e);if(!/^\/#/.test(n))return window.location.replace(_i(e+"/#"+n)),!0}(this.base)||Lo()}if(e)n.__proto__=e;return n.prototype=Object.create(e&&e.prototype),n.prototype.constructor=n,n.prototype.setupListeners=function(){var e=this;if(this.listeners.length>0)return;var n=this.router.options.scrollBehavior,t=go&&n;if(t)this.listeners.push(so());var r=function(){var n=e.current;Lo()&&e.transitionTo(Mo(),function(r){if(t)lo(e.router,r,n,!0);if(!go)qo(r.fullPath)})},a=go?"popstate":"hashchange";window.addEventListener(a,r),this.listeners.push(function(){window.removeEventListener(a,r)})},n.prototype.push=function(e,n,t){var r=this,a=this.current;this.transitionTo(e,function(e){Do(e.fullPath),lo(r.router,e,a,!1),n&&n(e)},t)},n.prototype.replace=function(e,n,t){var r=this,a=this.current;this.transitionTo(e,function(e){qo(e.fullPath),lo(r.router,e,a,!1),n&&n(e)},t)},n.prototype.go=function(e){window.history.go(e)},n.prototype.ensureURL=function(e){var n=this.current.fullPath;if(Mo()!==n)e?Do(n):qo(n)},n.prototype.getCurrentLocation=function(){return Mo()},n}(jo);function Lo(){var e=Mo();return e.charAt(0)==="/"||(qo("/"+e),!1)}function Mo(){var e=window.location.href,n=e.indexOf("#");return n<0?"":e=e.slice(n+1)}function No(e){var n=window.location.href,t=n.indexOf("#");return(t>=0?n.slice(0,t):n)+"#"+e}function Do(e){go?mo(No(e)):window.location.hash=e}function qo(e){go?xo(No(e)):window.location.replace(No(e))}var Uo=function(e){function n(n,t){e.call(this,n,t),this.stack=[],this.index=-1}if(e)n.__proto__=e;return n.prototype=Object.create(e&&e.prototype),n.prototype.constructor=n,n.prototype.push=function(e,n,t){var r=this;this.transitionTo(e,function(e){r.stack=r.stack.slice(0,r.index+1).concat(e),r.index++,n&&n(e)},t)},n.prototype.replace=function(e,n,t){var r=this;this.transitionTo(e,function(e){r.stack=r.stack.slice(0,r.index).concat(e),n&&n(e)},t)},n.prototype.go=function(e){var n=this,t=this.index+e;if(t<0||t>=this.stack.length)return;var r=this.stack[t];this.confirmTransition(r,function(){var e=n.current;n.index=t,n.updateRoute(r),n.router.afterHooks.forEach(function(n){n&&n(r,e)})},function(e){if(_o(e,Co.duplicated))n.index=t})},n.prototype.getCurrentLocation=function(){var e=this.stack[this.stack.length-1];return e?e.fullPath:"/"},n.prototype.ensureURL=function(){},n}(jo),V=function(e){if(e===void 0)e={};this.app=null,this.apps=[],this.options=e,this.beforeHooks=[],this.resolveHooks=[],this.afterHooks=[],this.matcher=function(e,n){var t=Xi(e),r=t.pathList,a=t.pathMap,i=t.nameMap;function o(e,t,o){var s=Ui(e,t,!1,n),u=s.name;if(u){var c=i[u];if(!c)return l(null,s);var d=c.regex.keys.filter(function(e){return!e.optional}).map(function(e){return e.name});if("object"!=typeof s.params)s.params={};if(t&&"object"==typeof t.params)for(var f in t.params)if(!(f in s.params)&&d.indexOf(f)>-1)s.params[f]=t.params[f];return s.path=qi(c.path,s.params),l(c,s,o)}if(s.path){s.params={};for(var A=0;A<r.length;A++){var p=a[r[A]];if(eo(p.regex,s.path,s.params))return l(p,s,o)}}return l(null,s)}function s(e,t){var r=e.redirect,a="function"==typeof r?r(vi(e,t,null,n)):r;if("string"==typeof a)a={path:a};if(!a||"object"!=typeof a)return l(null,t);var s=a,u=s.name,c=s.path,d=t.query,f=t.hash,A=t.params;d=s.hasOwnProperty("query")?s.query:d,f=s.hasOwnProperty("hash")?s.hash:f,A=s.hasOwnProperty("params")?s.params:A;if(u)return i[u],o({_normalized:!0,name:u,query:d,hash:f,params:A},void 0,t);if(c){var p=Ii(c,e.parent?e.parent.path:"/",!0);return o({_normalized:!0,path:qi(p,A),query:d,hash:f},void 0,t)}return l(null,t)}function l(e,t,r){return e&&e.redirect?s(e,r||t):e&&e.matchAs?function(e,n,t){var r=o({_normalized:!0,path:qi(t,n.params)});if(r){var a=r.matched,i=a[a.length-1];return n.params=r.params,l(i,n)}return l(null,n)}(e,t,e.matchAs):vi(e,t,r,n)}return{match:o,addRoute:function(e,n){var t="object"!=typeof e?i[e]:void 0;Xi([n||e],r,a,i,t);if(t&&t.alias.length)Xi(t.alias.map(function(e){return{path:e,children:[n]}}),r,a,i,t)},getRoutes:function(){return r.map(function(e){return a[e]})},addRoutes:function(e){Xi(e,r,a,i)}}}(e.routes||[],this);var n=e.mode||"hash";this.fallback=n==="history"&&!go&&e.fallback!==!1;if(this.fallback)n="hash";if(!Zi)n="abstract";this.mode=n;switch(n){case"history":this.history=new Ro(this,e.base);break;case"hash":this.history=new Po(this,e.base,this.fallback);break;case"abstract":this.history=new Uo(this,e.base);break}},Wo={currentRoute:{configurable:!0}};V.prototype.match=function(e,n,t){return this.matcher.match(e,n,t)},Wo.currentRoute.get=function(){return this.history&&this.history.current},V.prototype.init=function(e){var n=this;this.apps.push(e),e.$once("hook:destroyed",function(){var t=n.apps.indexOf(e);if(t>-1)n.apps.splice(t,1);if(n.app===e)n.app=n.apps[0]||null;if(!n.app)n.history.teardown()});if(!this.app){this.app=e;var t=this.history;if(t instanceof Ro||t instanceof Po){var r=function(e){var r=t.current,a=n.options.scrollBehavior;if(go&&a&&"fullPath"in e)lo(n,e,r,!1)},a=function(e){t.setupListeners(),r(e)};t.transitionTo(t.getCurrentLocation(),a,a)}t.listen(function(e){n.apps.forEach(function(n){n._route=e})})}},V.prototype.beforeEach=function(e){return Qo(this.beforeHooks,e)},V.prototype.beforeResolve=function(e){return Qo(this.resolveHooks,e)},V.prototype.afterEach=function(e){return Qo(this.afterHooks,e)},V.prototype.onReady=function(e,n){this.history.onReady(e,n)},V.prototype.onError=function(e){this.history.onError(e)},V.prototype.push=function(e,n,t){var r=this;if(!n&&!t)return new Promise(function(n,t){r.history.push(e,n,t)});this.history.push(e,n,t)},V.prototype.replace=function(e,n,t){var r=this;if(!n&&!t)return new Promise(function(n,t){r.history.replace(e,n,t)});this.history.replace(e,n,t)},V.prototype.go=function(e){this.history.go(e)},V.prototype.back=function(){this.go(-1)},V.prototype.forward=function(){this.go(1)},V.prototype.getMatchedComponents=function(e){var n=e?e.matched?e:this.resolve(e).route:this.currentRoute;return n?[].concat.apply([],n.matched.map(function(e){return Object.keys(e.components).map(function(n){return e.components[n]})})):[]},V.prototype.resolve=function(e,n,t){var r=Ui(e,n=n||this.history.current,t,this),a=this.match(r,n),i=a.redirectedFrom||a.fullPath;return{location:r,route:a,href:function(e,n,t){var r=t==="hash"?"#"+n:n;return e?_i(e+"/"+r):r}(this.history.base,i,this.mode),normalizedTo:r,resolved:a}},V.prototype.getRoutes=function(){return this.matcher.getRoutes()},V.prototype.addRoute=function(e,n){this.matcher.addRoute(e,n);if(this.history.current!==mi)this.history.transitionTo(this.history.getCurrentLocation())},V.prototype.addRoutes=function(e){this.matcher.addRoutes(e);if(this.history.current!==mi)this.history.transitionTo(this.history.getCurrentLocation())},Object.defineProperties(V.prototype,Wo);function Qo(e,n){return e.push(n),function(){var t=e.indexOf(n);if(t>-1)e.splice(t,1)}}V.install=Gi,V.version="3.5.2",V.isNavigationFailure=_o,V.NavigationFailureType=Co,V.START_LOCATION=mi;if(Zi&&window.Vue)window.Vue.use(V);var Fo=[],Ho=[],Vo=1;window.addEventListener("popstate",function(){Ho.splice(-Vo).reverse().forEach(function(e){return e.$emit("close")}),Vo=1});let Ko={mounted:function(){Ho.push(this),window.history.pushState(window.history.state,"",window.location.href)},beforeDestroy:function(){var e=Ho.indexOf(this);if(e>=0)Ho.splice(e,1)},methods:{close:function(){var e=Ho.indexOf(this);if(e>=0&&!this.isClosing)this.isClosing=!0,Vo=Ho.length-e,window.history.go(-Vo)}}};var K={werewolvesKing:{id:"werewolvesKing",urlShorthand:"WK",text:"狼王",camp:"bad",position:"wolves"},whiteWolfKing:{id:"whiteWolfKing",urlShorthand:"WW",text:"白狼王",camp:"bad",position:"wolves"},ghostRider:{id:"ghostRider",urlShorthand:"GR",text:"惡靈騎士",camp:"bad",position:"wolves"},wolfBeauty:{id:"wolfBeauty",urlShorthand:"WB",text:"狼美人",camp:"bad",position:"wolves"},werewolves:{id:"werewolves",urlShorthand:"WF",text:"狼人",camp:"bad",position:"wolves"},seer:{id:"seer",urlShorthand:"SE",text:"預言家",camp:"good",position:"priesthood"},witch:{id:"witch",urlShorthand:"WC",text:"女巫",camp:"good",position:"priesthood"},hunter:{id:"hunter",urlShorthand:"HT",text:"獵人",camp:"good",position:"priesthood"},guard:{id:"guard",urlShorthand:"GD",text:"守衛",camp:"good",position:"priesthood"},knight:{id:"knight",urlShorthand:"KT",text:"騎士",camp:"good",position:"priesthood"},magician:{id:"magician",urlShorthand:"MG",text:"魔術師",camp:"good",position:"priesthood"},villagers:{id:"villagers",urlShorthand:"VL",text:"平民",camp:"good",position:"villagers"}},Yo={werewolvesKing:["> 可自刀 / 可自爆","> 出局後可以帶一名玩家出局","- 被女巫毒死和騎士查驗無法使用技能","# 舉例說明：","* 夜晚自刀，可以使用技能","* 被獵人開槍，可以使用技能","* 被女巫毒死，主持人僅會公布出局，不會告知使用技能。","* 狼王自爆後可否帶人，依照玩家們自行決定的規則。"],whiteWolfKing:["> 可自刀 / 可自爆","> 自爆後可以帶一名玩家出局","- 遭帶出局的玩家沒有遺言"],ghostRider:["> 不可自刀 / 不可自爆","> (一次性)夜晚技能反傷","> (不限次數)夜晚任何方式都不會出局","# 舉例說明：","# (一次性)夜間技能反傷","* 夜中，第一次被守衛守護，守衛出局","* 夜中，第一次被女巫用毒，女巫出局","* 夜中，第一次被預言家查驗，預言家出局","# (不限次數)夜晚任何方式都不會出局","* 被女巫用毒，不會出局","* 獵人夜晚被狼殺，天亮後開的槍屬於【夜槍】，夜槍打中惡靈騎士，不會出局"],wolfBeauty:["> 不可自刀 / 不可自爆","> 每晚可誘惑一名對象，狼美人出局的時候，該對象也會出局","- 被騎士查驗無法使用技能","- 不可連續兩晚誘惑相同玩家","- 被誘惑的玩家會先出局","# 舉例說明：","# 除了騎士查驗之外都有技能","* 被女巫用毒","* 被獵人開槍","* 被投票出局","* 狼美人與誘惑對象皆會一起出局","# 被誘惑的玩家會先出局","* 場上僅剩下 1狼(狼美)1神1民","* 狼美誘惑了平民","* 狼美被投票出局，民先死，故狼人會獲勝"],werewolves:["> 可自刀 / 可自爆","> 自爆(公開身份)，停止所有發言直接進入黑夜"],seer:["> 每晚可以查驗一名玩家所屬陣營","# 主持人會以手勢告知","* 👍 代表好人","* 👎 代表狼人"],witch:["> 夜晚可使用毒藥或是解藥","- 解藥僅能救狼人刀死的對象","- 整場遊戲解藥毒藥各只有一瓶","# 特殊案例：","* 若是解藥拯救對象與守衛當夜守護對象相同，該玩家仍然會出局。","* 使用完解藥後主持人不再告知當夜被狼殺死的對象。","* 女巫可否自救，依照玩家們自行決定的規則。"],hunter:["> 出局後可以帶一名玩家出局","- 可以選擇不使用技能","- 被女巫毒死和狼美人睡死無法使用技能"],knight:["> 白天發言階段可以公開自己的身份，查驗一名玩家隸屬陣營","* 若是狼人：該狼人玩家出局，直接進入黑夜。","* 若不是狼人：騎士出局。"],guard:["> 每晚可以守護一名玩家免於狼刀殺","- 可以守護自己","- 可以選擇不使用技能","- 不能連續兩晚守護相同對象","- 守護僅對當夜狼人刀死的對象有效","# 特殊案例：","* 若是守護對象同時被女巫的解藥拯救，該玩家仍然會出局。"],magician:["> 每晚可以交換兩名玩家的號碼，當天夜晚所有發生的事情都會交換","- 可以選擇不使用技能","- 效力僅限夜晚","- 整場遊戲一個玩家只能被換一次","# 舉例說明：","* 交換（1 號平民）和（5 號狼人）","* 預言家查1號：主持人會給狼人手勢","* 女巫毒1號：隔天5號出局","* 獵人夜晚被刀死，天亮開槍屬於【夜槍】：打1號：5號會出局","# 效力僅限夜晚","* 承上情況，狼美人睡1號：","* 若當夜狼美人出局，會帶走5號","* 若是白天狼美人遭投票出局，帶走的就是原本的1號"],villagers:["> 努力找出誰是狼人，幫助好人陣營獲勝"]},Go={6:[{id:"P6-A",title:"預言家 + 女巫",tips:"",depiction:"",countOfRole:{werewolves:2,seer:1,witch:1,villagers:2},highLightRole:["witch"]},{id:"P6-B",title:"預言家 + 獵人",tips:"",depiction:"",countOfRole:{werewolves:2,seer:1,hunter:1,villagers:2},highLightRole:["hunter"]},{id:"P6-C",title:"預言家 + 守衛",tips:"",depiction:"",countOfRole:{werewolves:2,seer:1,guard:1,villagers:2},highLightRole:["guard"]}],7:[{id:"P7-A",title:"狼王 + 預女獵",tips:"",depiction:"",countOfRole:{werewolvesKing:1,werewolves:1,seer:1,witch:1,hunter:1,villagers:2}},{id:"P7-B",title:"生存者模式",tips:"test",depiction:"dep",countOfRole:{werewolvesKing:1,werewolves:1,seer:1,witch:1,hunter:1,guard:1,villagers:1},highLightRole:["guard","villagers"]}],8:[{id:"P8-A",title:"3狼 + 預女獵",tips:"",depiction:"",countOfRole:{werewolves:3,seer:1,witch:1,hunter:1,knight:0,villagers:2}},{id:"P8-B",title:"狼王 + 預女獵",tips:"",depiction:"",countOfRole:{werewolvesKing:1,werewolves:1,seer:1,witch:1,hunter:1,knight:0,villagers:3},highLightRole:["werewolvesKing"]}],9:[{id:"P9-A",title:"狼王 + 獵人",tips:"",depiction:"",countOfRole:{werewolvesKing:1,werewolves:2,seer:1,witch:1,hunter:1,villagers:3},highLightRole:["werewolvesKing","hunter"]},{id:"P9-B",title:"狼美人 + 騎士",tips:"",depiction:"",countOfRole:{wolfBeauty:1,werewolves:2,seer:1,witch:1,knight:1,villagers:3},highLightRole:["wolfBeauty","knight"]},{id:"P9-C",title:"惡靈騎士 + 騎士",tips:"",depiction:"",countOfRole:{ghostRider:1,werewolves:2,seer:1,witch:1,knight:1,villagers:3},highLightRole:["ghostRider","knight"]}],10:[{id:"P10-A",title:"狼王 + 獵人",tips:"",depiction:"",countOfRole:{werewolvesKing:1,werewolves:2,seer:1,witch:1,hunter:1,villagers:4},highLightRole:["werewolvesKing"]},{id:"P10-B",title:"（節目愛玩）惡靈騎士 + 狼王",tips:"",depiction:"",countOfRole:{ghostRider:1,werewolvesKing:1,werewolves:1,seer:1,witch:1,hunter:1,knight:1,villagers:3},highLightRole:["werewolvesKing","ghostRider","knight"]}],11:[{id:"P11-A",title:"狼王 + 預女獵騎（4狼）",tips:"",depiction:"",countOfRole:{werewolvesKing:1,werewolves:3,seer:1,witch:1,hunter:1,knight:1,villagers:3},highLightRole:["werewolvesKing"]},{id:"P11-B",title:"惡靈騎士 + 狼王（4狼）",tips:"",depiction:"",countOfRole:{ghostRider:1,werewolvesKing:1,werewolves:2,seer:1,witch:1,hunter:1,knight:1,villagers:3},highLightRole:["werewolvesKing","ghostRider"]},{id:"P11-C",title:"狼美 + 狼王 (3狼)",tips:"",depiction:"",countOfRole:{wolfBeauty:1,werewolvesKing:1,werewolves:1,seer:1,witch:1,hunter:1,knight:1,villagers:4},highLightRole:["werewolvesKing","wolfBeauty"]}],12:[{id:"P12-A",title:"狼王 + 騎士",tips:"",depiction:"",countOfRole:{werewolvesKing:1,werewolves:3,seer:1,witch:1,hunter:1,knight:1,villagers:4},highLightRole:["werewolvesKing","knight","hunter"]},{id:"P12-B",title:"狼王 + 魔術師",tips:"",depiction:"",countOfRole:{werewolvesKing:1,werewolves:3,seer:1,witch:1,hunter:1,magician:1,villagers:4},highLightRole:["werewolvesKing","magician","hunter"]},{id:"P12-C",title:"狼美人 + 騎士",tips:"",depiction:"",countOfRole:{wolfBeauty:1,werewolves:3,seer:1,witch:1,guard:1,knight:1,villagers:4},highLightRole:["wolfBeauty","knight","guard"]},{id:"P12-D",title:"惡靈騎士",tips:"",depiction:"",countOfRole:{ghostRider:1,werewolves:3,seer:1,witch:1,guard:1,knight:1,villagers:4},highLightRole:["ghostRider","knight","guard"]}],13:[{id:"P13-A",title:"狼王白狼王 + 騎士",tips:"",depiction:"",countOfRole:{whiteWolfKing:1,werewolvesKing:1,werewolves:2,seer:1,witch:1,hunter:1,knight:1,villagers:5},highLightRole:["werewolvesKing","whiteWolfKing","hunter","knight"]},{id:"P13-B",title:"狼美狼王 + 魔術師",tips:"",depiction:"",countOfRole:{wolfBeauty:1,werewolvesKing:1,werewolves:3,seer:1,witch:1,hunter:1,magician:1,villagers:4},highLightRole:["werewolvesKing","wolfBeauty","hunter","magician"]},{id:"P13-C",title:"惡靈騎士 + 狼王",tips:"",depiction:"",countOfRole:{ghostRider:1,werewolvesKing:1,werewolves:2,seer:1,witch:1,guard:1,knight:1,villagers:5},highLightRole:["ghostRider","werewolvesKing","guard","knight"]}],14:[{id:"P14-A",title:"惡靈騎士 + 狼王",tips:"",depiction:"",countOfRole:{ghostRider:1,werewolvesKing:1,werewolves:2,seer:1,witch:1,hunter:1,guard:1,knight:1,villagers:5},highLightRole:["ghostRider","werewolvesKing","knight"]},{id:"P14-B",title:"白狼王/狼王 + 騎士",tips:"",depiction:"",countOfRole:{whiteWolfKing:1,werewolvesKing:1,werewolves:2,seer:1,witch:1,hunter:1,guard:1,knight:1,villagers:5},highLightRole:["werewolvesKing","whiteWolfKing","knight"]},{id:"P14-C",title:"狼美狼王 + 魔術師",tips:"",depiction:"",countOfRole:{wolfBeauty:1,werewolvesKing:1,werewolves:3,seer:1,witch:1,hunter:1,guard:1,magician:1,villagers:4},highLightRole:["werewolvesKing","wolfBeauty","magician"]}],15:[{id:"P15-A",title:"狼王狼美 + 惡靈騎士",tips:"",depiction:"",countOfRole:{werewolvesKing:1,ghostRider:1,wolfBeauty:1,werewolves:2,seer:1,witch:1,hunter:1,guard:1,knight:1,villagers:5}},{id:"P15-B",title:"白狼王狼美惡靈 + 魔術師",tips:"",depiction:"",countOfRole:{whiteWolfKing:1,ghostRider:1,wolfBeauty:1,werewolves:2,seer:1,witch:1,hunter:1,magician:1,knight:1,villagers:5}}]};function Zo(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(e){t(e);return}s.done?n(l):Promise.resolve(l).then(r,a)}function Xo(e){return Xo="symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},Xo(e)}function Jo(e,n){if(n==null||n>e.length)n=e.length;for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}var es=[{id:"zh-Hant",name:"繁體中文"},{id:"zh-Hans",name:"简体中文"},{id:"en",name:"English"},{id:"ja",name:"日本語"},{id:"ko",name:"한국어"},{id:"th",name:"ไทย"}],ns="wkap.language",ts={},rs="zh-Hant";function as(){try{return localStorage.getItem(ns)||""}catch{return""}}function is(){var e=function(e,n){var t=e[Symbol.iterator]||e["@@iterator"];if(!t){if(Array.isArray(e)||(t=function(e,n){if(e){if("string"==typeof e)return Jo(e,n);var t=Object.prototype.toString.call(e).slice(8,-1);if(t==="Object"&&e.constructor)t=e.constructor.name;if(t==="Map"||t==="Set")return Array.from(e);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Jo(e,n)}}(e))){if(t)e=t;var r=0,s=function(){};return{s,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(n){throw n},f:s}}throw TypeError(`Invalid attempt to iterate non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}var a=!0,i=!1,o;return{s:function(){t=t.call(e)},n:function(){var e=t.next();return a=e.done,e},e:function(n){i=!0,o=n},f:function(){try{if(!a&&t.return!=null)t.return()}finally{if(i)throw o}}}}(navigator.languages||[navigator.language||""]),n;try{var t=function(){var e=n.value;if(/^zh/i.test(e))return{v:/hans|-(cn|sg|my)/i.test(e)?"zh-Hans":"zh-Hant"};var t=es.find(function(n){return n.id==e.slice(0,2).toLowerCase()});if(t)return{v:t.id}};for(e.s();!(n=e.n()).done;){var r=t();if(Xo(r)==="object")return r.v}}catch(n){e.e(n)}finally{e.f()}return"en"}function os(){return ss.apply(this,arguments)}function ss(){return(ss=function(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(e){Zo(i,r,a,o,s,"next",e)}function s(e){Zo(i,r,a,o,s,"throw",e)}o(void 0)})}}(regeneratorRuntime.mark(function e(){var n;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if((n=es.some(function(e){return e.id==as()})?as():is())=="zh-Hant"){e.next=11;break}e.prev=2,e.next=5;return t(7747)(`./${n}.json`);case 5:ts=e.sent.default,e.next=11;break;case 8:e.prev=8,e.t0=e.catch(2);return e.abrupt("return");case 11:rs=n;case 12:case"end":return e.stop()}},e,null,[[2,8]])}))).apply(this,arguments)}function ls(){return rs}function Y(e,n={}){var t=e in ts?ts[e]:e.split("#")[0];if(t.indexOf("|")>=0){var r=t.split("|");t=n.n==1?r[0]:r[1]}return t.replace(/\{(\w+)\}/g,function(e,t){return t in n?n[t]:e})}function us(e){return e.join(Y("、"))}var cs={wolves:{short:"狼#一個字",name:"狼人陣營"},priesthood:{short:"神#一個字",name:"好人陣營・神職"},villagers:{short:"民#一個字",name:"好人陣營・平民"}};function ds(e){var n=cs[K[e].position];return{short:Y(n.short),name:Y(n.name)}}function fs(e){var n={wolves:0,priesthood:0,villagers:0};return Q.A.forEach(e,function(e,t){n[K[t].position]+=e}),n}var As={">":"main","-":"detail","#":"head","*":"example"};function ps(e){return Yo[e].map(function(e){return{type:As[e[0]],text:Y(e.slice(2))}})}var hs=t(1314).A;let vs={mixins:[Ko],props:{gameRoles:{type:Array,default:function(){return[]}},startWithAll:{type:Boolean,default:!1}},data:function(){return{roleCard:K,isAll:this.startWithAll||this.gameRoles.length==0}},computed:{shownRoles:function(){var e=this;return hs.keys(K).filter(function(n){return e.isAll||e.gameRoles.indexOf(n)>=0})}},methods:{campOf:ds,listIntro:ps}},gs=F(vs,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-overlay"},[t("div",{staticClass:"deal-content"},[t("div",{staticClass:"deal-bar"},[t("button",{staticClass:"deal-back",attrs:{type:"button","aria-label":e.$t("返回")},on:{click:e.close}},[e._v("‹")]),e._v(" "),t("h1",{staticClass:"deal-title"},[e._v(e._s(e.$t("角色介紹")))])]),e._v(" "),e.gameRoles.length>0?t("div",{staticClass:"deal-tabs"},[t("button",{attrs:{type:"button","aria-pressed":String(!e.isAll)},on:{click:function(n){e.isAll=!1}}},[e._v(e._s(e.$t("本場角色")))]),e._v(" "),t("button",{attrs:{type:"button","aria-pressed":String(e.isAll)},on:{click:function(n){e.isAll=!0}}},[e._v(e._s(e.$t("全部角色")))])]):e._e(),e._v(" "),e._l(e.shownRoles,function(n){return t("div",{key:n,staticClass:"deal-intro"},[t("div",{staticClass:"deal-intro-head"},[t("span",{staticClass:"deal-dot",class:e.roleCard[n].position},[e._v(e._s(e.campOf(n).short))]),e._v(" "),t("h2",[e._v(e._s(e.$t(e.roleCard[n].text)))]),e._v(" "),t("span",{staticClass:"deal-small"},[e._v(e._s(e.campOf(n).name))])]),e._v(" "),t("div",{staticClass:"deal-intro-text"},e._l(e.listIntro(n),function(n,r){return t("div",{key:r,class:n.type},[e._v(e._s(n.text))])}),0)])})],2)])},[],!1,null,null,null).exports,ms=F({data:function(){return{isTaiwan:ls()=="zh-Hant",jkospayImg:e().A}}},function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-mask"},[t("div",{staticClass:"deal-dialog",attrs:{role:"dialog","aria-modal":"true","aria-label":e.$t("贊助支持")}},[t("h2",[e._v(e._s(e.$t("贊助支持")))]),e._v(" "),t("div",{staticClass:"deal-dialog-text"},[e._v(e._s(e.$t(`你喜歡這個程式嗎？
歡迎透過一杯咖啡的錢
來贊助支持我們
我們會繼續努力`)))]),e._v(" "),e.isTaiwan?[t("a",{staticClass:"deal-donate",attrs:{href:"https://www.jkopay.com/transfer?j=Transfer:900533530",target:"_blank",rel:"noopener"}},[t("img",{attrs:{src:e.jkospayImg,alt:e.$t("街口支付")}})]),e._v(" "),t("div",{staticClass:"deal-small"},[e._v(e._s(e.$t("（不限金額，10塊也能贊助哦！）")))])]:e._e(),e._v(" "),t("a",{staticClass:"deal-donate deal-btn",attrs:{href:"https://www.buymeacoffee.com/johnkuo",target:"_blank",rel:"noopener"}},[e._v(`
\t\t\t☕ Buy me a coffee
\t\t`)]),e._v(" "),t("div",{staticClass:"deal-small"},[e._v(e._s(e.$t("（透過PayPal使用信用卡，最低1美元）")))]),e._v(" "),t("button",{staticClass:"deal-btn dark",attrs:{type:"button"},on:{click:function(n){return e.$emit("close")}}},[e._v(e._s(e.$t("關閉")))])],2)])},[],!1,null,null,null).exports,xs=F({data:function(){return{languages:es,current:ls()}},methods:{choose:function(e){e==this.current?this.$emit("close"):function(e){try{localStorage.setItem(ns,e)}catch{}window.location.reload()}(e)}}},function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-mask"},[t("div",{staticClass:"deal-dialog",attrs:{role:"dialog","aria-modal":"true","aria-label":e.$t("語言")}},[t("h2",[e._v(e._s(e.$t("語言")))]),e._v(" "),e._l(e.languages,function(n){return t("button",{key:n.id,staticClass:"deal-btn",class:{dark:n.id!=e.current},attrs:{type:"button",lang:n.id,"aria-pressed":String(n.id==e.current)},on:{click:function(t){return e.choose(n.id)}}},[e._v(`
\t\t\t`+e._s(n.name)+`
\t\t`)])}),e._v(" "),t("button",{staticClass:"deal-link",attrs:{type:"button"},on:{click:function(n){return e.$emit("close")}}},[e._v(e._s(e.$t("取消")))])],2)])},[],!1,null,null,null).exports,bs={components:{roleIntro:gs,donateDialog:ms,languagePicker:xs},props:{gameRoles:{type:Array,default:function(){return[]}}},data:function(){return{isOpen:!1,isShowIntro:!1,isShowDonateModal:!1,isShowLanguage:!1,language:ls(),languageName:es.find(function(e){return e.id==ls()}).name}},methods:{choose:function(e){this.isOpen=!1,this[e]=!0}}},Cs=F(bs,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",[t("button",{staticClass:"deal-menu-btn",attrs:{type:"button","aria-label":e.$t("選單")},on:{click:function(n){e.isOpen=!0}}},[t("svg",{attrs:{"aria-hidden":"true",width:"20",height:"16",viewBox:"0 0 20 16"}},[t("path",{attrs:{d:"M1 2h18M1 8h18M1 14h18",stroke:"currentColor","stroke-width":"2.4"}})])]),e._v(" "),e.isOpen?t("div",{staticClass:"deal-mask bottom",on:{click:function(n){if(n.target!==n.currentTarget)return null;e.isOpen=!1}}},[t("div",{staticClass:"deal-sheet",attrs:{role:"dialog","aria-modal":"true","aria-label":e.$t("選單")}},[t("h2",[e._v(e._s(e.$t("選單")))]),e._v(" "),t("button",{attrs:{type:"button"},on:{click:function(n){return e.choose("isShowIntro")}}},[e._v(e._s(e.$t("角色介紹")))]),e._v(" "),e.$route.path!="/"?t("button",{attrs:{type:"button"},on:{click:function(n){return e.$router.push("/")}}},[e._v(e._s(e.$t("回首頁重新開局")))]):e._e(),e._v(" "),t("button",{attrs:{type:"button"},on:{click:function(n){return e.choose("isShowLanguage")}}},[e._v(`
\t\t\t\t`+e._s(e.$t("語言"))),e.language!="en"?[e._v(" Language")]:e._e(),t("span",{staticClass:"deal-small"},[e._v(e._s(e.languageName))])],2),e._v(" "),t("button",{attrs:{type:"button"},on:{click:function(n){return e.choose("isShowDonateModal")}}},[e._v(e._s(e.$t("贊助支持")))]),e._v(" "),t("a",{attrs:{href:"https://www.facebook.com/wkap.fun",target:"_blank",rel:"noopener"},on:{click:function(n){e.isOpen=!1}}},[e._v(`
\t\t\t\t`+e._s(e.$t("Facebook 粉絲專頁"))+`
\t\t\t`)]),e._v(" "),t("div",{staticClass:"deal-sheet-close"},[t("button",{staticClass:"deal-btn dark",attrs:{type:"button"},on:{click:function(n){e.isOpen=!1}}},[e._v(e._s(e.$t("關閉")))])])])]):e._e(),e._v(" "),e.isShowIntro?t("role-intro",{attrs:{"game-roles":e.gameRoles},on:{close:function(n){e.isShowIntro=!1}}}):e._e(),e._v(" "),e.isShowDonateModal?t("donate-dialog",{on:{close:function(n){e.isShowDonateModal=!1}}}):e._e(),e._v(" "),e.isShowLanguage?t("language-picker",{on:{close:function(n){e.isShowLanguage=!1}}}):e._e()],1)},[],!1,null,null,null).exports;var ys=t(1314).A;let Bs={components:{roleIntro:gs},mixins:[Ko],props:{playerNum:{type:Number,required:!0},countOfRole:{type:Object,required:!0}},data:function(){var e=this,n=ys.keys(K);return{roleCard:K,wolves:n.filter(function(e){return K[e].position=="wolves"&&e!="werewolves"}),gods:n.filter(function(e){return K[e].position=="priesthood"}),count:ys.mapValues(ys.omit(K,"villagers"),function(n){return e.countOfRole[n.id]||0}),isShowIntro:!1}},computed:{camps:function(){return fs(this.count)},villagers:function(){return this.playerNum-this.camps.wolves-this.camps.priesthood},isFull:function(){return this.villagers<=0},result:function(){return ys.pickBy(Object.assign({},this.count,{villagers:this.villagers}),function(e){return e>0})},gameRoles:function(){return ys.keys(this.result)},isPlayable:function(){return this.camps.wolves>0&&this.camps.wolves<this.playerNum},problem:function(){return this.camps.wolves==0?Y("至少要有 1 個狼人陣營的角色"):this.isPlayable?this.camps.priesthood==0?Y("提醒：這一場沒有神職"):"":Y("至少要有 1 個好人陣營的角色")}},methods:{toggle:function(e){this.count[e]=this.count[e]>0?0:1},use:function(){this.$emit("use",this.result),this.close()}}},ws=F(Bs,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-overlay"},[t("div",{staticClass:"deal-content picker"},[t("div",{staticClass:"deal-bar"},[t("button",{staticClass:"deal-back",attrs:{type:"button","aria-label":e.$t("返回")},on:{click:e.close}},[e._v("‹")]),e._v(" "),t("h1",{staticClass:"deal-title"},[e._v(e._s(e.$t("自己挑角色")))]),e._v(" "),t("button",{staticClass:"deal-link",attrs:{type:"button"},on:{click:function(n){e.isShowIntro=!0}}},[e._v(e._s(e.$t("角色介紹")))])]),e._v(" "),t("section",[t("h2",[t("span",{staticClass:"deal-dot wolves"},[e._v(e._s(e.$t("狼#一個字")))]),e._v(e._s(e.$t("狼人陣營"))),t("small",[e._v(e._s(e.$t("（共{n}狼）",{n:e.camps.wolves})))])]),e._v(" "),t("div",{staticClass:"deal-picks two"},e._l(e.wolves,function(n){return t("button",{key:n,staticClass:"wolves",attrs:{type:"button","aria-pressed":String(e.count[n]>0),disabled:e.isFull&&e.count[n]==0},on:{click:function(t){return e.toggle(n)}}},[e._v(`
\t\t\t\t\t`+e._s(e.$t(e.roleCard[n].text))+`
\t\t\t\t`)])}),0),e._v(" "),t("div",{staticClass:"deal-pick-row",class:{wolves:e.count.werewolves>0}},[t("b",[e._v(e._s(e.$t("狼人")))]),e._v(" "),t("button",{attrs:{type:"button","aria-label":e.$t("減少狼人"),disabled:e.count.werewolves==0},on:{click:function(n){e.count.werewolves--}}},[e._v(`
\t\t\t\t\t−
\t\t\t\t`)]),e._v(" "),t("span",{staticClass:"deal-pick-num",attrs:{"aria-live":"polite"}},[e._v(e._s(e.count.werewolves))]),e._v(" "),t("button",{attrs:{type:"button","aria-label":e.$t("增加狼人"),disabled:e.isFull},on:{click:function(n){e.count.werewolves++}}},[e._v("+")])])]),e._v(" "),t("section",[t("h2",[t("span",{staticClass:"deal-dot priesthood"},[e._v(e._s(e.$t("神#一個字")))]),e._v(e._s(e.$t("好人陣營"))),t("small",[e._v(e._s(e.$t("（共{n}神）",{n:e.camps.priesthood})))])]),e._v(" "),t("div",{staticClass:"deal-picks"},e._l(e.gods,function(n){return t("button",{key:n,staticClass:"priesthood",attrs:{type:"button","aria-pressed":String(e.count[n]>0),disabled:e.isFull&&e.count[n]==0},on:{click:function(t){return e.toggle(n)}}},[e._v(`
\t\t\t\t\t`+e._s(e.$t(e.roleCard[n].text))+`
\t\t\t\t`)])}),0)]),e._v(" "),t("section",[t("h2",[t("span",{staticClass:"deal-dot villagers"},[e._v(e._s(e.$t("民#一個字")))]),e._v(e._s(e.$t("平民"))),t("small",[e._v(e._s(e.$t("（共{n}民）",{n:e.villagers})))])]),e._v(" "),t("div",{staticClass:"deal-pick-row",class:{villagers:e.villagers>0}},[t("b",[e._v(e._s(e.$t("平民 {n} 人",{n:e.villagers})))]),e._v(" "),t("span",{staticClass:"deal-small"},[e._v(e._s(e.$t("剩下的名額自動補滿")))])])]),e._v(" "),t("div",{staticClass:"deal-actions"},[e.problem?t("div",{staticClass:"deal-warn",attrs:{role:"status"}},[e._v(e._s(e.problem))]):e._e(),e._v(" "),t("div",{staticClass:"deal-sum"},[e._v(`
\t\t\t\t`+e._s(e.$t("{n} 人 = {w} 狼 + {g} 神 + {v} 民",{n:e.playerNum,w:e.camps.wolves,g:e.camps.priesthood,v:e.villagers}))+`
\t\t\t`)]),e._v(" "),t("button",{staticClass:"deal-btn",attrs:{type:"button",disabled:!e.isPlayable},on:{click:e.use}},[e._v(e._s(e.$t("用這組角色")))])])]),e._v(" "),e.isShowIntro?t("role-intro",{attrs:{"game-roles":e.gameRoles},on:{close:function(n){e.isShowIntro=!1}}}):e._e()],1)},[],!1,null,null,null).exports,Is={props:{title:{type:String,required:!0},subtitle:{type:String,default:""},text:{type:String,default:""},okText:{type:String,required:!0},secondText:{type:String,default:""},cancelText:{type:String,default:""}},mounted:function(){this.$refs.ok.focus()}},_s=F(Is,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-mask"},[t("div",{staticClass:"deal-dialog",attrs:{role:"alertdialog","aria-modal":"true","aria-label":e.title}},[t("h2",[e._v(`
\t\t\t`+e._s(e.title)),e.subtitle?t("span",{staticClass:"deal-dialog-name"},[e._v(e._s(e.subtitle))]):e._e()]),e._v(" "),t("div",[e.text?t("div",{staticClass:"deal-dialog-text"},[e._v(e._s(e.text))]):e._e(),e._v(" "),e._t("default")],2),e._v(" "),t("button",{ref:"ok",staticClass:"deal-btn",attrs:{type:"button"},on:{click:function(n){return e.$emit("ok")}}},[e._v(e._s(e.okText))]),e._v(" "),e.secondText?t("button",{staticClass:"deal-btn dark",attrs:{type:"button"},on:{click:function(n){return e.$emit("second")}}},[e._v(e._s(e.secondText))]):e._e(),e._v(" "),e.cancelText?t("button",{staticClass:"deal-btn dark",attrs:{type:"button"},on:{click:function(n){return e.$emit("cancel")}}},[e._v(e._s(e.cancelText))]):e._e()])])},[],!1,null,null,null).exports,ks={components:{confirmDialog:_s}},Es=F(ks,function(){var e=this,n=e.$createElement;return(e._self._c||n)("confirm-dialog",{attrs:{title:e.$t("連不上伺服器"),text:e.$t(`座位登記需要網路。
不登記也能玩，
但防不了換瀏覽器偷看。`),"ok-text":e.$t("再試一次"),"second-text":e.$t("改用不登記座位的發牌"),"cancel-text":e.$t("取消")},on:{ok:function(n){return e.$emit("retry")},second:function(n){return e.$emit("local")},cancel:function(n){return e.$emit("cancel")}}})},[],!1,null,null,null).exports;var Ss=["WK","WW","GR","WB","WF","SE","WC","HT","GD","KT","MG","VL"],$s=15,js="wkap.host",Os="wkap.viewed";function zs(e,n){var t=(0x811c9dc5^n)>>>0;Q.A.forEach(e,function(e){t=Math.imul(t^e,16777619)>>>0}),t=Math.imul(t^t>>>16,0x85ebca6b)>>>0;return((t=Math.imul(t^t>>>13,0xc2b2ae35)>>>0)^t>>>16)>>>0}function Rs(e,n){return e.concat(Q.A.map(n.split(""),function(e){return e.charCodeAt(0)}))}function Ts(e,n,t){var r=Rs(n,t);return Q.A.map(e,function(e,n){return e^zs(r.concat(n),1)&255})}function Ps(e,n,t){var r=zs(Rs(n,t).concat(e),2);return[r>>>24,r>>>16&255,r>>>8&255,r&255]}function Ls(e){try{var n=Q.A.map(atob(e.replace(/-/g,"+").replace(/_/g,"/")).split(""),function(e){return e.charCodeAt(0)}),t=n.length-6-4;return t>=1&&t<=$s?n:null}catch{return null}}function Ms(e){var n=new Uint32Array(1),t=Math.floor(4294967296/e)*e;do{window.crypto.getRandomValues(n)}while(n[0]>=t);return n[0]%e}function Ns(e,n){var t=Ls(e);if(!t)return null;var r=t.slice(0,6),a=Ts(t.slice(6,-4),r,n);return Q.A.isEqual(Ps(a,r,n),t.slice(-4))?Q.A.map(a,function(e){return Q.A.findKey(K,{urlShorthand:Ss[e]})}):null}function Ds(e){try{return JSON.parse(localStorage.getItem(e))}catch{return null}}function qs(e,n){try{localStorage.setItem(e,JSON.stringify(n))}catch{}}var Us=null;function Ws(){return Us||Ds(js)}function Qs(e){Us=e,qs(js,e)}function Fs(e){return Q.A.get(Q.A.find(Ds(Os),{code:e}),"number",0)}function Hs(e,n){var t=Q.A.reject(Ds(Os)||[],{code:e});qs(Os,Q.A.takeRight(t,9).concat(n>0?{code:e,number:n}:[]))}function Vs(e){var n=null;function t(){if(!n)try{n=JSON.parse(localStorage.getItem(e))||[]}catch{n=[]}return n}return{all:t,get:function(e){return Q.A.find(t(),{code:e})},set:function(r,a){n=Q.A.takeRight(Q.A.reject(t(),{code:r}),9).concat(a?Object.assign({code:r},a):[]);try{localStorage.setItem(e,JSON.stringify(n))}catch{}}}}function Ks(e,n,t){return n in e?Object.defineProperty(e,n,{value:t,enumerable:!0,configurable:!0,writable:!0}):e[n]=t,e}function Ys(e,n){if(n==null||n>e.length)n=e.length;for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}function Gs(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(e){t(e);return}s.done?n(l):Promise.resolve(l).then(r,a)}function G(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(e){Gs(i,r,a,o,s,"next",e)}function s(e){Gs(i,r,a,o,s,"throw",e)}o(void 0)})}}var Zs=/^[a-z0-9]{9}[6-9a-f]$/,Xs="wkap.token",Js="wkap.name",el="wkap.resultView",nl=8e3,tl=15e3,rl=window.location.origin;function al(e,n){return il.apply(this,arguments)}function il(){return(il=G(regeneratorRuntime.mark(function e(n,t){var r,a,i,o,s;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:r=new AbortController,a=setTimeout(function(){return r.abort()},nl),e.prev=2,e.next=5;return fetch(rl+"/api/"+n,{method:"POST",headers:{"content-type":"text/plain"},body:JSON.stringify(t),signal:r.signal});case 5:i=(s=e.sent).status,e.next=9;return s.json();case 9:o=e.sent,e.next=15;break;case 12:e.prev=12,e.t0=e.catch(2);throw Error("offline");case 15:e.prev=15,clearTimeout(a);return e.finish(15);case 18:if(i==200){e.next=20;break}throw Error(o.error&&i<500?o.error:"offline");case 20:return e.abrupt("return",o);case 21:case"end":return e.stop()}},e,null,[[2,12,15,18]])}))).apply(this,arguments)}var ol="";function sl(){try{ol=ol||localStorage.getItem(Xs)||""}catch{}if(!ol){ol=Q.A.map(window.crypto.getRandomValues(new Uint8Array(16)),function(e){return Q.A.padStart(e.toString(16),2,"0")}).join("");try{localStorage.setItem(Xs,ol)}catch{}}return ol}function ll(e){return Q.A.findKey(K,{urlShorthand:e})}function ul(e,n){return cl.apply(this,arguments)}function cl(){return(cl=G(regeneratorRuntime.mark(function e(n,t){var r;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:r=Q.A.flatMap(n,function(e,n){return Q.A.times(e,function(){return K[n].urlShorthand})});return e.abrupt("return",al("new",{cards:r,lastPin:t}));case 2:case"end":return e.stop()}},e)}))).apply(this,arguments)}function dl(e,n){return function(e,n){var t=[];Q.A.forEach(e,function(e,n){Q.A.times(e,function(){return t.push(Ss.indexOf(K[n].urlShorthand))})});for(var i=t.length-1;i>0;i--){var o=Ms(i+1),s=t[i];t[i]=t[o],t[o]=s}for(var r=n;!r||r===n;)r=Q.A.padStart(String(Ms(1e4)),4,"0");var a=Q.A.times(6,function(){return Ms(256)});return{pin:r,code:function(e){return btoa(String.fromCharCode.apply(null,e)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}(a.concat(Ts(t,a,r),Ps(t,a,r)))}}(e,n)}function fl(e){return al(e.code+"/host",{hostKey:e.hostKey})}function Al(e,n){return al(e.code+"/release",{hostKey:e.hostKey,number:n})}function pl(e){return hl.apply(this,arguments)}function hl(){return(hl=G(regeneratorRuntime.mark(function e(n){var t;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(n.hostKey){e.next=2;break}return e.abrupt("return",{roles:Ns(n.code,n.pin)||[],names:[]});case 2:e.next=4;return al(n.code+"/roles",{hostKey:n.hostKey});case 4:t=e.sent;return e.abrupt("return",{roles:t.roles.map(ll),names:t.names});case 6:case"end":return e.stop()}},e)}))).apply(this,arguments)}function vl(e,n,t){return al(e.code+"/"+n,Object.assign({hostKey:e.hostKey,out:Q.A.mapValues(e.deaths,"day")},t))}function gl(e){try{localStorage.setItem(Js,e)}catch{}}var ml="",xl=Vs("wkap.memos"),bl=Vs("wkap.seats");function Cl(e){return bl.get(e)||null}var yl=Vs("wkap.shown");function Bl(e,n){yl.set(e,{rounds:n})}var wl=Vs("wkap.pending"),Il=Vs("wkap.states"),_l=null,kl=0;function El(){return Sl.apply(this,arguments)}function Sl(){return(Sl=G(regeneratorRuntime.mark(function e(){var n,t,r,a,i,o,s,l;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:clearTimeout(kl);case 1:if(!(wl.all().length>0)){e.next=19;break}t=(n=wl.all()[0]).code,r=n.pin,a=n.number,i=n.votes,o=Q.A.keys(i)[0],e.prev=4,e.next=7;return al(t+"/vote",{pin:r,number:a,token:sl(),round:o,target:i[o]});case 7:e.next=14;break;case 9:e.prev=9,e.t0=e.catch(4);if(e.t0.message!="offline"&&e.t0.message!="limit"){e.next=14;break}kl=setTimeout($l,tl);return e.abrupt("return",!1);case 14:s=Q.A.get(wl.get(t),"votes"),l=Q.A.get(s,o)===i[o]?Q.A.omit(s,o):s,wl.set(t,Q.A.isEmpty(l)?null:{pin:r,number:a,votes:l}),e.next=1;break;case 19:return e.abrupt("return",!0);case 20:case"end":return e.stop()}},e,null,[[4,9]])}))).apply(this,arguments)}function $l(){if(!_l)_l=El().finally(function(){return _l=null});return _l}window.addEventListener("online",$l),$l();function jl(e,n,t,r){var a=Q.A.get(wl.get(e),"votes",{}),i=n.rounds.filter(function(e){return!Q.A.has(a,e.id)});return Q.A.each(a,function(r,id){var a=Object.assign({id,closed:!1,count:1,dead:[],waiting:Q.A.without.apply(Q.A,[Q.A.range(1,parseInt(e.slice(-1),16)+1)].concat(function(e){return function(e){if(Array.isArray(e))return Ys(e)}(e)||function(e){if(e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}(e)||function(e,n){if(e){if("string"==typeof e)return Ys(e,n);var t=Object.prototype.toString.call(e).slice(8,-1);if(t==="Object"&&e.constructor)t=e.constructor.name;if(t==="Map"||t==="Set")return Array.from(e);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Ys(e,n)}}(e)||function(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}(n.empty||[])))},Q.A.find(n.rounds,{id}));i.push(Object.assign(a,{mine:r,unsent:!0,waiting:Q.A.without(a.waiting,t)}))}),Object.assign({},n,{rounds:i,isOffline:r})}function Ol(e){return Q.A.get(Il.get(e),"state")||{rounds:[],sheriff:0,names:[],empty:[]}}var zl=Vs("wkap.votes");function Rl(e){var n=Q.A.get(zl.get(e),"votes",{});return{rounds:Q.A.map(n,function(e,n){return{id:n,closed:!1,count:1,waiting:[],mine:e}}),sheriff:0,names:[]}}function Tl(r){return Zs.test(r)?function(e){var n=function(n,t,r,a){return al(e+"/"+n,Object.assign({pin:t,number:r,token:sl()},a))};return{hasRecords:!0,opened:[],votes:function(){var t=G(regeneratorRuntime.mark(function t(r,a){var i;return regeneratorRuntime.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:t.prev=0,t.next=3;return $l();case 3:if(t.sent){t.next=5;break}throw Error("offline");case 5:t.next=7;return n("votes",r,a);case 7:i=t.sent,Il.set(e,{state:i});return t.abrupt("return",jl(e,i,a,!1));case 12:t.prev=12,t.t0=t.catch(0);if(t.t0.message=="offline"){t.next=16;break}throw t.t0;case 16:return t.abrupt("return",jl(e,Ol(e),a,!0));case 17:case"end":return t.stop()}},t,null,[[0,12]])}));return function(e,n){return t.apply(this,arguments)}}(),vote:function(){var n=G(regeneratorRuntime.mark(function n(t,r,a,i){var o;return regeneratorRuntime.wrap(function(n){for(;;)switch(n.prev=n.next){case 0:o=Object.assign({},Q.A.get(wl.get(e),"votes"),Ks({},a,i)),wl.set(e,{pin:t,number:r,votes:o}),$l();return n.abrupt("return",jl(e,Ol(e),r,!1));case 4:case"end":return n.stop()}},n)}));return function(e,t,r,a){return n.apply(this,arguments)}}(),playerNum:parseInt(e.slice(-1),16),enter:function(e){return n("enter",e)},claim:function(){var e=G(regeneratorRuntime.mark(function e(t,r,a){var i;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:e.next=2;return n("claim",t,r,{name:a});case 2:i=e.sent;return e.abrupt("return",{viewed:i.viewed,roles:i.roles.map(ll)});case 4:case"end":return e.stop()}},e)}));return function(n,t,r){return e.apply(this,arguments)}}(),card:function(){var e=G(regeneratorRuntime.mark(function e(t,r){return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:e.t0=ll,e.next=3;return n("card",t,r);case 3:e.t1=e.sent.role;return e.abrupt("return",(0,e.t0)(e.t1));case 5:case"end":return e.stop()}},e)}));return function(n,t){return e.apply(this,arguments)}}()}}(r):function(e){var n=function(n){var t=Ns(e,n);if(!t)throw Error("pin");return t};return{hasRecords:!1,opened:[],votes:function(){var n=G(regeneratorRuntime.mark(function n(){return regeneratorRuntime.wrap(function(n){for(;;)switch(n.prev=n.next){case 0:return n.abrupt("return",Rl(e));case 1:case"end":return n.stop()}},n)}));return function(){return n.apply(this,arguments)}}(),vote:function(){var n=G(regeneratorRuntime.mark(function n(t,r,a,i){return regeneratorRuntime.wrap(function(n){for(;;)switch(n.prev=n.next){case 0:zl.set(e,{votes:Object.assign({},Q.A.get(zl.get(e),"votes"),Ks({},a,i))});return n.abrupt("return",Rl(e));case 2:case"end":return n.stop()}},n)}));return function(e,t,r,a){return n.apply(this,arguments)}}(),playerNum:function(e){var n=Ls(e);return n?n.length-6-4:0}(e),enter:function(){var t=G(regeneratorRuntime.mark(function t(r){return regeneratorRuntime.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:n(r);return t.abrupt("return",{taken:[],mine:Fs(e),viewed:Fs(e)>0});case 2:case"end":return t.stop()}},t)}));function r(e){return t.apply(this,arguments)}return r}(),claim:function(){var t=G(regeneratorRuntime.mark(function t(r,a){return regeneratorRuntime.wrap(function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",{viewed:Fs(e)==a,roles:Q.A.uniq(n(r))});case 1:case"end":return t.stop()}},t)}));return function(e,n){return t.apply(this,arguments)}}(),card:function(){var e=G(regeneratorRuntime.mark(function e(t,r){return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",n(t)[r-1]);case 1:case"end":return e.stop()}},e)}));return function(n,t){return e.apply(this,arguments)}}()}}(r)}var Pl=t(1314).A;function Ll(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(e){t(e);return}s.done?n(l):Promise.resolve(l).then(r,a)}let Ml={components:{pageMenu:Cs,rolePicker:ws,dealFailed:Es},data:function(){return{playerNum:12,custom:null,chosen:Go[12][0],isPicking:!1,isDealing:!1,isFailed:!1}},computed:{choices:function(){return Go[this.playerNum].concat(this.custom||[])},gameRoles:function(){return Pl.keys(Pl.pickBy(this.chosen.countOfRole,function(e){return e>0}))}},methods:{listRoles:function(e,n){return us(Q.A.keys(K).filter(function(t){return K[t].position==n&&e[t]>0}).map(function(n){return Y(K[n].text)+(e[n]>1?" ×"+e[n]:"")}))},createRoom:ul,createLocalGame:dl,setPlayerNum:function(e){var n=this.choices.indexOf(this.chosen),t=this.chosen==this.custom,r=Go[e];this.playerNum=e,this.custom=this.custom&&this.resize(this.custom,e),this.chosen=t&&this.custom||r[t?0:n]||r[0]},resize:function(e,n){var t=fs(e.countOfRole),r=n-t.wolves-t.priesthood;if(r<0||t.wolves>=n)return null;var a=Pl.pickBy(Object.assign({},e.countOfRole,{villagers:r}),function(e){return e>0});return{title:e.title,countOfRole:a}},useCustom:function(e){var n=Pl.find(Go[this.playerNum],function(n){return Pl.isEqual(Pl.pickBy(n.countOfRole,function(e){return e>0}),e)});if(!n)this.custom={title:"自己挑的角色",countOfRole:e};this.chosen=n||this.custom},submit:function(){var e=function(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(e){Ll(i,r,a,o,s,"next",e)}function s(e){Ll(i,r,a,o,s,"throw",e)}o(void 0)})}}(regeneratorRuntime.mark(function e(n){var t,r;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:t={title:this.chosen.title,countOfRole:this.chosen.countOfRole},this.isFailed=!1,this.isDealing=!0,e.prev=3,e.next=6;return n(t.countOfRole,Pl.get(Ws(),"pin",""));case 6:r=e.sent,e.next=13;break;case 9:e.prev=9,e.t0=e.catch(3),this.isFailed=!0;return e.abrupt("return");case 13:e.prev=13,this.isDealing=!1;return e.finish(13);case 16:r.board=t,Qs(r),this.$router.push("/host"),window.scrollTo(0,0);case 20:case"end":return e.stop()}},e,this,[[3,9,13,16]])}));return function(n){return e.apply(this,arguments)}}()}},Nl=F(Ml,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-page"},[t("div",{staticClass:"deal-content home"},[t("header",{staticClass:"deal-hero"},[t("svg",{attrs:{"aria-hidden":"true",viewBox:"0 0 390 210",preserveAspectRatio:"xMidYMax slice"}},[t("rect",{attrs:{x:"-300",width:"990",height:"210",fill:"#6b1419"}}),e._v(" "),t("circle",{attrs:{cx:"264",cy:"78",r:"52",fill:"#f4d77a"}}),e._v(" "),t("circle",{attrs:{cx:"248",cy:"64",r:"9",fill:"#e6c561"}}),e._v(" "),t("circle",{attrs:{cx:"284",cy:"90",r:"13",fill:"#e6c561"}}),e._v(" "),t("g",{attrs:{fill:"#fff"}},[t("circle",{attrs:{cx:"40",cy:"40",r:"1.6"}}),e._v(" "),t("circle",{attrs:{cx:"120",cy:"24",r:"1.6"}}),e._v(" "),t("circle",{attrs:{cx:"188",cy:"58",r:"1.6"}}),e._v(" "),t("circle",{attrs:{cx:"352",cy:"82",r:"1.6"}})]),e._v(" "),t("path",{attrs:{fill:"#4c0f13",d:"M-300 148H0C90 106 170 170 250 140C310 118 350 134 390 124H690V210H-300Z"}}),e._v(" "),t("path",{attrs:{fill:"#340a0d",d:"M30 115L47 149H38.5L52 183H8L21.5 149H13ZM66 137L79 163H72.5L83 189H49L59.5 163H53ZM352 105L371 143H361.5L377 181H327L342.5 143H333ZM318 140L330 164H324L333.6 188H302.4L312 164H306Z"}}),e._v(" "),t("path",{attrs:{fill:"#220508",d:"M144 172L170 147L196 172H190V210H150V172ZM206 178L229 157L252 178H246V210H212V178Z"}}),e._v(" "),t("path",{attrs:{fill:"#f4d77a",d:"M164 182h11v13h-11zM224 187h9v10h-9z"}})]),e._v(" "),t("h1",[e._v(e._s(e.$t("狼人殺")))]),e._v(" "),t("div",[e._v(e._s(e.$t("輔助程式"))+"・wkap.fun")])]),e._v(" "),t("div",{staticClass:"deal-players"},[t("b",[e._v(e._s(e.$t("幾個人玩？")))]),e._v(" "),t("button",{attrs:{type:"button","aria-label":e.$t("減少人數"),disabled:e.playerNum<=6},on:{click:function(n){return e.setPlayerNum(e.playerNum-1)}}},[e._v(`
\t\t\t\t−
\t\t\t`)]),e._v(" "),t("span",{attrs:{"aria-live":"polite"}},[e._v(e._s(e.playerNum))]),e._v(" "),t("button",{attrs:{type:"button","aria-label":e.$t("增加人數"),disabled:e.playerNum>=15},on:{click:function(n){return e.setPlayerNum(e.playerNum+1)}}},[e._v(`
\t\t\t\t+
\t\t\t`)])]),e._v(" "),t("h2",{staticClass:"deal-subtitle"},[e._v(e._s(e.$t("選一組常用的角色組合")))]),e._v(" "),e._l(e.choices,function(n,r){return t("button",{key:e.playerNum+"-"+r,staticClass:"deal-preset",attrs:{type:"button","aria-pressed":String(n==e.chosen)},on:{click:function(t){e.chosen=n}}},[t("span",{staticClass:"deal-preset-text"},[t("b",[e._v(e._s(e.$t(n.title)))]),e._v(" "),t("span",[t("i",{staticClass:"deal-dot wolves"},[e._v(e._s(e.$t("狼#一個字")))]),e._v(e._s(e.listRoles(n.countOfRole,"wolves")))]),e._v(" "),e.listRoles(n.countOfRole,"priesthood")?t("span",[t("i",{staticClass:"deal-dot priesthood"},[e._v(e._s(e.$t("神#一個字")))]),e._v(e._s(e.listRoles(n.countOfRole,"priesthood"))+`
\t\t\t\t`)]):e._e()]),e._v(" "),t("svg",{staticClass:"deal-check",attrs:{"aria-hidden":"true",width:"26",height:"26",viewBox:"0 0 26 26"}},[t("circle",{attrs:{cx:"13",cy:"13",r:"11"}}),e._v(" "),t("path",{attrs:{d:"M8 13l4 4l7-8"}})])])}),e._v(" "),t("button",{staticClass:"deal-btn secondary",attrs:{type:"button"},on:{click:function(n){e.isPicking=!0}}},[e._v(e._s(e.$t("自己挑角色")))]),e._v(" "),t("div",{staticClass:"deal-actions"},[t("button",{staticClass:"deal-btn",attrs:{type:"button",disabled:e.isDealing},on:{click:function(n){return e.submit(e.createRoom)}}},[e._v(`
\t\t\t\t`+e._s(e.isDealing?e.$t("發牌中…"):e.$t("發牌"))+`
\t\t\t`)])])],2),e._v(" "),t("page-menu",{attrs:{"game-roles":e.gameRoles}}),e._v(" "),e.isFailed?t("deal-failed",{on:{retry:function(n){return e.submit(e.createRoom)},local:function(n){return e.submit(e.createLocalGame)},cancel:function(n){e.isFailed=!1}}}):e._e(),e._v(" "),e.isPicking?t("role-picker",{attrs:{"player-num":e.playerNum,"count-of-role":e.chosen.countOfRole},on:{use:e.useCustom,close:function(n){e.isPicking=!1}}}):e._e()],1)},Fo,!1,null,null,null).exports;var Dl=[];let ql=function(e,n){let t=e,r=Ul[n],a=null,i=0,o=null,s=[],l={},u=function(e,n){i=t*4+17,a=function(e){let n=Array(e);for(let t=0;t<e;t+=1){n[t]=Array(e);for(let r=0;r<e;r+=1)n[t][r]=null}return n}(i),c(0,0),c(i-7,0),c(0,i-7),f(),d(),p(e,n);if(t>=7)A(e);o??(o=v(t,r,s)),h(o,n)},c=function(e,n){for(let t=-1;t<=7;t+=1)if(!(e+t<=-1||i<=e+t))for(let r=-1;r<=7;r+=1)if(!(n+r<=-1||i<=n+r))0<=t&&t<=6&&(r==0||r==6)||0<=r&&r<=6&&(t==0||t==6)||2<=t&&t<=4&&2<=r&&r<=4?a[e+t][n+r]=!0:a[e+t][n+r]=!1},d=function(){for(let e=8;e<i-8;e+=1)a[e][6]!=null||(a[e][6]=e%2==0);for(let e=8;e<i-8;e+=1)a[6][e]!=null||(a[6][e]=e%2==0)},f=function(){let e=Wl.getPatternPosition(t);for(let n=0;n<e.length;n+=1)for(let t=0;t<e.length;t+=1){let r=e[n],i=e[t];if(a[r][i]==null)for(let e=-2;e<=2;e+=1)for(let n=-2;n<=2;n+=1)e==-2||e==2||n==-2||n==2||e==0&&n==0?a[r+e][i+n]=!0:a[r+e][i+n]=!1}},A=function(e){let n=Wl.getBCHTypeNumber(t);for(let t=0;t<18;t+=1){let r=!e&&(n>>t&1)==1;a[Math.floor(t/3)][t%3+i-8-3]=r}for(let t=0;t<18;t+=1){let r=!e&&(n>>t&1)==1;a[t%3+i-8-3][Math.floor(t/3)]=r}},p=function(e,n){let t=r<<3|n,o=Wl.getBCHTypeInfo(t);for(let n=0;n<15;n+=1){let t=!e&&(o>>n&1)==1;n<6?a[n][8]=t:n<8?a[n+1][8]=t:a[i-15+n][8]=t}for(let n=0;n<15;n+=1){let t=!e&&(o>>n&1)==1;n<8?a[8][i-n-1]=t:n<9?a[8][15-n-1+1]=t:a[8][15-n-1]=t}a[i-8][8]=!e},h=function(e,n){let t=-1,r=i-1,o=7,s=0,l=Wl.getMaskFunction(n);for(let n=i-1;n>0;n-=2){if(n==6)--n;for(;;){for(let t=0;t<2;t+=1)if(a[r][n-t]==null){let i=!1;if(s<e.length)i=(e[s]>>>o&1)==1;if(l(r,n-t))i=!i;a[r][n-t]=i,--o;if(o==-1)s+=1,o=7}r+=t;if(r<0||i<=r){r-=t,t=-t;break}}}},v=function(e,n,t){let r=Hl.getRSBlocks(e,n),a=Vl();for(let n=0;n<t.length;n+=1){let r=t[n];a.put(r.getMode(),4),a.put(r.getLength(),Wl.getLengthInBits(r.getMode(),e)),r.write(a)}let i=0;for(let e=0;e<r.length;e+=1)i+=r[e].dataCount;if(a.getLengthInBits()>i*8)throw"code length overflow. ("+a.getLengthInBits()+">"+i*8+")";if(a.getLengthInBits()+4<=i*8)a.put(0,4);while(a.getLengthInBits()%8!=0)a.putBit(!1);while(!(a.getLengthInBits()>=i*8)){a.put(236,8);if(a.getLengthInBits()>=i*8)break;a.put(17,8)}return function(e,n){let t=0,r=0,a=0,i=Array(n.length),o=Array(n.length);for(let s=0;s<n.length;s+=1){let l=n[s].dataCount,u=n[s].totalCount-l;r=Math.max(r,l),a=Math.max(a,u),i[s]=Array(l);for(let n=0;n<i[s].length;n+=1)i[s][n]=255&e.getBuffer()[n+t];t+=l;let c=Wl.getErrorCorrectPolynomial(u),d=Fl(i[s],c.getLength()-1).mod(c);o[s]=Array(c.getLength()-1);for(let e=0;e<o[s].length;e+=1){let n=e+d.getLength()-o[s].length;o[s][e]=n>=0?d.getAt(n):0}}let s=0;for(let e=0;e<n.length;e+=1)s+=n[e].totalCount;let l=Array(s),u=0;for(let e=0;e<r;e+=1)for(let t=0;t<n.length;t+=1)if(e<i[t].length)l[u]=i[t][e],u+=1;for(let e=0;e<a;e+=1)for(let t=0;t<n.length;t+=1)if(e<o[t].length)l[u]=o[t][e],u+=1;return l}(a,r)};l.addData=function(e,n){n=n||"Byte";let t=null;switch(n){case"Numeric":t=Kl(e);break;case"Alphanumeric":t=Yl(e);break;case"Byte":t=Gl(e);break;case"Kanji":t=Zl(e);break;default:throw"mode:"+n}s.push(t),o=null},l.isDark=function(e,n){if(e<0||i<=e||n<0||i<=n)throw e+","+n;return a[e][n]},l.getModuleCount=function(){return i},l.make=function(){if(t<1){let e=1;for(;e<40;e++){let n=Hl.getRSBlocks(e,r),t=Vl();for(let n=0;n<s.length;n++){let r=s[n];t.put(r.getMode(),4),t.put(r.getLength(),Wl.getLengthInBits(r.getMode(),e)),r.write(t)}let a=0;for(let e=0;e<n.length;e++)a+=n[e].dataCount;if(t.getLengthInBits()<=a*8)break}t=e}u(!1,function(){let e=0,n=0;for(let t=0;t<8;t+=1){u(!0,t);let r=Wl.getLostPoint(l);if(t==0||e>r)e=r,n=t}return n}())},l.createTableTag=function(e,n){e=e||2,n=typeof n>"u"?e*4:n;let t="";t+='<table style="',t+=" border-width: 0px; border-style: none;",t+=" border-collapse: collapse;",t+=" padding: 0px; margin: "+n+"px;",t+='">',t+="<tbody>";for(let n=0;n<l.getModuleCount();n+=1){t+="<tr>";for(let r=0;r<l.getModuleCount();r+=1)t+='<td style="',t+=" border-width: 0px; border-style: none;",t+=" border-collapse: collapse;",t+=" padding: 0px; margin: 0px;",t+=" width: "+e+"px;",t+=" height: "+e+"px;",t+=" background-color: ",t+=l.isDark(n,r)?"#000000":"#ffffff",t+=";",t+='"/>';t+="</tr>"}return t+="</tbody>",t+="</table>"},l.createSvgTag=function(e,n,t,r){let a={};if("object"==typeof arguments[0])e=(a=arguments[0]).cellSize,n=a.margin,t=a.alt,r=a.title;e=e||2,n=typeof n>"u"?e*4:n,(t="string"==typeof t?{text:t}:t||{}).text=t.text||null,t.id=t.text?t.id||"qrcode-description":null,(r="string"==typeof r?{text:r}:r||{}).text=r.text||null,r.id=r.text?r.id||"qrcode-title":null;let i=l.getModuleCount()*e+n*2,o,s,u,c,d="",f;for(f="l"+e+",0 0,"+e+" -"+e+",0 0,-"+e+"z ",d+='<svg version="1.1" xmlns="http://www.w3.org/2000/svg"',d+=a.scalable?"":' width="'+i+'px" height="'+i+'px"',d+=' viewBox="0 0 '+i+" "+i+'" ',d+=' preserveAspectRatio="xMinYMin meet"',d+=r.text||t.text?' role="img" aria-labelledby="'+g([r.id,t.id].join(" ").trim())+'"':"",d+=">",d+=r.text?'<title id="'+g(r.id)+'">'+g(r.text)+"</title>":"",d+=t.text?'<description id="'+g(t.id)+'">'+g(t.text)+"</description>":"",d+='<rect width="100%" height="100%" fill="white" cx="0" cy="0"/>',d+='<path d="',u=0;u<l.getModuleCount();u+=1)for(c=u*e+n,o=0;o<l.getModuleCount();o+=1)if(l.isDark(u,o))s=o*e+n,d+="M"+s+","+c+f;return d+='" stroke="transparent" fill="black"/>',d+="</svg>"},l.createDataURL=function(e,n){e=e||2,n=typeof n>"u"?e*4:n;let t=l.getModuleCount()*e+n*2,r=n,a=t-n;return eu(t,t,function(n,t){if(r<=n&&n<a&&r<=t&&t<a){let a=Math.floor((n-r)/e),i=Math.floor((t-r)/e);return+!l.isDark(i,a)}return 1})},l.createImgTag=function(e,n,t){e=e||2,n=typeof n>"u"?e*4:n;let r=l.getModuleCount()*e+n*2,a="";a+="<img",a+=' src="',a+=l.createDataURL(e,n),a+='"',a+=' width="',a+=r,a+='"',a+=' height="',a+=r,a+='"';if(t)a+=' alt="',a+=g(t),a+='"';return a+="/>"};let g=function(e){let n="";for(let t=0;t<e.length;t+=1){let r=e.charAt(t);switch(r){case"<":n+="&lt;";break;case">":n+="&gt;";break;case"&":n+="&amp;";break;case'"':n+="&quot;";break;default:n+=r}}return n};return l.createASCII=function(e,n){if((e=e||1)<2)return function(e){e=typeof e>"u"?2:e;let n=l.getModuleCount()*1+e*2,t=e,r=n-e,a,i,o,s,u,c={"██":"█","█ ":"▀"," █":"▄","  ":" "},d={"██":"▀","█ ":"▀"," █":" ","  ":" "},f="";for(a=0;a<n;a+=2){for(o=Math.floor((a-t)/1),s=Math.floor((a+1-t)/1),i=0;i<n;i+=1){u="█";if(t<=i&&i<r&&t<=a&&a<r&&l.isDark(o,Math.floor((i-t)/1)))u=" ";t<=i&&i<r&&t<=a+1&&a+1<r&&l.isDark(s,Math.floor((i-t)/1))?u+=" ":u+="█",f+=e<1&&a+1>=r?d[u]:c[u]}f+=`
`}return n%2&&e>0?f.substring(0,f.length-n-1)+Array(n+1).join("▀"):f.substring(0,f.length-1)}(n);--e,n=typeof n>"u"?e*2:n;let t=l.getModuleCount()*e+n*2,r=n,a=t-n,i,o,s,u,c=Array(e+1).join("██"),d=Array(e+1).join("  "),f="",A="";for(i=0;i<t;i+=1){for(s=Math.floor((i-r)/e),A="",o=0;o<t;o+=1){u=1;if(r<=o&&o<a&&r<=i&&i<a&&l.isDark(s,Math.floor((o-r)/e)))u=0;A+=u?c:d}for(s=0;s<e;s+=1)f+=A+`
`}return f.substring(0,f.length-1)},l.renderTo2dContext=function(e,n){n=n||2;let t=l.getModuleCount();for(let r=0;r<t;r++)for(let a=0;a<t;a++)e.fillStyle=l.isDark(r,a)?"black":"white",e.fillRect(a*n,r*n,n,n)},l};ql.stringToBytes=function(e){let n=[];for(let t=0;t<e.length;t+=1){let r=e.charCodeAt(t);n.push(r&255)}return n},ql.createStringToBytes=function(e,n){let t=function(){let t=Jl(e),r=function(){let e=t.read();if(e==-1)throw"eof";return e},a=0,i={};for(;;){let e=t.read();if(e==-1)break;let n=r(),o=r(),s=r();i[String.fromCharCode(e<<8|n)]=o<<8|s,a+=1}if(a!=n)throw a+" != "+n;return i}();return function(e){let n=[];for(let r=0;r<e.length;r+=1){let a=e.charCodeAt(r);if(a<128)n.push(a);else{let a=t[e.charAt(r)];"number"==typeof a?(a&255)==a?n.push(a):(n.push(a>>>8),n.push(a&255)):n.push(63)}}return n}};let Z={MODE_NUMBER:1,MODE_ALPHA_NUM:2,MODE_8BIT_BYTE:4,MODE_KANJI:8},Ul={L:1,M:0,Q:3,H:2},Wl=function(){let e=[[],[6,18],[6,22],[6,26],[6,30],[6,34],[6,22,38],[6,24,42],[6,26,46],[6,28,50],[6,30,54],[6,32,58],[6,34,62],[6,26,46,66],[6,26,48,70],[6,26,50,74],[6,30,54,78],[6,30,56,82],[6,30,58,86],[6,34,62,90],[6,28,50,72,94],[6,26,50,74,98],[6,30,54,78,102],[6,28,54,80,106],[6,32,58,84,110],[6,30,58,86,114],[6,34,62,90,118],[6,26,50,74,98,122],[6,30,54,78,102,126],[6,26,52,78,104,130],[6,30,56,82,108,134],[6,34,60,86,112,138],[6,30,58,86,114,142],[6,34,62,90,118,146],[6,30,54,78,102,126,150],[6,24,50,76,102,128,154],[6,28,54,80,106,132,158],[6,32,58,84,110,136,162],[6,26,54,82,110,138,166],[6,30,58,86,114,142,170]],n={},t=function(e){let n=0;while(e!=0)n+=1,e>>>=1;return n};return n.getBCHTypeInfo=function(e){let n=e<<10;while(t(n)-t(1335)>=0)n^=1335<<t(n)-t(1335);return(e<<10|n)^21522},n.getBCHTypeNumber=function(e){let n=e<<12;while(t(n)-t(7973)>=0)n^=7973<<t(n)-t(7973);return e<<12|n},n.getPatternPosition=function(n){return e[n-1]},n.getMaskFunction=function(e){switch(e){case 0:return function(e,n){return(e+n)%2==0};case 1:return function(e,n){return e%2==0};case 2:return function(e,n){return n%3==0};case 3:return function(e,n){return(e+n)%3==0};case 4:return function(e,n){return(Math.floor(e/2)+Math.floor(n/3))%2==0};case 5:return function(e,n){return e*n%2+e*n%3==0};case 6:return function(e,n){return(e*n%2+e*n%3)%2==0};case 7:return function(e,n){return(e*n%3+(e+n)%2)%2==0};default:throw"bad maskPattern:"+e}},n.getErrorCorrectPolynomial=function(e){let n=Fl([1],0);for(let t=0;t<e;t+=1)n=n.multiply(Fl([1,Ql.gexp(t)],0));return n},n.getLengthInBits=function(e,n){if(1<=n&&n<10)switch(e){case Z.MODE_NUMBER:return 10;case Z.MODE_ALPHA_NUM:return 9;case Z.MODE_8BIT_BYTE:case Z.MODE_KANJI:return 8;default:throw"mode:"+e}else if(n<27)switch(e){case Z.MODE_NUMBER:return 12;case Z.MODE_ALPHA_NUM:return 11;case Z.MODE_8BIT_BYTE:return 16;case Z.MODE_KANJI:return 10;default:throw"mode:"+e}else if(n<41)switch(e){case Z.MODE_NUMBER:return 14;case Z.MODE_ALPHA_NUM:return 13;case Z.MODE_8BIT_BYTE:return 16;case Z.MODE_KANJI:return 12;default:throw"mode:"+e}else throw"type:"+n},n.getLostPoint=function(e){let n=e.getModuleCount(),t=0;for(let r=0;r<n;r+=1)for(let a=0;a<n;a+=1){let i=0,o=e.isDark(r,a);for(let t=-1;t<=1;t+=1)if(!(r+t<0||n<=r+t))for(let s=-1;s<=1;s+=1){if(a+s<0||n<=a+s||t==0&&s==0)continue;if(o==e.isDark(r+t,a+s))i+=1}if(i>5)t+=3+i-5}for(let r=0;r<n-1;r+=1)for(let a=0;a<n-1;a+=1){let n=0;if(e.isDark(r,a))n+=1;if(e.isDark(r+1,a))n+=1;if(e.isDark(r,a+1))n+=1;if(e.isDark(r+1,a+1))n+=1;if(n==0||n==4)t+=3}for(let r=0;r<n;r+=1)for(let a=0;a<n-6;a+=1)if(e.isDark(r,a)&&!e.isDark(r,a+1)&&e.isDark(r,a+2)&&e.isDark(r,a+3)&&e.isDark(r,a+4)&&!e.isDark(r,a+5)&&e.isDark(r,a+6))t+=40;for(let r=0;r<n;r+=1)for(let a=0;a<n-6;a+=1)if(e.isDark(a,r)&&!e.isDark(a+1,r)&&e.isDark(a+2,r)&&e.isDark(a+3,r)&&e.isDark(a+4,r)&&!e.isDark(a+5,r)&&e.isDark(a+6,r))t+=40;let r=0;for(let t=0;t<n;t+=1)for(let a=0;a<n;a+=1)if(e.isDark(a,t))r+=1;let a=Math.abs(100*r/n/n-50)/5;return t+=a*10},n}(),Ql=function(){let e=Array(256),n=Array(256);for(let n=0;n<8;n+=1)e[n]=1<<n;for(let n=8;n<256;n+=1)e[n]=e[n-4]^e[n-5]^e[n-6]^e[n-8];for(let t=0;t<255;t+=1)n[e[t]]=t;let t={};return t.glog=function(e){if(e<1)throw"glog("+e+")";return n[e]},t.gexp=function(n){while(n<0)n+=255;while(n>=256)n-=255;return e[n]},t}(),Fl=function(e,n){if(typeof e.length>"u")throw e.length+"/"+n;let t=function(){let t=0;while(t<e.length&&e[t]==0)t+=1;let r=Array(e.length-t+n);for(let n=0;n<e.length-t;n+=1)r[n]=e[n+t];return r}(),r={};return r.getAt=function(e){return t[e]},r.getLength=function(){return t.length},r.multiply=function(e){let n=Array(r.getLength()+e.getLength()-1);for(let t=0;t<r.getLength();t+=1)for(let a=0;a<e.getLength();a+=1)n[t+a]^=Ql.gexp(Ql.glog(r.getAt(t))+Ql.glog(e.getAt(a)));return Fl(n,0)},r.mod=function(e){if(r.getLength()-e.getLength()<0)return r;let n=Ql.glog(r.getAt(0))-Ql.glog(e.getAt(0)),t=Array(r.getLength());for(let e=0;e<r.getLength();e+=1)t[e]=r.getAt(e);for(let r=0;r<e.getLength();r+=1)t[r]^=Ql.gexp(Ql.glog(e.getAt(r))+n);return Fl(t,0).mod(e)},r},Hl=function(){let e=[[1,26,19],[1,26,16],[1,26,13],[1,26,9],[1,44,34],[1,44,28],[1,44,22],[1,44,16],[1,70,55],[1,70,44],[2,35,17],[2,35,13],[1,100,80],[2,50,32],[2,50,24],[4,25,9],[1,134,108],[2,67,43],[2,33,15,2,34,16],[2,33,11,2,34,12],[2,86,68],[4,43,27],[4,43,19],[4,43,15],[2,98,78],[4,49,31],[2,32,14,4,33,15],[4,39,13,1,40,14],[2,121,97],[2,60,38,2,61,39],[4,40,18,2,41,19],[4,40,14,2,41,15],[2,146,116],[3,58,36,2,59,37],[4,36,16,4,37,17],[4,36,12,4,37,13],[2,86,68,2,87,69],[4,69,43,1,70,44],[6,43,19,2,44,20],[6,43,15,2,44,16],[4,101,81],[1,80,50,4,81,51],[4,50,22,4,51,23],[3,36,12,8,37,13],[2,116,92,2,117,93],[6,58,36,2,59,37],[4,46,20,6,47,21],[7,42,14,4,43,15],[4,133,107],[8,59,37,1,60,38],[8,44,20,4,45,21],[12,33,11,4,34,12],[3,145,115,1,146,116],[4,64,40,5,65,41],[11,36,16,5,37,17],[11,36,12,5,37,13],[5,109,87,1,110,88],[5,65,41,5,66,42],[5,54,24,7,55,25],[11,36,12,7,37,13],[5,122,98,1,123,99],[7,73,45,3,74,46],[15,43,19,2,44,20],[3,45,15,13,46,16],[1,135,107,5,136,108],[10,74,46,1,75,47],[1,50,22,15,51,23],[2,42,14,17,43,15],[5,150,120,1,151,121],[9,69,43,4,70,44],[17,50,22,1,51,23],[2,42,14,19,43,15],[3,141,113,4,142,114],[3,70,44,11,71,45],[17,47,21,4,48,22],[9,39,13,16,40,14],[3,135,107,5,136,108],[3,67,41,13,68,42],[15,54,24,5,55,25],[15,43,15,10,44,16],[4,144,116,4,145,117],[17,68,42],[17,50,22,6,51,23],[19,46,16,6,47,17],[2,139,111,7,140,112],[17,74,46],[7,54,24,16,55,25],[34,37,13],[4,151,121,5,152,122],[4,75,47,14,76,48],[11,54,24,14,55,25],[16,45,15,14,46,16],[6,147,117,4,148,118],[6,73,45,14,74,46],[11,54,24,16,55,25],[30,46,16,2,47,17],[8,132,106,4,133,107],[8,75,47,13,76,48],[7,54,24,22,55,25],[22,45,15,13,46,16],[10,142,114,2,143,115],[19,74,46,4,75,47],[28,50,22,6,51,23],[33,46,16,4,47,17],[8,152,122,4,153,123],[22,73,45,3,74,46],[8,53,23,26,54,24],[12,45,15,28,46,16],[3,147,117,10,148,118],[3,73,45,23,74,46],[4,54,24,31,55,25],[11,45,15,31,46,16],[7,146,116,7,147,117],[21,73,45,7,74,46],[1,53,23,37,54,24],[19,45,15,26,46,16],[5,145,115,10,146,116],[19,75,47,10,76,48],[15,54,24,25,55,25],[23,45,15,25,46,16],[13,145,115,3,146,116],[2,74,46,29,75,47],[42,54,24,1,55,25],[23,45,15,28,46,16],[17,145,115],[10,74,46,23,75,47],[10,54,24,35,55,25],[19,45,15,35,46,16],[17,145,115,1,146,116],[14,74,46,21,75,47],[29,54,24,19,55,25],[11,45,15,46,46,16],[13,145,115,6,146,116],[14,74,46,23,75,47],[44,54,24,7,55,25],[59,46,16,1,47,17],[12,151,121,7,152,122],[12,75,47,26,76,48],[39,54,24,14,55,25],[22,45,15,41,46,16],[6,151,121,14,152,122],[6,75,47,34,76,48],[46,54,24,10,55,25],[2,45,15,64,46,16],[17,152,122,4,153,123],[29,74,46,14,75,47],[49,54,24,10,55,25],[24,45,15,46,46,16],[4,152,122,18,153,123],[13,74,46,32,75,47],[48,54,24,14,55,25],[42,45,15,32,46,16],[20,147,117,4,148,118],[40,75,47,7,76,48],[43,54,24,22,55,25],[10,45,15,67,46,16],[19,148,118,6,149,119],[18,75,47,31,76,48],[34,54,24,34,55,25],[20,45,15,61,46,16]],n=function(e,n){let t={};return t.totalCount=e,t.dataCount=n,t},t={};return t.getRSBlocks=function(t,r){let a=function(n,t){switch(t){case Ul.L:return e[(n-1)*4+0];case Ul.M:return e[(n-1)*4+1];case Ul.Q:return e[(n-1)*4+2];case Ul.H:return e[(n-1)*4+3]}}(t,r);if(typeof a>"u")throw"bad rs block @ typeNumber:"+t+"/errorCorrectionLevel:"+r;let i=a.length/3,o=[];for(let e=0;e<i;e+=1){let t=a[e*3+0],r=a[e*3+1],i=a[e*3+2];for(let e=0;e<t;e+=1)o.push(n(r,i))}return o},t}(),Vl=function(){let e=[],n=0,t={};return t.getBuffer=function(){return e},t.getAt=function(n){let t=Math.floor(n/8);return(e[t]>>>7-n%8&1)==1},t.put=function(e,n){for(let r=0;r<n;r+=1)t.putBit((e>>>n-r-1&1)==1)},t.getLengthInBits=function(){return n},t.putBit=function(t){let r=Math.floor(n/8);if(e.length<=r)e.push(0);if(t)e[r]|=128>>>n%8;n+=1},t},Kl=function(e){let n=Z.MODE_NUMBER,t=e,r={};r.getMode=function(){return n},r.getLength=function(e){return t.length},r.write=function(e){let n=0;while(n+2<t.length)e.put(a(t.substring(n,n+3)),10),n+=3;if(n<t.length)if(t.length-n==1)e.put(a(t.substring(n,n+1)),4);else if(t.length-n==2)e.put(a(t.substring(n,n+2)),7)};let a=function(e){let n=0;for(let t=0;t<e.length;t+=1)n=n*10+i(e.charAt(t));return n},i=function(e){if("0"<=e&&e<="9")return e.charCodeAt(0)-48;throw"illegal char :"+e};return r},Yl=function(e){let n=Z.MODE_ALPHA_NUM,t={};t.getMode=function(){return n},t.getLength=function(n){return e.length},t.write=function(n){let t=0;while(t+1<e.length)n.put(r(e.charAt(t))*45+r(e.charAt(t+1)),11),t+=2;if(t<e.length)n.put(r(e.charAt(t)),6)};let r=function(e){if("0"<=e&&e<="9")return e.charCodeAt(0)-48;if("A"<=e&&e<="Z")return e.charCodeAt(0)-65+10;switch(e){case" ":return 36;case"$":return 37;case"%":return 38;case"*":return 39;case"+":return 40;case"-":return 41;case".":return 42;case"/":return 43;case":":return 44;default:throw"illegal char :"+e}};return t},Gl=function(e){let n=Z.MODE_8BIT_BYTE,t=ql.stringToBytes(e),r={};return r.getMode=function(){return n},r.getLength=function(e){return t.length},r.write=function(e){for(let n=0;n<t.length;n+=1)e.put(t[n],8)},r},Zl=function(e){let n=Z.MODE_KANJI,t=ql.stringToBytes;{let r=t("友");if(r.length!=2||(r[0]<<8|r[1])!=38726)throw"sjis not supported."}let r=t(e),a={};return a.getMode=function(){return n},a.getLength=function(e){return~~(r.length/2)},a.write=function(e){let n=0;while(n+1<r.length){let t=(255&r[n])<<8|255&r[n+1];if(33088<=t&&t<=40956)t-=33088;else if(57408<=t&&t<=60351)t-=49472;else throw"illegal char at "+(n+1)+"/"+t;t=(t>>>8&255)*192+(t&255),e.put(t,13),n+=2}if(n<r.length)throw"illegal char at "+(n+1)},a},Xl=function(){let e=[],n={};return n.writeByte=function(n){e.push(n&255)},n.writeShort=function(e){n.writeByte(e),n.writeByte(e>>>8)},n.writeBytes=function(e,t,r){t=t||0,r=r||e.length;for(let a=0;a<r;a+=1)n.writeByte(e[a+t])},n.writeString=function(e){for(let t=0;t<e.length;t+=1)n.writeByte(e.charCodeAt(t))},n.toByteArray=function(){return e},n.toString=function(){let n="";n+="[";for(let t=0;t<e.length;t+=1){if(t>0)n+=",";n+=e[t]}return n+="]"},n},Jl=function(e){let n=0,t=0,r=0,a={};a.read=function(){while(r<8){if(n>=e.length){if(r==0)return-1;throw"unexpected end of file./"+r}let a=e.charAt(n);n+=1;if(a=="=")return r=0,-1;if(!a.match(/^\s$/))t=t<<6|i(a.charCodeAt(0)),r+=6}let a=t>>>r-8&255;return r-=8,a};let i=function(e){if(65<=e&&e<=90)return e-65;if(97<=e&&e<=122)return e-97+26;if(48<=e&&e<=57)return e-48+52;if(e==43)return 62;if(e==47)return 63;throw"c:"+e};return a},eu=function(e,n,t){let r=function(e,n){let t=Array(e*n),r={};r.setPixel=function(n,r,a){t[r*e+n]=a},r.write=function(t){t.writeString("GIF87a"),t.writeShort(e),t.writeShort(n),t.writeByte(128),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(0),t.writeByte(255),t.writeByte(255),t.writeByte(255),t.writeString(","),t.writeShort(0),t.writeShort(0),t.writeShort(e),t.writeShort(n),t.writeByte(0);let r=a(2);t.writeByte(2);let i=0;while(r.length-i>255)t.writeByte(255),t.writeBytes(r,i,255),i+=255;t.writeByte(r.length-i),t.writeBytes(r,i,r.length-i),t.writeByte(0),t.writeString(";")};let a=function(e){let n=1<<e,r=(1<<e)+1,a=e+1,o=i();for(let e=0;e<n;e+=1)o.add(String.fromCharCode(e));o.add(String.fromCharCode(n)),o.add(String.fromCharCode(r));let s=Xl(),l=function(e){let n=0,t=0,r={};return r.write=function(r,a){if(r>>>a)throw"length over";while(n+a>=8)e.writeByte(255&(r<<n|t)),a-=8-n,r>>>=8-n,t=0,n=0;t=r<<n|t,n+=a},r.flush=function(){if(n>0)e.writeByte(t)},r}(s);l.write(n,a);let u=0,c=String.fromCharCode(t[u]);u+=1;while(u<t.length){let e=String.fromCharCode(t[u]);u+=1;if(o.contains(c+e))c+=e;else{l.write(o.indexOf(c),a);if(o.size()<4095){if(o.size()==1<<a)a+=1;o.add(c+e)}c=e}}return l.write(o.indexOf(c),a),l.write(r,a),l.flush(),s.toByteArray()},i=function(){let e={},n=0,t={};return t.add=function(r){if(t.contains(r))throw"dup key:"+r;e[r]=n,n+=1},t.size=function(){return n},t.indexOf=function(n){return e[n]},t.contains=function(n){return typeof e[n]<"u"},t};return r}(e,n);for(let a=0;a<n;a+=1)for(let n=0;n<e;n+=1)r.setPixel(n,a,t(n,a));let a=Xl();r.write(a);let i=function(){let e=0,n=0,t=0,r="",a={},i=function(e){r+=String.fromCharCode(o(e&63))},o=function(e){if(e<0)throw"n:"+e;if(e<26)return 65+e;if(e<52)return 97+(e-26);if(e<62)return 48+(e-52);if(e==62)return 43;if(e==63)return 47;throw"n:"+e};return a.writeByte=function(r){e=e<<8|r&255,n+=8,t+=1;while(n>=6)i(e>>>n-6),n-=6},a.flush=function(){if(n>0)i(e<<6-n),e=0,n=0;if(t%3!=0){let e=3-t%3;for(let n=0;n<e;n+=1)r+="="}},a.toString=function(){return r},a}(),o=a.toByteArray();for(let e=0;e<o.length;e+=1)i.writeByte(o[e]);i.flush();return"data:image/gif;base64,"+i};ql.stringToBytes;let nu={props:{title:{type:String,required:!0}}},topBar=F(nu,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-top"},[t("button",{attrs:{type:"button","aria-label":e.$t("返回")},on:{click:function(n){return e.$emit("back")}}},[t("svg",{attrs:{"aria-hidden":"true",width:"14",height:"24",viewBox:"0 0 14 24"}},[t("path",{attrs:{d:"M12 2L2 12l10 10"}})])]),e._v(" "),t("h1",{staticClass:"deal-title center"},[e._v(e._s(e.title))])])},[],!1,null,null,null).exports,tu={mixins:[Ko],props:{title:{type:String,required:!0},causes:{type:Array,required:!0},death:{type:Object,default:null},lastDay:{type:Number,required:!0}},data:function(){return{day:this.death?this.death.day:this.lastDay,cause:this.death?this.death.cause:""}},mounted:function(){this.$refs.sheet.focus()},methods:{finish:function(e){if(!this.isClosing)this.$emit("save",e),this.close()}}},ru=F(tu,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-mask pad"},[t("div",{ref:"sheet",staticClass:"deal-death",attrs:{role:"dialog","aria-modal":"true","aria-label":e.title,tabindex:"-1"}},[t("h2",[e._v(e._s(e.title))]),e._v(" "),t("div",{staticClass:"deal-death-day"},[t("b",[e._v(e._s(e.$t("第幾天出局")))]),e._v(" "),t("button",{attrs:{type:"button","aria-label":e.$t("減少一天"),disabled:e.day<=1},on:{click:function(n){e.day--}}},[e._v("−")]),e._v(" "),t("span",{attrs:{"aria-live":"polite"}},[e._v(e._s(e.day))]),e._v(" "),t("button",{attrs:{type:"button","aria-label":e.$t("增加一天"),disabled:e.day>=30},on:{click:function(n){e.day++}}},[e._v("+")])]),e._v(" "),t("b",[e._v(e._s(e.$t("怎麼出局的（選填）")))]),e._v(" "),t("div",{staticClass:"deal-death-causes"},e._l(e.causes,function(n){return t("button",{key:n.id,attrs:{type:"button","aria-pressed":String(n.id==e.cause)},on:{click:function(t){e.cause=n.id==e.cause?"":n.id}}},[e._v(`
\t\t\t\t`+e._s(n.text)+`
\t\t\t`)])}),0),e._v(" "),t("button",{staticClass:"deal-btn",attrs:{type:"button"},on:{click:function(n){return e.finish({day:e.day,cause:e.cause})}}},[e._v(`
\t\t\t`+e._s(e.death?e.$t("儲存"):e.$t("記錄出局"))+`
\t\t`)]),e._v(" "),t("div",{staticClass:"deal-death-more"},[e.death?t("button",{staticClass:"deal-btn dark",attrs:{type:"button"},on:{click:function(n){return e.finish(null)}}},[e._v(e._s(e.$t("恢復存活")))]):e._e(),e._v(" "),t("button",{staticClass:"deal-btn dark",attrs:{type:"button"},on:{click:e.close}},[e._v(e._s(e.$t("取消")))])])])])},[],!1,null,null,null).exports;var au={wolves:{text:"狼人殺",short:"狼殺"},witch:{text:"女巫毒",short:"毒殺",needs:["witch"]},vote:{text:"投票出局",short:"投票"},hunter:{text:"獵人開槍",short:"獵人",needs:["hunter"]},werewolvesKing:{text:"狼王帶走",short:"狼王",needs:["werewolvesKing"]},whiteWolfKing:{text:"白狼王帶走",short:"白狼王",needs:["whiteWolfKing"]},wolfBeauty:{text:"狼美人帶走",short:"狼美人",needs:["wolfBeauty"]},ghostRider:{text:"惡靈反傷",short:"反傷",needs:["ghostRider"]},knight:{text:"騎士決鬥",short:"決鬥",needs:["knight"]},explode:{text:"自爆",short:"自爆",needs:["werewolves","werewolvesKing","whiteWolfKing"]},other:{text:"其他",short:"其他"}};function iu(e,name,n,t){var r=function(e,n){return Q.A.range(1,e.length+1).filter(function(t){return n(e[t-1])})}(e.roles,n);if(r.length==0)return[];var a=r.map(function(n){return{number:n,isOut:!e.isFirst&&Boolean(e.deaths[n])}}),i=Q.A.every(a,"isOut");return[{name,numbers:a,isOut:i,lines:Q.A.concat({say:Y("{name}請睜眼",{name})},e.isFirst?{tip:Y("再次確認該角色號碼是否正確")}:[],i?t.filter(function(e){return e.say}):t,{say:Y("{name}請閉眼",{name})})}]}function ou(e,n,t){var r={roles:e,deaths:n,isFirst:t},a=function(e,n){return iu(r,Y(K[e].text),function(n){return n==e},n)},i=e.indexOf("werewolvesKing")>=0?{say:Y("請確認彼此身份，"),then:Y("狼王請比出大拇指")}:{say:Y("請確認彼此身份")};return Q.A.concat({name:Y("開始"),lines:[{say:Y("天黑請閉眼")}]},a("magician",[{say:Y("請選擇你今夜要交換的對象")}]),a("guard",[{say:Y("請選擇你今夜要守護的對象")}]),iu(r,Y("狼人"),function(e){return K[e].position=="wolves"},Q.A.concat(t?i:[],{say:Y("狼人請殺人")})),a("wolfBeauty",[{say:Y("請選擇你要誘惑的對象")}]),a("witch",Q.A.concat({say:Y("他死了，請問你要使用解藥嗎？")},{tip:Y(t?"用手勢告知幾號出局":"解藥用過就照念，不用告知幾號出局")},{say:Y("請問你要使用毒藥嗎？你要毒誰呢？")},t?[]:{tip:Y("同一晚不能同時用解藥和毒藥")})),a("seer",[{say:Y("請選擇你要查驗的對象")},{tip:Y("用手勢告知身份，👍🏻是好人｜👎🏻是壞人")}]),t?a("hunter",[]):[],t?a("knight",[]):[])}let su={mixins:[Ko],props:{roles:{type:Array,required:!0},deaths:{type:Object,required:!0},canVote:{type:Boolean,required:!0},tab:{type:Number,required:!0}},computed:{scripts:function(){return function(e,n){return[{name:Y("第一晚"),ending:Y("第一晚結束，換念「白天」"),blocks:ou(e,n,!0)},{name:Y("之後的晚上"),ending:Y("天亮後，換念「白天」"),blocks:ou(e,n,!1)},{name:Y("白天"),ending:Y("遊戲還沒結束，就換念「之後的晚上」"),blocks:function(e){var n=["hunter","werewolvesKing"].filter(function(n){return e.indexOf(n)>=0}).map(function(e){return Y(K[e].text)});return Q.A.concat({name:Y("天亮"),lines:[{say:Y("天亮請睜眼")}]},{name:Y("競選警長"),hasVote:!0,note:Y("有玩警長才念"),lines:[{say:Y("現在開始競選警長，請有意願參選的玩家舉手")},{say:Y("請未參選警長的玩家準備投票")},{say:Y("3、2、1 請投票")}]},{name:Y("公布昨晚"),lines:[{say:Y("昨晚是平安夜")},{tip:Y("有人出局就改念下面這句")},{say:Y("昨晚 ◯ 號玩家出局")},{say:Y("請發表遺言")},{tip:Y("第二天起改念「沒有遺言」")}]},n.length==0?[]:{name:Y("使用技能"),note:Y("{list}出局才念",{list:us(n)}),lines:Q.A.concat({say:Y("◯ 號玩家，請使用角色技能")},e.indexOf("witch")>=0?{tip:Y("被女巫毒死的不能用技能，不用念")}:[])},{name:Y("發言"),lines:[{say:Y("由 ◯ 號玩家開始發言")}]},{name:Y("投票"),hasVote:!0,lines:[{say:Y("現在準備投票")},{say:Y("3、2、1 請投票")},{say:Y("◯ 號玩家出局，請發表遺言")}]},{name:Y("平票"),note:Y("平票才念"),lines:[{say:Y("請平手玩家依序再次進行發言")},{say:Y("再次準備投票")},{say:Y("3、2、1 請投票")},{tip:Y("又平票就念下面這句")},{say:Y("再次平票，進入黑夜")}]})}(e)}]}(this.roles,this.deaths)}},methods:{listText:us,choose:function(e){this.$emit("choose",e),this.$refs.scroll.scrollTop=0}}},lu=F(su,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("section",{staticClass:"deal-reader",attrs:{"aria-label":e.$t("主持人參考讀稿")}},[t("div",{staticClass:"deal-tabs three"},e._l(e.scripts,function(n,r){return t("button",{key:r,attrs:{type:"button","aria-pressed":String(r==e.tab)},on:{click:function(n){return e.choose(r)}}},[e._v(`
\t\t\t`+e._s(n.name)+`
\t\t`)])}),0),e._v(" "),t("div",{ref:"scroll",staticClass:"deal-reader-scroll"},[t("div",{staticClass:"deal-script-tip"},[e._v(e._s(e.$t("大字照著念，括號裡的小字是給你看的提示。")))]),e._v(" "),e._l(e.scripts[e.tab].blocks,function(n){return t("section",{key:n.name,staticClass:"deal-script"},[t("div",{staticClass:"deal-script-head"},[t("h2",[e._v(e._s(n.name))]),e._v(" "),n.isOut?t("div",[t("s",[e._v(e._s(e.$t("{n} 號",{n:e.listText(n.numbers.map(function(e){return e.number}))})))]),e._v(" "),t("div",{staticClass:"deal-script-tip"},[e._v(e._s(e.$t("（仍要唸完）")))])]):n.numbers?t("div",[e._v(`
\t\t\t\t\t`+e._s(e.$t("#號碼前面"))),e._l(n.numbers,function(n,r){return[r>0?[e._v(e._s(e.$t("、")))]:e._e(),t(n.isOut?"s":"span",{key:n.number,tag:"component"},[e._v(e._s(n.number))])]}),e._v(`
\t\t\t\t\t`+e._s(e.$t("號#號碼後面"))+`
\t\t\t\t`)],2):t("div",[e._v(e._s(n.note))])]),e._v(" "),e._l(n.lines,function(n,key){return[n.say?t("div",{key,staticClass:"deal-script-say"},[e._v(`
\t\t\t\t\t`+e._s(n.say)),n.then?t("span",[e._v(e._s(n.then))]):e._e()]):t("div",{key,staticClass:"deal-script-tip"},[e._v(e._s(e.$t("（{text}）",{text:n.tip})))])]}),e._v(" "),n.hasVote&&e.canVote?t("button",{staticClass:"deal-btn dark strong",attrs:{type:"button"},on:{click:function(n){return e.$emit("vote")}}},[e._v(`
\t\t\t\t`+e._s(e.$t("打開投票"))+`
\t\t\t`)]):e._e()],2)}),e._v(" "),t("div",{staticClass:"deal-note center"},[e._v(e._s(e.scripts[e.tab].ending))])],2)])},[],!1,null,null,null).exports;var uu=t(1314).A;let cu={components:{topBar,deathSheet:ru,hostScript:lu},mixins:[Ko],props:{game:{type:Object,required:!0},roles:{type:Array,required:!0},names:{type:Array,required:!0}},data:function(){return{roleCard:K,editing:0,isReading:!1}},computed:{deaths:function(){return this.game.deaths||{}},lastDay:function(){return this.game.lastDay||1},tab:function(){return this.game.scriptTab||0},causes:function(){return function(e){return Q.A.keys(au).filter(function(n){return!au[n].needs||Q.A.intersection(au[n].needs,e).length>0}).map(function(e){return{id:e,text:Y(au[e].text)}})}(this.roles)},aliveText:function(){var e=this,n=this.roles.filter(function(n,t){return!e.deaths[t+1]}),t=fs(uu.countBy(n));return Y("存活 {n} 人：{w} 狼・{g} 神・{v} 民",{n:n.length,w:t.wolves,g:t.priesthood,v:t.villagers})}},methods:{campOf:ds,shortCause:function(e){return au[e]?Y(au[e].short):""},saveDeath:function(e){this.$emit("death",this.editing,e)},toggleScript:function(){this.isReading?this.$refs.script.close():(this.isReading=!0,this.$el.scrollTop=0)},chooseTab:function(e){this.$set(this.game,"scriptTab",e),Qs(this.game)}}},du=F(cu,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-overlay"},[t("div",{staticClass:"deal-content host-roles",class:{reading:e.isReading}},[t("top-bar",{attrs:{title:e.$t("全部身份")},on:{back:e.close}}),e._v(" "),t("div",{staticClass:"deal-host-list"},[t("div",{staticClass:"deal-note center"},[e._v(e._s(e.$t("本場房號 {pin}・請避開其他玩家",{pin:e.game.pin})))]),e._v(" "),t("div",{staticClass:"deal-role-list",style:{gridTemplateRows:"repeat("+Math.ceil(e.roles.length/2)+", auto)"}},e._l(e.roles,function(n,r){return t("button",{key:r,staticClass:"deal-role",class:{dead:e.deaths[r+1]},attrs:{type:"button"},on:{click:function(n){e.editing=r+1}}},[t("b",[e._v(e._s(r+1))]),e._v(" "),t("span",{staticClass:"deal-role-name"},[t("span",{class:e.roleCard[n].position},[e._v(e._s(e.$t(e.roleCard[n].text)))]),e._v(" "),e.names[r]?t("span",{staticClass:"deal-role-player",class:{long:e.names[r].length>4}},[e._v(e._s(e.names[r]))]):e._e(),e._v(" "),e.deaths[r+1]?t("span",{staticClass:"deal-role-death"},[t("span",[e._v(e._s(e.$t("第 {n} 天",{n:e.deaths[r+1].day}))+e._s(e.deaths[r+1].cause?"・":""))]),e.deaths[r+1].cause?t("span",[e._v(e._s(e.shortCause(e.deaths[r+1].cause)))]):t("span",[e._v(e._s(e.$t("出局")))])]):e._e()]),e._v(" "),e.deaths[r+1]?t("span",{staticClass:"deal-role-day"},[e._v(e._s(e.$t("第{n}天",{n:e.deaths[r+1].day})))]):t("span",{staticClass:"deal-small"},[e._v(e._s(e.campOf(n).short))])])}),0),e._v(" "),t("div",{staticClass:"center",attrs:{role:"status"}},[t("b",{staticClass:"deal-alive"},[e._v(e._s(e.aliveText))]),e._v(" "),t("div",{staticClass:"deal-small"},[e._v(e._s(e.$t("點號碼可以記錄出局")))])])]),e._v(" "),e.isReading?t("host-script",{ref:"script",attrs:{roles:e.roles,deaths:e.deaths,tab:e.tab,"can-vote":!!e.game.hostKey},on:{vote:function(n){return e.$emit("vote")},choose:e.chooseTab,close:function(n){e.isReading=!1}}}):e._e(),e._v(" "),t("button",{staticClass:"deal-fold",attrs:{type:"button","aria-expanded":String(e.isReading)},on:{click:e.toggleScript}},[t("svg",{attrs:{"aria-hidden":"true",width:"20",height:"17",viewBox:"0 0 20 17"}},[t("path",{attrs:{d:e.isReading?"M2 3h16l-8 11z":"M2 14h16L10 3z"}})]),e._v(" "),t("span",[e._v(e._s(e.$t("主持人參考讀稿")))]),e._v(" "),t("small",{attrs:{"aria-hidden":"true"}},[e._v(e._s(e.isReading?e.$t("收合"):e.$t("展開")))])])],1),e._v(" "),e.editing>0?t("death-sheet",{attrs:{title:e.$t("{n} 號・{role}",{n:e.editing,role:e.$t(e.roleCard[e.roles[e.editing-1]].text)}),causes:e.causes,death:e.deaths[e.editing]||null,"last-day":e.lastDay},on:{save:e.saveDeath,close:function(n){e.editing=0}}}):e._e()],1)},[],!1,null,null,null).exports;var fu="零一二三四五六七八九十";function X(e){var n=e.split("-").map(Number);return{day:n[0],times:n[1]}}function Au(e){var t=X(e),n=t.day,r=t.times,a=n==0?Y("警長"):Y("第{han}日",{han:function(e){var n=Math.floor(e/10);return e<=10?fu[e]:(n>1?fu[n]:"")+"十"+(e%10?fu[e%10]:"")}(n),n});return r>0?`${a}・${pu(e)}`:a}function pu(e){var n=X(e).times;return n>1?Y("平票 {n}",{n}):Y("平票")}function hu(e,id){return Q.A.find(e&&e.rounds,{id})||{id,closed:!1,count:0,mine:null,waiting:[],locked:[],votes:[]}}function vu(e){return Q.A.sortBy(e,[function(e){return X(e.id).day},function(e){return X(e.id).times}])}function gu(e){var n=vu(e.rounds),t=Q.A.findLast(n,function(e){return!e.closed&&e.count>0}),r=Q.A.findLast(n,"closed");return t?t.id:r&&xu(r).length>1?r.id:r?`${Math.min(30,X(r.id).day+1)}-0`:"0-0"}function mu(e,n){var t={};e.votes.forEach(function(n,r){var a=r+1,i=n===null?-1:n;if(i>=0||e.closed&&e.out.indexOf(a)<0)t[i]=(t[i]||[]).concat(a)});var r=Q.A.map(t,function(e,n){return{target:Number(n),voters:e}});return Q.A.sortBy(r,[function(e){return e.target>0?0:1-e.target},function(e){return e.target>0?-e.voters.length:0},function(e){return e.target>0&&e.voters.indexOf(n)>=0?0:1},"target"])}function xu(e){var n=mu(e).filter(function(e){return e.target>0});return Q.A.map(n.filter(function(e){return e.voters.length==n[0].voters.length}),"target")}function bu(n,e){return[Y("{n} 號",{n})].concat(Q.A.compact(e)).join(Y("，"))}var Cu="M12 1.500l3.200 6.900l7.500 .9l-5.500 5.100l1.500 7.400L12 18.100l-6.700 3.700l1.500 -7.400L1.300 9.300l7.500 -.9Z";function yu(e,n,t){var r=function(e){return X(e).day*100+X(e).times};return hu(e,t).closed&&(n.indexOf(t)>=0||Q.A.some(e.rounds,function(e){return e.closed&&r(e.id)>r(t)}))}let Bu={props:{state:{type:Object,required:!0},round:{type:String,required:!0},done:{type:Array,required:!0},doneText:{type:String,required:!0}},data:function(){return{visited:[this.round]}},computed:{days:function(){return function(e,n,t){var r=Q.A.map(e.rounds,"id").concat(n,t),a=Math.min(30,Math.max(3,Q.A.max(r.map(function(e){return X(e).day}))+1));return Q.A.times(a+1,function(e){var n=r.filter(function(n){return X(n).day==e}).map(function(e){return X(e).times}),a=e==X(t).day?Q.A.max(n):0;return Q.A.times(a+1,function(n){return`${e}-${n}`})})}(this.state,this.visited,this.round)}},watch:{round:function(e){this.visited.push(e),this.showCurrent()}},mounted:function(){this.showCurrent()},methods:{roundName:Au,tieName:pu,showCurrent:function(){var e=this;this.$nextTick(function(){var n=e.$refs.tabs,t=n.querySelector("[aria-pressed=true]");if(t)n.scrollLeft=t.offsetLeft-n.offsetLeft-(n.clientWidth-t.offsetWidth)/2})}}},wu=F(Bu,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{ref:"tabs",staticClass:"deal-rounds"},e._l(e.days,function(n){return t("div",{key:n[0],staticClass:"deal-round-day",class:{grouped:n.length>1}},e._l(n,function(n,r){return t("button",{key:n,attrs:{type:"button","aria-pressed":String(n==e.round),"aria-label":e.roundName(n)+(e.done.indexOf(n)>=0?e.$t("，")+e.doneText:"")},on:{click:function(t){return e.$emit("choose",n)}}},[e._v(`
\t\t\t`+e._s(r>0?e.tieName(n):e.roundName(n))+`
\t\t\t`),e.done.indexOf(n)>=0?t("svg",{attrs:{"aria-hidden":"true",width:"14",height:"12",viewBox:"0 0 14 12"}},[t("path",{attrs:{d:"M1 6l4 4l8-9",fill:"none",stroke:"currentColor","stroke-width":"2.6"}})]):e._e()])}),0)}),0)},[],!1,null,null,null).exports,Iu={props:{corner:{type:Boolean,default:!1}},data:function(){return{star:Cu}}},_u=F(Iu,function(){var e=this.$createElement,n=this._self._c||e;return n("span",{staticClass:"deal-star",class:{corner:this.corner},attrs:{"aria-hidden":"true"}},[n("svg",{attrs:{viewBox:"0 0 24 24"}},[n("path",{attrs:{d:this.star,fill:"currentColor"}})])])},[],!1,null,null,null).exports;var J=t(1314).A;function ku(e){return function(e){if(Array.isArray(e))return Eu(e)}(e)||function(e){if(e[Symbol.iterator]!=null||e["@@iterator"]!=null)return Array.from(e)}(e)||function(e,n){if(e){if("string"==typeof e)return Eu(e,n);var t=Object.prototype.toString.call(e).slice(8,-1);if(t==="Object"&&e.constructor)t=e.constructor.name;if(t==="Map"||t==="Set")return Array.from(e);if(t==="Arguments"||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t))return Eu(e,n)}}(e)||function(){throw TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`)}()}function Eu(e,n){if(n==null||n>e.length)n=e.length;for(var t=0,r=Array(n);t<n;t++)r[t]=e[t];return r}var Su=["#f4d77a","#ff9a76","#c9b8ff","#9fd4ea","#9fdf9a","#ff9fce","#d8b08c","#e8e8e8"],$u=function(e){return/[\u2e80-\uffff]/.test(e)?16:9};let ju={props:{round:{type:Object,required:!0},sheriff:{type:Number,required:!0},number:{type:Number,required:!0}},data:function(){return{star:Cu,gold:[["#fffbe0",0],["#ffe27a",.22],["#e9ae2c",.48],["#fff0a8",.62],["#c98a1a",.82],["#8f5a0c",1]],focus:0}},computed:{voters:function(){var e={};return this.round.votes.forEach(function(n,t){if(n>0)e[n]=(e[n]||[]).concat(t+1)}),e},colors:function(){var e=this;return J.mapValues(this.voters,function(n,t){return Su[J.keys(e.voters).indexOf(t)%8]})},lines:function(){var n=this,e=[];return this.round.votes.forEach(function(t,r){if(t>0&&t!=r+1)e.push(n.drawLine(r+1,t))}),J.sortBy(e,"isHot")},nodes:function(){var e=this;return this.round.votes.map(function(n,t){return e.drawNode(t+1,n)})},top:function(){return Math.min.apply(Math,[0].concat(ku(J.flatMap(this.nodes,"texts").map(function(e){return e.y-18}))))},bottom:function(){return Math.max.apply(Math,[388].concat(ku(J.flatMap(this.nodes,"texts").map(function(e){return e.y+14}))))}},methods:{toggle:function(e){this.focus=this.focus==e?0:e},isHot:function(e,n){return this.focus==0||e==this.focus||n==this.focus},isNear:function(e){var n=this.round.votes;return this.isHot(e,n[e-1])||n[this.focus-1]==e},radius:function(e){return e==this.number?21:15},angle:function(e){return(e-(this.number||1))/this.round.votes.length*2*Math.PI},place:function(e,n){var t=this.angle(e);return{x:J.round(175-Math.sin(t)*(116+n),1),y:J.round(190+Math.cos(t)*(136+n),1)}},drawLine:function(e,n){var t=this.place(e,0),r=this.place(n,0),a=Math.hypot(r.x-t.x,r.y-t.y),i=(r.x-t.x)/a,o=(r.y-t.y)/a,s=this.round.votes[n-1]==e?5:0,l=function(e,n,t,r){return`${J.round(e+i*t-o*r,1)} ${J.round(n+o*t+i*r,1)}`},u=-this.radius(n)-2;return{from:e,isHot:this.isHot(e,n),color:this.colors[n],path:`M${l(t.x,t.y,this.radius(e)+2,s)}L${l(r.x,r.y,u-10,s)}`,head:`M${l(r.x,r.y,u,s)}L${l(r.x,r.y,u-10,s+5.5)}L${l(r.x,r.y,u-10,s-5.5)}Z`}},drawNode:function(e,n){var t=e==this.number,r=(this.round.dead||[]).indexOf(e)>=0,a=this.voters[e]||[],i=n>0?"voted":n===0?"none":r?"dead":"waiting",o={voted:Y("投給 {n} 號",{n}),none:Y("棄票"),dead:Y("出局"),waiting:Y("沒投")}[i];return Object.assign(this.place(e,0),{number:e,r:this.radius(e),kind:i,color:this.colors[n],texts:this.drawTexts(e,t,a),label:bu(e,[t&&Y("你"),e==this.sheriff&&Y("警長"),o,a.length>0&&Y("得到 {n} 票：{list} 號",{n:a.length,list:us(a)})])})},drawTexts:function(e,n,t){var r=Math.abs(Math.sin(this.angle(e))),a=Math.abs(Math.cos(this.angle(e))),i=n?[{value:Y("你"),height:17}]:[];if(t.length>0){i.push({value:Y("{n} 票#連線圖上",{n:t.length}),height:n?24:17});var o=J.chunk(t,r>.95?2:a>.95?6:4);o.forEach(function(e,n){var t=(n==0?Y("（"):"")+us(e)+(n==o.length-1?Y("）"):Y("、"));i.push({value:t,height:10,isSmall:!0})})}var s=J.sumBy(i,"height"),l=Math.max.apply(Math,[0].concat(ku(i.map(function(e){return J.sumBy(e.value,$u)*(e.isSmall?.5:1)})))),u=Math.min(42,l),c=this.place(e,this.radius(e)+4+u/2*r+s/2*a),d=c.y-s/2,x=J.clamp(c.x,3+l/2,347-l/2);return i.map(function(e){d+=e.height;return{value:e.value,isSmall:e.isSmall,x,y:J.round(d-(e.isSmall?2.2:3.7),1)}})}}},Ou=F(ju,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("svg",{staticClass:"deal-graph",attrs:{viewBox:"0 "+e.top+" 350 "+(e.bottom-e.top),role:"group","aria-label":e.$t("誰投給誰的連線圖")},on:{click:function(n){e.focus=0}}},[t("defs",[t("linearGradient",{attrs:{id:"deal-gold",x1:"0.15",y1:"0",x2:"0.85",y2:"1"}},e._l(e.gold,function(e){return t("stop",{key:e[1],attrs:{offset:e[1],"stop-color":e[0]}})}),1)],1),e._v(" "),e._l(e.lines,function(n){return t("g",{key:"line"+n.from,staticClass:"line",attrs:{opacity:n.isHot?1:.14}},[t("path",{attrs:{d:n.path,fill:"none",stroke:n.color,"stroke-width":e.focus>0&&n.isHot?3.4:2.4,"stroke-linecap":"round"}}),e._v(" "),t("path",{attrs:{d:n.head,fill:n.color}})])}),e._v(" "),e._l(e.nodes,function(n){return t("g",{key:n.number,attrs:{role:"button",tabindex:"0","aria-label":n.label,"aria-pressed":String(e.focus==n.number),opacity:e.isNear(n.number)?1:.3},on:{click:function(t){return t.stopPropagation(),e.toggle(n.number)},keydown:function(t){return!t.type.indexOf("key")&&e._k(t.keyCode,"enter",13,t.key,"Enter")?null:e.toggle(n.number)}}},[t("circle",{attrs:{cx:n.x,cy:n.y,r:"22",fill:"transparent"}}),e._v(" "),t("circle",{staticClass:"node",class:n.kind,style:{fill:n.color},attrs:{cx:n.x,cy:n.y,r:n.r}}),e._v(" "),t("text",{staticClass:"number",class:n.kind,attrs:{x:n.x,y:n.y+(n.r>15?7.8:5.8),"font-size":n.r>15?22:16}},[e._v(`
\t\t\t`+e._s(n.number)+`
\t\t`)]),e._v(" "),n.kind=="dead"?t("path",{staticClass:"strike",attrs:{d:"M"+(n.x-10)+" "+n.y+"h20"}}):e._e(),e._v(" "),e._l(n.texts,function(n,r){return t("text",{key:"text"+r,class:{small:n.isSmall},attrs:{"font-size":"16",transform:"translate("+n.x+" "+n.y+") scale("+(n.isSmall?.5:1)+")"}},[e._v(`
\t\t\t`+e._s(n.value)+`
\t\t`)])}),e._v(" "),n.number==e.sheriff?t("g",{attrs:{transform:"translate("+(n.x+n.r*.74)+" "+(n.y+n.r*.74)+")"}},[t("circle",{staticClass:"medal",attrs:{r:"9",fill:"url(#deal-gold)"}}),e._v(" "),t("path",{attrs:{d:e.star,transform:"translate(-6 -6) scale(0.5)",fill:"#4a2a00"}})]):e._e()],2)})],2)},[],!1,null,null,null).exports,zu={components:{sheriffStar:_u,voteGraph:Ou},props:{title:{type:String,required:!0},round:{type:Object,required:!0},sheriff:{type:Number,required:!0},number:{type:Number,default:0}},data:function(){return{isImage:function(){try{return ml||localStorage.getItem(el)||""}catch{return""}}()!="text"}},computed:{rows:function(){return mu(this.round,this.sheriff)}},methods:{toggle:function(){this.isImage=!this.isImage,function(e){ml=e;try{localStorage.setItem(el,e)}catch{}}(this.isImage?"image":"text")}}},Ru=F(zu,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("section",{staticClass:"deal-result"},[t("div",{staticClass:"deal-result-head"},[t("h2",[e._v(e._s(e.title))]),e._v(" "),t("button",{staticClass:"deal-switch",attrs:{type:"button",role:"switch","aria-checked":String(!e.isImage),"aria-label":e.$t("用文字顯示")},on:{click:e.toggle}},[t("span",{class:{on:e.isImage}},[e._v(e._s(e.$t("圖像")))]),t("i",{class:{right:!e.isImage}}),t("span",{class:{on:!e.isImage}},[e._v(e._s(e.$t("文字")))])])]),e._v(" "),e.isImage?t("vote-graph",{key:e.round.id,attrs:{round:e.round,sheriff:e.sheriff,number:e.number}}):e._l(e.rows,function(n){return t("div",{key:n.target,staticClass:"deal-result-row"},[t("div",[n.target>0?t("div",{staticClass:"deal-result-target"},[e._v(`
\t\t\t\t\t`+e._s(e.$t("#號碼前面"))+`
\t\t\t\t\t`),t("b",{class:{sheriff:n.target==e.sheriff}},[e._v(e._s(n.target)),n.target==e.sheriff?t("sheriff-star",{attrs:{corner:""}}):e._e()],1),e._v(`
\t\t\t\t\t`+e._s(e.$t("號#號碼後面"))+`
\t\t\t\t`)]):t("div",{staticClass:"deal-result-target none"},[e._v(e._s(n.target==0?e.$t("棄票"):e.$t("沒投")))]),e._v(" "),t("div",{staticClass:"deal-small"},[e._v(e._s(n.target>0?e.$t("{n} 票",{n:n.voters.length}):e.$t("{n} 人",{n:n.voters.length})))])]),e._v(" "),t("ul",e._l(n.voters,function(n){return t("li",{key:n,attrs:{"aria-label":n==e.sheriff?e.$t("{n}，警長",{n}):null}},[e._v(`
\t\t\t\t\t`+e._s(n)),n==e.sheriff?t("sheriff-star",{attrs:{corner:""}}):e._e()],1)}),0)])})],2)},[],!1,null,null,null).exports,Tu={components:{sheriffStar:_u},mixins:[Ko],props:{playerNum:{type:Number,required:!0},suggested:{type:Number,required:!0},isNew:{type:Boolean,required:!0}},data:function(){return{number:this.suggested}},methods:{finish:function(e){if(!this.isClosing)this.$emit("save",e),this.close()}}},Pu=F(Tu,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-mask"},[t("div",{staticClass:"deal-dialog",attrs:{role:"dialog","aria-modal":"true","aria-label":e.$t("選警長")}},[t("h2",[e._v(e._s(e.isNew?e.$t("誰當選警長？"):e.$t("現在誰是警長？")))]),e._v(" "),e.isNew&&e.suggested>0?t("div",[e._v(e._s(e.$t("先幫你選了票數最高的")))]):e.isNew?e._e():t("div",[e._v(e._s(e.$t("警徽移交時，選新的警長")))]),e._v(" "),t("div",{staticClass:"deal-sheriff-grid"},e._l(e.playerNum,function(n){return t("button",{key:n,attrs:{type:"button","aria-label":e.$t("{n} 號",{n}),"aria-pressed":String(n==e.number)},on:{click:function(t){e.number=n}}},[e._v(`
\t\t\t\t`+e._s(n)),n==e.number?t("sheriff-star",{attrs:{corner:""}}):e._e()],1)}),0),e._v(" "),t("button",{staticClass:"deal-btn",attrs:{type:"button",disabled:e.number==0},on:{click:function(n){return e.finish(e.number)}}},[e._v(`
\t\t\t`+e._s(e.number>0?e.$t("{n} 號當警長",{n:e.number}):e.$t("請選號碼"))+`
\t\t`)]),e._v(" "),e.isNew?e._e():t("button",{staticClass:"deal-btn dark",attrs:{type:"button"},on:{click:function(n){return e.finish(0)}}},[e._v(e._s(e.$t("沒有警長")))]),e._v(" "),t("button",{staticClass:"deal-btn dark",attrs:{type:"button"},on:{click:e.close}},[e._v(e._s(e.$t("取消")))])])])},[],!1,null,null,null).exports;var Lu=t(1314).A;function Mu(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(e){t(e);return}s.done?n(l):Promise.resolve(l).then(r,a)}function Nu(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(e){Mu(i,r,a,o,s,"next",e)}function s(e){Mu(i,r,a,o,s,"throw",e)}o(void 0)})}}let Du={components:{topBar,roundTabs:wu,voteResult:Ru,confirmDialog:_s,sheriffStar:_u,sheriffPicker:Pu},mixins:[Ko],props:{game:{type:Object,required:!0},playerNum:{type:Number,required:!0}},data:function(){return{state:null,round:"",error:"",unlocking:0,isPicking:!1,isBusy:!1,isPaused:!1}},computed:{day:function(){return X(this.round).day},current:function(){return hu(this.state,this.round)},out:function(){var e=this;return Lu.keys(Lu.pickBy(this.game.deaths,function(n){return e.day>0&&n.day<=e.day})).map(Number)},hasEmpty:function(){var e=this;return Lu.some(Lu.range(1,this.playerNum+1),function(n){return e.ballotClass(n)=="empty"})},ballotText:function(){return Object.assign({waiting:Y("還沒投"),viewed:Y("已鎖定"),dead:Y("出局")},this.hasEmpty?{empty:Y("沒人坐")}:{})},total:function(){return this.current.locked.length+this.waiting.length},waiting:function(){return this.current.count>0?this.current.waiting:Lu.difference(Lu.range(1,this.playerNum+1),this.out)},doneRounds:function(){return this.state.rounds.filter(function(e){return e.closed}).map(function(e){return e.id})},winner:function(){var e=this.current.closed?xu(this.current):[];return e.length==1?e[0]:0},isRecorded:function(){return Lu.has(this.game.deaths,this.winner)}},created:function(){this.start(),document.addEventListener("visibilitychange",this.start)},beforeDestroy:function(){this.isLeft=!0,clearTimeout(this.timer),document.removeEventListener("visibilitychange",this.start)},methods:{seatLabel:bu,choose:function(e){this.isChosen=!0,this.round=e,this.start()},isLocked:function(e){return this.current.locked.indexOf(e)>=0},ballotClass:function(e){return this.isLocked(e)?"viewed":this.out.indexOf(e)>=0?"dead":this.waiting.indexOf(e)>=0?"waiting":"empty"},start:function(){this.isPaused=!1,this.lastChange=Date.now(),this.load()},load:function(){var e=Nu(regeneratorRuntime.mark(function e(){return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:clearTimeout(this.timer);if(!(document.hidden||this.isBusy)){e.next=3;break}return e.abrupt("return");case 3:e.next=5;return this.send("ballots");case 5:this.planNext();case 6:case"end":return e.stop()}},e,this)}));return function(){return e.apply(this,arguments)}}(),planNext:function(){clearTimeout(this.timer);if(this.isLeft||this.isGone)return;Date.now()-this.lastChange>6e5?this.isPaused=!0:this.timer=setTimeout(this.load,4e3)},send:function(){var e=Nu(regeneratorRuntime.mark(function e(n,t){var r,a;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:r=this.order=(this.order||0)+1,e.prev=1,e.next=4;return vl(this.game,n,t);case 4:a=e.sent;if(r==this.order){if(!Lu.isEqual(a,this.state))this.lastChange=Date.now();this.state=a,this.isChosen||this.current.count!=0||(this.round=gu(a))}this.error="",e.next=13;break;case 9:e.prev=9,e.t0=e.catch(1),this.isGone=e.t0.message=="gone",this.error=this.isGone?Y("這一場已經過期，請重新發牌"):Y("連不上網路，請再試一次");case 13:case"end":return e.stop()}},e,this,[[1,9]])}));return function(n,t){return e.apply(this,arguments)}}(),act:function(){var e=Nu(regeneratorRuntime.mark(function e(n,t){return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.isBusy){e.next=2;break}return e.abrupt("return");case 2:this.isBusy=!0,this.isChosen=!0,e.next=6;return this.send(n,Object.assign({round:this.round},t));case 6:this.isBusy=!1,this.planNext();case 8:case"end":return e.stop()}},e,this)}));return function(n,t){return e.apply(this,arguments)}}(),unlock:function(){var e=this.unlocking;this.unlocking=0,this.act("unlock",{number:e})},setSheriff:function(e){this.act("sheriff",{number:e})},recordOut:function(){this.$emit("out",{number:this.winner,day:this.day,cause:"vote"})}}},qu=F(Du,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-overlay"},[t("div",{staticClass:"deal-content vote"},[t("div",{staticClass:"deal-vote-top"},[t("top-bar",{attrs:{title:e.$t("投票")},on:{back:e.close}}),e._v(" "),e.state?t("round-tabs",{attrs:{state:e.state,round:e.round,done:e.doneRounds,"done-text":e.$t("全部鎖定")},on:{choose:e.choose}}):e._e()],1),e._v(" "),e.state?[t("div",{staticClass:"deal-seats-head"},[t("b",[e._v(e._s(e.$t("已鎖定 {n} / {total}",{n:e.current.locked.length,total:e.total})))]),e._v(" "),e.isPaused?t("button",{staticClass:"deal-link",attrs:{type:"button"},on:{click:e.start}},[e._v(e._s(e.$t("繼續更新")))]):t("span",{staticClass:"deal-small"},[e._v(e._s(e.$t("點號碼可以幫他解鎖")))])]),e._v(" "),t("div",{staticClass:"deal-ballots"},e._l(e.playerNum,function(n){return t("button",{key:n,class:e.ballotClass(n),attrs:{type:"button",disabled:!e.isLocked(n),"aria-label":e.seatLabel(n,[e.ballotText[e.ballotClass(n)],n==e.state.sheriff&&e.$t("警長")])},on:{click:function(t){e.unlocking=n}}},[e._v(`
\t\t\t\t\t`+e._s(n)),e.isLocked(n)?t("svg",{attrs:{"aria-hidden":"true",width:"11",height:"10",viewBox:"0 0 14 12"}},[t("path",{attrs:{d:"M1 6l4 4l8-9",fill:"none",stroke:"currentColor","stroke-width":"2.6"}})]):e._e(),n==e.state.sheriff?t("sheriff-star",{attrs:{corner:""}}):e._e()],1)}),0),e._v(" "),t("div",{staticClass:"deal-legend"},e._l(e.ballotText,function(n,r){return t("span",{key:r},[t("i",{class:r}),e._v(e._s(n))])}),0),e._v(" "),e.error?t("div",{staticClass:"deal-warn",attrs:{role:"status"}},[e._v(e._s(e.error))]):e._e(),e._v(" "),t("div",{staticClass:"deal-sheriff-row"},[t("sheriff-star"),e._v(" "),e.state.sheriff?t("b",[e._v(e._s(e.$t("警長"))+" "),t("span",[e._v(e._s(e.$t("{n} 號",{n:e.state.sheriff})))])]):t("b",[e._v(e._s(e.$t("還沒有警長")))]),e._v(" "),t("button",{staticClass:"deal-link",attrs:{type:"button"},on:{click:function(n){e.isPicking=!0}}},[e._v(e._s(e.state.sheriff?e.$t("更換"):e.$t("選擇")))])],1),e._v(" "),e.current.count>0?t("vote-result",{attrs:{title:e.current.closed?e.$t("投票結果"):e.$t("目前結果"),round:e.current,sheriff:e.current.closed?e.current.sheriff:e.state.sheriff}}):e._e(),e._v(" "),e.winner>0&&(e.day>0||!e.state.sheriff)?t("div",{staticClass:"deal-actions"},[e.day==0?t("button",{staticClass:"deal-btn dark strong",attrs:{type:"button"},on:{click:function(n){return e.setSheriff(e.winner)}}},[e._v(`
\t\t\t\t\t`+e._s(e.$t("{n} 號當警長",{n:e.winner}))+`
\t\t\t\t`)]):t("button",{staticClass:"deal-btn dark strong",attrs:{type:"button",disabled:e.isRecorded},on:{click:e.recordOut}},[e._v(`
\t\t\t\t\t`+e._s(e.isRecorded?e.$t("已記錄 {n} 號出局",{n:e.winner}):e.$t("記錄 {n} 號出局",{n:e.winner}))+`
\t\t\t\t`)])]):e._e()]:[t("div",{staticClass:"deal-note center",attrs:{role:"status"}},[e._v(e._s(e.error||e.$t("讀取中…")))]),e._v(" "),e.error?t("button",{staticClass:"deal-btn",attrs:{type:"button"},on:{click:e.start}},[e._v(e._s(e.$t("再試一次")))]):e._e()]],2),e._v(" "),e.unlocking>0?t("confirm-dialog",{attrs:{title:e.$t("要幫 {n} 號解鎖嗎？",{n:e.unlocking}),text:e.$t("按錯時使用。解鎖後，他可以重新投票。"),"ok-text":e.$t("解鎖 {n} 號",{n:e.unlocking}),"cancel-text":e.$t("取消")},on:{ok:e.unlock,cancel:function(n){e.unlocking=0}}}):e._e(),e._v(" "),e.isPicking?t("sheriff-picker",{attrs:{"player-num":e.playerNum,suggested:e.state.sheriff||(e.day==0?e.winner:0),"is-new":!e.state.sheriff},on:{save:e.setSheriff,close:function(n){e.isPicking=!1}}}):e._e()],1)},[],!1,null,null,null).exports;var Uu=t(1314).A;function Wu(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(e){t(e);return}s.done?n(l):Promise.resolve(l).then(r,a)}function Qu(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(e){Wu(i,r,a,o,s,"next",e)}function s(e){Wu(i,r,a,o,s,"throw",e)}o(void 0)})}}let Fu={components:{pageMenu:Cs,confirmDialog:_s,dealFailed:Es,hostRoles:du,hostVote:qu},data:function(){var e=Ws();return{game:e,seats:this.emptySeats(e),names:[],seatText:[Y("空位"),Y("已入座"),Y("已看牌")],seatClass:["empty","seated","viewed"],seatError:"",isPaused:!1,releasing:0,confirming:"",roles:[],isVoting:!1,isCopied:!1}},computed:{seatedCount:function(){return Uu.reject(this.seats,function(e){return e==0}).length},gameRoles:function(){return Uu.keys(Uu.pickBy(this.game.board.countOfRole,function(e){return e>0}))},summary:function(){var e=fs(this.game.board.countOfRole);return Y("{title}・{w} 狼 {g} 神 {v} 民",{title:Y(this.game.board.title),w:e.wolves,g:e.priesthood,v:e.villagers})},joinUrl:function(){return window.location.origin+window.location.pathname+"#/join/"+this.game.code}},mounted:function(){if(!this.game){this.$router.replace("/");return}this.drawQrcode(),this.refresh(),document.addEventListener("visibilitychange",this.refreshWhenShown)},beforeDestroy:function(){this.isLeft=!0,clearTimeout(this.timer),document.removeEventListener("visibilitychange",this.refreshWhenShown)},methods:{seatLabel:bu,createRoom:ul,createLocalGame:dl,emptySeats:function(e){return e?Uu.times(Uu.sum(Uu.values(e.board.countOfRole)),function(){return 0}):[]},nameLength:function(e){return Array.from(e||"").length},refreshWhenShown:function(){if(!document.hidden)this.refresh()},refresh:function(){this.isPaused=!1,this.lastChange=Date.now(),this.loadSeats()},loadSeats:function(){var e=Qu(regeneratorRuntime.mark(function e(){var n,t;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:clearTimeout(this.timer);if(!(!(n=this.game).hostKey||document.hidden||this.isLeft)){e.next=4;break}return e.abrupt("return");case 4:e.prev=4,e.next=7;return fl(n);case 7:t=e.sent;if(n==this.game){e.next=10;break}return e.abrupt("return");case 10:this.setSeats(t),this.seatError="",e.next=22;break;case 14:e.prev=14,e.t0=e.catch(4);if(n==this.game){e.next=18;break}return e.abrupt("return");case 18:if(e.t0.message!="gone"){e.next=21;break}this.seatError=Y("這一場已經過期，請重新發牌");return e.abrupt("return");case 21:this.seatError=Y("連不上網路，座位可能不是最新的");case 22:this.planNext();case 23:case"end":return e.stop()}},e,this,[[4,14]])}));return function(){return e.apply(this,arguments)}}(),setSeats:function(e){this.names=e.names;if(!Uu.isEqual(e.seats,this.seats))this.seats=e.seats,this.lastChange=Date.now()},planNext:function(){clearTimeout(this.timer);if(this.isLeft||Uu.every(this.seats,function(e){return e==2}))return;Date.now()-this.lastChange>6e5?this.isPaused=!0:this.timer=setTimeout(this.loadSeats,5e3)},release:function(){var e=Qu(regeneratorRuntime.mark(function e(){var n,t,r;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:n=this.releasing,t=this.game,this.releasing=0,e.prev=3,e.next=6;return Al(t,n);case 6:r=e.sent;if(t==this.game)this.setSeats(r),this.refresh();e.next=13;break;case 10:e.prev=10,e.t0=e.catch(3),this.confirming="offline";case 13:case"end":return e.stop()}},e,this,[[3,10]])}));return function(){return e.apply(this,arguments)}}(),drawQrcode:function(){var e=ql(0,"M");e.addData(this.joinUrl),e.make();var n=e.getModuleCount(),t=this.$refs.qrcode,r=Math.ceil(720/n);t.width=t.height=r*n;var a=t.getContext("2d");Uu.times(n,function(t){return Uu.times(n,function(n){if(e.isDark(t,n))a.fillRect(n*r,t*r,r,r)})})},redeal:function(){var e=Qu(regeneratorRuntime.mark(function e(n){var t,r;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:t=this.game.board,this.confirming="";if(!this.isDealing){e.next=4;break}return e.abrupt("return");case 4:this.isDealing=!0,e.prev=5,e.next=8;return n(t.countOfRole,this.game.pin);case 8:r=e.sent,e.next=15;break;case 11:e.prev=11,e.t0=e.catch(5),this.confirming="failed";return e.abrupt("return");case 15:e.prev=15,this.isDealing=!1;return e.finish(15);case 18:r.board=t,this.game=r,Qs(r),this.seats=this.emptySeats(r),this.names=[],this.seatError="",this.refresh(),this.isCopied=!1,this.drawQrcode();case 27:case"end":return e.stop()}},e,this,[[5,11,15,18]])}));return function(n){return e.apply(this,arguments)}}(),showRoles:function(){var e=Qu(regeneratorRuntime.mark(function e(){var n;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:this.confirming="",e.prev=1,e.next=4;return pl(this.game);case 4:this.names=(n=e.sent).names,this.roles=n.roles,e.next=12;break;case 9:e.prev=9,e.t0=e.catch(1),this.confirming="offline";case 12:case"end":return e.stop()}},e,this,[[1,9]])}));return function(){return e.apply(this,arguments)}}(),saveDeath:function(e,n){var t=Uu.omit(this.game.deaths,e);if(n)t[e]=n,this.$set(this.game,"lastDay",n.day);this.$set(this.game,"deaths",t),Qs(this.game);if(this.game.hostKey)vl(this.game,"ballots").catch(function(){})},share:function(){if(navigator.share){navigator.share({title:Y("狼人殺"),text:Y("加入狼人殺！房號請看主持人的手機。"),url:this.joinUrl}).catch(function(){});return}var e=document.createElement("textarea");e.value=this.joinUrl,document.body.appendChild(e),e.select(),this.isCopied=document.execCommand("copy"),document.body.removeChild(e)}}},Hu=F(Fu,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-page"},[e.game?t("div",{staticClass:"deal-content"},[t("h1",{staticClass:"deal-title center"},[e._v(e._s(e.$t("掃碼入座")))]),e._v(" "),t("div",{staticClass:"deal-qrcode",attrs:{role:"img","aria-label":e.$t("加入本場遊戲的 QR code")}},[t("canvas",{ref:"qrcode"})]),e._v(" "),t("div",{staticClass:"deal-pin-block"},[t("div",[e._v(e._s(e.$t("本場房號")))]),e._v(" "),t("div",{staticClass:"deal-pin"},[e._v(e._s(e.game.pin))]),e._v(" "),t("div",[e._v(e._s(e.summary))])]),e._v(" "),e.game.hostKey?t("section",{staticClass:"deal-seats"},[t("div",{staticClass:"deal-seats-head"},[t("b",[e._v(e._s(e.$t("已入座 {n} / {total}",{n:e.seatedCount,total:e.seats.length})))]),e._v(" "),e.isPaused?t("button",{staticClass:"deal-link",attrs:{type:"button"},on:{click:e.refresh}},[e._v(e._s(e.$t("更新座位")))]):t("span",{staticClass:"deal-small"},[e._v(e._s(e.$t("點號碼可以釋放座位")))])]),e._v(" "),t("div",{staticClass:"deal-seat-grid"},e._l(e.seats,function(n,r){return t("div",{key:r},[t("button",{class:e.seatClass[n],attrs:{type:"button",disabled:n==0,"aria-label":e.seatLabel(r+1,[e.seatText[n],e.names[r]])},on:{click:function(n){e.releasing=r+1}}},[e._v(`
\t\t\t\t\t\t`+e._s(r+1)),n==2?t("svg",{attrs:{"aria-hidden":"true",width:"11",height:"10",viewBox:"0 0 14 12"}},[t("path",{attrs:{d:"M1 6l4 4l8-9",fill:"none",stroke:"currentColor","stroke-width":"2.6"}})]):e._e()]),e._v(" "),t("span",{class:"length-"+e.nameLength(e.names[r]),attrs:{"aria-hidden":"true"}},[e._v(e._s(e.names[r]))])])}),0),e._v(" "),e.seatError?t("div",{staticClass:"deal-warn",attrs:{role:"status"}},[e._v(e._s(e.seatError))]):t("div",{staticClass:"deal-legend"},e._l(e.seatText,function(n,r){return t("span",{key:r},[t("i",{class:e.seatClass[r]}),e._v(e._s(n))])}),0)]):t("div",{staticClass:"deal-small center"},[e._v(e._s(e.$t("這一場沒有登記座位")))]),e._v(" "),t("div",{staticClass:"deal-actions two"},[t("button",{staticClass:"deal-btn secondary",attrs:{type:"button"},on:{click:e.share}},[e._v(e._s(e.isCopied?e.$t("已複製連結"):e.$t("分享連結")))]),e._v(" "),t("button",{staticClass:"deal-btn secondary",attrs:{type:"button"},on:{click:function(n){e.confirming="redeal"}}},[e._v(e._s(e.$t("重新發牌")))]),e._v(" "),t("button",{staticClass:"deal-btn secondary",class:{wide:!e.game.hostKey},attrs:{type:"button"},on:{click:function(n){e.confirming="roles"}}},[e._v(`
\t\t\t\t`+e._s(e.$t("主持人看身份"))+`
\t\t\t`)]),e._v(" "),e.game.hostKey?t("button",{staticClass:"deal-btn secondary",attrs:{type:"button"},on:{click:function(n){e.isVoting=!0}}},[e._v(e._s(e.$t("投票")))]):e._e()])]):e._e(),e._v(" "),e.game?t("page-menu",{attrs:{"game-roles":e.gameRoles}}):e._e(),e._v(" "),e.confirming=="redeal"?t("confirm-dialog",{attrs:{title:e.$t("要重新發牌嗎？"),text:e.$t(`會產生新的 QR code 和房號，
所有玩家都要重新掃碼。`),"ok-text":e.$t("重新發牌"),"cancel-text":e.$t("取消")},on:{ok:function(n){return e.redeal(e.createRoom)},cancel:function(n){e.confirming=""}}}):e._e(),e._v(" "),e.confirming=="roles"?t("confirm-dialog",{attrs:{title:e.$t("要看全部身份嗎？"),text:e.$t(`只有主持人能看。
如果你也下場玩，請不要打開。`),"ok-text":e.$t("我是主持人"),"cancel-text":e.$t("取消")},on:{ok:e.showRoles,cancel:function(n){e.confirming=""}}}):e._e(),e._v(" "),e.releasing>0?t("confirm-dialog",{attrs:{title:e.$t("要釋放 {n} 號嗎？",{n:e.releasing}),text:e.seats[e.releasing-1]==2?e.$t(`{n} 號已經看過牌了。
如果不是本人看的，
建議重新發牌。`,{n:e.releasing}):e.$t(`換手機或選錯號碼時使用。
釋放後，這個號碼可以重新入座。`),"ok-text":e.$t("釋放 {n} 號",{n:e.releasing}),"cancel-text":e.$t("取消")},on:{ok:e.release,cancel:function(n){e.releasing=0}}}):e._e(),e._v(" "),e.confirming=="failed"?t("deal-failed",{on:{retry:function(n){return e.redeal(e.createRoom)},local:function(n){return e.redeal(e.createLocalGame)},cancel:function(n){e.confirming=""}}}):e._e(),e._v(" "),e.confirming=="offline"?t("confirm-dialog",{attrs:{title:e.$t("連不上網路"),text:e.$t("請連上網路再試一次。"),"ok-text":e.$t("知道了")},on:{ok:function(n){e.confirming=""}}}):e._e(),e._v(" "),e.roles.length>0?t("host-roles",{attrs:{game:e.game,roles:e.roles,names:e.names},on:{death:e.saveDeath,vote:function(n){e.isVoting=!0},close:function(n){e.roles=[]}}}):e._e(),e._v(" "),e.isVoting?t("host-vote",{attrs:{game:e.game,"player-num":e.seats.length},on:{out:function(n){return e.saveDeath(n.number,{day:n.day,cause:n.cause})},close:function(n){e.isVoting=!1}}}):e._e()],1)},Dl,!1,null,null,null).exports;var Vu=[];let Ku={mixins:[Ko],props:{code:{type:String,required:!0}},data:function(){return{text:function(e){return Q.A.get(xl.get(e),"text","")}(this.code),isTyping:!1,place:{}}},mounted:function(){this.view=window.visualViewport||window,this.view.addEventListener("resize",this.measure),this.view.addEventListener("scroll",this.measure),this.measure()},beforeDestroy:function(){this.view.removeEventListener("resize",this.measure),this.view.removeEventListener("scroll",this.measure)},methods:{save:function(e){this.text=e.target.value,function(e,n){xl.set(e,{text:n})}(this.code,this.text)},measure:function(){var e=window.visualViewport,n=e?e.height:window.innerHeight,t=document.activeElement==this.$refs.text;if(!t)this.fullHeight=n;this.isTyping=t&&n<this.fullHeight-120;if(!this.isTyping){this.place={};return}this.place={bottom:Math.max(0,this.$el.parentNode.getBoundingClientRect().bottom-(e?e.offsetTop+n:n))+"px",height:Math.min(300,n-20)+"px"}}}},Yu=F(Ku,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("section",{staticClass:"deal-memo",class:{typing:e.isTyping},style:e.place,attrs:{"aria-label":e.$t("筆記區")}},[t("button",{staticClass:"deal-memo-bar",attrs:{type:"button","aria-expanded":"true"},on:{click:e.close}},[e._v(`
\t\t`+e._s(e.$t("筆記區"))+`
\t\t`),t("svg",{attrs:{"aria-hidden":"true",width:"18",height:"12",viewBox:"0 0 18 12"}},[t("path",{attrs:{d:"M2 2l7 7l7 -7",fill:"none",stroke:"currentColor","stroke-width":"2.6","stroke-linecap":"round"}})])]),e._v(" "),t("textarea",{ref:"text",attrs:{"aria-label":e.$t("筆記內容"),placeholder:e.$t("點這裡開始寫")},domProps:{value:e.text},on:{input:e.save,focus:e.measure,blur:e.measure}}),e._v(" "),t("div",{directives:[{name:"show",rawName:"v-show",value:!e.isTyping,expression:"!isTyping"}]},[e._t("default")],2)])},[],!1,null,null,null).exports;function Gu(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(e){t(e);return}s.done?n(l):Promise.resolve(l).then(r,a)}let Zu={mounted:function(){this.keepAwake(),document.addEventListener("visibilitychange",this.keepAwake)},beforeDestroy:function(){this.isAsleep=!0,document.removeEventListener("visibilitychange",this.keepAwake),this.letSleep()},methods:{keepAwake:function(){var e=function(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(e){Gu(i,r,a,o,s,"next",e)}function s(e){Gu(i,r,a,o,s,"throw",e)}o(void 0)})}}(regeneratorRuntime.mark(function e(){return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(!document.hidden&&navigator.wakeLock){e.next=2;break}return e.abrupt("return");case 2:e.prev=2,this.letSleep(),e.next=6;return navigator.wakeLock.request("screen");case 6:this.wakeLock=e.sent;if(this.isAsleep)this.letSleep();e.next=12;break;case 10:e.prev=10,e.t0=e.catch(2);case 12:case"end":return e.stop()}},e,this,[[2,10]])}));return function(){return e.apply(this,arguments)}}(),letSleep:function(){if(this.wakeLock)this.wakeLock.release().catch(function(){}),this.wakeLock=null}}},Xu={mixins:[Ko,Zu],props:{number:{type:Number,required:!0},target:{type:Number,required:!0}}},Ju=F(Xu,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-overlay show"},[t("div",[e._v(e._s(e.target===0?e.$t("{n} 號#棄票",{n:e.number}):e.$t("{n} 號投給",{n:e.number})))]),e._v(" "),t("b",{class:{small:e.target>=10,word:e.target===0}},[e._v(e._s(e.target===0?e.$t("棄#很大的字"):e.target))]),e._v(" "),t("button",{staticClass:"deal-btn",attrs:{type:"button"},on:{click:function(n){return e.$emit("done")}}},[e._v(e._s(e.$t("收起來")))])])},[],!1,null,null,null).exports;var ec=t(1314).A;let nc={components:{topBar,voteShow:Ju},mixins:[Ko,Zu],props:{name:{type:String,required:!0},number:{type:Number,required:!0},target:{type:Number,required:!0},round:{type:Object,required:!0},status:{type:String,required:!0},isOffline:{type:Boolean,required:!0},playerNum:{type:Number,required:!0},empty:{type:Array,required:!0},canChange:{type:Boolean,required:!0},hasRecords:{type:Boolean,required:!0}},data:function(){return{isShowing:!1,isPeeking:!1}},computed:{voteText:function(){return this.target===0?Y("你棄票"):Y("你投給 {n} 號",{n:this.target})},isReady:function(){return!this.hasRecords||(this.round.unsent?this.isOffline:this.round.waiting.length==0)},shownNumbers:function(){return ec.difference(ec.range(1,this.playerNum+1),this.empty)},countText:function(){var e=this.round.waiting;if(this.round.unsent||e.length==0)return this.status;var n=this.shownNumbers.length-(this.round.dead||[]).length;return Y("等待其他玩家鎖定投票...（{n} / {total}）",{n:n-e.length,total:n})}},created:function(){window.addEventListener("pointerup",this.cover),window.addEventListener("pointercancel",this.cover)},beforeDestroy:function(){window.removeEventListener("pointerup",this.cover),window.removeEventListener("pointercancel",this.cover)},methods:{cover:function(){this.isPeeking=!1},dotClass:function(e){return this.round.waiting.indexOf(e)>=0?"waiting":(this.round.dead||[]).indexOf(e)>=0?"dead":""},finish:function(){this.close()},show:function(){this.$emit("shown"),this.isShowing=!0},change:function(){this.$emit("change"),this.close()}}},tc=F(nc,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-overlay"},[t("div",{staticClass:"deal-content waiting-page"},[t("top-bar",{attrs:{title:e.name},on:{back:e.close}}),e._v(" "),t("div",{staticClass:"deal-waiting",class:{ready:e.isReady}},[t("div",{staticClass:"deal-waiting-lock"},[t("svg",{attrs:{"aria-hidden":"true",width:"16",height:"14",viewBox:"0 0 14 12"}},[t("path",{attrs:{d:"M1 6l4 4l8-9",fill:"none",stroke:"currentColor","stroke-width":"2.6"}})]),e._v(`
\t\t\t\t`+e._s(e.$t("你已鎖定"))+`
\t\t\t`)]),e._v(" "),t("div",{staticClass:"deal-waiting-links"},[t("button",{staticClass:"deal-link peek",attrs:{type:"button","aria-label":e.isPeeking?e.voteText:e.$t("按住看我投給誰")},on:{pointerdown:function(n){n.preventDefault(),e.isPeeking=!0},keydown:[function(n){if(!n.type.indexOf("key")&&e._k(n.keyCode,"space",32,n.key,[" ","Spacebar"]))return null;n.preventDefault(),e.isPeeking=!0},function(n){if(!n.type.indexOf("key")&&e._k(n.keyCode,"enter",13,n.key,"Enter"))return null;n.preventDefault(),e.isPeeking=!0}],keyup:function(n){e.isPeeking=!1},blur:function(n){e.isPeeking=!1},contextmenu:function(e){e.preventDefault()}}},[e._v(`
\t\t\t\t\t`+e._s(e.isPeeking?e.voteText:e.$t("按住看我投給誰"))+`
\t\t\t\t`)]),e._v(" "),e.canChange?t("button",{staticClass:"deal-link",attrs:{type:"button"},on:{click:e.change}},[e._v(e._s(e.$t("更改投票對象")))]):e._e()]),e._v(" "),t("div",{staticClass:"deal-waiting-call"},[e._v(`
\t\t\t\t`+e._s(e.isReady?e.$t("仔細聽，主持人喊"):e.$t("等主持人喊"))+`
\t\t\t\t`),t("b",[e._v("321")]),e._v(" "),t("strong",[e._v(e._s(e.$t("請投票")))])]),e._v(" "),t("ol",[t("li",[e._v(e._s(e.$t("點下面的「亮出號碼」")))]),e._v(" "),t("li",[e._v(e._s(e.$t("把手機轉過去給大家看")))])])]),e._v(" "),t("div",{staticClass:"deal-actions"},[e.hasRecords?[t("div",{staticClass:"deal-waiting-status",attrs:{role:"status"}},[e._v(e._s(e.countText))]),e._v(" "),e.round.unsent?e._e():t("div",{staticClass:"deal-waiting-dots",class:{many:e.playerNum>12},attrs:{role:"img","aria-label":e.status}},e._l(e.shownNumbers,function(n){return t("span",{key:n,class:e.dotClass(n)},[e._v(e._s(n))])}),0)]:e._e(),e._v(" "),t("button",{staticClass:"deal-btn show",class:{"dark strong":!e.isReady},attrs:{type:"button"},on:{click:e.show}},[e._v(`
\t\t\t\t`+e._s(e.$t("亮出號碼"))+`
\t\t\t`)])],2)],1),e._v(" "),e.isShowing?t("vote-show",{attrs:{number:e.number,target:e.target},on:{done:e.finish,close:function(n){e.isShowing=!1}}}):e._e()],1)},[],!1,null,null,null).exports,rc={components:{sheriffStar:_u},props:{state:{type:Object,required:!0},opened:{type:Array,required:!0},playerNum:{type:Number,required:!0},number:{type:Number,required:!0}},computed:{columns:function(){return function(e){var n=Q.A.map(e.rounds.filter(function(e){return e.count>0}),"id"),t=Math.min(30,Math.max(3,(Q.A.max(n.map(function(e){return X(e).day}))||0)+1)),r=Q.A.range(1,t+1).map(function(e){return`${e}-0`});return Q.A.map(vu(Q.A.union(r,n).map(function(e){return{id:e}})),"id")}(this.state)},isWide:function(){return this.columns.length>4},shown:function(){var e=this;return this.columns.filter(function(n){return yu(e.state,e.opened,n)})}},watch:{columns:function(e,n){if(e.length!=n.length)this.showLatest()}},mounted:function(){this.showLatest()},methods:{roundName:Au,seatLabel:bu,shortName:function(e){return X(e).times>0?pu(e):Au(e)},cell:function(e,n){if(this.shown.indexOf(e)<0)return{type:"none",text:"–"};var t=hu(this.state,e),r=t.votes[n-1];return r>0?{type:"vote",text:r}:r===0?{type:"",text:Y("棄票")}:(t.dead||[]).indexOf(n)>=0?{type:"dead",text:Y("出局")}:{type:"none",text:"–"}},showLatest:function(){var e=this;this.$nextTick(function(){e.$refs.scroll.scrollLeft=e.$refs.scroll.scrollWidth})}}},ac=F(rc,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("section",{staticClass:"deal-result deal-history"},[t("div",{staticClass:"deal-result-head"},[t("h2",[e._v(e._s(e.$t("投票歷程")))]),e._v(" "),t("span",{staticClass:"deal-small"},[e._v(e._s(e.isWide?e.$t("左右滑看更多"):e.$t("號碼是他投給誰")))])]),e._v(" "),t("div",{ref:"scroll",staticClass:"deal-history-scroll"},[t("table",{class:{wide:e.isWide}},[t("thead",[t("tr",[t("th",{attrs:{"aria-label":e.$t("玩家")}}),e._v(" "),e._l(e.columns,function(n){return t("th",{key:n,attrs:{scope:"col","aria-label":e.roundName(n)}},[e._v(e._s(e.shortName(n)))])})],2)]),e._v(" "),t("tbody",e._l(e.playerNum,function(n){return t("tr",{key:n,class:{me:n==e.number}},[t("th",{attrs:{scope:"row","aria-label":e.seatLabel(n,[n==e.number&&e.$t("你"),n==e.state.sheriff&&e.$t("警長")])}},[t("span",[e._v(e._s(n)),n==e.state.sheriff?t("sheriff-star",{attrs:{corner:""}}):e._e()],1)]),e._v(" "),e._l(e.columns,function(r){return t("td",{key:r,class:e.cell(r,n).type},[e._v(e._s(e.cell(r,n).text))])})],2)}),0)])])])},[],!1,null,null,null).exports;var ic=t(1314).A;function oc(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(e){t(e);return}s.done?n(l):Promise.resolve(l).then(r,a)}function sc(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(e){oc(i,r,a,o,s,"next",e)}function s(e){oc(i,r,a,o,s,"throw",e)}o(void 0)})}}let lc={components:{topBar,memoSheet:Yu,sheriffStar:_u,roundTabs:wu,confirmDialog:_s,voteLocked:tc,voteShow:Ju,voteResult:Ru,voteHistory:ac},mixins:[Ko],props:{room:{type:Object,required:!0},code:{type:String,required:!0},pin:{type:String,required:!0},number:{type:Number,required:!0}},data:function(){return{playerNum:this.room.playerNum,state:null,round:"",target:null,asking:"",wanted:"",isWaiting:!1,isShowing:!1,shown:function(e){return Q.A.get(yl.get(e),"rounds",[]).slice()}(this.code),isChanging:!1,isPaused:!1,isMemoOpen:!1}},computed:{name:function(){return Au(this.round)},current:function(){return hu(this.state,this.round)},mine:function(){return this.current.mine},isFixed:function(){return this.mine!==null&&!this.isChanging},canChange:function(){return this.mine!==null&&this.shown.indexOf(this.round)<0&&!yu(this.state,this.room.opened,this.round)},status:function(){return this.current.unsent?this.state.isOffline?Y(`沒有訊號，先存在你的手機
連上後會自動送出`):Y("送出中…"):this.current.waiting.length==0?Y("大家都鎖定了"):Y("還沒鎖定：{list} 號",{list:us(this.current.waiting)})},isTie:function(){return X(this.round).times>0},isOpened:function(){return this.current.closed&&this.room.opened.indexOf(this.round)>=0},next:function(){return function(e){var n=X(e),t=n.day,r=n.times;return r<99?`${t}-${r+1}`:""}(this.round)},hasNames:function(){return ic.some(this.state.names)},question:function(){return this.target===0?Y("{name}，棄票？",{name:this.name}):Y("{name}，投給 {n} 號？",{name:this.name,n:this.target})},earlyText:function(){var e=us(this.current.waiting);return(this.mine===null?Y("你還沒鎖定"):Y("{list} 號還沒鎖定",{list:e}))+`
`+Y("確定要先投{name}嗎？",{name:Au(this.wanted)})},lockedRounds:function(){return this.state.rounds.filter(function(e){return e.mine!==null}).map(function(e){return e.id})}},created:function(){this.start(),document.addEventListener("visibilitychange",this.start)},beforeDestroy:function(){this.isLeft=!0,clearTimeout(this.timer),document.removeEventListener("visibilitychange",this.start)},methods:{roundName:Au,seatLabel:bu,nameOf:function(e){return(this.state.names||[])[e-1]||""},seatStyle:function(e){var n=(e-this.number)/this.playerNum*2*Math.PI;return{left:`calc(50% + (50% - var(--seat-size) / 2) * ${(-Math.sin(n)).toFixed(4)})`,top:`calc(50% + (50% - var(--seat-size) / 2) * ${Math.cos(n).toFixed(4)})`}},choose:function(e){this.asking="",this.round=e,this.isChanging=!1,this.target=this.mine},tryChoose:function(e){var n=X(this.round).day,t=hu(this.state,e),r=this.current.closed||this.mine!==null&&this.current.waiting.length==0,a=(n==0||this.isTie)&&this.current.count==0;X(e).day>n&&!r&&!a&&t.mine===null&&!t.closed?(this.wanted=e,this.asking="early"):this.choose(e)},lockFromMemo:function(){this.$refs.memo.close(),this.asking="lock"},show:function(){this.markShown(),this.isShowing=!0},markShown:function(){this.shown=ic.union(this.shown,[this.round]),Bl(this.code,this.shown)},change:function(){this.isChanging=!0},start:function(){this.isPaused=!1,this.lastChange=Date.now(),this.load()},planNext:function(){clearTimeout(this.timer);if(this.isLeft||!this.state||!this.room.hasRecords)return;if(Date.now()-this.lastChange>6e5){this.isPaused=!0;return}var e=ic.some(this.state.rounds,function(e){return!e.closed||e.waiting.length>0});this.timer=setTimeout(this.load,e?4e3:15e3)},setState:function(e){if(!ic.isEqual(e,this.state))this.lastChange=Date.now();this.state=e},load:function(){var e=sc(regeneratorRuntime.mark(function e(){var n,t,r,a;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:clearTimeout(this.timer);if(!document.hidden){e.next=3;break}return e.abrupt("return");case 3:n=this.order=(this.order||0)+1,e.prev=4,e.next=7;return this.room.votes(this.pin,this.number);case 7:t=e.sent;if(!(n!=this.order||this.isLeft)){e.next=10;break}return e.abrupt("return");case 10:r=!this.state,this.setState(t);if(r)this.choose(gu(t)),this.isWaiting=this.canChange&&!this.current.closed;else if(this.mine!==null){if(!this.isChanging)this.target=this.mine}else if(a=this.$refs.waiting||this.$refs.show)a.close();e.next=22;break;case 15:e.prev=15,e.t0=e.catch(4);if(!(n!=this.order||this.isLeft)){e.next=19;break}return e.abrupt("return");case 19:this.$emit("fail",e.t0),this.close();return e.abrupt("return");case 22:this.planNext();case 23:case"end":return e.stop()}},e,this,[[4,15]])}));return function(){return e.apply(this,arguments)}}(),lock:function(){var e=sc(regeneratorRuntime.mark(function e(){return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:this.asking="",this.order++,this.shown=ic.without(this.shown,this.round),Bl(this.code,this.shown),e.t0=this,e.next=7;return this.room.vote(this.pin,this.number,this.round,this.target);case 7:e.t1=e.sent,e.t0.setState.call(e.t0,e.t1),this.isChanging=!1,this.isWaiting=!0,this.start();case 12:case"end":return e.stop()}},e,this)}));return function(){return e.apply(this,arguments)}}()}},uc=F(lc,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-overlay"},[t("div",{staticClass:"deal-content vote",class:{"with-memo":e.isMemoOpen}},[t("div",{staticClass:"deal-vote-top"},[t("top-bar",{attrs:{title:e.$t("投票")},on:{back:e.close}}),e._v(" "),e.state?t("round-tabs",{attrs:{state:e.state,round:e.round,done:e.lockedRounds,"done-text":e.$t("你已經投過")},on:{choose:e.tryChoose}}):e._e()],1),e._v(" "),e.state?[t("div",{staticClass:"deal-table vote",class:{named:e.hasNames,many:e.playerNum>12}},[t("div",{staticClass:"deal-table-center",attrs:{"aria-live":"polite"}},[t("span",[e._v(e._s(e.target===0?e.$t("這一輪"):e.$t("投給")))]),e._v(" "),t("b",[e._v(e._s(e.target===null?e.$t("？"):e.target===0?e.$t("棄#中間的字"):e.target))]),e._v(" "),e.target===0?t("span",[e._v(e._s(e.$t("票#棄票的票")))]):t("span",{staticClass:"deal-table-name",class:{long:e.nameOf(e.target).length>4}},[e._v(e._s(e.nameOf(e.target)&&e.$t("（{text}）",{text:e.nameOf(e.target)})))])]),e._v(" "),e._l(e.playerNum,function(n){return t("button",{key:n,class:{me:n==e.number},style:e.seatStyle(n),attrs:{type:"button","aria-label":e.seatLabel(n,[e.nameOf(n),n==e.number&&e.$t("你"),n==e.state.sheriff&&e.$t("警長")]),"aria-pressed":String(n===e.target),disabled:e.isFixed},on:{click:function(t){e.target=n}}},[e._v(`
\t\t\t\t\t`+e._s(n)),n!=e.number&&e.nameOf(n)?t("span",{staticClass:"deal-seat-name",attrs:{"aria-hidden":"true"}},[e._v(e._s(e.nameOf(n)))]):e._e(),n==e.state.sheriff?t("sheriff-star",{attrs:{corner:""}}):e._e()],1)})],2),e._v(" "),t("div",{staticClass:"deal-vote-me",attrs:{"aria-hidden":"true"}},[e._v(e._s(e.$t("你")))]),e._v(" "),e.isFixed?e._e():[t("button",{staticClass:"deal-abstain",attrs:{type:"button","aria-pressed":String(e.target===0),disabled:e.isFixed},on:{click:function(n){e.target=0}}},[e._v(`
\t\t\t\t\t`+e._s(e.$t("棄票"))+`
\t\t\t\t`)]),e._v(" "),t("div",{staticClass:"deal-legend"},[e.state.sheriff?t("span",[t("sheriff-star"),e._v(e._s(e.$t("警長")))],1):e._e(),t("span",[t("i",{staticClass:"viewed"}),e._v(e._s(e.$t("你選的")))])])],e._v(" "),e.room.hasRecords&&(e.isFixed||e.current.closed)?[e.isOpened?t("vote-result",{attrs:{title:e.isTie?e.$t("{name} 結果",{name:e.name}):e.$t("{name}結果",{name:e.name}),round:e.current,sheriff:e.current.sheriff,number:e.number}}):t("div",{staticClass:"deal-open-result"},[t("button",{staticClass:"deal-btn",attrs:{type:"button",disabled:!e.current.closed||e.canChange},on:{click:function(n){return e.room.opened.push(e.round)}}},[e._v(`
\t\t\t\t\t\t`+e._s(e.$t("讀取投票結果"))+`
\t\t\t\t\t\t`),t("svg",{attrs:{"aria-hidden":"true",width:"18",height:"12",viewBox:"0 0 18 12"}},[t("path",{attrs:{d:"M2 2l7 7l7 -7",fill:"none",stroke:"currentColor","stroke-width":"2.6"}})])]),e._v(" "),t("div",{attrs:{role:"status"}},[t("span",[e._v(e._s(e.current.closed&&e.canChange?e.$t("亮出號碼後就能看結果"):e.status))]),e._v(" "),e.isPaused?t("button",{staticClass:"deal-link",attrs:{type:"button"},on:{click:e.start}},[e._v(e._s(e.$t("繼續更新")))]):e._e()])])]:e._e(),e._v(" "),e.room.hasRecords?t("vote-history",{attrs:{state:e.state,opened:e.room.opened,"player-num":e.playerNum,number:e.number}}):e._e(),e._v(" "),t("div",{staticClass:"deal-actions"},[t("button",{staticClass:"deal-memo-bar closed",attrs:{type:"button","aria-expanded":"false"},on:{click:function(n){e.isMemoOpen=!0}}},[e._v(`
\t\t\t\t\t`+e._s(e.$t("筆記區"))+`
\t\t\t\t\t`),t("svg",{attrs:{"aria-hidden":"true",width:"18",height:"12",viewBox:"0 0 18 12"}},[t("path",{attrs:{d:"M2 10l7 -7l7 7",fill:"none",stroke:"currentColor","stroke-width":"2.6","stroke-linecap":"round"}})])]),e._v(" "),e.isFixed?t("div",{staticClass:"deal-pair"},[e.canChange?t("button",{staticClass:"deal-btn dark strong",attrs:{type:"button"},on:{click:e.change}},[e._v(`
\t\t\t\t\t\t`+e._s(e.$t("更改投票對象"))+`
\t\t\t\t\t`)]):e._e(),e._v(" "),t("button",{staticClass:"deal-btn",class:{"dark strong":!e.canChange},attrs:{type:"button"},on:{click:e.show}},[e._v(`
\t\t\t\t\t\t`+e._s(e.canChange?e.$t("亮出號碼"):e.$t("再亮一次號碼"))+`
\t\t\t\t\t`)]),e._v(" "),e.next&&!e.canChange?t("button",{staticClass:"deal-btn",class:{"dark strong":!e.isOpened},attrs:{type:"button"},on:{click:function(n){return e.choose(e.next)}}},[e._v(`
\t\t\t\t\t\t`+e._s(e.$t("平票，再投一次"))+`
\t\t\t\t\t`)]):e._e()]):t("button",{staticClass:"deal-btn",attrs:{type:"button",disabled:e.target===null},on:{click:function(n){e.asking="lock"}}},[e._v(e._s(e.$t("鎖定")))])])]:t("div",{staticClass:"deal-note center",attrs:{role:"status"}},[e._v(e._s(e.$t("讀取中…")))])],2),e._v(" "),e.state&&e.isMemoOpen?t("memo-sheet",{ref:"memo",attrs:{code:e.code},on:{close:function(n){e.isMemoOpen=!1}}},[e.isFixed?e._e():t("button",{staticClass:"deal-btn",attrs:{type:"button",disabled:e.target===null},on:{click:e.lockFromMemo}},[e._v(e._s(e.$t("鎖定")))])]):e._e(),e._v(" "),e.asking=="lock"?t("confirm-dialog",{attrs:{title:e.question,subtitle:e.target>0&&e.nameOf(e.target)?e.$t("（{text}）",{text:e.nameOf(e.target)}):"",text:e.room.hasRecords?e.$t(`你在此的投票會同步讓所有玩家
可以觀看筆記`):"","ok-text":e.$t("了解"),"cancel-text":e.$t("更改投票對象")},on:{ok:e.lock,cancel:function(n){e.asking=""}}},[t("b",{staticClass:"deal-lock-warn"},[e._v(e._s(e.$t("請務必選擇與實際投票相同")))])]):e._e(),e._v(" "),e.asking=="early"?t("confirm-dialog",{attrs:{title:e.$t("{name}還沒投完",{name:e.name}),text:e.earlyText,"ok-text":e.$t("留在{name}",{name:e.name}),"second-text":e.$t("先投{name}",{name:e.roundName(e.wanted)})},on:{ok:function(n){e.asking=""},second:function(n){return e.choose(e.wanted)}}}):e._e(),e._v(" "),e.isWaiting?t("vote-locked",{ref:"waiting",attrs:{name:e.name,number:e.number,target:e.target,round:e.current,status:e.status,"is-offline":!!e.state.isOffline,"player-num":e.playerNum,empty:e.state.empty||[],"has-records":e.room.hasRecords,"can-change":e.canChange},on:{shown:e.markShown,change:e.change,close:function(n){e.isWaiting=!1}}}):e._e(),e._v(" "),e.isShowing?t("vote-show",{ref:"show",attrs:{number:e.number,target:e.target},on:{done:function(n){return e.$refs.show.close()},close:function(n){e.isShowing=!1}}}):e._e()],1)},[],!1,null,null,null).exports,cc={props:{title:{type:String,required:!0},problem:{type:Boolean,default:!1},canCancel:{type:Boolean,default:!1},isCovered:{type:Boolean,default:!1}},data:function(){return{typed:""}},mounted:function(){this.$refs.dialog.focus(),window.addEventListener("keydown",this.pressKey)},beforeDestroy:function(){window.removeEventListener("keydown",this.pressKey)},methods:{press:function(e){if(this.typed.length!=4){this.typed+=e;if(this.typed.length==4)this.$emit("done",this.typed)}},erase:function(){if(this.typed.length<4)this.typed=this.typed.slice(0,-1)},clear:function(){this.typed=""},pressKey:function(e){if(this.isCovered||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey||e.repeat)return;var n=/^(?:Digit|Numpad)(\d)$/.exec(e.code)||/^(\d)$/.exec(e.key);if(n)e.preventDefault(),this.press(n[1]);else if(e.key=="Backspace")e.preventDefault(),this.erase();else if(e.key=="Escape"&&this.canCancel)this.$emit("cancel")}}},dc=F(cc,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-mask pad"},[t("div",{ref:"dialog",staticClass:"deal-pad",attrs:{role:"dialog","aria-modal":"true","aria-label":e.title,tabindex:"-1"}},[t("h2",[e._v(e._s(e.title))]),e._v(" "),t("div",{staticClass:"deal-pad-text",class:{warn:e.problem},attrs:{role:"status"}},[e._t("default")],2),e._v(" "),t("div",{staticClass:"deal-pin-input",attrs:{role:"img","aria-label":e.$t("已輸入 {n} 個數字",{n:e.typed.length})}},e._l(4,function(n){return t("span",{key:n,class:{next:n==e.typed.length+1}},[e._v(e._s(e.typed[n-1]))])}),0),e._v(" "),t("div",{staticClass:"deal-pad-keys"},[e._l(9,function(n){return t("button",{key:n,attrs:{type:"button"},on:{click:function(t){return e.press(n)}}},[e._v(e._s(n))])}),e._v(" "),e.canCancel?t("button",{staticClass:"plain",attrs:{type:"button"},on:{click:function(n){return e.$emit("cancel")}}},[e._v(e._s(e.$t("取消")))]):t("span"),e._v(" "),t("button",{attrs:{type:"button"},on:{click:function(n){return e.press(0)}}},[e._v("0")]),e._v(" "),t("button",{staticClass:"plain",attrs:{type:"button","aria-label":e.$t("刪除一個數字")},on:{click:e.erase}},[t("svg",{attrs:{"aria-hidden":"true",width:"30",height:"22",viewBox:"0 0 30 22"}},[t("path",{attrs:{d:"M9 2h18v18H9L2 11z M14 7l8 8 M22 7l-8 8",fill:"none",stroke:"currentColor","stroke-width":"2.4","stroke-linejoin":"round","stroke-linecap":"round"}})])])],2)])])},[],!1,null,null,null).exports;function fc(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(e){t(e);return}s.done?n(l):Promise.resolve(l).then(r,a)}function Ac(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(e){fc(i,r,a,o,s,"next",e)}function s(e){fc(i,r,a,o,s,"throw",e)}o(void 0)})}}let pc={components:{pageMenu:Cs,roleIntro:gs,confirmDialog:_s,pinPad:dc,playerVote:uc},data:function(){var e=this.$route.params.code,n=Fs(e),t=Cl(e);return{isShowIntro:!1,code:e,room:Tl(e),isVoting:!1,playerNum:Tl(e).playerNum,taken:[],viewed:n,number:t?t.number:n,name:function(){try{return localStorage.getItem(Js)||""}catch{return""}}(),maxName:6,pin:t?t.pin:"",isPadOpen:!t,padProblem:"",isBusy:!1,isHinting:!1,problem:t?"back":"",wanted:0,role:null,gameRoles:t?t.gameRoles:[],isHolding:!1,step:t?"look":"join"}},computed:{nameLength:function(){return Array.from(this.name).length},padTitle:function(){return this.padProblem?this.padProblem=="pin"?Y("房號不符"):Y("試太多次了"):this.pin?Y("修改房號"):Y("請輸入房號")},padText:function(){return this.padProblem=="pin"?Y(`請再輸入一次。如果還是不對，
請重新掃描主持人的 QR code。`):this.padProblem?Y(`請等一分鐘，
再看主持人的手機輸入。`):Y("房號在主持人的手機上")},notice:function(){var e={n:this.wanted};return{rescan:{title:Y("請重新掃碼"),text:Y(`請掃主持人畫面上的 QR code
就會加入新的一場`),ok:Y("回上一步")},taken:{title:Y("{n} 號已經有人坐了",e),text:Y(`請再確認一次自己的號碼。
如果你真的是 {n} 號，
請主持人釋放這個座位。`,e),ok:Y("重新選號碼")},seat:{title:Y("你的座位被釋放了"),text:Y(`主持人釋放了 {n} 號。
請重新選自己的號碼。`,e),ok:Y("重新選號碼")},gone:{title:Y("這一場已經結束"),text:Y("請重新掃描主持人的 QR code。"),ok:Y("知道了")},offline:{title:Y("連不上網路"),text:Y("請連上網路再試一次。")+(this.step=="look"?`
`+Y("你的 {n} 號座位會保留。",{n:this.number}):""),ok:Y("再試一次")}}[this.problem]},isLooking:function(){return this.isHolding&&this.role!=null},hint:function(){return this.isHolding?this.isLooking?Y("放開手指，牌就蓋回去"):Y("翻牌中…"):this.viewed>0?Y("忘記身份可以再按住看一次"):Y("等主持人宣布後再看牌")}},watch:{name:function(){if(this.nameLength>6)this.name=Array.from(this.name).slice(0,6).join("")}},created:function(){document.addEventListener("visibilitychange",this.lockWhenHidden),window.addEventListener("pointerup",this.release),window.addEventListener("pointercancel",this.release)},beforeDestroy:function(){document.removeEventListener("visibilitychange",this.lockWhenHidden),window.removeEventListener("pointerup",this.release),window.removeEventListener("pointercancel",this.release)},methods:{seatLabel:bu,campOf:ds,firstLine:function(e){return ps(e)[0].text},seatStyle:function(e){var n=(e-1)/this.playerNum*2*Math.PI;return{left:`calc(50% + (50% - 23px) * ${Math.sin(n).toFixed(4)})`,top:`calc(50% - (50% - 23px) * ${Math.cos(n).toFixed(4)})`}},lockWhenHidden:function(){if(document.hidden&&this.isVoting)this.isHolding=!1,this.isLockLater=!0;else if(document.hidden)this.lock()},lock:function(){if(this.step!="join")this.role=null,this.isHolding=!1,this.isShowIntro=!1,this.problem="back"},comeBack:function(){var e=Ac(regeneratorRuntime.mark(function e(){var n;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:this.problem="";if(this.room.hasRecords){e.next=3;break}return e.abrupt("return");case 3:e.prev=3,e.next=6;return this.room.enter(this.pin);case 6:n=e.sent;if(this.step=="look"){e.next=9;break}return e.abrupt("return");case 9:this.taken=n.taken;if(n.mine!=this.number)this.isVoting=!1,this.loseSeat();e.next=16;break;case 13:e.prev=13,e.t0=e.catch(3);if(e.t0.message=="gone")this.problem="gone";case 16:case"end":return e.stop()}},e,this,[[3,13]])}));return function(){return e.apply(this,arguments)}}(),openVote:function(){this.isHolding=!1,this.isLockLater=!1,this.isVoting=!0},closeVote:function(){this.isVoting=!1;if(this.isLockLater)this.isLockLater=!1,this.lock()},failVote:function(e){this.isLockLater=!1,this.fail(e,function(){})},isTaken:function(e){return this.taken.indexOf(e)>=0},pick:function(e){if(this.isTaken(e)){this.wanted=e,this.problem="taken";return}this.number=e,this.isHinting=!1,this.$refs.actions.scrollIntoView({block:"nearest",behavior:"smooth"})},hintSeats:function(){var e=this;this.isHinting=!1,this.$nextTick(function(){e.$refs.table.offsetWidth,e.isHinting=!0,e.$refs.table.scrollIntoView({block:"center",behavior:"smooth"})})},finishName:function(e){if(!e.isComposing)e.preventDefault(),e.target.blur()},openPad:function(e){this.padProblem=e,this.isPadOpen=!0,this.checking=null;if(this.$refs.pad)this.$refs.pad.clear()},closePad:function(){this.isPadOpen=!1,this.checking=null},checkPin:function(){var e=Ac(regeneratorRuntime.mark(function e(n){var t=this,r,a;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:this.checking=r={},e.prev=2,e.next=5;return this.room.enter(n);case 5:a=e.sent;if(r==this.checking)this.pin=n,this.closePad(),this.showSeats(a);e.next=12;break;case 9:e.prev=9,e.t0=e.catch(2);if(r==this.checking){if(e.t0.message=="gone")this.openPad("");this.fail(e.t0,function(){return t.checkPin(n)})}case 12:case"end":return e.stop()}},e,this,[[2,9]])}));return function(n){return e.apply(this,arguments)}}(),showSeats:function(e){this.taken=e.taken;if(e.mine>0)this.number=e.mine,this.viewed=e.viewed?e.mine:0;else if(this.viewed>0)this.loseSeat();else if(this.isTaken(this.number))this.wanted=this.number,this.number=0,this.problem="taken"},loseSeat:function(){this.wanted=this.number,this.number=0,this.viewed=0,this.role=null,this.isHolding=!1,this.step="join",Hs(this.code,0),function(e){bl.set(e,null),wl.set(e,null),yl.set(e,null)}(this.code),this.problem="seat"},fail:function(e,n){this.again=n;if(e.message=="seat"){this.loseSeat(),this.enterQuietly();return}if(e.message=="pin"||e.message=="limit")this.step="join",this.openPad(e.message);else this.problem=["taken","gone"].indexOf(e.message)>=0?e.message:"offline"},enterQuietly:function(){var e=Ac(regeneratorRuntime.mark(function e(){return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:e.prev=0,e.next=3;return this.room.enter(this.pin);case 3:this.taken=e.sent.taken,e.next=8;break;case 6:e.prev=6,e.t0=e.catch(0);case 8:case"end":return e.stop()}},e,this,[[0,6]])}));return function(){return e.apply(this,arguments)}}(),closeNotice:function(){var e=this.problem;this.problem=e=="rescan"?"back":"";if(e=="offline")this.again()},submit:function(){var e=Ac(regeneratorRuntime.mark(function e(){var n,t,r,a,i;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(this.pin&&!this.isBusy){e.next=2;break}return e.abrupt("return");case 2:if(this.number!=0){e.next=5;break}this.hintSeats();return e.abrupt("return");case 5:n=this.number,t=this.pin,r=this.name.trim();if(this.viewed==0)gl(r);this.isBusy=!0,e.prev=10,e.next=13;return this.room.claim(t,n,r);case 13:a=e.sent;if(t==this.pin){e.next=16;break}return e.abrupt("return");case 16:this.number=n,this.viewed=a.viewed?n:0,this.gameRoles=a.roles,this.role=null,i=Cl(this.code),this.keepSeat(i&&i.number==n?i.role:""),this.problem="",this.step="look",window.scrollTo(0,0),e.next=34;break;case 27:e.prev=27,e.t0=e.catch(10);if(e.t0.message=="taken")this.wanted=n,this.number=0,this.taken=this.taken.concat(n);if(e.t0.message!="locked"){e.next=33;break}this.checkPin(t);return e.abrupt("return");case 33:this.fail(e.t0,this.submit);case 34:e.prev=34,this.isBusy=!1;return e.finish(34);case 37:case"end":return e.stop()}},e,this,[[10,27,34,37]])}));return function(){return e.apply(this,arguments)}}(),keepSeat:function(e){!function(e,n){bl.set(e,n)}(this.code,{pin:this.pin,number:this.number,gameRoles:this.gameRoles,role:e})},hold:function(e){if(e.button>0||this.isHolding)return;this.isHolding=!0;var n=Cl(this.code);if(!this.role&&n&&n.role)this.role=K[n.role];else if(!this.role)this.loadCard()},loadCard:function(){var e=Ac(regeneratorRuntime.mark(function e(){var n;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.isLoadingCard){e.next=2;break}return e.abrupt("return");case 2:this.isLoadingCard=!0,e.prev=3,e.next=6;return this.room.card(this.pin,this.number);case 6:n=e.sent,this.viewed=this.number,Hs(this.code,this.number);if(this.step=="look")this.keepSeat(n),this.role=K[n];e.next=15;break;case 12:e.prev=12,e.t0=e.catch(3);if(this.step=="look")this.isHolding=!1,this.fail(e.t0,this.loadCard);case 15:e.prev=15,this.isLoadingCard=!1;return e.finish(15);case 18:case"end":return e.stop()}},e,this,[[3,12,15,18]])}));return function(){return e.apply(this,arguments)}}(),release:function(){this.isHolding=!1}}},hc=F(pc,function(){var e=this,n=e.$createElement,t=e._self._c||n;return t("div",{staticClass:"deal-page",class:{looking:e.isLooking}},[e.playerNum==0?t("div",{staticClass:"deal-content"},[t("h1",{staticClass:"deal-title"},[e._v(e._s(e.$t("這個連結打不開")))]),e._v(" "),t("div",[e._v(e._s(e.$t("連結可能不完整，請重新掃描主持人的 QR code。")))])]):e.step=="join"?t("form",{staticClass:"deal-content",on:{submit:function(n){return n.preventDefault(),e.submit.apply(null,arguments)}}},[t("h1",{staticClass:"deal-title"},[e._v(e._s(e.$t("房號")))]),e._v(" "),t("button",{staticClass:"deal-pin-input",attrs:{type:"button","aria-label":e.$t("房號 {pin}，點一下可以修改",{pin:e.pin})},on:{click:function(n){return e.openPad("")}}},e._l(4,function(n){return t("span",{key:n},[e._v(e._s(e.pin[n-1]))])}),0),e._v(" "),t("div",{staticClass:"deal-note"},[e._v(e._s(e.$t("輸入錯了？點上面的數字可以修改")))]),e._v(" "),t("h2",{staticClass:"deal-title center seat"},[e._v(e._s(e.$t("你坐幾號？")))]),e._v(" "),e.viewed>0?t("div",{staticClass:"deal-small center"},[e._v(e._s(e.$t("你已經看過 {n} 號的牌，這一場不能再換號碼。",{n:e.viewed})))]):t("div",{staticClass:"deal-small center"},[e._v(e._s(e.$t("（請務必與左右玩家核對，再次確認清楚自己的號碼）")))]),e._v(" "),t("div",{ref:"table",staticClass:"deal-table seats",class:{hint:e.isHinting}},[t("div",{staticClass:"deal-table-center",attrs:{role:"status"}},[e.isHinting?t("strong",[e._v(e._s(e.$t(`請先選
你的座位號碼`)))]):[t("b",[e._v(e._s(e.number||e.$t("？")))]),e._v(e._s(e.$t("號玩家")))]],2),e._v(" "),e._l(e.playerNum,function(n){return t("button",{key:n,class:{taken:e.isTaken(n)},style:e.seatStyle(n),attrs:{type:"button","aria-label":e.seatLabel(n,[e.isTaken(n)&&e.$t("已經有人坐")]),"aria-pressed":String(n==e.number),disabled:e.viewed>0&&n!=e.viewed},on:{click:function(t){return e.pick(n)}}},[e._v(`
\t\t\t\t`+e._s(n)+`
\t\t\t`)])})],2),e._v(" "),e.taken.length>0&&e.viewed==0?t("div",{staticClass:"deal-legend"},[t("span",[t("i",{staticClass:"seated"}),e._v(e._s(e.$t("可以選")))]),t("span",[t("i",{staticClass:"taken"}),e._v(e._s(e.$t("已經有人坐")))])]):e._e(),e._v(" "),t("div",{ref:"actions",staticClass:"deal-actions join"},[e.room.hasRecords&&e.viewed==0?t("label",{staticClass:"deal-name-input",class:{filled:e.name!=""}},[t("span",[e._v(e._s(e.$t("你的暱稱")))]),e._v(" "),t("input",{directives:[{name:"model",rawName:"v-model",value:e.name,expression:"name"}],attrs:{type:"text",placeholder:e.$t("不填也可以"),autocomplete:"off",enterkeyhint:"done"},domProps:{value:e.name},on:{keydown:function(n){return!n.type.indexOf("key")&&e._k(n.keyCode,"enter",13,n.key,"Enter")?null:e.finishName.apply(null,arguments)},input:function(n){n.target.composing||(e.name=n.target.value)}}}),e._v(" "),e.name!=""?t("small",[e._v(e._s(e.nameLength)+" / "+e._s(e.maxName))]):e._e()]):e._e(),e._v(" "),t("button",{staticClass:"deal-btn",attrs:{type:"submit",disabled:!e.pin||e.isBusy}},[e._v(`
\t\t\t\t`+e._s(e.isBusy?e.$t("入座中…"):e.$t("入座"))+`
\t\t\t`)])])]):t("div",{staticClass:"deal-content look"},[t("div",{staticClass:"deal-note center"},[e._v(`
\t\t\t`+e._s(e.isLooking?e.$t("本場房號 {pin}・{n} 號玩家",{pin:e.pin,n:e.number}):e.$t("本場房號 {pin}",{pin:e.pin}))+`
\t\t`)]),e._v(" "),t("div",{staticClass:"deal-card-area"},[t("div",{staticClass:"deal-card"},[e.isLooking?t("div",{staticClass:"deal-card-face",attrs:{"aria-live":"polite"}},[t("h1",[e._v(e._s(e.$t(e.role.text)))]),e._v(" "),t("div",[e._v(e._s(e.campOf(e.role.id).name))]),e._v(" "),t("div",[e._v(e._s(e.firstLine(e.role.id)))])]):e._e(),e._v(" "),t("div",{staticClass:"deal-card-back"},[t("svg",{staticClass:"deal-moon",attrs:{"aria-hidden":"true",viewBox:"0 0 132 132"}},[t("path",{attrs:{fill:"#f4d77a",d:"M66 0A66 66 0 1 0 122.600 100A58 58 0 1 1 66 0Z"}})]),e._v(" "),e.isLooking?e._e():t("div",{staticClass:"deal-card-number"},[t("b",[e._v(e._s(e.number))]),e._v(e._s(e.$t("你是 {n} 號玩家",{n:e.number})))])])])]),e._v(" "),t("div",{staticClass:"deal-actions still"},[t("button",{staticClass:"deal-link",attrs:{type:"button"},on:{click:function(n){e.isShowIntro=!0}}},[e._v(e._s(e.$t("查看所有角色介紹")))]),e._v(" "),t("div",{staticClass:"deal-note center"},[e._v(e._s(e.hint))]),e._v(" "),t("button",{staticClass:"deal-btn hold",attrs:{type:"button"},on:{pointerdown:function(n){return n.preventDefault(),e.hold.apply(null,arguments)},keydown:[function(n){return!n.type.indexOf("key")&&e._k(n.keyCode,"space",32,n.key,[" ","Spacebar"])?null:(n.preventDefault(),e.hold.apply(null,arguments))},function(n){return!n.type.indexOf("key")&&e._k(n.keyCode,"enter",13,n.key,"Enter")?null:(n.preventDefault(),e.hold.apply(null,arguments))}],keyup:e.release,blur:e.release,contextmenu:function(e){e.preventDefault()}}},[e._v(`
\t\t\t\t`+e._s(e.$t("按住看牌"))+`
\t\t\t`)]),e._v(" "),t("div",{staticClass:"deal-pair"},[e.viewed==0?t("button",{staticClass:"deal-btn secondary",attrs:{type:"button"},on:{click:function(n){e.step="join"}}},[e._v(e._s(e.$t("選錯號碼，返回")))]):e._e(),e._v(" "),e.viewed>0?t("button",{staticClass:"deal-btn secondary",attrs:{type:"button"},on:{click:e.openVote}},[e._v(e._s(e.$t("投票・筆記區")))]):e._e()])])]),e._v(" "),e.step=="join"?t("page-menu"):e._e(),e._v(" "),e.isShowIntro?t("role-intro",{attrs:{"game-roles":e.gameRoles,"start-with-all":""},on:{close:function(n){e.isShowIntro=!1}}}):e._e(),e._v(" "),e.isVoting?t("player-vote",{attrs:{code:e.code,room:e.room,pin:e.pin,number:e.number},on:{fail:e.failVote,close:e.closeVote}}):e._e(),e._v(" "),e.isPadOpen&&e.playerNum>0?t("pin-pad",{ref:"pad",attrs:{title:e.padTitle,problem:e.padProblem!="","can-cancel":e.pin!="","is-covered":e.problem!=""},on:{done:e.checkPin,cancel:e.closePad}},[e._v(`
\t\t`+e._s(e.padText)+`
\t`)]):e._e(),e._v(" "),e.problem=="back"?t("confirm-dialog",{attrs:{title:e.$t("還是這一場嗎？"),text:e.$t("看一下主持人的房號一不一樣"),"ok-text":e.$t("正確，繼續"),"cancel-text":e.$t("不是這一場")},on:{ok:e.comeBack,cancel:function(n){e.problem="rescan"}}},[t("div",{staticClass:"deal-same-game"},[t("div",[t("span",[e._v(e._s(e.$t("本場房號")))]),t("b",[e._v(e._s(e.pin))])]),e._v(" "),t("div",[t("span",[e._v(e._s(e.$t("你是")))]),t("b",[t("small",[e._v(e._s(e.$t("#號碼前面")))]),e._v(e._s(e.number)),t("small",[e._v(e._s(e.$t(" 號#號碼後面")))])])])])]):e.problem?t("confirm-dialog",{key:e.problem,attrs:{title:e.notice.title,text:e.notice.text,"ok-text":e.notice.ok},on:{ok:e.closeNotice}}):e._e()],1)},Vu,!1,null,null,null).exports;Za.use(V);let vc=new V({routes:[{path:"/",component:Nl},{path:"/host",component:Hu},{path:"/join/:code",component:hc},{path:"*",redirect:{path:"/",query:{}}}]});function gc(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(e){t(e);return}s.done?n(l):Promise.resolve(l).then(r,a)}var mc={"zh-Hant":A(),"zh-Hans":f(),en:l(),ja:u(),ko:c(),th:d()};function xc(){return bc.apply(this,arguments)}function bc(){return(bc=function(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(e){gc(i,r,a,o,s,"next",e)}function s(e){gc(i,r,a,o,s,"throw",e)}o(void 0)})}}(regeneratorRuntime.mark(function e(){var n;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:e.prev=0,n=new FontFace("WKAP Title",`url(${mc[ls()]})`,{weight:"900",display:"swap"}),document.fonts.add(n),e.next=5;return n.load();case 5:e.next=9;break;case 7:e.prev=7,e.t0=e.catch(0);case 9:case"end":return e.stop()}},e,null,[[0,7]])}))).apply(this,arguments)}function Cc(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(e){t(e);return}s.done?n(l):Promise.resolve(l).then(r,a)}function yc(){return Bc.apply(this,arguments)}function Bc(){return(Bc=function(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(e){Cc(i,r,a,o,s,"next",e)}function s(e){Cc(i,r,a,o,s,"throw",e)}o(void 0)})}}(regeneratorRuntime.mark(function e(){var t,r;return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:if(navigator.serviceWorker){e.next=2;break}return e.abrupt("return");case 2:e.prev=2,e.next=5;return navigator.serviceWorker.register("sw.js");case 5:e.next=7;return navigator.serviceWorker.ready;case 7:t=e.sent.active,r=performance.getEntriesByType("resource").map(function(e){return e.name}).filter(function(e){return e.startsWith(window.location.origin)&&/\.(js|woff2)$/.test(e)}),t.postMessage(Array.from(new Set(r))),e.next=15;break;case 13:e.prev=13,e.t0=e.catch(2);case 15:case"end":return e.stop()}},e,null,[[2,13]])}))).apply(this,arguments)}function wc(e,n,t,r,a,i,o){try{var s=e[i](o),l=s.value}catch(e){t(e);return}s.done?n(l):Promise.resolve(l).then(r,a)}Object.defineProperties(Za.prototype,{_:{value:Q.A},$t:{value:Y}});function Ic(){return(Ic=function(e){return function(){var n=this,t=arguments;return new Promise(function(r,a){var i=e.apply(n,t);function o(e){wc(i,r,a,o,s,"next",e)}function s(e){wc(i,r,a,o,s,"throw",e)}o(void 0)})}}(regeneratorRuntime.mark(function e(){return regeneratorRuntime.wrap(function(e){for(;;)switch(e.prev=e.next){case 0:e.next=2;return os();case 2:document.documentElement.lang=ls(),document.title=Y("狼人殺")+" "+Y("輔助程式"),new Za({el:"#app",render:function(e){return e(oi)},router:vc}),e.next=7;return xc();case 7:yc();case 8:case"end":return e.stop()}},e)}))).apply(this,arguments)}!function(){return Ic.apply(this,arguments)}()})()})();