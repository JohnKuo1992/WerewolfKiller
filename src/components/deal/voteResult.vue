<template>
	<section class="deal-result">
		<div class="deal-result-head">
			<h2>{{ title }}</h2>
			<button type="button" class="deal-switch" role="switch" :aria-checked="String(!isImage)" aria-label="用文字顯示" @click="toggle">
				<span :class="{on: isImage}">圖像</span><i :class="{right: !isImage}"></i><span :class="{on: !isImage}">文字</span>
			</button>
		</div>
		<vote-graph v-if="isImage" :key="round.id" :round="round" :sheriff="sheriff" :number="number"></vote-graph>
		<!-- 左邊是被投的人，右邊是投他的人 -->
		<template v-else>
			<div v-for="row in rows" :key="row.target" class="deal-result-row">
				<div>
					<div v-if="row.target > 0" class="deal-result-target">
						<b :class="{sheriff: row.target == sheriff}"
							>{{ row.target }}<sheriff-star v-if="row.target == sheriff" corner></sheriff-star
						></b>
						號
					</div>
					<div v-else class="deal-result-target none">{{ row.target == 0 ? "棄票" : "沒投" }}</div>
					<div class="deal-small">{{ row.voters.length }} {{ row.target > 0 ? "票" : "人" }}</div>
				</div>
				<ul>
					<li v-for="voter in row.voters" :key="voter" :aria-label="voter == sheriff ? `${voter}，警長` : null">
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
