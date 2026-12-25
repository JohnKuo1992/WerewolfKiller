/*
 * 標題字型只留用得到的字，每種語言一個檔案。改了標題或翻譯以後執行 npm run make-fonts。
 * 字型是 Google Fonts 的 Noto Serif（SIL Open Font License），下載時請它只給這些字。
 */
const fs = require("fs");
const path = require("path");
const {execFileSync} = require("child_process");
const SRC = path.join(__dirname, "..", "src");
const FONTS = {
	"zh-Hant": "Noto Serif TC",
	"zh-Hans": "Noto Serif SC",
	en: "Noto Serif TC",
	ja: "Noto Serif JP",
	ko: "Noto Serif KR",
	th: "Noto Serif Thai",
};
// 看起來像電腦上的 Chrome 才會拿到 woff2
const AGENT = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0.0.0 Safari/537.36";
const HAN_NUMBERS = "零一二三四五六七八九十";

const keys = JSON.parse(execFileSync("node", [path.join(__dirname, "check-lang.cjs"), "--keys"], {encoding: "utf8"}));

function listFiles(folder) {
	return fs.readdirSync(folder, {withFileTypes: true}).flatMap((item) => {
		const file = path.join(folder, item.name);
		return item.isDirectory() ? listFiles(file) : /\.(vue|js)$/.test(file) ? [file] : [];
	});
}

// 會用標題字型的行：標題、視窗的標題、角色和段落的名稱、第幾日
const TITLE_LINE = /<h[12]|title|name: |'text': |警長|平票|第\{|棄票？|投給 \{n\} 號？|號投給誰？|房號|試太多次了|現場玩家|線上會議玩家|出局/;
const lines = listFiles(SRC)
	.filter((file) => !/lang\//.test(file))
	.flatMap((file) => fs.readFileSync(file, "utf8").split("\n"))
	.filter((line) => TITLE_LINE.test(line));
const titles = keys.filter((key) => lines.some((line) => line.indexOf(key.replace(/\n/g, "\\n")) >= 0));

function download(url, options = []) {
	return execFileSync("curl", ["-sSfL", "-A", AGENT, ...options, url], {maxBuffer: 1e8});
}

for (const id of Object.keys(FONTS)) {
	const file = path.join(SRC, "assets/lang", id + ".json");
	const words = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : {};
	const ascii = Array.from({length: 95}, (_, i) => String.fromCharCode(32 + i)).join("");
	const text = titles.map((key) => (key in words ? words[key] : key.split("#")[0])).join("") + ascii + (/zh/.test(id) ? HAN_NUMBERS : "");
	const letters = Array.from(new Set(text.replace(/\s|\p{Extended_Pictographic}/gu, ""))).sort().join("");
	const css = download(
		`https://fonts.googleapis.com/css2?family=${encodeURIComponent(FONTS[id])}:wght@900&text=${encodeURIComponent(letters)}`
	).toString();
	const font = download(css.match(/url\((https:[^)]+)\) format\('woff2'\)/)[1]);
	fs.writeFileSync(path.join(SRC, "assets/fonts", id + ".woff2"), font);
	console.log(id, Array.from(letters).length + " 個字", Math.round(font.length / 1024) + " KB");
}
