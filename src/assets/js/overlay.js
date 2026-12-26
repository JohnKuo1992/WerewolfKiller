/*
 * 蓋在頁面上的畫面（角色介紹、關於作者、常用組合）。
 * 打開時多加一筆瀏覽紀錄，這樣手機的「上一頁」會先關掉它，而不是離開整個頁面。
 */
const opened = [];
// 這次「上一頁」要關掉幾層
let steps = 1;

window.addEventListener("popstate", () => {
	opened.splice(-steps).reverse().forEach((overlay) => overlay.$emit("close"));
	steps = 1;
});

export default {
	emits: ["close"],
	mounted: function() {
		opened.push(this);
		window.history.pushState(window.history.state, "", window.location.href);
	},
	beforeUnmount: function() {
		const index = opened.indexOf(this);
		if (index >= 0) {
			opened.splice(index, 1);
		}
	},
	methods: {
		close: function() {
			const index = opened.indexOf(this);
			// 連點兩下時只退一次
			if (index >= 0 && !this.isClosing) {
				this.isClosing = true;
				// 疊在它上面的也一起關
				steps = opened.length - index;
				window.history.go(-steps);
			}
		},
	},
};
