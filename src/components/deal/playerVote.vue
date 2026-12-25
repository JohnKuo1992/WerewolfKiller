<template>
	<div class="deal-overlay">
		<div class="deal-content vote" :class="{'with-memo': isMemoOpen}">
			<div class="deal-vote-top">
				<top-bar title="投票" @back="close"></top-bar>
				<round-tabs
					v-if="state"
					:state="state"
					:round="round"
					:done="lockedRounds"
					done-text="你已經投過"
					@choose="tryChoose"
				></round-tabs>
			</div>
			<template v-if="state">
				<!-- 自己固定在正下方，其他人順時針排，跟坐在桌邊看到的一樣 -->
				<div class="deal-table vote" :class="{named: hasNames, many: playerNum > 12}">
					<div class="deal-table-center" aria-live="polite">
						<span>{{ target === 0 ? "這一輪" : "投給" }}</span>
						<b>{{ target === null ? "？" : target === 0 ? "棄" : target }}</b>
						<span v-if="target === 0">票</span>
						<span v-else class="deal-table-name" :class="{long: nameOf(target).length > 4}">{{
							nameOf(target) && `（${nameOf(target)}）`
						}}</span>
					</div>
					<button
						v-for="i in playerNum"
						:key="i"
						type="button"
						:style="seatStyle(i)"
						:class="{me: i == number}"
						:aria-label="`${i} 號${nameOf(i) && `，${nameOf(i)}`}${i == number ? '，你' : ''}${i == state.sheriff ? '，警長' : ''}`"
						:aria-pressed="String(i === target)"
						:disabled="isFixed"
						@click="target = i"
					>
						{{ i }}<span v-if="i != number && nameOf(i)" class="deal-seat-name" aria-hidden="true">{{ nameOf(i) }}</span
						><sheriff-star v-if="i == state.sheriff" corner></sheriff-star>
					</button>
				</div>
				<div class="deal-vote-me" aria-hidden="true">你</div>
				<template v-if="mine === null">
					<button
						type="button"
						class="deal-abstain"
						:aria-pressed="String(target === 0)"
						:disabled="isFixed"
						@click="target = 0"
					>
						棄票
					</button>
					<div class="deal-legend">
						<span v-if="state.sheriff"><sheriff-star></sheriff-star>警長</span><span><i class="viewed"></i>你選的</span>
					</div>
				</template>
				<!-- 鎖定後就能等結果；出局的人不投，大家都鎖定後也看得到 -->
				<template v-if="room.hasRecords && (mine !== null || current.closed)">
					<vote-result
						v-if="isOpened"
						:title="name + (isTie ? ' ' : '') + '結果'"
						:round="current"
						:sheriff="current.sheriff"
						:number="number"
					></vote-result>
					<div v-else class="deal-open-result">
						<button type="button" class="deal-btn" :disabled="!current.closed" @click="room.opened.push(round)">
							展開投票結果
							<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12">
								<path d="M2 2l7 7l7 -7" fill="none" stroke="currentColor" stroke-width="2.6" />
							</svg>
						</button>
						<div role="status">
							{{ status }}
							<button v-if="isPaused" type="button" class="deal-link" @click="start">繼續更新</button>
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
						筆記區
						<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12">
							<path d="M2 10l7 -7l7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
						</svg>
					</button>
					<div v-if="mine !== null" class="deal-pair">
						<button type="button" class="deal-btn dark strong" @click="isShowing = true">
							{{ shown.indexOf(round) >= 0 ? "再亮一次號碼" : "亮出號碼" }}
						</button>
						<button v-if="next" type="button" class="deal-btn" :class="{'dark strong': !isOpened}" @click="choose(next)">
							平票，再投一次
						</button>
					</div>
					<button v-else type="button" class="deal-btn" :disabled="target === null" @click="asking = 'lock'">鎖定</button>
				</div>
			</template>
			<div v-else class="deal-note center" role="status">讀取中…</div>
		</div>

		<memo-sheet v-if="state && isMemoOpen" ref="memo" :code="code" @close="isMemoOpen = false">
			<button v-if="mine === null" type="button" class="deal-btn" :disabled="target === null" @click="lockFromMemo">鎖定</button>
		</memo-sheet>

		<confirm-dialog
			v-if="asking == 'lock'"
			:title="question"
			ok-text="鎖定"
			cancel-text="再想一下"
			@ok="lock"
			@cancel="asking = ''"
		>
			<b class="deal-lock-warn">鎖定後就不能改了</b>
		</confirm-dialog>
		<!-- 只是提醒，還是可以先投後面的 -->
		<confirm-dialog
			v-if="asking == 'early'"
			:title="`${name}還沒投完`"
			:ok-text="`留在${name}`"
			:second-text="`先投${roundName(wanted)}`"
			@ok="asking = ''"
			@second="choose(wanted)"
		>
			{{ mine === null ? "你還沒鎖定" : `${current.waiting.join("、")} 號還沒鎖定` }}<br />確定要先投{{ roundName(wanted) }}嗎？
		</confirm-dialog>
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
			@shown="shown.push(round)"
			@close="isWaiting = false"
		></vote-locked>
		<vote-show
			v-if="isShowing"
			ref="show"
			:number="number"
			:target="target"
			@done="putAway"
			@close="isShowing = false"
		></vote-show>
	</div>
</template>

<script>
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
import {currentRound, findRound, nextTry, parseRound, roundName} from "@/assets/js/voting.js";

const REFRESH_MS = 4000;
// 沒有人正在投票時慢一點，省流量
const SLOW_MS = 15000;
// 這麼久都沒有變化就先停
const IDLE_MS = 10 * 60 * 1000;

export default {
	components: {topBar, memoSheet, sheriffStar, roundTabs, confirmDialog, voteLocked, voteShow, voteResult, voteHistory},
	mixins: [overlay],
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
			// 亮過號碼的那幾輪
			shown: [],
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
			return this.mine !== null;
		},
		status: function() {
			if (this.current.unsent) {
				return this.state.isOffline ? "沒有訊號，先存在你的手機\n連上後會自動送出" : "送出中…";
			}
			if (this.current.waiting.length == 0) {
				return "大家都鎖定了";
			}
			return `還沒鎖定：${this.current.waiting.join("、")} 號`;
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
			if (this.target === 0) {
				return `${this.name}，棄票？`;
			}
			var player = this.nameOf(this.target);
			return `${this.name}，投給 ${this.target} 號${player && `\n（${player}）`}？`;
		},
		lockedRounds: function() {
			return this.state.rounds.filter((round) => round.mine !== null).map((round) => round.id);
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
		putAway: function() {
			this.shown.push(this.round);
			this.$refs.show.close();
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
					// 還沒全部鎖定就離開再回來，直接回到等主持人的畫面
					this.isWaiting = this.mine !== null && !this.current.closed;
				} else if (this.mine !== null) {
					// 自己的票以鎖定的為準
					this.target = this.mine;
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
			this.setState(await this.room.vote(this.pin, this.number, this.round, this.target));
			this.isWaiting = true;
			this.start();
		},
	},
};
</script>
