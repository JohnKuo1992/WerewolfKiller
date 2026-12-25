// 把這一頁用到的檔案存起來，之後沒有網路也打得開（src/sw.js）
export async function saveForOffline() {
	if (!navigator.serviceWorker || !import.meta.env.PROD) {
		return;
	}
	try {
		await navigator.serviceWorker.register("sw.js");
		const {active} = await navigator.serviceWorker.ready;
		const files = performance
			.getEntriesByType("resource")
			.map((entry) => entry.name)
			.filter((url) => url.startsWith(window.location.origin) && /\.(js|css|woff2)$/.test(url));
		active.postMessage(Array.from(new Set(files)));
	} catch (e) {
		// 存不了也不影響使用
	}
}
