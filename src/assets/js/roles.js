import * as _ from "lodash-es";
import {listText, t} from "@/assets/js/i18n.js";
import {roleCard, roleIntroduction} from "@/assets/js/const.js";

const CAMPS = {
	wolves: {short: "狼#一個字", name: "狼人陣營"},
	priesthood: {short: "神#一個字", name: "好人陣營・神職"},
	villagers: {short: "民#一個字", name: "好人陣營・平民"},
};

export function campOf(roleID) {
	const camp = CAMPS[roleCard[roleID].position];
	return {short: t(camp.short), name: t(camp.name)};
}

// 各陣營人數
export function countCamps(countOfRole) {
	const count = {wolves: 0, priesthood: 0, villagers: 0};
	_.forEach(countOfRole, (num, roleID) => {
		count[roleCard[roleID].position] += num;
	});
	return count;
}

// 例如「狼王、狼人 ×3」
export function listRoles(countOfRole, position) {
	const ids = _.keys(roleCard).filter((id) => roleCard[id].position == position && countOfRole[id] > 0);
	return listText(ids.map((id) => t(roleCard[id].text) + (countOfRole[id] > 1 ? " ×" + countOfRole[id] : "")));
}

const LINE_TYPES = {">": "main", "-": "detail", "#": "head", "*": "example"};

// 角色介紹，一行一句；行首的符號是種類
export function listIntro(roleID) {
	return roleIntroduction[roleID].map((line) => ({type: LINE_TYPES[line[0]], text: t(line.slice(2))}));
}

// 角色介紹的第一句，看牌時用
export function firstLine(roleID) {
	return listIntro(roleID)[0].text;
}
