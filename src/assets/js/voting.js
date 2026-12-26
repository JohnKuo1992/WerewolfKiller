import * as _ from "lodash-es";
import {t} from "@/assets/js/i18n.js";

/*
 * 投票的共用邏輯。一輪的代號是「第幾天-第幾次平票」，第 0 天是選警長：
 * 0-0 警長、1-0 第一日、1-1 第一日平票、1-2 第一日平票 2。
 * closed 是大家都投完了，open 是主持人完成了；玩家要等完成後才有 votes。
 * 程式只負責記錄，不限制誰能投、投給誰。
 * state 是伺服器給的 {rounds: [{id, closed, count, ...}], sheriff}。
 */

const DIGITS = "零一二三四五六七八九十";

export function parseRound(id) {
	const parts = id.split("-").map(Number);
	return {day: parts[0], times: parts[1]};
}

// 平票後的下一輪；伺服器最多記 99 次
export function nextTry(id) {
	const {day, times} = parseRound(id);
	return times < 99 ? `${day}-${times + 1}` : "";
}

function chineseNumber(n) {
	const tens = Math.floor(n / 10);
	if (n <= 10) {
		return DIGITS[n];
	}
	return (tens > 1 ? DIGITS[tens] : "") + "十" + (n % 10 ? DIGITS[n % 10] : "");
}

export function roundName(id) {
	const {day, times} = parseRound(id);
	const name = day == 0 ? t("警長") : t("第{han}日", {han: chineseNumber(day), n: day});
	return times > 0 ? `${name}・${tieName(id)}` : name;
}

// 平票、平票 2、平票 3…
export function tieName(id) {
	const {times} = parseRound(id);
	return times > 1 ? t("平票 {n}", {n: times}) : t("平票");
}

export function findRound(state, id) {
	return _.find(state && state.rounds, {id: id}) || {id: id, closed: false, open: false, count: 0, mine: null, waiting: [], locked: [], votes: []};
}

function sortRounds(rounds) {
	return _.sortBy(rounds, [(round) => parseRound(round.id).day, (round) => parseRound(round.id).times]);
}

// 這幾輪裡最後的一輪，沒有就是空字串
export function lastRound(ids) {
	return _.get(_.last(sortRounds(ids.map((id) => ({id: id})))), "id", "");
}

// 投票桌上第 i 號的位置：自己固定在正下方，其他人順時針排
export function ringStyle(i, me, total) {
	const angle = ((i - me) / total) * 2 * Math.PI;
	return {
		left: `calc(50% + (50% - var(--seat-size) / 2) * ${(-Math.sin(angle)).toFixed(4)})`,
		top: `calc(50% + (50% - var(--seat-size) / 2) * ${Math.cos(angle).toFixed(4)})`,
	};
}

// 每位被投的人一種顏色，前幾種差最多
export const COLORS = ["#f4d77a", "#ff9a76", "#c9b8ff", "#9fd4ea", "#9fdf9a", "#ff9fce", "#d8b08c", "#e8e8e8"];

/*
 * 從 a 指向 b 的箭頭，回傳線和箭頭尖端的 path。
 * from、to 是兩邊圓圈要讓開的距離，size 是箭頭 {length, width}。
 * side 是往旁邊讓開多少：兩個人互投時，兩條線才不會疊在一起
 */
export function drawArrow(a, b, {from, to, side, size}) {
	const distance = Math.hypot(b.x - a.x, b.y - a.y);
	const ux = (b.x - a.x) / distance;
	const uy = (b.y - a.y) / distance;
	const at = (point, forward, right) =>
		`${_.round(point.x + ux * forward - uy * right, 1)} ${_.round(point.y + uy * forward + ux * right, 1)}`;
	const neck = -to - size.length;
	return {
		path: `M${at(a, from, side)}L${at(b, neck, side)}`,
		head: `M${at(b, -to, side)}L${at(b, neck, side + size.width)}L${at(b, neck, side - size.width)}Z`,
	};
}

// 上方可以選的每一天：至少到第三日，之後跟著進度往後加。
// 每一天是一組代號；選到的那一天才列出平票。visited 是這支手機打開過的，current 是正在看的
export function listDays(state, visited, current) {
	const ids = _.map(state.rounds, "id").concat(visited, current);
	const lastDay = Math.min(30, Math.max(3, _.max(ids.map((id) => parseRound(id).day)) + 1));
	return _.times(lastDay + 1, (day) => {
		const times = ids.filter((id) => parseRound(id).day == day).map((id) => parseRound(id).times);
		const last = day == parseRound(current).day ? _.max(times) : 0;
		return _.times(last + 1, (n) => `${day}-${n}`);
	});
}

// 打開投票時先看哪一輪：最後有人投的那一輪；主持人完成了、也看過了，而且沒有平票，就是下一天。
// 主持人剛加開的平票，還沒人投也算。unread 是完成了但還沒看過的那幾輪
export function currentRound(state, unread) {
	const last = _.last(sortRounds(state.rounds.filter((round) => round.count > 0 || parseRound(round.id).times > 0)));
	if (!last) {
		return "0-0";
	}
	if (!last.open || _.includes(unread, last.id) || topOf(last).length > 1) {
		return last.id;
	}
	return `${Math.min(30, parseRound(last.id).day + 1)}-0`;
}

// 有人投票、主持人還沒完成的那一輪（最後有人投的）；沒有就是 null
export function roundInProgress(state) {
	const last = _.last(sortRounds(_.filter(state && state.rounds, (round) => round.count > 0)));
	return last && !last.open ? last : null;
}

// 投票結果，票多的在前面，同票時有 sheriff（警長）投的先：[{target, voters}]；target 是 0 表示棄票、-1 表示沒投（大家都投完才列）
export function tally(round, sheriff) {
	const voters = {};
	round.votes.forEach((vote, index) => {
		const number = index + 1;
		const target = vote === null ? -1 : vote;
		if (target >= 0 || (round.closed && round.out.indexOf(number) < 0)) {
			voters[target] = (voters[target] || []).concat(number);
		}
	});
	const rows = _.map(voters, (list, target) => ({target: Number(target), voters: list}));
	return _.sortBy(rows, [
		(row) => (row.target > 0 ? 0 : 1 - row.target),
		(row) => (row.target > 0 ? -row.voters.length : 0),
		(row) => (row.target > 0 && row.voters.indexOf(sheriff) >= 0 ? 0 : 1),
		"target",
	]);
}

// 這個人的暱稱；自己就寫「你」，沒填是空字串
export function nameFor(names, i, me) {
	return i == me ? t("你") : (names || [])[i - 1] || "";
}

// 票數最高的號碼，平票就有好幾個
export function topOf(round) {
	const rows = tally(round).filter((row) => row.target > 0);
	return _.map(rows.filter((row) => row.voters.length == rows[0].voters.length), "target");
}

// 給螢幕報讀用的號碼說明，例如「5 號，已投票，警長」；沒有的就略過
export function seatLabel(number, details) {
	return [t("{n} 號", {n: number})].concat(_.compact(details)).join(t("，"));
}

// 警長的星星圖案
export const STAR =
	"M12 1.500l3.200 6.900l7.500 .9l-5.500 5.100l1.500 7.400L12 18.100l-6.700 3.700l1.500 -7.400L1.300 9.300l7.500 -.9Z";

// 投票歷程的欄位：至少第一日到第三日，第三日投完再往後加；投過警長才有警長，平票接在那一天後面
export function listColumns(state) {
	const ids = _.map(state.rounds.filter((round) => round.count > 0), "id");
	const lastDay = Math.min(30, Math.max(3, (_.max(ids.map((id) => parseRound(id).day)) || 0) + 1));
	const days = _.range(1, lastDay + 1).map((day) => `${day}-0`);
	return _.map(sortRounds(_.union(days, ids).map((id) => ({id: id}))), "id");
}
