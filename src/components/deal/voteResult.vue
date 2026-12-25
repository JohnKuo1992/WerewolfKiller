<template>
	<section class="deal-result">
		<div class="deal-result-head">
			<h2>{{ title }}</h2>
			<div v-if="note" class="deal-small">{{ note }}</div>
		</div>
		<!-- 左邊是被投的人，右邊是投他的人 -->
		<div v-for="row in rows" :key="row.target" class="deal-result-row">
			<div>
				<div v-if="row.target > 0" class="deal-result-target">
					<b :class="{sheriff: row.target == sheriff}">{{ row.target }}</b> 號
				</div>
				<div v-else class="deal-result-target none">{{ row.target == 0 ? "棄票" : "沒投" }}</div>
				<div class="deal-small">{{ row.voters.length }} {{ row.target > 0 ? "票" : "人" }}</div>
			</div>
			<ul>
				<li v-for="number in row.voters" :key="number" :class="{sheriff: number == sheriff}">
					<svg v-if="number == sheriff" role="img" aria-label="警長" width="14" height="14" viewBox="0 0 24 24">
						<path :d="star" fill="currentColor" /></svg
					>{{ number }}
				</li>
			</ul>
		</div>
	</section>
</template>

<script>
import {tally, STAR} from "@/assets/js/voting.js";

export default {
	props: {
		title: {type: String, required: true},
		note: {type: String, default: ""},
		// 已經公布的一輪
		round: {type: Object, required: true},
		// 這一輪當時的警長，0 表示沒有
		sheriff: {type: Number, required: true},
	},
	data: function() {
		return {star: STAR};
	},
	computed: {
		rows: function() {
			return tally(this.round);
		},
	},
};
</script>
