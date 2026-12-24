import _ from "lodash";
import {roleCard, roleIntroduction} from "@/assets/js/const.js";

const CAMPS = {
	wolves: {short: "狼", name: "狼人陣營"},
	priesthood: {short: "神", name: "好人陣營・神職"},
	villagers: {short: "民", name: "好人陣營・平民"},
};

export function campOf(roleID) {
	return CAMPS[roleCard[roleID].position];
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
	return _.keys(roleCard)
		.filter((id) => roleCard[id].position == position && countOfRole[id] > 0)
		.map((id) => roleCard[id].text + (countOfRole[id] > 1 ? " ×" + countOfRole[id] : ""))
		.join("、");
}

// 角色介紹的第一句，看牌時用
export function firstLine(roleID) {
	return roleIntroduction[roleID]
		.split("<br>")[0]
		.replace(/<[^>]*>/g, "")
		.trim();
}
