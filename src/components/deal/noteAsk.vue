<template>
	<!-- 只使用筆記：上次有記過就先問要不要接著記，不然只問人數 -->
	<div class="deal-mask">
		<div v-if="isContinuing" class="deal-dialog" role="dialog" aria-modal="true" :aria-label="$t('接著上次的筆記嗎？')">
			<h2><center-text :text="$t('接著上次的筆記嗎？')"></center-text></h2>
			<div class="deal-small">{{ summary }}</div>
			<button type="button" class="deal-btn" @click="$emit('continue')">{{ $t("接著記") }}</button>
			<button type="button" class="deal-btn dark" @click="isContinuing = false">
				{{ $t("開新的筆記") }}<small>{{ $t("上次的會清掉") }}</small>
			</button>
			<button type="button" class="deal-link" @click="$emit('cancel')">{{ $t("取消") }}</button>
		</div>
		<div v-else class="deal-dialog" role="dialog" aria-modal="true" :aria-label="$t('幾個人玩？')">
			<h2><center-text :text="$t('幾個人玩？')"></center-text></h2>
			<div class="deal-ask-num">
				<button type="button" :aria-label="$t('減少人數')" :disabled="num <= min" @click="num--">−</button>
				<b aria-live="polite">{{ num }}</b>
				<button type="button" :aria-label="$t('增加人數')" :disabled="num >= max" @click="num++">+</button>
			</div>
			<button type="button" class="deal-btn" @click="$emit('start', num)">{{ $t("開始筆記") }}</button>
			<button type="button" class="deal-btn dark" @click="$emit('cancel')">{{ $t("取消") }}</button>
		</div>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import {t} from "@/assets/js/i18n.js";
import {lastRound, roundName} from "@/assets/js/voting.js";
import centerText from "@/components/deal/centerText.vue";

export default {
	components: {centerText},
	emits: ["continue", "start", "cancel"],
	props: {
		// 上次的筆記 {playerNum, rounds}，沒有就是 null
		last: {type: Object, default: null},
		// 首頁上選的人數
		playerNum: {type: Number, required: true},
		min: {type: Number, required: true},
		max: {type: Number, required: true},
	},
	data: function() {
		return {isContinuing: this.last != null, num: this.playerNum};
	},
	computed: {
		summary: function() {
			var round = lastRound(_.keys(this.last.rounds));
			return round
				? t("{n} 人・記到{day}", {n: this.last.playerNum, day: roundName(round)})
				: t("{n} 人", {n: this.last.playerNum});
		},
	},
};
</script>
