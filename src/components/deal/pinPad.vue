<template>
	<div class="deal-mask pad">
		<div ref="dialog" class="deal-pad" role="dialog" aria-modal="true" :aria-label="title" tabindex="-1">
			<h2>{{ title }}</h2>
			<div class="deal-pad-text" :class="{warn: problem}" role="status"><slot></slot></div>
			<div class="deal-pin-input" role="img" :aria-label="$t('已輸入 {n} 個數字', {n: typed.length})">
				<span v-for="i in 4" :key="i" :class="{next: i == typed.length + 1}">{{ typed[i - 1] }}</span>
			</div>
			<div class="deal-pad-keys">
				<button v-for="n in 9" :key="n" type="button" @click="press(n)">{{ n }}</button>
				<button v-if="canCancel" type="button" class="plain" @click="$emit('cancel')">{{ $t("取消") }}</button>
				<span v-else></span>
				<button type="button" @click="press(0)">0</button>
				<button type="button" class="plain" :aria-label="$t('刪除一個數字')" @click="erase">
					<svg aria-hidden="true" width="30" height="22" viewBox="0 0 30 22">
						<path
							d="M9 2h18v18H9L2 11z M14 7l8 8 M22 7l-8 8"
							fill="none"
							stroke="currentColor"
							stroke-width="2.4"
							stroke-linejoin="round"
							stroke-linecap="round"
						/>
					</svg>
				</button>
			</div>
		</div>
	</div>
</template>

<script>
/*
 * 輸入房號的小視窗。自己畫數字鍵，因為手機不允許網頁一打開就跳出鍵盤。
 * 按完第四個數字就送出 done，由外面檢查對不對；不對的話呼叫 clear 讓玩家重打。
 */
export default {
	emits: ["cancel", "done"],
	props: {
		title: {type: String, required: true},
		// 說明文字是不是在講錯誤，會用醒目的顏色
		problem: {type: Boolean, default: false},
		canCancel: {type: Boolean, default: false},
		// 上面還蓋著別的視窗時，不接收電腦鍵盤
		isCovered: {type: Boolean, default: false},
	},
	data: function() {
		return {typed: ""};
	},
	mounted: function() {
		this.$refs.dialog.focus();
		window.addEventListener("keydown", this.pressKey);
	},
	beforeUnmount: function() {
		window.removeEventListener("keydown", this.pressKey);
	},
	methods: {
		press: function(number) {
			if (this.typed.length == 4) {
				return;
			}
			this.typed += number;
			if (this.typed.length == 4) {
				this.$emit("done", this.typed);
			}
		},
		erase: function() {
			// 四個數字都打完就是正在檢查，等結果
			if (this.typed.length < 4) {
				this.typed = this.typed.slice(0, -1);
			}
		},
		clear: function() {
			this.typed = "";
		},
		// 在電腦上可以直接用鍵盤。看按鍵位置，開著中文輸入法也能打
		pressKey: function(event) {
			if (this.isCovered || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey || event.repeat) {
				return;
			}
			var digit = /^(?:Digit|Numpad)(\d)$/.exec(event.code) || /^(\d)$/.exec(event.key);
			if (digit) {
				event.preventDefault();
				this.press(digit[1]);
			} else if (event.key == "Backspace") {
				event.preventDefault();
				this.erase();
			} else if (event.key == "Escape" && this.canCancel) {
				this.$emit("cancel");
			}
		},
	},
};
</script>
