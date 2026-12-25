<template>
	<!-- 先看圖，下面接誰投給誰的清單 -->
	<section class="deal-result">
		<div class="deal-result-head">
			<h2>{{ title }}</h2>
		</div>
		<vote-graph :key="round.id" :round="round" :sheriff="sheriff" :number="number" :names="names"></vote-graph>
		<vote-list :rows="rows" :names="names" :number="number" :sheriff="sheriff"></vote-list>
	</section>
</template>

<script>
import voteGraph from "@/components/deal/voteGraph.vue";
import voteList from "@/components/deal/voteList.vue";
import {tally} from "@/assets/js/voting.js";

export default {
	components: {voteGraph, voteList},
	props: {
		title: {type: String, required: true},
		round: {type: Object, required: true},
		// 這一輪當時的警長，0 表示沒有
		sheriff: {type: Number, required: true},
		names: {type: Array, required: true},
		// 自己的號碼，0 是主持人
		number: {type: Number, default: 0},
	},
	computed: {
		rows: function() {
			return tally(this.round, this.sheriff);
		},
	},
};
</script>
