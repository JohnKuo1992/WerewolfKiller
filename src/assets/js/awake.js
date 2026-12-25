/*
 * 打開期間讓螢幕保持亮著（等主持人喊 3、2、1、亮出號碼給大家看）。
 * 不支援的手機就照原本的時間變暗。
 */
export default {
	mounted: function() {
		this.keepAwake();
		document.addEventListener("visibilitychange", this.keepAwake);
	},
	beforeUnmount: function() {
		this.isAsleep = true;
		document.removeEventListener("visibilitychange", this.keepAwake);
		this.letSleep();
	},
	methods: {
		// 切到別的 App 時系統會自己放掉，回來要再要一次
		keepAwake: async function() {
			if (document.hidden || !navigator.wakeLock) {
				return;
			}
			try {
				this.letSleep();
				this.wakeLock = await navigator.wakeLock.request("screen");
				if (this.isAsleep) {
					this.letSleep();
				}
			} catch (e) {
				// 省電模式之類的，不影響使用
			}
		},
		letSleep: function() {
			if (this.wakeLock) {
				this.wakeLock.release().catch(() => {});
				this.wakeLock = null;
			}
		},
	},
};
