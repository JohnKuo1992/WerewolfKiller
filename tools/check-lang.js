/*
 * 檢查翻譯：每一種語言有沒有缺少或多出來的字、{ } 有沒有對上、畫面上有沒有沒用 $t 的中文。
 * node tools/check-lang.js --keys 只列出所有要翻譯的字。
 */
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..", "src");
// 2020 年的筆記頁沒有翻譯
const SKIPPED = /components\/(note\.vue|(note|hostPage|hostSettingPage|common)\/)|assets\/js\/(i18n|lodash)\.js/;
const HAN = /[\u3000-\u303f\u4e00-\u9fff\uff00-\uffef]/;

function listFiles(folder) {
	return fs.readdirSync(folder, {withFileTypes: true}).flatMap((item) => {
		const file = path.join(folder, item.name);
		return item.isDirectory() ? listFiles(file) : /\.(vue|js)$/.test(file) && !SKIPPED.test(file) ? [file] : [];
	});
}

const keys = new Set(["第{han}日"]);
let problems = 0;

function report(...text) {
	problems++;
	console.log(...text);
}

for (const file of listFiles(ROOT)) {
	const code = fs
		.readFileSync(file, "utf8")
		.replace(/<!--[\s\S]*?-->/g, "")
		.replace(/\/\*[\s\S]*?\*\//g, "")
		.replace(/^(.*?)(^|\s)\/\/ .*$/gm, "$1");
	const rest = code
		.replace(/\bt\(\s*(["'])((?:(?!\1).)*)\1/g, (match, quote, text) => {
			keys.add(text.replace(/\\n/g, "\n"));
			return "";
		})
		.replace(/"([^"\n]*)"|'([^'\n]*)'/g, (match, a, b) => {
			const text = a || b || "";
			if (HAN.test(text)) {
				if (/^\s*[$\w].*\bt?\(|=>/.test(text)) {
					report("沒有用 $t：", path.basename(file), text);
				} else {
					// 先寫在資料裡，顯示時才翻譯的
					keys.add(text.replace(/^[>#*-] /, "").replace(/\\n/g, "\n"));
				}
			}
			return "";
		});
	rest.split("\n").filter((line) => HAN.test(line)).forEach((line) => report("沒有用 $t：", path.basename(file), line.trim()));
}
keys.delete("零一二三四五六七八九十");
keys.delete("十");

if (process.argv.indexOf("--keys") >= 0) {
	console.log(JSON.stringify(Array.from(keys), null, 1));
	process.exit();
}

const marks = (text) => (text.match(/\{(?!han)\w+\}/g) || []).sort().join();
for (const name of fs.readdirSync(path.join(ROOT, "assets/lang"))) {
	const words = JSON.parse(fs.readFileSync(path.join(ROOT, "assets/lang", name), "utf8"));
	keys.forEach((key) => {
		if (!(key in words)) {
			report(name, "缺少：", key);
		} else if (words[key].split("|").some((text, i, all) => marks(text) != marks(key) && !(i == 0 && all.length > 1)) && key != "第{han}日") {
			report(name, "{ } 不一樣：", key, "→", words[key]);
		}
	});
	Object.keys(words).filter((key) => !keys.has(key)).forEach((key) => report(name, "用不到：", key));
}
console.log(problems ? `${problems} 個問題` : `${keys.size} 句都翻譯了`);
process.exit(problems ? 1 : 0);
