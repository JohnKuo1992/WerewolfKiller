<template>
	<div class="deal-overlay">
		<div class="deal-content vote">
			<top-bar title="投票" @back="close"></top-bar>
			<template v-if="state">
				<round-tabs :state="state" :round="round" :done="lockedRounds" done-text="你已經投過" @choose="choose"></round-tabs>
				<div v-if="notice" class="deal-vote-notice" role="status">{{ notice }}</div>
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
						:class="{me: i == number, sheriff: i == state.sheriff, out: !isCandidate(i)}"
						:aria-label="`${i} 號${nameOf(i) && `，${nameOf(i)}`}${i == number ? '，你' : ''}${i == state.sheriff ? '，警長' : ''}`"
						:aria-pressed="String(i === target)"
						:disabled="isFixed || !isCandidate(i)"
						@click="target = i"
					>
						{{ i }}<span v-if="i != number && nameOf(i)" class="deal-seat-name" aria-hidden="true">{{ nameOf(i) }}</span>
					</button>
				</div>
				<div class="deal-vote-me" aria-hidden="true">你</div>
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
					<span v-if="state.sheriff"><i class="sheriff"></i>警長</span><span><i class="viewed"></i>你選的</span>
				</div>
				<div class="deal-actions">
					<div v-if="current.closed" class="deal-note center">
						{{ mine === null ? "主持人已經公布這一輪，你沒有投" : "主持人已經公布，筆記看得到誰投誰" }}
					</div>
					<template v-else-if="mine !== null">
						<button type="button" class="deal-btn" @click="isWaiting = true">
							{{ shownRound == round ? "再亮一次號碼" : "已鎖定，去亮號碼" }}
						</button>
						<!-- 沒有連線就沒有主持人開重投，自己按 -->
						<button v-if="localRetry" type="button" class="deal-btn dark strong" @click="choose(localRetry)">
							平票，重投一次
						</button>
					</template>
					<button v-else type="button" class="deal-btn" :disabled="target === null || isBusy" @click="asking = 'lock'">
						{{ isBusy ? "鎖定中…" : "鎖定" }}
					</button>
				</div>
			</template>
			<div v-else class="deal-note center" role="status">讀取中…</div>
		</div>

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
		<confirm-dialog
			v-if="asking == 'offline'"
			title="連不上網路"
			ok-text="再試一次"
			cancel-text="取消"
			@ok="tryAgain"
			@cancel="giveUp"
		>
			{{ again == lock ? "這一票還沒鎖定，請連上網路再試一次。" : "請連上網路再試一次。" }}
		</confirm-dialog>
		<confirm-dialog v-if="asking == 'closed'" title="來不及了" ok-text="知道了" @ok="asking = ''">
			主持人已經公布「{{ name }}」的結果。
		</confirm-dialog>
		<vote-locked v-if="isWaiting" ref="waiting" @shown="shownRound = round" :name="name" :number="number" :target="mine" @close="stopWaiting"></vote-locked>
	</div>
</template>

<script>
import overlay from "@/assets/js/overlay.js";
import topBar from "@/components/deal/topBar.vue";
import roundTabs from "@/components/deal/roundTabs.vue";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import voteLocked from "@/components/deal/voteLocked.vue";
import {
	candidatesOf,
	closedRounds,
	currentRound,
	findRound,
	nextTry,
	numberList,
	parseRound,
	roundName,
	tally,
	tiedOf,
	winnerOf,
} from "@/assets/js/voting.js";

const REFRESH_MS = 4000;
const IDLE_MS = 10 * 60 * 1000;

export default {
	components: {topBar, roundTabs, confirmDialog, voteLocked},
	mixins: [overlay],
	props: {
		room: {type: Object, required: true},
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
			// 跳出哪個視窗：lock、offline、closed
			asking: "",
			again: null,
			isBusy: false,
			isWaiting: false,
			// 已經亮過號碼的那一輪
			shownRound: "",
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
			return this.mine !== null || this.current.closed || this.isBusy;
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
		candidates: function() {
			return candidatesOf(this.state, this.round);
		},
		localRetry: function() {
			var next = nextTry(this.round);
			return !this.room.hasRecords && _.some(this.state.rounds, {id: next, mine: null}) ? next : "";
		},
		// 平票了，還在等主持人開重投
		isTiePending: function() {
			var last = closedRounds(this.state)[0];
			return last !== undefined && tiedOf(last).length > 0 && !_.some(this.state.rounds, {id: nextTry(last.id)});
		},
		notice: function() {
			if (!this.current.closed) {
				if (this.mine !== null) {
					return this.room.hasRecords ? "等主持人公布結果" : "";
				}
				return this.candidates.length > 0 ? `平票，請在 ${numberList(this.candidates)}之間重投` : "";
			}
			var tied = tiedOf(this.current);
			if (tied.length > 0) {
				var isOpened = _.some(this.state.rounds, {id: nextTry(this.round)});
				return `${numberList(tied)}平票${isOpened ? "，已經重投" : "，等主持人開重投"}`;
			}
			var winner = winnerOf(this.current);
			return winner > 0 ? `${winner} 號最高票，${_.find(tally(this.current), {target: winner}).voters.length} 票` : "沒有人得票";
		},
		lockedRounds: function() {
			return this.state.rounds.filter((round) => round.mine !== null).map((round) => round.id);
		},
	},
	created: function() {
		this.load();
		document.addEventListener("visibilitychange", this.loadWhenShown);
	},
	beforeDestroy: function() {
		this.isLeft = true;
		clearTimeout(this.timer);
		document.removeEventListener("visibilitychange", this.loadWhenShown);
	},
	methods: {
		// 沒填暱稱就是空字串
		nameOf: function(i) {
			return (this.state.names || [])[i - 1] || "";
		},
		isCandidate: function(i) {
			return this.candidates.length == 0 || this.candidates.indexOf(i) >= 0;
		},
		seatStyle: function(i) {
			var angle = ((i - this.number) / this.playerNum) * 2 * Math.PI;
			return {
				left: `calc(50% + (50% - var(--seat-size) / 2) * ${(-Math.sin(angle)).toFixed(4)})`,
				top: `calc(50% + (50% - var(--seat-size) / 2) * ${Math.cos(angle).toFixed(4)})`,
			};
		},
		choose: function(round) {
			if (!this.isBusy) {
				this.round = round;
				this.target = this.mine;
				this.startedAt = Date.now();
				this.planNext();
			}
		},
		loadWhenShown: function() {
			if (!document.hidden && this.state && !this.isBusy) {
				this.startedAt = Date.now();
				this.load();
			}
		},
		// 順便更新，主持人幫忙解鎖後就能重選
		stopWaiting: function() {
			this.isWaiting = false;
			this.startedAt = Date.now();
			this.load();
		},
		// 用 close 關，手機的「上一頁」才不會多一筆
		closeWaiting: function() {
			if (this.$refs.waiting) {
				this.$refs.waiting.close();
			}
		},
		// 等主持人公布、開重投的時候才持續更新
		planNext: function() {
			clearTimeout(this.timer);
			var isPending = (this.mine !== null && !this.current.closed) || this.isTiePending;
			if (this.room.hasRecords && isPending && !this.isLeft && Date.now() - this.startedAt < IDLE_MS) {
				this.timer = setTimeout(this.load, REFRESH_MS);
			}
		},
		// 主持人剛開的重投
		findNewRetry: function(old, state) {
			return _.find(
				state.rounds,
				(round) => parseRound(round.id).times > 0 && !round.closed && round.mine === null && !_.some(old.rounds, {id: round.id})
			);
		},
		load: async function() {
			clearTimeout(this.timer);
			if (this.isLeft || (document.hidden && this.state) || this.isBusy) {
				return;
			}
			try {
				var state = await this.room.votes(this.pin, this.number);
				if (this.isBusy) {
					// 讀到一半按了鎖定，以鎖定的結果為準
					return;
				}
				var isFirst = !this.state;
				var retry = isFirst ? null : this.findNewRetry(this.state, state);
				this.state = state;
				if (isFirst) {
					this.choose(currentRound(state));
					// 鎖定後離開再回來，直接回到等主持人的畫面
					this.isWaiting = this.mine !== null;
				} else if (retry) {
					this.asking = "";
					this.choose(retry.id);
					this.closeWaiting();
				} else if (this.mine !== null) {
					// 自己的票以鎖定的為準；解鎖後就能重選
					this.target = this.mine;
				} else {
					this.closeWaiting();
				}
			} catch (e) {
				// 已經有畫面就先用舊的，鎖定時伺服器還會再檢查
				if (!this.state || e.message != "offline") {
					this.fail(e, this.load);
				}
			}
			if (this.state) {
				this.planNext();
			}
		},
		lock: async function() {
			if (this.isBusy) {
				return;
			}
			this.asking = "";
			this.isBusy = true;
			try {
				this.state = await this.room.vote(this.pin, this.number, this.round, this.target);
				this.isWaiting = true;
			} catch (e) {
				// fail 會重新讀取，要先放開才讀得到
				this.isBusy = false;
				this.fail(e, this.lock);
			} finally {
				this.isBusy = false;
			}
			this.startedAt = Date.now();
			this.planNext();
		},
		fail: function(error, again) {
			if (error.message == "voted" || error.message == "closed") {
				this.asking = error.message == "closed" ? "closed" : "";
				this.load();
			} else if (error.message == "offline") {
				this.again = again;
				this.asking = "offline";
			} else {
				// 座位被釋放、這一場結束，交給玩家頁處理
				this.$emit("fail", error);
				this.close();
			}
		},
		tryAgain: function() {
			this.asking = "";
			this.again();
		},
		giveUp: function() {
			this.asking = "";
			if (!this.state) {
				this.close();
			}
		},
	},
};
</script>
