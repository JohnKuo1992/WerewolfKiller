/*
 * 廣告。玩家的頁面和第一場都沒有；沒有廣告、被擋掉或網路慢，就直接繼續。
 * 1. 網站通過 AdSense 審核後，建立一個廣告單元，把它的號碼（data-ad-slot）填在 GUIDE_SLOT，
 *    「玩法和角色介紹」中間就會有一格廣告。
 * 2. 另外申請的 H5 遊戲廣告（beta）通過後，把 BREAKS_ON 改成 true，
 *    第二場起按發牌會出現一次整頁廣告。
 */
export const AD_CLIENT = "ca-pub-5328572225364529";
export const GUIDE_SLOT = "";
const BREAKS_ON = false;

// 一天內發過牌才算第二場
const RECENT_MS = 24 * 60 * 60 * 1000;
// 這麼久還沒有消息就不等了
const WAIT_MS = 2000;

let isReady = false;

function push(options) {
	window.adsbygoogle = window.adsbygoogle || [];
	window.adsbygoogle.push(options);
}

// 先準備好，發牌時才不用等
export function prepareAds() {
	if (BREAKS_ON && !isReady) {
		isReady = true;
		push({preloadAdBreaks: "on", sound: "off"});
	}
}

export function isSecondGame(lastGame) {
	return Boolean(lastGame && lastGame.dealtAt > Date.now() - RECENT_MS);
}

// 廣告關掉或沒有廣告時完成，不會失敗
export function showAdBreak() {
	return new Promise((resolve) => {
		// loaded 是 Google 的程式載入後才有的
		if (!BREAKS_ON || !window.adsbygoogle || !window.adsbygoogle.loaded) {
			resolve();
			return;
		}
		const timer = setTimeout(resolve, WAIT_MS);
		try {
			push({
				type: "next",
				name: "deal-again",
				// 開始播了就等它關掉
				beforeAd: () => clearTimeout(timer),
				adBreakDone: () => resolve(),
			});
		} catch (e) {
			resolve();
		}
	});
}
