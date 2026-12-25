<template>
	<div class="deal-overlay">
		<div class="deal-content vote">
			<top-bar title="投票" @back="close"></top-bar>
			<template v-if="state">
				<round-tabs :state="state" :round="round" :done="doneRounds" done-text="已公布" @choose="choose"></round-tabs>

				<template v-if="current.closed">
					<vote-result
						:title="name + '結果'"
						note="大家的筆記已更新"
						:round="current"
						:sheriff="current.sheriff"
					></vote-result>
					<div v-if="current.sheriff" class="deal-legend">
						<span><i class="sheriff"></i>警長（票數沒有另外加）</span>
					</div>
				</template>
				<template v-else>
					<div class="deal-seats-head">
						<b>已鎖定 {{ lockedCount }} / {{ playerNum - out.length }}</b>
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
				</template>
				<div v-if="error" class="deal-warn" role="status">{{ error }}</div>
				<div class="deal-sheriff-row">
					<svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><path :d="star" /></svg>
					<b v-if="state.sheriff"
						>警長 <span>{{ state.sheriff }} 號</span></b
					>
					<b v-else>還沒有警長</b>
					<button type="button" class="deal-link" @click="picking = 'change'">{{ state.sheriff ? "更換" : "選擇" }}</button>
				</div>

				<div v-if="current.closed" class="deal-actions">
					<button v-if="loser > 0" type="button" class="deal-btn" :disabled="isRecorded" @click="recordOut">
						{{ isRecorded ? `已記錄 ${loser} 號出局` : `記錄 ${loser} 號出局` }}
					</button>
					<div v-if="canRevote && tied.length > 0" class="deal-note center">
						重投時只能選平票的人，<br />大家的投票頁會自動換過去
					</div>
					<button
						v-if="canRevote"
						type="button"
						class="deal-btn"
						:class="{'dark strong': tied.length == 0}"
						:disabled="isBusy"
						@click="revote"
					>
						{{ tied.length > 0 ? `${numberList(tied)}平票，重投` : "重投一次" }}
					</button>
				</div>
				<div v-else class="deal-actions">
					<div class="deal-note center">喊完 3、2、1，大家亮出號碼後再公布</div>
					<button type="button" class="deal-btn" :disabled="current.count == 0 || isBusy" @click="publish">公布結果</button>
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
			v-if="picking != ''"
			:player-num="playerNum"
			:suggested="picking == 'new' ? winner : state.sheriff"
			:is-new="picking == 'new'"
			@save="setSheriff"
			@close="picking = ''"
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
import {currentRound, findRound, nextTry, numberList, parseRound, roundName, tiedOf, winnerOf, STAR} from "@/assets/js/voting.js";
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
			ballotText: {waiting: "還沒投", viewed: "已鎖定", dead: "出局"},
			state: null,
			round: "",
			error: "",
			unlocking: 0,
			// 選警長的視窗：new 剛選完、change 更換
			picking: "",
			isBusy: false,
			isPaused: false,
		};
	},
	computed: {
		name: function() {
			return roundName(this.round);
		},
		day: function() {
			return parseRound(this.round).day;
		},
		current: function() {
			return findRound(this.state, this.round);
		},
		// 選警長時還沒公布第一晚誰出局，所以大家都能投
		out: function() {
			return this.day == 0 ? [] : _.keys(this.game.deaths).map(Number);
		},
		lockedCount: function() {
			return _.difference(this.current.locked, this.out).length;
		},
		doneRounds: function() {
			return this.state.rounds.filter((round) => round.closed).map((round) => round.id);
		},
		winner: function() {
			return this.current.closed ? winnerOf(this.current) : 0;
		},
		tied: function() {
			return this.current.closed ? tiedOf(this.current) : [];
		},
		// 白天投票出局的人
		loser: function() {
			return this.day > 0 ? this.winner : 0;
		},
		isRecorded: function() {
			return _.has(this.game.deaths, this.loser);
		},
		canRevote: function() {
			var next = nextTry(this.round);
			return next != "" && !_.some(this.state.rounds, {id: next});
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
		numberList: numberList,
		choose: function(round) {
			// 自己選過以後，就不再跟著進度換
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
			return this.out.indexOf(i) >= 0 ? "dead" : "waiting";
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
			if (this.isLeft || this.error == GONE || (this.state && this.current.closed)) {
				return;
			}
			if (Date.now() - this.lastChange > IDLE_MS) {
				this.isPaused = true;
				return;
			}
			this.timer = setTimeout(this.load, REFRESH_MS);
		},
		// 送出並更新畫面；失敗就說明原因，回傳有沒有成功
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
					if (!this.isChosen) {
						this.round = currentRound(state);
					}
				}
				this.error = "";
				return true;
			} catch (e) {
				this.error = e.message == "gone" ? GONE : "連不上網路，請再試一次";
				return false;
			}
		},
		act: async function(action, data) {
			if (this.isBusy) {
				return false;
			}
			this.isBusy = true;
			this.isChosen = true;
			var isDone = await this.send(action, Object.assign({round: this.round}, data));
			this.isBusy = false;
			this.planNext();
			return isDone;
		},
		publish: async function() {
			if ((await this.act("publish", {out: this.out})) && this.day == 0 && this.tied.length == 0) {
				this.picking = "new";
			}
		},
		unlock: function() {
			var number = this.unlocking;
			this.unlocking = 0;
			this.act("unlock", {number: number});
		},
		revote: async function() {
			var next = nextTry(this.round);
			if (await this.act("revote")) {
				this.round = next;
				this.start();
			}
		},
		setSheriff: function(number) {
			this.act("sheriff", {number: number});
		},
		recordOut: function() {
			this.$emit("out", {number: this.loser, day: this.day, cause: "vote"});
		},
	},
};
</script>
