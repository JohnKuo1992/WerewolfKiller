<template>
	<div class="deal-overlay">
		<div class="deal-content vote">
			<top-bar title="投票" @back="close"></top-bar>
			<template v-if="state">
				<round-tabs :state="state" :round="round" :done="doneRounds" done-text="全部鎖定" @choose="choose"></round-tabs>

				<div class="deal-seats-head">
					<b>已鎖定 {{ current.locked.length }} / {{ total }}</b>
					<button v-if="isPaused" type="button" class="deal-link" @click="start">繼續更新</button>
					<span v-else class="deal-small">點號碼可以幫他解鎖</span>
				</div>
				<div class="deal-ballots">
					<button
						v-for="i in playerNum"
						:key="i"
						type="button"
						:class="ballotClass(i)"
						:disabled="!isLocked(i)"
						:aria-label="`${i} 號，${ballotText[ballotClass(i)]}${i == state.sheriff ? '，警長' : ''}`"
						@click="unlocking = i"
					>
						{{ i
						}}<svg v-if="isLocked(i)" aria-hidden="true" width="14" height="12" viewBox="0 0 14 12">
							<path d="M1 6l4 4l8-9" fill="none" stroke="currentColor" stroke-width="2.6" /></svg
						><span v-if="i == state.sheriff" class="deal-badge" aria-hidden="true">
							<svg width="16" height="16" viewBox="0 0 24 24"><path :d="star" fill="currentColor" /></svg>
						</span>
					</button>
				</div>
				<div class="deal-legend">
					<span v-for="(text, key) in ballotText" :key="key"><i :class="key"></i>{{ text }}</span>
				</div>
				<div v-if="error" class="deal-warn" role="status">{{ error }}</div>
				<div class="deal-sheriff-row">
					<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path :d="star" /></svg>
					<b v-if="state.sheriff"
						>警長 <span>{{ state.sheriff }} 號</span></b
					>
					<b v-else>還沒有警長</b>
					<button type="button" class="deal-link" @click="isPicking = true">{{ state.sheriff ? "更換" : "選擇" }}</button>
				</div>

				<!-- 有人鎖定就直接出現，不用公布 -->
				<vote-result
					v-if="current.count > 0"
					:title="current.closed ? '投票結果' : '目前結果'"
					:round="current"
					:sheriff="current.closed ? current.sheriff : state.sheriff"
				></vote-result>
				<div v-if="winner > 0 && (day > 0 || !state.sheriff)" class="deal-actions">
					<button v-if="day == 0" type="button" class="deal-btn dark strong" @click="setSheriff(winner)">
						{{ winner }} 號當警長
					</button>
					<button v-else type="button" class="deal-btn dark strong" :disabled="isRecorded" @click="recordOut">
						{{ isRecorded ? `已記錄 ${winner} 號出局` : `記錄 ${winner} 號出局` }}
					</button>
				</div>
			</template>
			<template v-else>
				<div class="deal-note center" role="status">{{ error || "讀取中…" }}</div>
				<button v-if="error" type="button" class="deal-btn" @click="start">再試一次</button>
			</template>
		</div>

		<confirm-dialog
			v-if="unlocking > 0"
			:title="`要幫 ${unlocking} 號解鎖嗎？`"
			:ok-text="`解鎖 ${unlocking} 號`"
			cancel-text="取消"
			@ok="unlock"
			@cancel="unlocking = 0"
		>
			按錯時使用。解鎖後，他可以重新投票。
		</confirm-dialog>
		<sheriff-picker
			v-if="isPicking"
			:player-num="playerNum"
			:suggested="state.sheriff || (day == 0 ? winner : 0)"
			:is-new="!state.sheriff"
			@save="setSheriff"
			@close="isPicking = false"
		></sheriff-picker>
	</div>
</template>

<script>
import overlay from "@/assets/js/overlay.js";
import topBar from "@/components/deal/topBar.vue";
import roundTabs from "@/components/deal/roundTabs.vue";
import voteResult from "@/components/deal/voteResult.vue";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import sheriffPicker from "@/components/deal/sheriffPicker.vue";
import {currentRound, findRound, parseRound, topOf, STAR} from "@/assets/js/voting.js";
import {hostVotes} from "@/assets/js/room.js";

const GONE = "這一場已經過期，請重新發牌";
const REFRESH_MS = 4000;
// 這麼久都沒人投票就先停
const IDLE_MS = 10 * 60 * 1000;

export default {
	components: {topBar, roundTabs, voteResult, confirmDialog, sheriffPicker},
	mixins: [overlay],
	props: {
		game: {type: Object, required: true},
		playerNum: {type: Number, required: true},
	},
	data: function() {
		return {
			star: STAR,
			state: null,
			round: "",
			error: "",
			unlocking: 0,
			isPicking: false,
			isBusy: false,
			isPaused: false,
		};
	},
	computed: {
		day: function() {
			return parseRound(this.round).day;
		},
		current: function() {
			return findRound(this.state, this.round);
		},
		// 選警長時還沒公布第一晚誰出局，所以大家都能投
		out: function() {
			return _.keys(_.pickBy(this.game.deaths, (death) => this.day > 0 && death.day <= this.day)).map(Number);
		},
		// 沒人坐的號碼不用等，有的時候才說明
		hasEmpty: function() {
			return _.some(_.range(1, this.playerNum + 1), (i) => this.ballotClass(i) == "empty");
		},
		ballotText: function() {
			return Object.assign({waiting: "還沒投", viewed: "已鎖定", dead: "出局"}, this.hasEmpty ? {empty: "沒人坐"} : {});
		},
		total: function() {
			return this.current.locked.length + this.waiting.length;
		},
		// 還沒有人投的那一輪，伺服器還沒有紀錄，就只扣掉出局的人
		waiting: function() {
			return this.current.count > 0 ? this.current.waiting : _.difference(_.range(1, this.playerNum + 1), this.out);
		},
		doneRounds: function() {
			return this.state.rounds.filter((round) => round.closed).map((round) => round.id);
		},
		// 大家都鎖定後，票數最高的人；平票就是 0
		winner: function() {
			var top = this.current.closed ? topOf(this.current) : [];
			return top.length == 1 ? top[0] : 0;
		},
		isRecorded: function() {
			return _.has(this.game.deaths, this.winner);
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
		choose: function(round) {
			this.isChosen = true;
			this.round = round;
			this.start();
		},
		isLocked: function(i) {
			return this.current.locked.indexOf(i) >= 0;
		},
		ballotClass: function(i) {
			if (this.isLocked(i)) {
				return "viewed";
			}
			if (this.out.indexOf(i) >= 0) {
				return "dead";
			}
			return this.waiting.indexOf(i) >= 0 ? "waiting" : "empty";
		},
		start: function() {
			this.isPaused = false;
			this.lastChange = Date.now();
			this.load();
		},
		load: async function() {
			clearTimeout(this.timer);
			if (document.hidden || this.isBusy) {
				return;
			}
			await this.send("ballots");
			this.planNext();
		},
		planNext: function() {
			clearTimeout(this.timer);
			if (this.isLeft || this.error == GONE) {
				return;
			}
			if (Date.now() - this.lastChange > IDLE_MS) {
				this.isPaused = true;
				return;
			}
			this.timer = setTimeout(this.load, REFRESH_MS);
		},
		// 送出並更新畫面；失敗就說明原因
		send: async function(action, data) {
			var order = (this.order = (this.order || 0) + 1);
			try {
				var state = await hostVotes(this.game, action, data);
				// 比較早送出、比較晚回來的，不能蓋掉新的
				if (order == this.order) {
					if (!_.isEqual(state, this.state)) {
						this.lastChange = Date.now();
					}
					this.state = state;
					// 自己選過，或正在看的這一輪有人投了，就不換
					if (!this.isChosen && this.current.count == 0) {
						this.round = currentRound(state);
					}
				}
				this.error = "";
			} catch (e) {
				this.error = e.message == "gone" ? GONE : "連不上網路，請再試一次";
			}
		},
		act: async function(action, data) {
			if (this.isBusy) {
				return;
			}
			this.isBusy = true;
			this.isChosen = true;
			await this.send(action, Object.assign({round: this.round}, data));
			this.isBusy = false;
			this.planNext();
		},
		unlock: function() {
			var number = this.unlocking;
			this.unlocking = 0;
			this.act("unlock", {number: number});
		},
		setSheriff: function(number) {
			this.act("sheriff", {number: number});
		},
		recordOut: function() {
			this.$emit("out", {number: this.winner, day: this.day, cause: "vote"});
		},
	},
};
</script>
