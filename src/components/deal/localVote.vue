<template>
	<!-- 現場玩家自己記票：先點投票的人，再點他投給誰，箭頭馬上出現。點了就存在自己的手機 -->
	<div class="deal-overlay">
		<div class="deal-content vote" :class="{'with-memo': isMemoOpen}">
			<div class="deal-vote-top">
				<top-bar :title="$t('現場記票')" @back="close"></top-bar>
				<round-tabs :state="{rounds: rounds}" :round="round" :done="[]" done-text="" @choose="choose"></round-tabs>
			</div>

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
			<!-- 自己在正下方，其他人順時針排 -->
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
			<div class="deal-records">
				<div v-if="isEmpty" class="deal-note center">{{ $t("記下的票會出現在這裡") }}</div>
				<div v-for="row in rows" :key="row.target" class="deal-record">
					<b v-if="row.target > 0" class="target">{{ row.target }}<small>{{ nameOf(row.target) }}</small></b>
					<b v-else class="target none">{{ $t("棄票") }}</b>
					<span>{{ $t("{n} 票", {n: row.voters.length}) }}</span>
					<div>
						<b v-for="i in row.voters" :key="i">{{ i }}<small>{{ nameOf(i) }}</small></b>
					</div>
				</div>
			</div>
			<template v-if="hasVotes">
				<vote-history :state="history" :opened="opened" :player-num="playerNum" :number="number" :names="names"></vote-history>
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
	</div>
</template>

<script>
import * as _ from "lodash-es";
import {t} from "@/assets/js/i18n.js";
import overlay from "@/assets/js/overlay.js";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import topBar from "@/components/deal/topBar.vue";
import memoSheet from "@/components/deal/memoSheet.vue";
import roundTabs from "@/components/deal/roundTabs.vue";
import voteHistory from "@/components/deal/voteHistory.vue";
import {COLORS, drawArrow, lastRound, nextTry, parseRound, roundName, seatLabel, tally} from "@/assets/js/voting.js";
import {getRecords, saveRecords} from "@/assets/js/room.js";

const SIZE = {width: 350, height: 356};
const RING = {x: 130, y: 140};

// 被投的人，照號碼排
const targetsOf = (votes) => _.sortBy(_.uniq(votes.filter((vote) => vote > 0)));

export default {
	components: {confirmDialog, topBar, memoSheet, roundTabs, voteHistory},
	mixins: [overlay],
	emits: ["fail"],
	props: {
		room: {type: Object, required: true},
		// 哪一場，記票和筆記用
		code: {type: String, required: true},
		pin: {type: String, required: true},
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
			isMemoOpen: false,
			isClearing: false,
		};
	},
	computed: {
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
		opened: function() {
			return _.map(this.history.rounds, "id");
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
		this.loadNames();
	},
	methods: {
		seatLabel: seatLabel,
		roundName: roundName,
		nameOf: function(i) {
			return i == this.number ? t("你") : this.names[i - 1];
		},
		place: function(i) {
			var angle = ((i - this.number) / this.playerNum) * 2 * Math.PI;
			return {x: SIZE.width / 2 - Math.sin(angle) * RING.x, y: SIZE.height / 2 + Math.cos(angle) * RING.y};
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
