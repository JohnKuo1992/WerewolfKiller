/*
 * 玩法和角色介紹、隱私權說明：打包時做成獨立的網頁，不用執行程式就讀得到，搜尋引擎也看得懂。
 * 每種語言一頁，例如 /guide/ 是繁體中文、/en/guide/ 是英文。
 */
import * as _ from "lodash-es";
import {AD_CLIENT, GUIDE_SLOT} from "@/assets/js/ads.js";
import {EMAIL} from "@/assets/js/contact.js";
import {roleCard} from "@/assets/js/const.js";
import {getLanguage, LANGUAGES, pageUrl, siteName, t, useLanguage} from "@/assets/js/i18n.js";
import {campOf, listIntro} from "@/assets/js/roles.js";

const SITE = "https://werewolfcards.com";
// 改了隱私權說明的內容，日期也要改
const PRIVACY_DATE = "2026/12/30";
// 從首頁來的就回到剛剛的首頁，選好的人數和角色還在
const GO_BACK = "if(document.referrer==location.origin+'/'){history.back();return false}";

const text = (words) => _.escape(words).replace(/\n/g, "<br>");
const link = (url, words) => `<a href="${url}">${text(words)}</a>`;
const section = (title, ...parts) => `<section><h2>${text(title)}</h2>${parts.join("")}</section>`;
const lines = (...list) => list.map((words) => `<p>${text(words)}</p>`).join("");

const step = (title, note) => `<li><div><b>${text(title)}</b><p>${text(note)}</p></div></li>`;

function role(id) {
	const {short, name} = campOf(id);
	return `<article class="deal-intro">
<div class="deal-intro-head"><span class="deal-dot ${roleCard[id].position}">${text(short)}</span><h3>${text(t(roleCard[id].text))}</h3><span class="deal-small">${text(name)}</span></div>
<div class="deal-intro-text">${listIntro(id)
		.map((line) => `<div class="${line.type}">${text(line.text)}</div>`)
		.join("")}</div>
</article>`;
}

// 有連結的句子：{link} 換成連結
const withLink = (words, url, name) => `<p>${text(words).replace("{link}", link(url, name))}</p>`;

// 還沒有廣告單元就不留位置
const adBox = () =>
	GUIDE_SLOT &&
	`<aside class="deal-ad"><span>${text(t("廣告"))}</span>
<ins class="adsbygoogle" data-ad-client="${AD_CLIENT}" data-ad-slot="${GUIDE_SLOT}" data-ad-format="rectangle" data-full-width-responsive="false"></ins>
<script>(adsbygoogle=window.adsbygoogle||[]).push({})</script></aside>`;

const PAGES = {
	guide: () => ({
		title: t("玩法和角色介紹"),
		description: t("狼人殺怎麼玩、怎樣算贏，還有 12 個角色的技能說明。"),
		body: [
			section(t("狼人殺是什麼"), lines(t("一群人圍成一圈，每個人拿一張祕密身份。狼人晚上偷偷殺人，好人白天靠發言和投票找出狼人。"))),
			section(
				t("怎麼用這個網站"),
				"<ol>",
				step(t("主持人選人數和角色"), t("不知道選什麼，就用常用組合。")),
				step(t("玩家掃 QR code 看牌"), t("輸入房號、選自己的號碼，就能看到身份。")),
				step(t("主持人照著讀稿帶大家玩"), t("誰出局、哪一天出局，都可以記下來。")),
				step(t("白天投票"), t("現場玩可以自己記票，線上會議可以用手機投票。")),
				"</ol>"
			),
			section(t("怎樣算贏"), lines(t("好人：狼人全部出局。"), t("狼人：神職全部出局，或平民全部出局（屠邊）。"))),
			adBox(),
			section(t("角色介紹"), ..._.keys(roleCard).map(role)),
		].join("\n"),
	}),
	privacy: () => ({
		title: t("隱私權說明"),
		description: t("不用註冊，也不會問姓名、電話和信箱。"),
		body: [
			`<div class="deal-intro">${text(t("不用註冊，也不會問姓名、電話和信箱。"))}</div>`,
			section(
				t("玩遊戲的時候"),
				lines(
					t("房號、每個號碼的角色、投票，還有你自己填的暱稱，會暫時存在伺服器，這樣大家才能玩同一場。"),
					t("發牌後 24 小時會自動刪除。"),
					t("房號連續打錯很多次時，會短暫用網路位址（IP）擋一下，不會存下來。")
				)
			),
			section(t("只存在你手機裡的"), lines(t("記票、筆記、選的語言、玩過的幾場牌局。這些不會傳給我，清除瀏覽器資料就會不見。"))),
			section(t("流量統計"), lines(
					t("我用 Cloudflare 看每天大概有多少人來，不會知道你是誰。"),
					t("也會統計開了幾場、幾個人玩、用了哪些功能，還有語言、國家和從哪個網站來。不會記下暱稱、房號、身份、投給誰和筆記內容。")
				)),
			section(
				t("廣告和 Cookie"),
				lines(t("這個網站會放 Google 廣告。Google 和其他廣告廠商會使用 Cookie，依照你以前看過這個網站或其他網站的紀錄來顯示廣告。")),
				withLink(t("不想看個人化廣告，可以到 {link} 關掉。"), "https://adssettings.google.com", t("Google 廣告設定")),
				withLink(t("想知道更多：{link}"), "https://policies.google.com/technologies/partner-sites", t("Google 如何使用這些資料"))
			),
			section(t("聯絡我"), withLink(t("有問題歡迎寫信：{link}"), "mailto:" + EMAIL, EMAIL)),
			`<p class="deal-small">${text(t("更新日期：{date}", {date: PRIVACY_DATE}))}</p>`,
		].join("\n"),
	}),
};

function layout(name, {title, description, body}) {
	const others = LANGUAGES.map(({id}) => `<link rel="alternate" hreflang="${id}" href="${SITE}${pageUrl(name, id)}">`);
	return `<!DOCTYPE html>
<html lang="${getLanguage()}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${text(title)} - ${text(siteName())}</title>
<meta name="description" content="${_.escape(description)}">
<link rel="canonical" href="${SITE}${pageUrl(name)}">
${others.join("\n")}
<meta property="og:type" content="website">
<meta property="og:site_name" content="${_.escape(siteName())}">
<meta property="og:title" content="${_.escape(title)}">
<meta property="og:description" content="${_.escape(description)}">
<meta property="og:image" content="${SITE}/preview.png?v=2">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#3b0b0f">
<link rel="icon" href="/favicon.ico?v=2" sizes="48x48">
<link rel="icon" href="/favicon-192.png?v=2" type="image/png" sizes="192x192">
<link rel="icon" href="/favicon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png?v=2">
<link rel="manifest" href="/manifest.webmanifest">
<link rel="stylesheet" href="%CSS%">
<style>@font-face{font-family:"WKAP Title";font-weight:900;font-display:swap;src:url(%FONT%)}</style>
%ADS%
</head>
<body>
<div class="deal-page">
<main class="deal-content deal-read">
<div class="deal-bar"><a class="deal-back" href="/" onclick="${GO_BACK}" aria-label="${_.escape(t("返回"))}">‹</a><h1 class="deal-title">${text(title)}</h1></div>
${body}
</main>
</div>
</body>
</html>
`;
}

// 每一頁的語言、檔名和內容；%CSS%、%FONT%、%ADS% 由 tools/static-pages.js 填
export const files = [];
for (const {id} of LANGUAGES) {
	await useLanguage(id);
	for (const name of _.keys(PAGES)) {
		files.push({language: id, fileName: pageUrl(name).slice(1) + "index.html", source: layout(name, PAGES[name]())});
	}
}

// 給搜尋引擎的網頁清單：首頁，和每一頁的每種語言
const urls = ["/", ...files.map(({fileName}) => "/" + fileName.replace(/index\.html$/, ""))];
export const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `<url><loc>${SITE}${url}</loc></url>`).join("\n")}
</urlset>
`;
