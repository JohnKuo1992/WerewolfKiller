<template>
	<div class="deal-overlay">
		<div class="deal-content waiting-page">
			<top-bar :title="name" @back="close"></top-bar>
			<div class="deal-waiting" :class="{ready: isReady}">
				<div class="deal-waiting-lock">
					<svg aria-hidden="true" width="16" height="14" viewBox="0 0 14 12">
						<path d="M1 6l4 4l8-9" fill="none" stroke="currentColor" stroke-width="2.6" />
					</svg>
					{{ $t("你已鎖定") }}
				</div>
				<!-- 平常藏起來，免得還沒喊 3、2、1 就被旁邊的人看到 -->
				<div class="deal-waiting-links">
					<button
						type="button"
						class="deal-link peek"
						:aria-label="isPeeking ? voteText : $t('按住看我投給誰')"
						@pointerdown.prevent="isPeeking = true"
						@keydown.space.prevent="isPeeking = true"
						@keydown.enter.prevent="isPeeking = true"
						@keyup="isPeeking = false"
						@blur="isPeeking = false"
						@contextmenu.prevent
					>
						{{ isPeeking ? voteText : $t("按住看我投給誰") }}
					</button>
					<button v-if="canChange" type="button" class="deal-link" @click="change">{{ $t("更改投票對象") }}</button>
				</div>
				<div class="deal-waiting-call">
					{{ isReady ? $t("仔細聽，主持人喊") : $t("等主持人喊") }}
					<b>321</b>
					<strong>{{ $t("請投票") }}</strong>
				</div>
				<ol>
					<li>{{ $t("點下面的「亮出號碼」") }}</li>
					<li>{{ $t("把手機轉過去給大家看") }}</li>
				</ol>
			</div>
			<!-- 亮完按「收起來」會連同這一頁一起關掉，直接回到投票頁。還沒全部鎖定也能按 -->
			<div class="deal-actions">
				<template v-if="hasRecords">
					<div class="deal-waiting-status" role="status">{{ countText }}</div>
					<div v-if="!round.unsent" class="deal-waiting-dots" :class="{many: playerNum > 12}" role="img" :aria-label="status">
						<span v-for="i in shownNumbers" :key="i" :class="dotClass(i)">{{ i }}</span>
					</div>
				</template>
				<button type="button" class="deal-btn show" :class="{'dark strong': !isReady}" @click="show">
					{{ $t("亮出號碼") }}
				</button>
			</div>
		</div>
		<vote-show v-if="isShowing" :number="number" :target="target" @done="finish" @close="isShowing = false"></vote-show>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import awake from "@/assets/js/awake.js";
import {t} from "@/assets/js/i18n.js";
import overlay from "@/assets/js/overlay.js";
import topBar from "@/components/deal/topBar.vue";
import voteShow from "@/components/deal/voteShow.vue";

export default {
	components: {topBar, voteShow},
	mixins: [overlay, awake],
	emits: ["shown", "change"],
	props: {
		name: {type: String, required: true},
		number: {type: Number, required: true},
		target: {type: Number, required: true},
		// 這一輪的狀況
		round: {type: Object, required: true},
		status: {type: String, required: true},
		isOffline: {type: Boolean, required: true},
		playerNum: {type: Number, required: true},
		// 沒人坐的號碼
		empty: {type: Array, required: true},
		// 還沒亮出號碼，可以回去重選
		canChange: {type: Boolean, required: true},
		// 沒有連線的發牌，不知道別人鎖定了沒
		hasRecords: {type: Boolean, required: true},
	},
	data: function() {
		return {isShowing: false, isPeeking: false};
	},
	computed: {
		voteText: function() {
			return this.target === 0 ? t("你棄票") : t("你投給 {n} 號", {n: this.target});
		},
		// 大家都鎖定，或是連不上、看不到別人的時候，就亮起來
		isReady: function() {
			return !this.hasRecords || (this.round.unsent ? this.isOffline : this.round.waiting.length == 0);
		},
		shownNumbers: function() {
			return _.difference(_.range(1, this.playerNum + 1), this.empty);
		},
		countText: function() {
			var waiting = this.round.waiting;
			if (this.round.unsent || waiting.length == 0) {
				return this.status;
			}
			var total = this.shownNumbers.length - (this.round.dead || []).length;
			return t("等待其他玩家鎖定投票...（{n} / {total}）", {n: total - waiting.length, total: total});
		},
	},
	created: function() {
		window.addEventListener("pointerup", this.cover);
		window.addEventListener("pointercancel", this.cover);
	},
	beforeUnmount: function() {
		window.removeEventListener("pointerup", this.cover);
		window.removeEventListener("pointercancel", this.cover);
	},
	methods: {
		cover: function() {
			this.isPeeking = false;
		},
		dotClass: function(i) {
			if (this.round.waiting.indexOf(i) >= 0) {
				return "waiting";
			}
			return (this.round.dead || []).indexOf(i) >= 0 ? "dead" : "";
		},
		finish: function() {
			this.close();
		},
		show: function() {
			this.$emit("shown");
			this.isShowing = true;
		},
		change: function() {
			this.$emit("change");
			this.close();
		},
	},
};
</script>
