import _ from "lodash";
import {roleCard} from "@/assets/js/const.js";

/*
 * 主持人帶局用的資料：出局原因、讀稿。
 * roles 是每位玩家的角色（第 0 個是 1 號），deaths 是出局紀錄 {號碼: {day, cause}}。
 */

// needs 是這一場要有哪些角色才會出現（其中一個就好）；short 顯示在全部身份的小格子裡
const CAUSES = {
	wolves: {text: "狼人殺", short: "狼殺"},
	witch: {text: "女巫毒", short: "毒殺", needs: ["witch"]},
	vote: {text: "投票出局", short: "投票"},
	hunter: {text: "獵人開槍", short: "獵人", needs: ["hunter"]},
	werewolvesKing: {text: "狼王帶走", short: "狼王", needs: ["werewolvesKing"]},
	whiteWolfKing: {text: "白狼王帶走", short: "白狼王", needs: ["whiteWolfKing"]},
	wolfBeauty: {text: "狼美人帶走", short: "狼美人", needs: ["wolfBeauty"]},
	ghostRider: {text: "惡靈反傷", short: "反傷", needs: ["ghostRider"]},
	knight: {text: "騎士決鬥", short: "決鬥", needs: ["knight"]},
	explode: {text: "自爆", short: "自爆", needs: ["werewolves", "werewolvesKing", "whiteWolfKing"]},
	other: {text: "其他", short: "其他"},
};

export function listCauses(roles) {
	return _.keys(CAUSES)
		.filter((id) => !CAUSES[id].needs || _.intersection(CAUSES[id].needs, roles).length > 0)
		.map((id) => ({id: id, text: CAUSES[id].text}));
}

// 原因可以不選，沒選就是空字串
export function shortCause(id) {
	return CAUSES[id] ? CAUSES[id].short : "";
}

// ---- 讀稿 ----

const CHECK_NUMBER = {tip: "再次確認該角色號碼是否正確"};

function numbersOf(roles, isWanted) {
	return _.range(1, roles.length + 1).filter((number) => isWanted(roles[number - 1]));
}

// 晚上輪到某個角色。lines 夾在「請睜眼」和「請閉眼」中間
function wakeUp(game, name, isWanted, lines) {
	var all = numbersOf(game.roles, isWanted);
	if (all.length == 0) {
		return [];
	}
	// 第一晚還沒有人出局
	var numbers = all.map((number) => ({number: number, isOut: !game.isFirst && Boolean(game.deaths[number])}));
	var isOut = _.every(numbers, "isOut");
	return [
		{
			name: name,
			numbers: numbers,
			isOut: isOut,
			lines: _.concat(
				{say: `${name}請睜眼`},
				game.isFirst ? CHECK_NUMBER : [],
				// 已經出局就只要念，不用看提示
				isOut ? lines.filter((line) => line.say) : lines,
				{say: `${name}請閉眼`}
			),
		},
	];
}

function nightScript(roles, deaths, isFirst) {
	var game = {roles: roles, deaths: deaths, isFirst: isFirst};
	var wake = (id, lines) => wakeUp(game, roleCard[id].text, (role) => role == id, lines);
	// then 接在同一句後面，放不下時從這裡換行
	var meet =
		roles.indexOf("werewolvesKing") >= 0
			? {say: "請確認彼此身份，", then: "狼王請比出大拇指"}
			: {say: "請確認彼此身份"};
	return _.concat(
		{name: "開始", lines: [{say: "天黑請閉眼"}]},
		wake("magician", [{say: "請選擇你今夜要交換的對象"}]),
		wake("guard", [{say: "請選擇你今夜要守護的對象"}]),
		wakeUp(
			game,
			"狼人",
			(role) => roleCard[role].position == "wolves",
			_.concat(isFirst ? meet : [], {say: "狼人請殺人"})
		),
		wake("wolfBeauty", [{say: "請選擇你要誘惑的對象"}]),
		wake(
			"witch",
			_.concat(
				{say: "他死了，請問你要使用解藥嗎？"},
				{tip: isFirst ? "用手勢告知幾號出局" : "解藥用過就照念，不用告知幾號出局"},
				{say: "請問你要使用毒藥嗎？你要毒誰呢？"},
				isFirst ? [] : {tip: "同一晚不能同時用解藥和毒藥"}
			)
		),
		wake("seer", [{say: "請選擇你要查驗的對象"}, {tip: "用手勢告知身份，👍🏻是好人｜👎🏻是壞人"}]),
		// 只在第一晚睜眼，讓主持人核對號碼
		isFirst ? wake("hunter", []) : [],
		isFirst ? wake("knight", []) : []
	);
}

function dayScript(roles) {
	var shooters = ["hunter", "werewolvesKing"].filter((id) => roles.indexOf(id) >= 0).map((id) => roleCard[id].text);
	return _.concat(
		{name: "天亮", lines: [{say: "天亮請睜眼"}]},
		{
			name: "競選警長",
			hasVote: true,
			note: "有玩警長才念",
			lines: [
				{say: "現在開始競選警長，請有意願參選的玩家舉手"},
				{say: "請未參選警長的玩家準備投票"},
				{say: "3、2、1 請投票"},
			],
		},
		{
			name: "公布昨晚",
			lines: [
				{say: "昨晚是平安夜"},
				{tip: "有人出局就改念下面這句"},
				{say: "昨晚 ◯ 號玩家出局"},
				{say: "請發表遺言"},
				{tip: "第二天起改念「沒有遺言」"},
			],
		},
		shooters.length == 0
			? []
			: {
					name: "使用技能",
					note: shooters.join("、") + "出局才念",
					lines: _.concat(
						{say: "◯ 號玩家，請使用角色技能"},
						roles.indexOf("witch") >= 0 ? {tip: "被女巫毒死的不能用技能，不用念"} : []
					),
			  },
		{name: "發言", lines: [{say: "由 ◯ 號玩家開始發言"}]},
		{
			name: "投票",
			hasVote: true,
			lines: [{say: "現在準備投票"}, {say: "3、2、1 請投票"}, {say: "◯ 號玩家出局，請發表遺言"}],
		},
		{
			name: "平票",
			note: "平票才念",
			lines: [
				{say: "請平手玩家依序再次進行發言"},
				{say: "再次準備投票"},
				{say: "3、2、1 請投票"},
				{tip: "又平票就念下面這句"},
				{say: "再次平票，進入黑夜"},
			],
		}
	);
}

export function getScripts(roles, deaths) {
	return [
		{name: "第一晚", ending: "第一晚結束，換念「白天」", blocks: nightScript(roles, deaths, true)},
		{name: "之後的晚上", ending: "天亮後，換念「白天」", blocks: nightScript(roles, deaths, false)},
		{name: "白天", ending: "遊戲還沒結束，就換念「之後的晚上」", blocks: dayScript(roles)},
	];
}
