<template>
	<!-- 現場玩家自己記票：先點投票的人，再點他投給誰，箭頭馬上出現。點了就存在自己的手機 -->
	<div class="deal-overlay">
		<div class="deal-content vote" :class="{'with-memo': isMemoOpen}">
			<div class="deal-vote-top">
				<top-bar :title="number > 0 ? $t('現場記票') : $t('記票・筆記區')" @back="close"></top-bar>
				<round-tabs :state="{rounds: rounds}" :round="round" :done="[]" done-text="" @choose="choose"></round-tabs>
			</div>

			<div class="deal-record-head" :class="{named: isNote}">
				<div class="deal-record-title" aria-live="polite">
					<template v-if="voter > 0">
						<h2>{{ question[0] }}<i>{{ voter }}</i>{{ question[1] }}</h2>
						<span>{{ $t("再點被投的人") }}</span>
					</template>
					<template v-else-if="isFull">
						<h2>{{ $t("都記好了") }}</h2>
						<span>{{ $t("點錯了，再點一次那位玩家") }}</span>
					</template>
					<!-- 還沒記任何票時才浮動 -->
					<h2 v-else :class="{float: isEmpty}">{{ $t("先點玩家") }}</h2>
				</div>
				<button v-if="isNote" type="button" class="deal-line-btn" @click="isNaming = true">
					<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
						<path
							d="M2.5 15.5L3.3 11.8L12.3 2.8Q13.3 1.8 14.3 2.8L15.2 3.7Q16.2 4.7 15.2 5.7L6.2 14.7ZM10.8 4.3L13.7 7.2"
							fill="none"
							stroke="currentColor"
							stroke-width="1.9"
							stroke-linejoin="round"
						/></svg
					>{{ $t("暱稱") }}
				</button>
			</div>
			<!-- 自己在正下方，其他人順時針排；不知道自己幾號時 1 號在最上面，可以自己轉 -->
			<div class="deal-ring-box">
				<div class="deal-ring" :class="{many: isMany}">
					<svg aria-hidden="true" :viewBox="`0 0 ${size.width} ${size.height}`">
						<g v-for="line in lines" :key="line.from" class="line" :opacity="voter == 0 || line.isHot ? 1 : 0.25">
							<path :d="line.path" fill="none" :stroke="line.color" :stroke-width="line.isHot ? 3.6 : 2.6" stroke-linecap="round" />
							<path :d="line.head" :fill="line.color" />
						</g>
					</svg>
					<button
						v-for="i in playerNum"
						:key="i"
						type="button"
						:style="seatStyle(i)"
						:class="{voted: votes[i - 1] !== null, up: isUpper(i)}"
						:aria-label="seatLabel(i, [nameOf(i), voteText(i)])"
						:aria-pressed="String(i === voter)"
						@click="tap(i)"
					>
						{{ i }}<span aria-hidden="true">{{
							i !== voter && votes[i - 1] === 0 ? $t("棄票") : nameOf(i)
						}}</span>
					</button>
				</div>
				<!-- 右邊往上是逆時鐘，左邊往上是順時鐘 -->
				<template v-if="isNote">
					<button
						v-for="way in [-1, 1]"
						:key="way"
						type="button"
						class="deal-line-btn turn"
						:class="{right: way > 0}"
						:aria-label="way > 0 ? $t('逆時鐘轉一格') : $t('順時鐘轉一格')"
						@click="turn(way)"
					>
						<svg aria-hidden="true" width="24" height="24" viewBox="0 0 32 32"><path :d="ARROW" /></svg>
					</button>
				</template>
			</div>
			<div class="deal-pair choose three">
				<button type="button" class="deal-btn dark strong" :disabled="isEmpty" @click="isClearing = true">{{ $t("清空此頁") }}</button>
				<button type="button" class="deal-btn dark strong" :disabled="voter == 0" @click="record(0)">{{ $t("棄票") }}</button>
				<button v-if="voter > 0 && votes[voter - 1] !== null" type="button" class="deal-btn dark strong" @click="record(null)">
					{{ $t("清除這一票") }}
				</button>
				<button v-else type="button" class="deal-btn dark strong" :disabled="voter > 0 || isEmpty || !next" @click="choose(next)">
					{{ $t("平票") }}<small>{{ $t("加開一欄") }}</small>
				</button>
			</div>
			<vote-list :rows="rows" :names="names" :number="number" :fit="isNote">
				<div v-if="isEmpty" class="deal-note center">{{ $t("記下的票會出現在這裡") }}</div>
			</vote-list>
			<template v-if="hasVotes">
				<vote-history :state="history" :player-num="playerNum" :number="number" :names="names"></vote-history>
				<div class="deal-note center">{{ $t("只存在你的手機，其他人看不到") }}</div>
			</template>

			<div class="deal-actions">
				<button type="button" class="deal-memo-bar closed" aria-expanded="false" @click="isMemoOpen = true">
					{{ $t("筆記區") }}
					<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12">
						<path d="M2 10l7 -7l7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
					</svg>
				</button>
			</div>
		</div>
		<confirm-dialog
			v-if="isClearing"
			:title="$t('確認清空{name}？', {name: roundName(round)})"
			:text="$t('這一頁記的票會全部清掉，不能復原。\n其他天和筆記區不會變。')"
			:ok-text="$t('確認清空')"
			:cancel-text="$t('取消')"
			@ok="clear"
			@cancel="isClearing = false"
		></confirm-dialog>
		<memo-sheet v-if="isMemoOpen" :code="code" @close="isMemoOpen = false"></memo-sheet>
		<name-sheet v-if="isNaming" :names="names" :player-num="playerNum" @save="saveNames" @close="isNaming = false"></name-sheet>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import {t} from "@/assets/js/i18n.js";
import {sendEvent} from "@/assets/js/events.js";
import overlay from "@/assets/js/overlay.js";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import topBar from "@/components/deal/topBar.vue";
import memoSheet from "@/components/deal/memoSheet.vue";
import nameSheet from "@/components/deal/nameSheet.vue";
import roundTabs from "@/components/deal/roundTabs.vue";
import voteHistory from "@/components/deal/voteHistory.vue";
import voteList from "@/components/deal/voteList.vue";
import {COLORS, drawArrow, lastRound, nameFor, nextTry, parseRound, roundName, seatLabel, tally} from "@/assets/js/voting.js";
import {getNoteBottom, getNoteNames, getRecords, saveNoteBottom, saveNoteNames, saveRecords} from "@/assets/js/room.js";

const SIZE = {width: 350, height: 356};
const RING = {x: 130, y: 140};
// 轉一格花多久
const TURN_MS = 220;
// 由細到粗、往右上彎的箭頭，左邊那顆左右翻過來
const ARROW =
	"M2.8 26.6L3.9 26.8L5.1 27.0L6.2 27.1L7.4 27.1L8.5 27.1L9.7 26.9L10.8 26.7L12.0 26.5L13.1 26.2L14.2 25.8L15.3 25.3L16.4 24.7L17.4 24.1L18.4 23.5L19.4 22.8L20.3 22.0L21.2 21.1L22.0 20.2L22.8 19.3L23.5 18.3L24.2 17.2L24.8 16.1L25.4 15.0L25.8 13.8L29.3 15.2L23.8 2.7L17.0 11.5L20.6 12.3L20.4 13.2L20.2 14.2L19.9 15.1L19.5 16.0L19.1 16.8L18.6 17.7L18.1 18.5L17.5 19.3L16.9 20.1L16.2 20.8L15.5 21.5L14.7 22.2L13.9 22.8L13.0 23.4L12.1 23.9L11.2 24.3L10.2 24.8L9.3 25.1L8.2 25.4L7.2 25.6L6.2 25.8L5.1 25.9L4.0 25.9L2.9 25.9Z";

// 被投的人，照號碼排
const targetsOf = (votes) => _.sortBy(_.uniq(votes.filter((vote) => vote > 0)));

export default {
	components: {confirmDialog, topBar, memoSheet, nameSheet, roundTabs, voteHistory, voteList},
	mixins: [overlay],
	emits: ["fail"],
	props: {
		room: {type: Object, required: true},
		// 哪一場，記票和筆記用
		code: {type: String, required: true},
		pin: {type: String, required: true},
		// 自己的號碼；只使用筆記時不知道，是 0
		number: {type: Number, required: true},
	},
	data: function() {
		var records = getRecords(this.code);
		// 上次記到哪一天就從那裡開始；還沒記過就是第一日
		var round = lastRound(_.keys(records)) || "1-0";
		return {
			size: SIZE,
			playerNum: this.room.playerNum,
			records: records,
			round: round,
			// 正在記誰的票，0 是還沒選
			voter: 0,
			// 被投的人出現的順序，用來決定顏色；記到一半時顏色才不會變來變去
			targets: targetsOf(_.get(records[round], "votes", [])),
			names: [],
			// 圓圈最下面是幾號；轉到一半時有小數
			bottom: this.number || getNoteBottom() || 1 + this.room.playerNum / 2,
			isNaming: false,
			isMemoOpen: false,
			isClearing: false,
		};
	},
	computed: {
		// 首頁的只使用筆記，暱稱和誰在最下面都自己決定
		isNote: function() {
			return this.number == 0;
		},
		next: function() {
			return nextTry(this.round);
		},
		rounds: function() {
			return _.map(this.records, (record, id) => ({id: id, count: _.reject(record.votes, _.isNull).length}));
		},
		hasVotes: function() {
			return _.some(this.rounds, "count");
		},
		// 投票歷程：警長有記票才出現，平票一加開就出現
		history: function() {
			var rounds = this.rounds.map((round) => ({...round, votes: this.records[round.id].votes}));
			if (parseRound(this.round).times > 0) {
				rounds = _.reject(rounds, {id: this.round}).concat({id: this.round, count: 1, votes: this.votes});
			}
			return {rounds: rounds, sheriff: 0};
		},
		// 每個人投給誰：null 還沒記、0 棄票
		votes: function() {
			return _.get(this.records[this.round], "votes") || _.times(this.playerNum, () => null);
		},
		isEmpty: function() {
			return _.every(this.votes, _.isNull);
		},
		isFull: function() {
			return !_.some(this.votes, _.isNull);
		},
		isMany: function() {
			return this.playerNum > 12;
		},
		// 號碼的前後兩段，號碼要用黃色
		question: function() {
			return t("{n} 號投給誰？", {n: "|"}).split("|");
		},
		rows: function() {
			return tally({votes: this.votes, closed: false});
		},
		lines: function() {
			var radius = this.isMany ? 18 : 21;
			var lines = [];
			this.votes.forEach((target, i) => {
				var from = i + 1;
				if (target > 0 && target != from) {
					lines.push({
						from: from,
						isHot: from == this.voter,
						color: COLORS[this.targets.indexOf(target) % COLORS.length],
						...drawArrow(this.place(from), this.place(target), {
							from: radius + 3,
							to: radius + 2,
							side: this.votes[target - 1] == from ? 5 : 0,
							size: {length: 12, width: 6},
						}),
					});
				}
			});
			// 正在改的畫在上面
			return _.sortBy(lines, "isHot");
		},
	},
	created: function() {
		this.ARROW = ARROW;
		if (this.isNote) {
			this.names = getNoteNames();
		} else {
			this.loadNames();
		}
	},
	beforeUnmount: function() {
		cancelAnimationFrame(this.frame);
	},
	methods: {
		seatLabel: seatLabel,
		roundName: roundName,
		nameOf: function(i) {
			return nameFor(this.names, i, this.number);
		},
		place: function(i) {
			var angle = ((i - this.bottom) / this.playerNum) * 2 * Math.PI;
			return {x: SIZE.width / 2 - Math.sin(angle) * RING.x, y: SIZE.height / 2 + Math.cos(angle) * RING.y};
		},
		// 換下一號到最下面，箭頭跟著一起轉。連點時從正要轉到的那一號接著算
		turn: function(way) {
			var from = this.bottom;
			var now = this.goal === undefined ? from : this.goal;
			// 人數是單數時，一開始最下面在兩個號碼中間，先轉到最近的那一號
			var goal = way > 0 ? Math.floor(now) + 1 : Math.ceil(now) - 1;
			var start = performance.now();
			var isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			this.goal = goal;
			// 1 號的前一號是最後一號
			saveNoteBottom(_.range(1, this.playerNum + 1)[(((goal - 1) % this.playerNum) + this.playerNum) % this.playerNum]);
			cancelAnimationFrame(this.frame);
			var step = (time) => {
				var part = isStill ? 1 : _.clamp((time - start) / TURN_MS, 0, 1);
				this.bottom = part == 1 ? goal : from + (goal - from) * (1 - Math.pow(1 - part, 3));
				if (part < 1) {
					this.frame = requestAnimationFrame(step);
				}
			};
			step(start);
		},
		saveNames: function(names) {
			this.names = names;
			saveNoteNames(names);
		},
		seatStyle: function(i) {
			var {x, y} = this.place(i);
			return {
				left: `${_.round((x / SIZE.width) * 100, 2)}%`,
				top: `${_.round((y / SIZE.height) * 100, 2)}%`,
				"--out": `${_.round((x - SIZE.width / 2) / 11)}px`,
			};
		},
		// 上半圈的暱稱放在號碼上面
		isUpper: function(i) {
			return this.place(i).y < SIZE.height / 2 - 1;
		},
		// 只是拿別人的暱稱，沒有網路就只顯示號碼
		loadNames: async function() {
			if (!this.room.hasSeats) {
				return;
			}
			try {
				this.names = (await this.room.votes(this.pin, this.number)).names;
			} catch (e) {
				// 座位被釋放、這一場結束，交給玩家頁處理
				this.$emit("fail", e);
				this.close();
			}
		},
		voteText: function(i) {
			var vote = this.votes[i - 1];
			return vote === null ? "" : vote === 0 ? t("棄票") : t("投 {n}", {n: vote});
		},
		choose: function(round) {
			this.round = round;
			this.voter = 0;
			this.targets = targetsOf(this.votes);
		},
		// 先點投票的人，再點被投的人；再點一次自己就取消
		tap: function(i) {
			if (this.voter == 0) {
				this.voter = i;
			} else if (this.voter == i) {
				this.voter = 0;
			} else {
				this.record(i);
			}
		},
		record: function(target) {
			// 每一輪記第一票時算一次；出局的人不會投，所以不等全部記滿
			if (this.isEmpty) {
				sendEvent("record", {place: this.isNote ? "note" : "player", players: this.playerNum});
			}
			var votes = this.votes.slice();
			votes[this.voter - 1] = target;
			this.targets = _.intersection(_.union(this.targets, targetsOf(votes)), votes);
			this.save(Object.assign({}, this.records, {[this.round]: {votes: votes}}));
		},
		// 只清正在看的這一輪
		clear: function() {
			this.isClearing = false;
			this.targets = [];
			this.save(_.omit(this.records, this.round));
		},
		save: function(records) {
			this.records = records;
			saveRecords(this.code, records);
			this.voter = 0;
		},
	},
};
</script>
