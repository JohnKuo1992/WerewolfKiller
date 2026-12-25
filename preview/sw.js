/*
 * 打開過一次以後，沒有網路也打得開。
 * 頁面先問網路，3 秒沒回應或連不上就用存起來的；檔名有版本的檔案（js、css、字型）直接用存起來的。
 */
const CACHE = "wkap:" + self.registration.scope;
const HOME = self.registration.scope;
const WAIT_MS = 3000;

self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));

// 頁面打開後會說它用了哪些檔案：存起來，舊版的刪掉
self.addEventListener("message", (event) => {
	event.waitUntil(keep(event.data));
});

async function keep(files) {
	const cache = await caches.open(CACHE);
	const wanted = files.concat(HOME);
	await Promise.all(
		wanted.map(async (url) => {
			if (!(await cache.match(url))) {
				await cache.add(url);
			}
		})
	);
	for (const request of await cache.keys()) {
		if (wanted.indexOf(request.url) < 0) {
			await cache.delete(request);
		}
	}
}

async function openPage(request) {
	const cache = await caches.open(CACHE);
	const saved = await cache.match(HOME);
	const fresh = fetch(request).then((response) => {
		if (response.ok) {
			cache.put(HOME, response.clone());
		}
		return response;
	});
	if (!saved) {
		return fresh;
	}
	const late = new Promise((resolve) => setTimeout(resolve, WAIT_MS, saved));
	return Promise.race([fresh.catch(() => saved), late]);
}

async function openFile(request) {
	const cache = await caches.open(CACHE);
	return (await cache.match(request)) || fetch(request);
}

self.addEventListener("fetch", (event) => {
	const {request} = event;
	const url = new URL(request.url);
	if (request.method != "GET" || url.origin != self.location.origin || url.pathname.startsWith("/api/")) {
		return;
	}
	if (request.mode == "navigate") {
		// 只管自己這一頁，不管同網站的其他頁
		if (url.origin + url.pathname == HOME) {
			event.respondWith(openPage(request));
		}
	} else {
		event.respondWith(openFile(request));
	}
});
