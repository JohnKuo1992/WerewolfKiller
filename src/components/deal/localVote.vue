<template>
	<!-- 現場玩家自己記票：先點被投的人，再點舉手的人。點了就存在自己的手機 -->
	<div class="deal-overlay">
		<div class="deal-content vote" :class="{'with-memo': isMemoOpen}">
			<div class="deal-vote-top">
				<top-bar :title="$t('現場記票')" @back="close"></top-bar>
				<round-tabs :state="{rounds: rounds}" :round="round" :done="[]" done-text="" @choose="choose"></round-tabs>
			</div>

			<template v-if="current.isDone">
				<vote-result
					:title="isTie ? $t('{name} 結果', {name: name}) : $t('{name}結果', {name: name})"
					:round="current"
					:sheriff="0"
					:number="number"
				></vote-result>
				<div class="deal-note center">{{ $t("只存在你的手機，其他人看不到") }}</div>
			</template>
			<template v-else>
				<!-- 自己在正下方，其他人順時針排 -->
				<div class="deal-table vote record named" :class="{many: playerNum > 12}">
					<div class="deal-table-center" aria-live="polite">
						<h2 v-if="target === null">{{ $t("先點\n被投的人") }}</h2>
						<template v-else>
							<span>{{ target === 0 ? $t("誰") : $t("誰投給") }}</span>
							<b :class="{word: target === 0}">{{ target === 0 ? $t("棄票") : target }}</b>
							<span class="deal-table-name">{{ $t("{n} 票", {n: votersOf(target).length}) }}</span>
						</template>
					</div>
					<button
						v-for="i in playerNum"
						:key="i"
						type="button"
						:style="seatStyle(i)"
						:class="{target: i === target, voter: isVoter(i), other: isOther(i)}"
						:aria-label="seatLabel(i, [i == number ? $t('你') : names[i - 1], voteText(i)])"
						:aria-pressed="target === null ? null : String(isVoter(i))"
						@click="tap(i)"
					>
						{{ i }}<span class="deal-seat-name" aria-hidden="true">{{
							(!isVoter(i) && voteText(i)) || (i == number ? $t("你") : names[i - 1])
						}}</span>
					</button>
				</div>
				<div class="deal-pair choose">
					<button type="button" class="deal-btn dark strong" :aria-pressed="String(target === 0)" @click="target = 0">
						{{ $t("棄票") }}
					</button>
					<!-- 出局的人不投，不會每個人都記到，所以隨時可以看結果 -->
					<button v-if="target === null && rows.length > 0" type="button" class="deal-btn" @click="setDone(true)">
						{{ $t("看結果") }}
					</button>
					<button v-else type="button" class="deal-btn" :disabled="target === null" @click="finish">{{ $t("記好了") }}</button>
				</div>
				<div class="deal-records">
					<div v-if="rows.length == 0" class="deal-note center">{{ $t("記下的票會出現在這裡") }}</div>
					<div v-for="row in rows" :key="row.target" class="deal-record">
						<b v-if="row.target > 0"><i>{{ row.target }}</i>{{ $t(" 號#號碼後面") }}</b>
						<b v-else>{{ $t("棄票") }}</b>
						<span>{{ $t("{n} 票", {n: row.voters.length}) }}</span>
						<strong>{{ listText(row.voters) }}</strong>
						<button type="button" class="deal-link" @click="target = row.target">{{ $t("更改") }}</button>
					</div>
				</div>
			</template>

			<div class="deal-actions">
				<button type="button" class="deal-memo-bar closed" aria-expanded="false" @click="isMemoOpen = true">
					{{ $t("筆記區") }}
					<svg aria-hidden="true" width="18" height="12" viewBox="0 0 18 12">
						<path d="M2 10l7 -7l7 7" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" />
					</svg>
				</button>
				<div v-if="current.isDone" class="deal-pair">
					<button type="button" class="deal-btn dark strong" @click="setDone(false)">{{ $t("更改紀錄") }}</button>
					<button v-if="next" type="button" class="deal-btn dark strong" @click="choose(next)">{{ $t("平票，再記一次") }}</button>
				</div>
			</div>
		</div>
		<memo-sheet v-if="isMemoOpen" :code="code" @close="isMemoOpen = false"></memo-sheet>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import {listText, t} from "@/assets/js/i18n.js";
import overlay from "@/assets/js/overlay.js";
import topBar from "@/components/deal/topBar.vue";
import memoSheet from "@/components/deal/memoSheet.vue";
import roundTabs from "@/components/deal/roundTabs.vue";
import voteResult from "@/components/deal/voteResult.vue";
import {lastRound, nextTry, parseRound, ringStyle, roundName, seatLabel, tally} from "@/assets/js/voting.js";
import {getRecords, saveRecords} from "@/assets/js/room.js";

export default {
	components: {topBar, memoSheet, roundTabs, voteResult},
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
		return {
			playerNum: this.room.playerNum,
			records: records,
			// 上次記到哪一天就從那裡開始；還沒記過就是第一日
			round: lastRound(_.keys(records)) || "1-0",
			// 正在記誰被投：null 還沒選、0 棄票
			target: null,
			names: [],
			isMemoOpen: false,
		};
	},
	computed: {
		name: function() {
			return roundName(this.round);
		},
		isTie: function() {
			return parseRound(this.round).times > 0;
		},
		next: function() {
			return nextTry(this.round);
		},
		rounds: function() {
			return _.map(this.records, (record, id) => ({id: id, count: _.reject(record.votes, _.isNull).length}));
		},
		// 欄位跟連線投票的一樣，才能用同一張結果圖
		current: function() {
			var record = this.records[this.round];
			return {
				id: this.round,
				votes: record ? record.votes : _.times(this.playerNum, () => null),
				isDone: Boolean(record && record.isDone),
				closed: false,
				waiting: [],
				out: [],
				dead: [],
			};
		},
		// 記好的，正在記的那一位顯示在圓圈中間就好
		rows: function() {
			return tally(this.current).filter((row) => row.target !== this.target);
		},
	},
	created: function() {
		this.loadNames();
	},
	methods: {
		seatLabel: seatLabel,
		listText: listText,
		seatStyle: function(i) {
			return ringStyle(i, this.number, this.playerNum);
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
		votersOf: function(target) {
			return _.range(1, this.playerNum + 1).filter((i) => this.current.votes[i - 1] === target);
		},
		isVoter: function(i) {
			return this.target !== null && this.current.votes[i - 1] === this.target;
		},
		// 已經記到投給別人了，還是可以改
		isOther: function(i) {
			var vote = this.current.votes[i - 1];
			return this.target !== null && vote !== null && vote !== this.target;
		},
		voteText: function(i) {
			var vote = this.current.votes[i - 1];
			return vote === null ? "" : vote === 0 ? t("棄票") : t("投 {n}", {n: vote});
		},
		choose: function(round) {
			this.round = round;
			this.target = null;
		},
		tap: function(i) {
			if (this.target === null) {
				this.target = i;
				return;
			}
			var votes = this.current.votes.slice();
			votes[i - 1] = this.isVoter(i) ? null : this.target;
			this.save({votes: votes, isDone: false});
		},
		save: function(record) {
			this.records = Object.assign({}, this.records, {[this.round]: record});
			saveRecords(this.code, this.records);
		},
		setDone: function(isDone) {
			this.save({votes: this.current.votes, isDone: isDone});
		},
		// 每個人都記到了就直接看結果，不然就換下一個被投的人
		finish: function() {
			this.target = null;
			if (this.current.votes.indexOf(null) < 0) {
				this.setDone(true);
			}
		},
	},
};
</script>
