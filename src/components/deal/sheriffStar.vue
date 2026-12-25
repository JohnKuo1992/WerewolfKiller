<template>
	<!-- 警長：金色小圓圈裡一顆星。corner 是貼在號碼的右下角 -->
	<span class="deal-star" :class="{corner: corner}" aria-hidden="true">
		<svg viewBox="0 0 24 24"><path :d="star" fill="currentColor" /></svg>
	</span>
</template>

<script>
import {STAR} from "@/assets/js/voting.js";

export default {
	props: {
		corner: {type: Boolean, default: false},
	},
	data: function() {
		return {star: STAR};
	},
};
</script>
