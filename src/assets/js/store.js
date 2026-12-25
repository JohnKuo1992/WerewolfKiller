import * as _ from "lodash-es";

/*
 * 存在這支手機的資料，每一場一份，留最近十場。
 * 瀏覽器不給存的時候，只在這次開著頁面時有效。
 */
export function createStore(key) {
	let list = null;

	function load() {
		if (!list) {
			try {
				list = JSON.parse(localStorage.getItem(key)) || [];
			} catch (e) {
				list = [];
			}
		}
		return list;
	}

	return {
		all: load,
		get: (code) => _.find(load(), {code: code}),
		// data 是 null 就刪掉這一場的
		set: (code, data) => {
			list = _.takeRight(_.reject(load(), {code: code}), 9).concat(data ? Object.assign({code: code}, data) : []);
			try {
				localStorage.setItem(key, JSON.stringify(list));
			} catch (e) {
				// 同上
			}
		},
	};
}
