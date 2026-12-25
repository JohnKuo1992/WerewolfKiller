import _ from "lodash";

/*
 * 投票的共用邏輯。一輪的代號是「第幾天-第幾次平票」，第 0 天是選警長：
 * 0-0 警長、1-0 第一日、1-1 第一日平票、1-2 第一日平票 2。
 * closed 是大家都鎖定了，結果可以看；程式只負責記錄，不限制誰能投、投給誰。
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
	return (day == 0 ? "警長" : `第${chineseNumber(day)}日`) + (times > 0 ? `・${tieName(id)}` : "");
}

// 平票、平票 2、平票 3…
export function tieName(id) {
	const {times} = parseRound(id);
	return times > 1 ? `平票 ${times}` : "平票";
}

export function findRound(state, id) {
	return _.find(state && state.rounds, {id: id}) || {id: id, closed: false, count: 0, mine: null, waiting: [], locked: [], votes: []};
}

function sortRounds(rounds) {
	return _.sortBy(rounds, [(round) => parseRound(round.id).day, (round) => parseRound(round.id).times]);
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

// 打開投票時先看哪一輪：還有人沒鎖定的、剛剛平票的；都沒有就是下一天
export function currentRound(state) {
	const sorted = sortRounds(state.rounds);
	const open = _.findLast(sorted, (round) => !round.closed && round.count > 0);
	const last = _.findLast(sorted, "closed");
	if (open) {
		return open.id;
	}
	if (last && topOf(last).length > 1) {
		return last.id;
	}
	return last ? `${Math.min(30, parseRound(last.id).day + 1)}-0` : "0-0";
}

export function closedRounds(state) {
	return _.reverse(sortRounds(state.rounds.filter((round) => round.closed)));
}

// 投票結果，票多的在前面：[{target, voters}]；target 是 0 表示棄票、-1 表示沒投（全部鎖定後才列）
export function tally(round) {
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
		"target",
	]);
}

// 票數最高的號碼，平票就有好幾個
export function topOf(round) {
	const rows = tally(round).filter((row) => row.target > 0);
	return _.map(rows.filter((row) => row.voters.length == rows[0].voters.length), "target");
}

// 警長的星星圖案
export const STAR =
	"M12 1.500l3.200 6.900l7.500 .9l-5.500 5.100l1.500 7.400L12 18.100l-6.700 3.700l1.500 -7.400L1.300 9.300l7.500 -.9Z";
