<template>
	<div class="deal-overlay">
		<!-- 展開讀稿時上半是名單、下半是讀稿，各自滑動 -->
		<div class="deal-content host-roles" :class="{reading: isReading}" @click="wake">
			<top-bar :title="$t('主持人介面')" @back="close"></top-bar>
			<div class="deal-host-list">
				<div class="deal-note center">{{ $t("本場房號 {pin}・請避開其他玩家", {pin: game.pin}) }}</div>
				<div class="center" role="status">
					<b class="deal-alive">{{ aliveText }}</b>
					<div class="deal-role-hint">{{ $t("點號碼可以記錄出局") }}</div>
				</div>
				<!-- 每一格長得一樣，只用細底線分陣營，避免旁邊的人瞄到 -->
				<div class="deal-role-list" :style="{gridTemplateRows: `repeat(${Math.ceil(roles.length / 2)}, auto)`}">
					<button
						v-for="(roleID, index) in roles"
						:key="index"
						type="button"
						class="deal-role"
						:class="{dead: deaths[index + 1]}"
						@click="editing = index + 1"
					>
						<b>{{ index + 1 }}</b>
						<span class="deal-role-name">
							<span :class="roleCard[roleID].position">{{ $t(roleCard[roleID].text) }}</span>
							<span v-if="names[index]" class="deal-role-player" :class="{long: names[index].length > 4}">{{
								names[index]
							}}</span>
							<span v-if="deaths[index + 1]" class="deal-role-death">
								<span>{{ $t("第 {n} 天", {n: deaths[index + 1].day}) }}{{ deaths[index + 1].cause ? "・" : "" }}</span
								><span v-if="deaths[index + 1].cause">{{ shortCause(deaths[index + 1].cause) }}</span
								><span v-else>{{ $t("出局") }}</span>
							</span>
						</span>
						<span v-if="deaths[index + 1]" class="deal-role-day">{{ $t("第{n}天", {n: deaths[index + 1].day}) }}</span>
						<span v-else class="deal-small">{{ campOf(roleID).short }}</span>
					</button>
				</div>
			</div>
			<host-script
				v-if="isReading"
				ref="script"
				:roles="roles"
				:deaths="deaths"
				:tab="tab"
				:can-vote="canVote(game)"
				@vote="$emit('vote')"
				@choose="chooseTab"
				@close="isReading = false"
			></host-script>
			<div v-if="canVote(game)" class="deal-dock">
				<div class="deal-dock-bar">
					<button type="button" :aria-expanded="String(isReading)" @click="toggleScript">
						<svg aria-hidden="true" width="17" height="14" viewBox="0 0 20 17">
							<path class="fill" :d="isReading ? 'M2 3h16l-8 11z' : 'M2 14h16L10 3z'" />
						</svg>
						<span>{{ $t("主持人參考讀稿") }}</span>
					</button>
					<!-- 有人投票就亮起來，完成那一輪才恢復 -->
					<button type="button" :class="{glow: inProgress}" @click="$emit('vote')">
						<span aria-live="polite"
							>{{ $t("投票操作區")
							}}<small v-if="inProgress">{{
								$t("已投票 {n} / {total}", {
									n: inProgress.locked.length,
									total: inProgress.locked.length + inProgress.waiting.length,
								})
							}}</small></span
						>
						<svg aria-hidden="true" width="9" height="16" viewBox="0 0 9 16"><path d="M1.5 2l6 6l-6 6" /></svg>
					</button>
				</div>
			</div>
			<button v-else type="button" class="deal-fold" :aria-expanded="String(isReading)" @click="toggleScript">
				<svg aria-hidden="true" width="20" height="17" viewBox="0 0 20 17">
					<path :d="isReading ? 'M2 3h16l-8 11z' : 'M2 14h16L10 3z'" />
				</svg>
				<span>{{ $t("主持人參考讀稿") }}</span>
				<small aria-hidden="true">{{ isReading ? $t("收合") : $t("展開") }}</small>
			</button>
		</div>

		<death-sheet
			v-if="editing > 0"
			:title="$t('{n} 號・{role}', {n: editing, role: $t(roleCard[roles[editing - 1]].text)})"
			:causes="causes"
			:death="deaths[editing] || null"
			:last-day="lastDay"
			@save="saveDeath"
			@close="editing = 0"
		></death-sheet>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import {t} from "@/assets/js/i18n.js";
import overlay from "@/assets/js/overlay.js";
import topBar from "@/components/deal/topBar.vue";
import deathSheet from "@/components/deal/deathSheet.vue";
import hostScript from "@/components/deal/hostScript.vue";
import {roleCard} from "@/assets/js/const.js";
import {campOf, countCamps} from "@/assets/js/roles.js";
import {listCauses, shortCause} from "@/assets/js/hosting.js";
import {saveHostGame} from "@/assets/js/deal.js";
import {canVote, hostVotes} from "@/assets/js/room.js";
import {roundInProgress} from "@/assets/js/voting.js";

const REFRESH_MS = 4000;
// 這麼久都沒人投票、也沒碰手機，就先停
const IDLE_MS = 60 * 60 * 1000;

export default {
	components: {topBar, deathSheet, hostScript},
	mixins: [overlay],
	emits: ["vote", "votes", "death"],
	props: {
		game: {type: Object, required: true},
		roles: {type: Array, required: true},
		// 每個座位的暱稱，沒填是空字串
		names: {type: Array, required: true},
		// 投票狀況，還沒讀到是 null
		votes: {type: Object, default: null},
		// 投票操作區打開時由它更新
		isVoting: {type: Boolean, default: false},
	},
	data: function() {
		return {
			roleCard: roleCard,
			editing: 0,
			isReading: false,
		};
	},
	computed: {
		// 跟著這一場存在主持人的手機，重新發牌就是新的一場，自然清空
		deaths: function() {
			return this.game.deaths || {};
		},
		lastDay: function() {
			return this.game.lastDay || 1;
		},
		tab: function() {
			return this.game.scriptTab || 0;
		},
		inProgress: function() {
			return roundInProgress(this.votes);
		},
		causes: function() {
			return listCauses(this.roles);
		},
		aliveText: function() {
			var alive = this.roles.filter((roleID, index) => !this.deaths[index + 1]);
			var camps = countCamps(_.countBy(alive));
			return t("存活 {n} 人：{w} 狼・{g} 神・{v} 民", {
				n: alive.length,
				w: camps.wolves,
				g: camps.priesthood,
				v: camps.villagers,
			});
		},
	},
	watch: {
		isVoting: function() {
			this.watchVotes();
		},
	},
	created: function() {
		this.watchVotes();
		document.addEventListener("visibilitychange", this.watchVotes);
	},
	beforeUnmount: function() {
		this.isLeft = true;
		clearTimeout(this.timer);
		document.removeEventListener("visibilitychange", this.watchVotes);
	},
	methods: {
		// 看有沒有人投票
		watchVotes: function() {
			this.lastChange = Date.now();
			this.loadVotes();
		},
		loadVotes: async function() {
			clearTimeout(this.timer);
			// 重新開始時，還沒回來的那一次就不算
			var order = (this.order = (this.order || 0) + 1);
			if (!canVote(this.game) || this.isVoting || document.hidden || this.isLeft) {
				return;
			}
			try {
				var votes = await hostVotes(this.game, "ballots");
				if (order != this.order || this.isLeft) {
					return;
				}
				if (!_.isEqual(votes, this.votes)) {
					this.lastChange = Date.now();
					this.$emit("votes", votes);
				}
			} catch (e) {
				if (order != this.order || this.isLeft || e.message == "gone") {
					return;
				}
				// 連不上就等下一次
			}
			this.isIdle = Date.now() - this.lastChange > IDLE_MS;
			if (!this.isIdle) {
				this.timer = setTimeout(this.loadVotes, REFRESH_MS);
			}
		},
		// 碰了手機就繼續
		wake: function() {
			this.lastChange = Date.now();
			if (this.isIdle) {
				this.isIdle = false;
				this.loadVotes();
			}
		},
		campOf: campOf,
		shortCause: shortCause,
		canVote: canVote,
		saveDeath: function(death) {
			this.$emit("death", this.editing, death);
		},
		toggleScript: function() {
			if (this.isReading) {
				this.$refs.script.close();
			} else {
				this.isReading = true;
				this.$el.scrollTop = 0;
			}
		},
		chooseTab: function(tab) {
			this.game.scriptTab = tab;
			saveHostGame(this.game);
		},
	},
};
</script>
