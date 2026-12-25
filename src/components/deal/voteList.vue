<template>
	<!-- 左邊是被投的人，右邊是投他的人；號碼底下是暱稱 -->
	<div class="deal-records">
		<div v-for="row in rows" :key="row.target" class="deal-record">
			<b v-if="row.target > 0" class="target"
				>{{ row.target }}<small>{{ nameOf(row.target) }}</small><sheriff-star v-if="row.target == sheriff" corner></sheriff-star
			></b>
			<b v-else class="target none">{{ row.target == 0 ? $t("棄票") : $t("沒投") }}</b>
			<span>{{ row.target >= 0 ? $t("{n} 票", {n: row.voters.length}) : $t("{n} 人", {n: row.voters.length}) }}</span>
			<div>
				<b v-for="i in row.voters" :key="i"
					>{{ i }}<small>{{ nameOf(i) }}</small><sheriff-star v-if="i == sheriff" corner></sheriff-star
				></b>
			</div>
		</div>
		<slot></slot>
	</div>
</template>

<script>
import sheriffStar from "@/components/deal/sheriffStar.vue";
import {nameFor} from "@/assets/js/voting.js";

export default {
	components: {sheriffStar},
	props: {
		// 見 voting.js 的 tally
		rows: {type: Array, required: true},
		names: {type: Array, required: true},
		// 自己的號碼，0 是主持人
		number: {type: Number, default: 0},
		sheriff: {type: Number, default: 0},
	},
	methods: {
		nameOf: function(i) {
			return nameFor(this.names, i, this.number);
		},
	},
};
</script>
