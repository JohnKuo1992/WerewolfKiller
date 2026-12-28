import fs from "node:fs";
import {runnerImport} from "vite";

/*
 * 打包時多做幾個獨立的網頁（src/pages/render.js），樣式和標題字型跟主程式共用。
 */
export default function staticPages() {
	let config;
	return {
		name: "static-pages",
		apply: "build",
		configResolved: (resolved) => {
			config = resolved;
		},
		generateBundle: async function(options, bundle) {
			const names = Object.keys(bundle);
			const find = (pattern) => {
				const name = names.find((file) => pattern.test(file));
				if (!name) {
					this.error("找不到 " + pattern);
				}
				return "/" + name;
			};
			// 廣告的程式碼跟首頁一樣
			const ads = fs.readFileSync(config.root + "/index.html", "utf8").match(/<meta name="google-adsense-account"[\s\S]*?<\/script>/)[0];
			const {module} = await runnerImport(config.root + "/src/pages/render.js", {
				configFile: false,
				logLevel: "warn",
				resolve: {alias: config.resolve.alias},
			});
			this.emitFile({type: "asset", fileName: "sitemap.xml", source: module.sitemap});
			const css = find(/^index\..*\.css$/);
			module.files.forEach(({language, fileName, source}) => {
				const font = find(new RegExp(`^${language}\\..*\\.woff2$`));
				this.emitFile({
					type: "asset",
					fileName,
					source: source.replace("%CSS%", css).replace("%FONT%", font).replace("%ADS%", () => ads),
				});
			});
		},
	};
}
