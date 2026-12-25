<template>
	<section class="deal-result">
		<div class="deal-result-head">
			<h2>{{ title }}</h2>
			<button type="button" class="deal-switch" role="switch" :aria-checked="String(!isImage)" :aria-label="$t('用文字顯示')" @click="toggle">
				<span :class="{on: isImage}">{{ $t("圖像") }}</span><i :class="{right: !isImage}"></i><span :class="{on: !isImage}">{{ $t("文字") }}</span>
			</button>
		</div>
		<vote-graph v-if="isImage" :key="round.id" :round="round" :sheriff="sheriff" :number="number"></vote-graph>
		<!-- 左邊是被投的人，右邊是投他的人 -->
		<template v-else>
			<div v-for="row in rows" :key="row.target" class="deal-result-row">
				<div>
					<div v-if="row.target > 0" class="deal-result-target">
						{{ $t("#號碼前面") }}
						<b :class="{sheriff: row.target == sheriff}"
							>{{ row.target }}<sheriff-star v-if="row.target == sheriff" corner></sheriff-star
						></b>
						{{ $t("號#號碼後面") }}
					</div>
					<div v-else class="deal-result-target none">{{ row.target == 0 ? $t("棄票") : $t("沒投") }}</div>
					<div class="deal-small">{{ row.target > 0 ? $t("{n} 票", {n: row.voters.length}) : $t("{n} 人", {n: row.voters.length}) }}</div>
				</div>
				<ul>
					<li v-for="voter in row.voters" :key="voter" :aria-label="voter == sheriff ? $t('{n}，警長', {n: voter}) : null">
						{{ voter }}<sheriff-star v-if="voter == sheriff" corner></sheriff-star>
					</li>
				</ul>
			</div>
		</template>
	</section>
</template>

<script>
import sheriffStar from "@/components/deal/sheriffStar.vue";
import voteGraph from "@/components/deal/voteGraph.vue";
import {getResultView, saveResultView} from "@/assets/js/room.js";
import {tally} from "@/assets/js/voting.js";

export default {
	components: {sheriffStar, voteGraph},
	props: {
		title: {type: String, required: true},
		round: {type: Object, required: true},
		// 這一輪當時的警長，0 表示沒有
		sheriff: {type: Number, required: true},
		// 自己的號碼，0 是主持人
		number: {type: Number, default: 0},
	},
	data: function() {
		// 這支手機會記住上次看圖像還是文字
		return {isImage: getResultView() != "text"};
	},
	computed: {
		rows: function() {
			return tally(this.round, this.sheriff);
		},
	},
	methods: {
		toggle: function() {
			this.isImage = !this.isImage;
			saveResultView(this.isImage ? "image" : "text");
		},
	},
};
</script>
