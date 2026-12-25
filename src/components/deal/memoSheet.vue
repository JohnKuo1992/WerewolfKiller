<template>
	<!-- 從下面展開的筆記區，上半部還是看得到、點得到投票桌 -->
	<section class="deal-memo" :class="{typing: isTyping}" :style="place" :aria-label="$t('筆記區')">
		<button type="button" class="deal-memo-bar" aria-expanded="true" @click="close">
			{{ $t("筆記區") }}
			<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12">
				<path d="M2 2l7 7l7 -7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
			</svg>
		</button>
		<textarea
			ref="text"
			:value="text"
			:aria-label="$t('筆記內容')"
			:placeholder="$t('點這裡開始寫')"
			@input="save"
			@focus="measure"
			@blur="measure"
		></textarea>
		<!-- 打字時收起來，留位置給字 -->
		<div v-show="!isTyping"><slot></slot></div>
	</section>
</template>

<script>
import overlay from "@/assets/js/overlay.js";
import {getMemo, saveMemo} from "@/assets/js/room.js";

export default {
	mixins: [overlay],
	props: {
		// 哪一場，每一場各有一份
		code: {type: String, required: true},
	},
	data: function() {
		return {text: getMemo(this.code), isTyping: false, place: {}};
	},
	mounted: function() {
		// 鍵盤打開時，有些手機不會通知頁面變矮，要自己量
		this.view = window.visualViewport || window;
		this.view.addEventListener("resize", this.measure);
		this.view.addEventListener("scroll", this.measure);
		this.measure();
	},
	beforeDestroy: function() {
		this.view.removeEventListener("resize", this.measure);
		this.view.removeEventListener("scroll", this.measure);
	},
	methods: {
		save: function(event) {
			this.text = event.target.value;
			saveMemo(this.code, this.text);
		},
		measure: function() {
			var view = window.visualViewport;
			var height = view ? view.height : window.innerHeight;
			var isFocused = document.activeElement == this.$refs.text;
			if (!isFocused) {
				this.fullHeight = height;
			}
			this.isTyping = isFocused && height < this.fullHeight - 120;
			if (!this.isTyping) {
				this.place = {};
				return;
			}
			// 貼在鍵盤上面
			var bottom = this.$el.parentNode.getBoundingClientRect().bottom - (view ? view.offsetTop + height : height);
			this.place = {bottom: Math.max(0, bottom) + "px", height: Math.min(300, height - 20) + "px"};
		},
	},
};
</script>
