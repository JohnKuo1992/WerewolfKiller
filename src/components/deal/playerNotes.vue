<template>
	<div class="deal-overlay">
		<div class="deal-content">
			<top-bar title="筆記" @back="close"></top-bar>
			<div class="deal-seats-head">
				<b>投票紀錄</b>
				<div v-if="state && state.sheriff" class="deal-legend"><span><i class="sheriff"></i>警長</span></div>
			</div>
			<div v-if="error" class="deal-warn" role="status">
				連不上網路，可能不是最新的
				<button type="button" class="deal-link" @click="start">再試一次</button>
			</div>
			<template v-if="state">
				<div v-if="isCounting" class="deal-note" role="status">有一輪正在投票，主持人公布後會出現在這裡。</div>
				<div v-else-if="rounds.length == 0" class="deal-note">還沒有紀錄。主持人公布投票結果後，會自動出現在這裡。</div>
				<vote-result
					v-for="round in rounds"
					:key="round.id"
					:title="roundName(round.id)"
					:round="round"
					:sheriff="round.sheriff"
				></vote-result>
			</template>
			<div v-else-if="!error" class="deal-note center" role="status">讀取中…</div>
		</div>
	</div>
</template>

<script>
import overlay from "@/assets/js/overlay.js";
import topBar from "@/components/deal/topBar.vue";
import voteResult from "@/components/deal/voteResult.vue";
import {closedRounds, roundName} from "@/assets/js/voting.js";

const REFRESH_MS = 5000;
const IDLE_MS = 10 * 60 * 1000;

export default {
	components: {topBar, voteResult},
	mixins: [overlay],
	props: {
		room: {type: Object, required: true},
		pin: {type: String, required: true},
		number: {type: Number, required: true},
	},
	data: function() {
		return {state: null, error: false};
	},
	computed: {
		rounds: function() {
			return closedRounds(this.state);
		},
		isCounting: function() {
			return _.some(this.state.rounds, (round) => !round.closed && round.count > 0);
		},
	},
	created: function() {
		this.start();
		document.addEventListener("visibilitychange", this.start);
	},
	beforeDestroy: function() {
		this.isLeft = true;
		clearTimeout(this.timer);
		document.removeEventListener("visibilitychange", this.start);
	},
	methods: {
		roundName: roundName,
		start: function() {
			this.startedAt = Date.now();
			this.load();
		},
		// 打開時讀一次；正在投票時才持續更新，等主持人公布
		load: async function() {
			clearTimeout(this.timer);
			if (document.hidden) {
				return;
			}
			try {
				this.state = await this.room.votes(this.pin, this.number);
				this.error = false;
			} catch (e) {
				if (e.message != "offline") {
					this.$emit("fail", e);
					this.close();
					return;
				}
				this.error = true;
			}
			clearTimeout(this.timer);
			if (!this.isLeft && this.state && this.isCounting && Date.now() - this.startedAt < IDLE_MS) {
				this.timer = setTimeout(this.load, REFRESH_MS);
			}
		},
	},
};
</script>
