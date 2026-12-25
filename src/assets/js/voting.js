import _ from "lodash";

/*
 * 投票的共用邏輯。一輪的代號是「第幾天-第幾次重投」，第 0 天是選警長：
 * 0-0 警長、1-0 第一日、1-1 第一日重投。
 * state 是伺服器給的 {rounds: [{id, closed, count, ...}], sheriff}。
 */

const DIGITS = "零一二三四五六七八九十";

export function parseRound(id) {
	const parts = id.split("-").map(Number);
	return {day: parts[0], times: parts[1]};
}

// 最多重投 9 次
export function nextTry(id) {
	const {day, times} = parseRound(id);
	return times < 9 ? `${day}-${times + 1}` : "";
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
	return (day == 0 ? "警長" : `第${chineseNumber(day)}日`) + (times > 0 ? "重投" : "") + (times > 1 ? times : "");
}

export function findRound(state, id) {
	return _.find(state && state.rounds, {id: id}) || {id: id, closed: false, count: 0, mine: null, locked: []};
}

function sortRounds(rounds) {
	return _.sortBy(rounds, [(round) => parseRound(round.id).day, (round) => parseRound(round.id).times]);
}

// 上方可以選的每一輪：至少到第三日，之後跟著進度往後加
export function listRounds(state) {
	const days = _.map(state.rounds, (round) => parseRound(round.id).day);
	const lastDay = Math.min(30, Math.max(3, (_.max(days) || 0) + 1));
	const first = _.times(lastDay + 1, (day) => ({id: `${day}-0`}));
	return _.map(sortRounds(_.uniqBy(state.rounds.concat(first), "id")), "id");
}

// 現在該投哪一輪：有人開始投、還沒公布的最後一輪；都公布了就是下一天
export function currentRound(state) {
	const sorted = sortRounds(state.rounds);
	const open = _.findLast(sorted, (round) => !round.closed && round.count > 0);
	const last = _.last(sorted.filter((round) => round.closed));
	const retry = last && _.find(sorted, {id: nextTry(last.id), closed: false});
	if (open) {
		return open.id;
	}
	if (retry) {
		return retry.id;
	}
	return last ? `${Math.min(30, parseRound(last.id).day + 1)}-0` : "0-0";
}

export function closedRounds(state) {
	return _.reverse(sortRounds(state.rounds.filter((round) => round.closed)));
}

// 公布後的結果，票多的在前面：[{target, voters}]；target 是 0 表示棄票、-1 表示沒投
export function tally(round) {
	const voters = {};
	round.votes.forEach((vote, index) => {
		const number = index + 1;
		const target = vote === null ? -1 : vote;
		if (target >= 0 || round.out.indexOf(number) < 0) {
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

// 票數最高的號碼；平票或沒人得票就回傳 0
export function winnerOf(round) {
	const rows = tally(round).filter((row) => row.target > 0);
	if (rows.length == 0 || (rows[1] && rows[1].voters.length == rows[0].voters.length)) {
		return 0;
	}
	return rows[0].target;
}

// 票數一樣高的那幾個號碼；沒有平票就是空的
export function tiedOf(round) {
	const rows = tally(round).filter((row) => row.target > 0);
	const top = rows.filter((row) => row.voters.length == rows[0].voters.length);
	return top.length > 1 ? _.map(top, "target") : [];
}

// 重投時只能選上一次平票的人；空的表示誰都可以選
export function candidatesOf(state, id) {
	const {day, times} = parseRound(id);
	const last = times > 0 && _.find(state.rounds, {id: `${day}-${times - 1}`, closed: true});
	return last ? tiedOf(last) : [];
}

export function numberList(numbers) {
	return numbers.map((number) => number + " 號").join("、");
}

// 警長的星星圖案
export const STAR =
	"M12 1.500l3.200 6.900l7.500 .9l-5.500 5.100l1.500 7.400L12 18.100l-6.700 3.700l1.500 -7.400L1.300 9.300l7.500 -.9Z";
