<template>
	<div class="deal-overlay">
		<div class="deal-content vote">
			<top-bar title="投票" @back="close"></top-bar>
			<template v-if="state">
				<round-tabs :state="state" :round="round" :done="lockedRounds" done-text="你已經投過" @choose="choose"></round-tabs>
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
						:class="{me: i == number, sheriff: i == state.sheriff}"
						:aria-label="`${i} 號${nameOf(i) && `，${nameOf(i)}`}${i == number ? '，你' : ''}${i == state.sheriff ? '，警長' : ''}`"
						:aria-pressed="String(i === target)"
						:disabled="isFixed"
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
					<button v-if="mine !== null" type="button" class="deal-btn" @click="isWaiting = true">已鎖定，去亮號碼</button>
					<div v-else-if="current.closed" class="deal-note center">主持人已經公布這一輪，你沒有投</div>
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
		<vote-locked v-if="isWaiting" :name="name" :number="number" :target="mine" @close="stopWaiting"></vote-locked>
	</div>
</template>

<script>
import overlay from "@/assets/js/overlay.js";
import topBar from "@/components/deal/topBar.vue";
import roundTabs from "@/components/deal/roundTabs.vue";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import voteLocked from "@/components/deal/voteLocked.vue";
import {currentRound, findRound, roundName} from "@/assets/js/voting.js";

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
		lockedRounds: function() {
			return this.state.rounds.filter((round) => round.mine !== null).map((round) => round.id);
		},
	},
	created: function() {
		this.load();
		document.addEventListener("visibilitychange", this.loadWhenShown);
	},
	beforeDestroy: function() {
		document.removeEventListener("visibilitychange", this.loadWhenShown);
	},
	methods: {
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
			if (!this.isBusy) {
				this.round = round;
				this.target = this.mine;
			}
		},
		loadWhenShown: function() {
			if (!document.hidden && this.state && !this.isBusy) {
				this.load();
			}
		},
		// 順便更新，主持人幫忙解鎖後就能重選
		stopWaiting: function() {
			this.isWaiting = false;
			this.load();
		},
		load: async function() {
			try {
				var state = await this.room.votes(this.pin, this.number);
				var isFirst = !this.state;
				this.state = state;
				if (isFirst) {
					this.choose(currentRound(state));
					// 鎖定後離開再回來，直接回到等主持人的畫面
					this.isWaiting = this.mine !== null;
				} else if (this.mine !== null) {
					// 自己的票以鎖定的為準；解鎖後就能重選
					this.target = this.mine;
				} else {
					this.isWaiting = false;
				}
			} catch (e) {
				// 已經有畫面就先用舊的，鎖定時伺服器還會再檢查
				if (!this.state || e.message != "offline") {
					this.fail(e, this.load);
				}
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
				this.fail(e, this.lock);
			} finally {
				this.isBusy = false;
			}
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
