<template>
	<!-- 整個畫面都是亮的，坐對面也看得清楚；這裡不能出現身份 -->
	<div class="deal-overlay show">
		<div>{{ target === 0 ? $t("{n} 號#棄票", {n: number}) : $t("{n} 號投給", {n: number}) }}</div>
		<b :class="{small: target >= 10, word: target === 0}">{{ target === 0 ? $t("棄#很大的字") : target }}</b>
		<div class="deal-show-end">
			<div>{{ $t("請等待主持人喊 3、2、1 請投票\n將你的手機舉給大家看") }}</div>
			<button type="button" class="deal-btn" @click="$emit('done')">{{ $t("收起來") }}</button>
		</div>
	</div>
</template>

<script>
import awake from "@/assets/js/awake.js";
import overlay from "@/assets/js/overlay.js";

export default {
	mixins: [overlay, awake],
	emits: ["done"],
	props: {
		number: {type: Number, required: true},
		target: {type: Number, required: true},
	},
};
</script>
