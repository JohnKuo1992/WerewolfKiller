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
						:disabled="isFixed"
						@click="target = i"
					>
						{{ i }}<span v-if="i != number && nameOf(i)" class="deal-seat-name" aria-hidden="true">{{ nameOf(i) }}</span
						><sheriff-star v-if="i == state.sheriff" corner></sheriff-star>
					</button>
				</div>
				<div class="deal-vote-me" aria-hidden="true">{{ $t("你") }}</div>
				<template v-if="!isFixed">
					<button
						type="button"
						class="deal-abstain"
						:aria-pressed="String(target === 0)"
						:disabled="isFixed"
						@click="target = 0"
					>
						{{ $t("棄票") }}
					</button>
					<div class="deal-legend">
						<span v-if="state.sheriff"><sheriff-star></sheriff-star>{{ $t("警長") }}</span><span><i class="viewed"></i>{{ $t("你選的") }}</span>
					</div>
				</template>
				<!-- 鎖定後就能等結果；出局的人不投，大家都鎖定後也看得到 -->
				<template v-if="room.hasRecords && (isFixed || current.closed)">
					<vote-result
						v-if="isOpened"
						:title="isTie ? $t('{name} 結果', {name: name}) : $t('{name}結果', {name: name})"
						:round="current"
						:sheriff="current.sheriff"
						:number="number"
					></vote-result>
					<div v-else class="deal-open-result">
						<button
							type="button"
							class="deal-btn"
							:disabled="!current.closed || canChange"
							@click="room.opened.push(round)"
						>
							{{ $t("讀取投票結果") }}
							<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12">
								<path d="M2 2l7 7l7 -7" fill="none" stroke="currentColor" stroke-width="2.6" />
							</svg>
						</button>
						<div role="status">
							<span>{{ current.closed && canChange ? $t("亮出號碼後就能看結果") : status }}</span>
							<button v-if="isPaused" type="button" class="deal-link" @click="start">{{ $t("繼續更新") }}</button>
						</div>
					</div>
				</template>
				<vote-history
					v-if="room.hasRecords"
					:state="state"
					:opened="room.opened"
					:player-num="playerNum"
					:number="number"
				></vote-history>
				<div class="deal-actions">
					<button type="button" class="deal-memo-bar closed" aria-expanded="false" @click="isMemoOpen = true">
						{{ $t("筆記區") }}
						<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12">
							<path d="M2 10l7 -7l7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
						</svg>
					</button>
					<div v-if="isFixed" class="deal-pair">
						<button v-if="canChange" type="button" class="deal-btn dark strong" @click="change">
							{{ $t("更改投票對象") }}
						</button>
						<button type="button" class="deal-btn" :class="{'dark strong': !canChange}" @click="show">
							{{ canChange ? $t("亮出號碼") : $t("再亮一次號碼") }}
						</button>
						<button v-if="next && !canChange" type="button" class="deal-btn" :class="{'dark strong': !isOpened}" @click="choose(next)">
							{{ $t("平票，再投一次") }}
						</button>
					</div>
					<button v-else type="button" class="deal-btn" :disabled="target === null" @click="asking = 'lock'">{{ $t("鎖定") }}</button>
				</div>
			</template>
			<div v-else class="deal-note center" role="status">{{ $t("讀取中…") }}</div>
		</div>

		<memo-sheet v-if="state && isMemoOpen" ref="memo" :code="code" @close="isMemoOpen = false">
			<button v-if="!isFixed" type="button" class="deal-btn" :disabled="target === null" @click="lockFromMemo">{{ $t("鎖定") }}</button>
		</memo-sheet>

		<confirm-dialog
			v-if="asking == 'lock'"
			:title="question"
			:subtitle="target > 0 && nameOf(target) ? $t('（{text}）', {text: nameOf(target)}) : ''"
			:text="room.hasRecords ? $t('你在此的投票會同步讓所有玩家\n可以觀看筆記') : ''"
			:ok-text="$t('了解')"
			:cancel-text="$t('更改投票對象')"
			@ok="lock"
			@cancel="asking = ''"
		>
			<b class="deal-lock-warn">{{ $t("請務必選擇與實際投票相同") }}</b>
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
		<vote-locked
			v-if="isWaiting"
			ref="waiting"
			:name="name"
			:number="number"
			:target="target"
			:round="current"
			:status="status"
			:is-offline="Boolean(state.isOffline)"
			:player-num="playerNum"
			:empty="state.empty || []"
			:has-records="room.hasRecords"
			:can-change="canChange"
			@shown="markShown"
			@change="change"
			@close="isWaiting = false"
		></vote-locked>
		<vote-show
			v-if="isShowing"
			ref="show"
			:number="number"
			:target="target"
			@done="$refs.show.close()"
			@close="isShowing = false"
		></vote-show>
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
import voteLocked from "@/components/deal/voteLocked.vue";
import voteShow from "@/components/deal/voteShow.vue";
import voteResult from "@/components/deal/voteResult.vue";
import voteHistory from "@/components/deal/voteHistory.vue";
import {getShown, saveShown} from "@/assets/js/room.js";
import {currentRound, findRound, isShown, nextTry, parseRound, roundName, seatLabel} from "@/assets/js/voting.js";

const REFRESH_MS = 4000;
// 沒有人正在投票時慢一點，省流量
const SLOW_MS = 15000;
// 這麼久都沒有變化就先停
const IDLE_MS = 10 * 60 * 1000;

export default {
	components: {topBar, memoSheet, sheriffStar, roundTabs, confirmDialog, voteLocked, voteShow, voteResult, voteHistory},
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
			// 跳出哪個視窗：lock 確認鎖定、early 前面還沒投完
			asking: "",
			// 前面還沒投完時，想去的那一輪
			wanted: "",
			// 等主持人喊 3、2、1 的畫面
			isWaiting: false,
			// 從投票頁再亮一次號碼
			isShowing: false,
			// 亮過號碼的那幾輪，亮過就不能再改
			shown: getShown(this.code),
			// 鎖定後又回來重選；還沒重新鎖定前，原本的票照算
			isChanging: false,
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
		// 這一輪鎖定的票
		mine: function() {
			return this.current.mine;
		},
		isFixed: function() {
			return this.mine !== null && !this.isChanging;
		},
		// 還沒亮出號碼，也還沒看到這一輪的結果
		canChange: function() {
			return (
				this.mine !== null && this.shown.indexOf(this.round) < 0 && !isShown(this.state, this.room.opened, this.round)
			);
		},
		status: function() {
			if (this.current.unsent) {
				return this.state.isOffline ? t("沒有訊號，先存在你的手機\n連上後會自動送出") : t("送出中…");
			}
			if (this.current.waiting.length == 0) {
				return t("大家都鎖定了");
			}
			return t("還沒鎖定：{list} 號", {list: listText(this.current.waiting)});
		},
		isTie: function() {
			return parseRound(this.round).times > 0;
		},
		// 展開後就一直開著
		isOpened: function() {
			return this.current.closed && this.room.opened.indexOf(this.round) >= 0;
		},
		next: function() {
			return nextTry(this.round);
		},
		hasNames: function() {
			return _.some(this.state.names);
		},
		question: function() {
			return this.target === 0
				? t("{name}，棄票？", {name: this.name})
				: t("{name}，投給 {n} 號？", {name: this.name, n: this.target});
		},
		earlyText: function() {
			var list = listText(this.current.waiting);
			return (
				(this.mine === null ? t("你還沒鎖定") : t("{list} 號還沒鎖定", {list: list})) +
				"\n" +
				t("確定要先投{name}嗎？", {name: roundName(this.wanted)})
			);
		},
		lockedRounds: function() {
			return this.state.rounds.filter((round) => round.mine !== null).map((round) => round.id);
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
		roundName: roundName,
		seatLabel: seatLabel,
		// 沒填暱稱就是空字串
		nameOf: function(i) {
			return (this.state.names || [])[i - 1] || "";
		},
		seatStyle: function(i) {
			var angle = ((i - this.number) / this.playerNum) * 2 * Math.PI;
			return {
				left: `calc(50% + (50% - var(--seat-size) / 2) * ${(-Math.sin(angle)).toFixed(4)})`,
				top: `calc(50% + (50% - var(--seat-size) / 2) * ${Math.cos(angle).toFixed(4)})`,
			};
		},
		choose: function(round) {
			this.asking = "";
			this.round = round;
			this.isChanging = false;
			this.target = this.mine;
		},
		// 這一天還沒投完就點後面的日子，先問一下
		tryChoose: function(round) {
			var day = parseRound(this.round).day;
			var target = findRound(this.state, round);
			var isDone = this.current.closed || (this.mine !== null && this.current.waiting.length == 0);
			// 沒有選警長，或點了平票但沒有人投，不用提醒
			var isSkipped = (day == 0 || this.isTie) && this.current.count == 0;
			if (parseRound(round).day > day && !isDone && !isSkipped && target.mine === null && !target.closed) {
				this.wanted = round;
				this.asking = "early";
			} else {
				this.choose(round);
			}
		},
		// 先收起筆記區再確認，鎖定後才看得到結果
		lockFromMemo: function() {
			this.$refs.memo.close();
			this.asking = "lock";
		},
		// 按下去的這一刻就定下來，不用等收起來
		show: function() {
			this.markShown();
			this.isShowing = true;
		},
		markShown: function() {
			this.shown = _.union(this.shown, [this.round]);
			saveShown(this.code, this.shown);
		},
		change: function() {
			this.isChanging = true;
		},
		start: function() {
			this.isPaused = false;
			this.lastChange = Date.now();
			this.load();
		},
		// 開著的時候持續更新，大家都鎖定後結果會自己出現
		planNext: function() {
			clearTimeout(this.timer);
			if (this.isLeft || !this.state || !this.room.hasRecords) {
				return;
			}
			if (Date.now() - this.lastChange > IDLE_MS) {
				this.isPaused = true;
				return;
			}
			var isVoting = _.some(this.state.rounds, (round) => !round.closed || round.waiting.length > 0);
			this.timer = setTimeout(this.load, isVoting ? REFRESH_MS : SLOW_MS);
		},
		setState: function(state) {
			if (!_.isEqual(state, this.state)) {
				this.lastChange = Date.now();
			}
			this.state = state;
		},
		load: async function() {
			clearTimeout(this.timer);
			if (document.hidden) {
				return;
			}
			var order = (this.order = (this.order || 0) + 1);
			try {
				var state = await this.room.votes(this.pin, this.number);
				// 等的時候剛好鎖定，或又重新讀了一次，就不用這份舊的
				if (order != this.order || this.isLeft) {
					return;
				}
				var isFirst = !this.state;
				this.setState(state);
				if (isFirst) {
					this.choose(currentRound(state));
					// 還沒亮號碼就離開再回來，直接回到等主持人的畫面
					this.isWaiting = this.canChange && !this.current.closed;
				} else if (this.mine !== null) {
					// 自己的票以鎖定的為準，正在重選就不動
					if (!this.isChanging) {
						this.target = this.mine;
					}
				} else {
					// 主持人幫忙解鎖了，回到投票頁重選
					var top = this.$refs.waiting || this.$refs.show;
					if (top) {
						top.close();
					}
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
			// 主持人解鎖後重新投，要再亮一次
			this.shown = _.without(this.shown, this.round);
			saveShown(this.code, this.shown);
			this.setState(await this.room.vote(this.pin, this.number, this.round, this.target));
			this.isChanging = false;
			this.isWaiting = true;
			this.start();
		},
	},
};
</script>
