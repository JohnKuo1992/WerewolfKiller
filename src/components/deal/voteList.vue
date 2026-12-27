<template>
	<!-- 左邊是被投的人，右邊是投他的人；號碼底下是暱稱 -->
	<div class="deal-records" :class="{fit: fit}" :style="fit && {'--name': nameWidth + 'px'}">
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
import * as _ from "lodash-es";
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
		// 左邊那一欄照最長的暱稱決定寬度，不換行，每一排還是對齊
		fit: {type: Boolean, default: false},
	},
	computed: {
		nameWidth: function() {
			// 中日韓文字一個字 13px，英文數字大約 8.5px
			var widths = this.rows.map((row) =>
				_.sumBy(Array.from(this.nameOf(row.target)), (char) => (char.codePointAt(0) < 0x2e80 ? 8.5 : 13)),
			);
			return Math.max(52, Math.ceil(_.max(widths) || 0) + 2);
		},
	},
	methods: {
		nameOf: function(i) {
			return nameFor(this.names, i, this.number);
		},
	},
};
</script>
