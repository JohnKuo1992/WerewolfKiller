<template>
	<div class="deal-overlay">
		<div class="deal-content vote">
			<div class="deal-vote-top">
				<top-bar :title="$t('投票操作區')" @back="close"></top-bar>
				<round-tabs
					v-if="state"
					:state="state"
					:round="round"
					:done="doneRounds"
					:done-text="$t('已完成')"
					@choose="choose"
				></round-tabs>
			</div>
			<template v-if="state">
				<div class="deal-seats-head">
					<b>{{ $t("已投票 {n} / {total}", {n: current.locked.length, total: total}) }}</b>
					<button v-if="isPaused" type="button" class="deal-link" @click="start">{{ $t("繼續更新") }}</button>
					<span v-else class="deal-small">{{ $t("點號碼可以幫他解鎖") }}</span>
				</div>
				<div class="deal-ballots">
					<button
						v-for="i in playerNum"
						:key="i"
						type="button"
						:class="ballotClass(i)"
						:disabled="!isLocked(i)"
						:aria-label="seatLabel(i, [ballotText[ballotClass(i)], i == state.sheriff && $t('警長')])"
						@click="unlocking = i"
					>
						{{ i
						}}<svg v-if="isLocked(i)" aria-hidden="true" width="11" height="10" viewBox="0 0 14 12">
							<path d="M1 6l4 4l8-9" fill="none" stroke="currentColor" stroke-width="2.6" /></svg
						><sheriff-star v-if="i == state.sheriff" corner></sheriff-star>
					</button>
				</div>
				<div class="deal-legend">
					<span v-for="(text, key) in ballotText" :key="key"><i :class="key"></i>{{ text }}</span>
				</div>
				<div v-if="error" class="deal-warn" role="status">{{ error }}</div>
				<div class="deal-sheriff-row">
					<sheriff-star></sheriff-star>
					<b v-if="state.sheriff"
						>{{ $t("警長") }} <span>{{ $t("{n} 號", {n: state.sheriff}) }}</span></b
					>
					<b v-else>{{ $t("還沒有警長") }}</b>
					<button type="button" class="deal-link" @click="isPicking = true">{{ state.sheriff ? $t("更換") : $t("選擇") }}</button>
				</div>

				<!-- 有人投票，主持人就看得到；玩家要等完成 -->
				<vote-result
					v-if="current.count > 0"
					:title="current.closed || current.open ? $t('投票結果') : $t('目前結果')"
					:round="current"
					:sheriff="current.closed ? current.sheriff : state.sheriff"
					:names="state.names || []"
				></vote-result>
				<div v-else-if="isTie" class="deal-note center">
					<b>{{ $t("等待玩家投票") }}</b>
					<div class="deal-small">{{ $t("所有玩家的手機都換成平票投票了") }}</div>
				</div>
			</template>
			<template v-else>
				<div class="deal-note center" role="status">{{ error || $t("讀取中…") }}</div>
				<button v-if="error" type="button" class="deal-btn" @click="start">{{ $t("再試一次") }}</button>
			</template>
			<div class="deal-dock">
				<div v-if="isWaitingHost" class="deal-dock-top deal-small center">
					{{ waiting.length == 0 ? $t("大家都投票了，玩家現在還看不到結果") : $t("玩家現在還看不到結果") }}
				</div>
				<!-- 平票隨時可以加開；真的平票時亮起來 -->
				<div v-else-if="isOpen" class="deal-dock-top deal-tie" :class="{lit: isTied}">
					<button v-if="next" type="button" class="deal-btn dark strong" @click="openTie"><span>{{ $t("平票，再投一次") }}</span></button>
					<button v-if="winner > 0 && day == 0 && !state.sheriff" type="button" class="deal-btn dark strong" @click="setSheriff(winner)">
						{{ $t("{n} 號當警長", {n: winner}) }}
					</button>
					<button v-if="winner > 0 && day > 0" type="button" class="deal-btn dark strong" :disabled="isRecorded" @click="recordOut">
						{{ isRecorded ? $t("已記錄 {n} 號出局", {n: winner}) : $t("記錄 {n} 號出局", {n: winner}) }}
					</button>
				</div>
				<div class="deal-dock-bar">
					<button type="button" @click="close">
						<svg aria-hidden="true" width="9" height="16" viewBox="0 0 9 16"><path d="M7.5 2l-6 6l6 6" /></svg>
						<span>{{ $t("返回主持人介面") }}</span>
					</button>
					<div v-if="isOpen" class="done" role="status">
						<svg aria-hidden="true" width="16" height="14" viewBox="0 0 14 12"><path d="M1 6l4 4l8-9" /></svg>
						<span>{{ $t("此次投票已完成") }}<small>{{ $t("大家都看得到結果") }}</small></span>
					</div>
					<button v-else type="button" class="main" :disabled="!isWaitingHost" @click="tryOpen">
						<span>{{ $t("完成此次投票") }}</span>
					</button>
				</div>
			</div>
		</div>

		<confirm-dialog
			v-if="unlocking > 0"
			:title="$t('要幫 {n} 號解鎖嗎？', {n: unlocking})"
			:text="$t('按錯時使用。解鎖後，他可以重新投票。')"
			:ok-text="$t('解鎖 {n} 號', {n: unlocking})"
			:cancel-text="$t('取消')"
			@ok="unlock"
			@cancel="unlocking = 0"
		></confirm-dialog>
		<!-- 只提醒一次，不會擋 -->
		<confirm-dialog
			v-if="isAsking"
			:title="$t('還有玩家尚未投票')"
			:text="$t('（{list} 號）\n確定要完成此次投票嗎？', {list: listText(waiting)})"
			:ok-text="$t('再等一下')"
			:second-text="$t('完成投票')"
			@ok="isAsking = false"
			@second="open"
		></confirm-dialog>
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
import * as _ from "lodash-es";
import {listText, t} from "@/assets/js/i18n.js";
import overlay from "@/assets/js/overlay.js";
import topBar from "@/components/deal/topBar.vue";
import roundTabs from "@/components/deal/roundTabs.vue";
import voteResult from "@/components/deal/voteResult.vue";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import sheriffStar from "@/components/deal/sheriffStar.vue";
import sheriffPicker from "@/components/deal/sheriffPicker.vue";
import {currentRound, findRound, nextTry, parseRound, seatLabel, topOf} from "@/assets/js/voting.js";
import {hostVotes} from "@/assets/js/room.js";

const REFRESH_MS = 4000;
// 這麼久都沒人投票就先停
const IDLE_MS = 10 * 60 * 1000;

export default {
	components: {topBar, roundTabs, voteResult, confirmDialog, sheriffStar, sheriffPicker},
	mixins: [overlay],
	emits: ["out", "votes"],
	props: {
		game: {type: Object, required: true},
		playerNum: {type: Number, required: true},
	},
	data: function() {
		return {
			state: null,
			round: "",
			error: "",
			unlocking: 0,
			isPicking: false,
			// 還有人沒投就要完成，先問一下
			isAsking: false,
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
			return Object.assign({waiting: t("還沒投"), viewed: t("已投票"), dead: t("出局")}, this.hasEmpty ? {empty: t("沒人坐")} : {});
		},
		total: function() {
			return this.current.locked.length + this.waiting.length;
		},
		// 還沒有人投的那一輪，伺服器還沒有紀錄，就只扣掉出局的人
		waiting: function() {
			return this.current.count > 0 ? this.current.waiting : _.difference(_.range(1, this.playerNum + 1), this.out);
		},
		// 有人投了、還沒完成
		isWaitingHost: function() {
			return this.current.count > 0 && !this.current.open;
		},
		isOpen: function() {
			return this.current.count > 0 && this.current.open;
		},
		doneRounds: function() {
			return this.state.rounds.filter((round) => round.closed || round.open).map((round) => round.id);
		},
		isTie: function() {
			return parseRound(this.round).times > 0;
		},
		// 完成之後，票數最高的人；平票就有好幾個
		top: function() {
			return this.current.open ? topOf(this.current) : [];
		},
		winner: function() {
			return this.top.length == 1 ? this.top[0] : 0;
		},
		next: function() {
			return nextTry(this.round);
		},
		// 真的平票，而且還沒加開
		isTied: function() {
			return this.top.length > 1 && !_.some(this.state.rounds, {id: this.next});
		},
		isRecorded: function() {
			return _.has(this.game.deaths, this.winner);
		},
	},
	created: function() {
		this.start();
		document.addEventListener("visibilitychange", this.start);
	},
	beforeUnmount: function() {
		this.isLeft = true;
		clearTimeout(this.timer);
		document.removeEventListener("visibilitychange", this.start);
	},
	methods: {
		seatLabel: seatLabel,
		listText: listText,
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
			if (this.isLeft || this.isGone) {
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
					this.$emit("votes", state);
					// 自己選過，或正在看的這一輪有人投了，就不換
					if (!this.isChosen && this.current.count == 0) {
						this.round = currentRound(state);
					}
				}
				this.error = "";
			} catch (e) {
				this.isGone = e.message == "gone";
				this.error = this.isGone ? t("這一場已經過期，請重新發牌") : t("連不上網路，請再試一次");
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
		tryOpen: function() {
			if (this.waiting.length > 0) {
				this.isAsking = true;
			} else {
				this.open();
			}
		},
		open: function() {
			this.isAsking = false;
			this.act("open");
		},
		// 平票，加開一輪；玩家的手機會自己換過去
		openTie: async function() {
			var next = this.next;
			await this.act("tie", {round: next});
			if (_.some(this.state.rounds, {id: next})) {
				this.choose(next);
			}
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
