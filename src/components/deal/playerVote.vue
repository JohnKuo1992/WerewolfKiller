<template>
	<div class="deal-overlay">
		<div class="deal-content vote" :class="{'with-memo': isMemoOpen}">
			<div class="deal-vote-top">
				<top-bar :title="$t('投票')" @back="close"></top-bar>
				<round-tabs
					v-if="state"
					:state="state"
					:round="round"
					:done="lockedRounds"
					:done-text="$t('你已經投過')"
					@choose="tryChoose"
				></round-tabs>
			</div>
			<template v-if="state">
				<vote-waiting
					v-if="isFixed && !current.open"
					:count="current.count"
					:waiting="current.waiting"
					:names="names"
					:target="mine"
					:note="problem"
				></vote-waiting>
				<vote-result
					v-if="hasResult"
					:title="isTie ? $t('{name} 結果', {name: name}) : $t('{name}結果', {name: name})"
					:round="current"
					:sheriff="current.sheriff"
					:names="names"
					:number="number"
				></vote-result>
				<div v-if="hasResult && lateText" class="deal-small center" role="status">{{ lateText }}</div>
				<button v-if="isPaused" type="button" class="deal-link" @click="start">{{ $t("繼續更新") }}</button>
				<template v-if="isVoting">
					<!-- 自己固定在正下方，其他人順時針排，跟坐在桌邊看到的一樣 -->
					<div class="deal-table vote" :class="{named: hasNames, many: playerNum > 12}">
						<div class="deal-table-center" aria-live="polite">
							<span>{{ target === 0 ? $t("這一輪") : $t("投給") }}</span>
							<b>{{ target === null ? $t("？") : target === 0 ? $t("棄#中間的字") : target }}</b>
							<span v-if="target === 0">{{ $t("票#棄票的票") }}</span>
							<span v-else class="deal-table-name" :class="{long: nameOf(target).length > 4}">{{
								nameOf(target) && $t('（{text}）', {text: nameOf(target)})
							}}</span>
						</div>
						<button
							v-for="i in playerNum"
							:key="i"
							type="button"
							:style="seatStyle(i)"
							:class="{me: i == number}"
							:aria-label="seatLabel(i, [nameOf(i), i == number && $t('你'), i == state.sheriff && $t('警長')])"
							:aria-pressed="String(i === target)"
							@click="target = i"
						>
							{{ i }}<span v-if="i != number && nameOf(i)" class="deal-seat-name" aria-hidden="true">{{ nameOf(i) }}</span
							><sheriff-star v-if="i == state.sheriff" corner></sheriff-star>
						</button>
					</div>
					<div class="deal-vote-me" aria-hidden="true">{{ $t("你") }}</div>
					<div class="deal-pair choose">
						<button type="button" class="deal-btn dark strong" :aria-pressed="String(target === 0)" @click="target = 0">
							{{ $t("棄票") }}
						</button>
						<button type="button" class="deal-btn" :disabled="target === null" @click="asking = 'lock'">
							{{ $t("確定投票") }}
						</button>
					</div>
					<div v-if="state.sheriff" class="deal-legend">
						<span><sheriff-star></sheriff-star>{{ $t("警長") }}</span>
					</div>
				</template>
				<vote-history
					v-if="hasVotes"
					:state="state"
					:player-num="playerNum"
					:number="number"
					:names="hasNames ? names : null"
				></vote-history>
				<div class="deal-actions">
					<button type="button" class="deal-memo-bar closed" aria-expanded="false" @click="isMemoOpen = true">
						{{ $t("筆記區") }}
						<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12">
							<path d="M2 10l7 -7l7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
						</svg>
					</button>
				</div>
			</template>
			<div v-else class="deal-note center" role="status">{{ $t("讀取中…") }}</div>
		</div>

		<memo-sheet v-if="state && isMemoOpen" :code="code" @close="isMemoOpen = false"></memo-sheet>

		<confirm-dialog
			v-if="asking == 'lock'"
			:title="question"
			:subtitle="target > 0 && nameOf(target) ? $t('（{text}）', {text: nameOf(target)}) : ''"
			:text="$t('鎖定後無法修改\n所以請再次確認')"
			:ok-text="$t('不修改，確認鎖定')"
			:cancel-text="$t('更改投票對象')"
			@ok="lock"
			@cancel="asking = ''"
		>
			<b class="deal-lock-warn">{{ $t("投的回合和對象是否正確唷") }}</b>
		</confirm-dialog>
		<!-- 只是提醒，還是可以先投後面的 -->
		<confirm-dialog
			v-if="asking == 'early'"
			:title="$t('{name}還沒投完', {name: name})"
			:text="earlyText"
			:ok-text="$t('留在{name}', {name: name})"
			:second-text="$t('先投{name}', {name: roundName(wanted)})"
			@ok="asking = ''"
			@second="choose(wanted)"
		></confirm-dialog>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import {listText, t} from "@/assets/js/i18n.js";
import overlay from "@/assets/js/overlay.js";
import topBar from "@/components/deal/topBar.vue";
import memoSheet from "@/components/deal/memoSheet.vue";
import sheriffStar from "@/components/deal/sheriffStar.vue";
import roundTabs from "@/components/deal/roundTabs.vue";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import voteWaiting from "@/components/deal/voteWaiting.vue";
import voteResult from "@/components/deal/voteResult.vue";
import voteHistory from "@/components/deal/voteHistory.vue";
import {currentRound, findRound, parseRound, ringStyle, roundName, seatLabel, topOf} from "@/assets/js/voting.js";

const REFRESH_MS = 4000;
// 沒有人正在投票、也好一陣子沒變化時慢一點，省流量
const SLOW_MS = 15000;
const QUIET_MS = 2 * 60 * 1000;
// 這麼久都沒有變化就先停
const IDLE_MS = 10 * 60 * 1000;

export default {
	components: {topBar, memoSheet, sheriffStar, roundTabs, confirmDialog, voteWaiting, voteResult, voteHistory},
	mixins: [overlay],
	emits: ["fail"],
	props: {
		room: {type: Object, required: true},
		// 哪一場，筆記用
		code: {type: String, required: true},
		pin: {type: String, required: true},
		number: {type: Number, required: true},
	},
	data: function() {
		return {
			playerNum: this.room.playerNum,
			state: null,
			round: "",
			// null 還沒選、0 棄票
			target: null,
			// 跳出哪個視窗：lock 確認投票、early 前面還沒投完
			asking: "",
			// 前面還沒投完時，想去的那一輪
			wanted: "",
			isPaused: false,
			isMemoOpen: false,
		};
	},
	computed: {
		name: function() {
			return roundName(this.round);
		},
		current: function() {
			return findRound(this.state, this.round);
		},
		// 這一輪投的票，投了就定案
		mine: function() {
			return this.current.mine;
		},
		isFixed: function() {
			return this.mine !== null;
		},
		// 主持人完成這一輪之後才有
		hasResult: function() {
			return this.current.open && this.current.votes !== undefined;
		},
		// 還沒投就能投；主持人先完成了，也還可以補投
		isVoting: function() {
			return !this.isFixed && (!this.current.open || this.current.waiting.indexOf(this.number) >= 0);
		},
		waitingList: function() {
			return listText(this.current.waiting);
		},
		problem: function() {
			if (this.current.unsent) {
				return this.state.isOffline ? t("沒有訊號，先存在你的手機\n連上後會自動送出") : t("送出中…");
			}
			return this.state.isOffline ? t("連不上網路") : "";
		},
		// 主持人完成時還沒投的人
		lateText: function() {
			return this.problem || (this.current.waiting.length > 0 ? t("還沒投票：{list} 號", {list: this.waitingList}) : "");
		},
		isTie: function() {
			return parseRound(this.round).times > 0;
		},
		names: function() {
			return this.state.names || [];
		},
		hasNames: function() {
			return _.some(this.names);
		},
		hasVotes: function() {
			return _.some(this.state.rounds, "votes");
		},
		question: function() {
			return this.target === 0
				? t("{name}，棄票？", {name: this.name})
				: t("{name}，投給 {n} 號？", {name: this.name, n: this.target});
		},
		earlyText: function() {
			return (
				(this.mine === null ? t("你還沒投票") : t("{list} 號還沒投票", {list: this.waitingList})) +
				"\n" +
				t("確定要先投{name}嗎？", {name: roundName(this.wanted)})
			);
		},
		lockedRounds: function() {
			return this.state.rounds.filter((round) => round.mine !== null).map((round) => round.id);
		},
	},
	watch: {
		// 結果出來時從最上面看起，並記住看過了
		hasResult: function(isShown) {
			if (isShown) {
				this.$el.scrollTop = 0;
				this.markSeen();
			}
		},
		round: "markSeen",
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
		roundName: roundName,
		seatLabel: seatLabel,
		// 沒填暱稱就是空字串
		nameOf: function(i) {
			return this.names[i - 1] || "";
		},
		seatStyle: function(i) {
			return ringStyle(i, this.number, this.playerNum);
		},
		choose: function(round) {
			this.asking = "";
			this.round = round;
			this.target = this.mine;
		},
		// 這一天還沒投完就點後面的日子，先問一下
		tryChoose: function(round) {
			var day = parseRound(this.round).day;
			var target = findRound(this.state, round);
			var isDone = this.current.closed || this.current.open || (this.mine !== null && this.current.waiting.length == 0);
			// 沒有選警長，或點了平票但沒有人投，不用提醒
			var isSkipped = (day == 0 || this.isTie) && this.current.count == 0;
			if (parseRound(round).day > day && !isDone && !isSkipped && target.mine === null && !target.closed && !target.open) {
				this.wanted = round;
				this.asking = "early";
			} else {
				this.choose(round);
			}
		},
		start: function() {
			this.isPaused = false;
			this.lastChange = Date.now();
			this.load();
		},
		// 開著的時候持續更新，有人投了就會更新
		planNext: function() {
			clearTimeout(this.timer);
			if (this.isLeft || !this.state) {
				return;
			}
			if (Date.now() - this.lastChange > IDLE_MS) {
				this.isPaused = true;
				return;
			}
			// 結果平票時，主持人隨時可能加開
			var isBusy = _.some(this.state.rounds, (round) => !round.open || round.waiting.length > 0 || topOf(round).length > 1);
			var isQuiet = !isBusy && Date.now() - this.lastChange > QUIET_MS;
			this.timer = setTimeout(this.load, isQuiet ? SLOW_MS : REFRESH_MS);
		},
		setState: function(state) {
			if (!_.isEqual(state, this.state)) {
				this.lastChange = Date.now();
			}
			var before = this.state && _.map(this.state.rounds, "id");
			this.state = state;
			// 主持人加開平票了，大家一起換過去
			var added = state.rounds.filter((round) => parseRound(round.id).times > 0 && before && before.indexOf(round.id) < 0);
			if (added.length > 0) {
				this.choose(_.last(added).id);
			}
		},
		markSeen: function() {
			if (this.hasResult && this.room.opened.indexOf(this.round) < 0) {
				this.room.opened.push(this.round);
			}
		},
		load: async function() {
			clearTimeout(this.timer);
			if (document.hidden) {
				return;
			}
			var order = (this.order = (this.order || 0) + 1);
			try {
				var state = await this.room.votes(this.pin, this.number);
				// 等的時候剛好投票，或又重新讀了一次，就不用這份舊的
				if (order != this.order || this.isLeft) {
					return;
				}
				var isFirst = !this.state;
				this.setState(state);
				if (isFirst) {
					var unread = state.rounds.filter((round) => round.open && this.room.opened.indexOf(round.id) < 0);
					this.choose(currentRound(state, _.map(unread, "id")));
				} else if (this.mine !== null) {
					this.target = this.mine;
				}
			} catch (e) {
				if (order != this.order || this.isLeft) {
					return;
				}
				// 座位被釋放、這一場結束，交給玩家頁處理
				this.$emit("fail", e);
				this.close();
				return;
			}
			this.planNext();
		},
		lock: async function() {
			this.asking = "";
			this.order++;
			this.setState(await this.room.vote(this.pin, this.number, this.round, this.target));
			this.$el.scrollTop = 0;
			this.start();
		},
	},
};
</script>
