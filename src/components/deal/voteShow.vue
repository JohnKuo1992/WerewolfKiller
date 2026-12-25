<template>
	<!-- 整個畫面都是亮的，坐對面也看得清楚；這裡不能出現身份 -->
	<div class="deal-overlay show">
		<div>{{ number }} 號{{ target === 0 ? "" : "投給" }}</div>
		<b :class="{small: target >= 10, word: target === 0}">{{ target === 0 ? "棄" : target }}</b>
		<button type="button" class="deal-btn" @click="$emit('done')">收起來</button>
	</div>
</template>

<script>
import awake from "@/assets/js/awake.js";
import overlay from "@/assets/js/overlay.js";

export default {
	mixins: [overlay, awake],
	props: {
		number: {type: Number, required: true},
		target: {type: Number, required: true},
	},
};
</script>
