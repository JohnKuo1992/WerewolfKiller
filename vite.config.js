import {fileURLToPath} from "node:url";
import vue from "@vitejs/plugin-vue";
import {defineConfig} from "vite";

import staticPages from "./tools/static-pages.js";

/*
 * npm run dev 開發、npm run build 打包到 dist/。
 * public/ 裡的檔案（CNAME、離線用的 sw.js、logo 圖示）會原封不動放到網站最上層。
 */
export default defineConfig({
	// 用相對路徑，放在首頁或 /preview/ 都能用
	base: "./",
	plugins: [vue(), staticPages()],
	resolve: {
		alias: {"@": fileURLToPath(new URL("./src", import.meta.url))},
	},
	define: {
		// 首頁的「最近更新時間」，用台灣時間
		"import.meta.env.BUILD_DATE": JSON.stringify(
			new Intl.DateTimeFormat("en-CA", {timeZone: "Asia/Taipei"}).format(new Date()).replace(/-/g, "/")
		),
		// 座位登記伺服器的網址，例如 SEAT_SERVER=http://localhost:8799 npm run build；沒指定就用同一個網站
		"import.meta.env.SEAT_SERVER": JSON.stringify(process.env.SEAT_SERVER || ""),
	},
	build: {
		// 2020 年底以後的手機瀏覽器
		target: ["es2020", "chrome87", "safari14"],
		assetsDir: "",
		rolldownOptions: {
			output: {
				entryFileNames: "main.[hash].js",
				chunkFileNames: "[name].[hash].js",
				assetFileNames: "[name].[hash][extname]",
			},
		},
	},
});
