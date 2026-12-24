/*
 * 蓋在頁面上的整頁畫面（角色介紹、自己挑角色）。
 * 打開時多加一筆瀏覽紀錄，這樣手機的「上一頁」會先關掉它，而不是離開整個頁面。
 */
const opened = [];

window.addEventListener("popstate", () => {
	const top = opened.pop();
	if (top) {
		top.$emit("close");
	}
});

export default {
	mounted: function() {
		opened.push(this);
		window.history.pushState(window.history.state, "", window.location.href);
	},
	beforeDestroy: function() {
		const index = opened.indexOf(this);
		if (index >= 0) {
			opened.splice(index, 1);
		}
	},
	methods: {
		close: function() {
			// 連點兩下時只退一次
			if (!this.isClosing) {
				this.isClosing = true;
				window.history.back();
			}
		},
	},
};
