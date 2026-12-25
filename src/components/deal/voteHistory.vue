<template>
	<section class="deal-result deal-history">
		<div class="deal-result-head">
			<h2>{{ $t("投票歷程") }}</h2>
			<span class="deal-small">{{ isWide ? $t("左右滑看更多") : $t("號碼是他投給誰") }}</span>
		</div>
		<!-- 一排是一位玩家，一欄是一輪；左邊的號碼固定不動 -->
		<div ref="scroll" class="deal-history-scroll">
			<table :class="{wide: isWide, named: names}">
				<thead>
					<tr>
						<th :aria-label="$t('玩家')"></th>
						<th v-for="id in columns" :key="id" scope="col" :aria-label="roundName(id)">{{ shortName(id) }}</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="i in playerNum" :key="i" :class="{me: i == number}">
						<th scope="row" :aria-label="seatLabel(i, [i == number ? $t('你') : names && names[i - 1], i == state.sheriff && $t('警長')])">
							<span>{{ i }}<sheriff-star v-if="i == state.sheriff" corner></sheriff-star></span
							><small v-if="names">{{ i == number ? $t("你") : names[i - 1] }}</small>
						</th>
						<td v-for="id in columns" :key="id" :class="cell(id, i).type">{{ cell(id, i).text }}</td>
					</tr>
				</tbody>
			</table>
		</div>
	</section>
</template>

<script>
import sheriffStar from "@/components/deal/sheriffStar.vue";
import {t} from "@/assets/js/i18n.js";
import {findRound, isShown, listColumns, parseRound, roundName, seatLabel, tieName} from "@/assets/js/voting.js";

// 有暱稱時左邊那一欄多寬、每一輪最少要多寬
const NAME_WIDTH = 82;
const COLUMN_WIDTH = 45;

export default {
	components: {sheriffStar},
	props: {
		state: {type: Object, required: true},
		// 按過「讀取投票結果」的那幾輪
		opened: {type: Array, required: true},
		playerNum: {type: Number, required: true},
		number: {type: Number, required: true},
		// 有給就把暱稱寫在號碼旁邊
		names: {type: Array, default: null},
	},
	data: function() {
		return {width: 0};
	},
	computed: {
		columns: function() {
			return listColumns(this.state);
		},
		// 放不下就左右滑
		isWide: function() {
			return this.names ? NAME_WIDTH + this.columns.length * COLUMN_WIDTH > this.width : this.columns.length > 4;
		},
		shown: function() {
			return this.columns.filter((id) => isShown(this.state, this.opened, id));
		},
	},
	watch: {
		columns: function(now, before) {
			if (now.length != before.length) {
				this.showLatest();
			}
		},
	},
	mounted: function() {
		this.measure();
		this.showLatest();
		window.addEventListener("resize", this.measure);
	},
	unmounted: function() {
		window.removeEventListener("resize", this.measure);
	},
	methods: {
		roundName: roundName,
		measure: function() {
			this.width = this.$refs.scroll.clientWidth;
		},
		seatLabel: seatLabel,
		shortName: function(id) {
			return parseRound(id).times > 0 ? tieName(id) : roundName(id);
		},
		cell: function(id, i) {
			if (this.shown.indexOf(id) < 0) {
				return {type: "none", text: "–"};
			}
			var round = findRound(this.state, id);
			var vote = round.votes[i - 1];
			if (vote > 0) {
				return {type: "vote", text: vote};
			}
			if (vote === 0) {
				return {type: "", text: t("棄票")};
			}
			return (round.dead || []).indexOf(i) >= 0 ? {type: "dead", text: t("出局")} : {type: "none", text: "–"};
		},
		showLatest: function() {
			this.$nextTick(() => {
				this.$refs.scroll.scrollLeft = this.$refs.scroll.scrollWidth;
			});
		},
	},
};
</script>
