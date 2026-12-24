<template>
	<div class="deal-overlay">
		<div class="deal-content">
			<h1 class="deal-title center">全部身份</h1>
			<div class="deal-note center">本場 PIN 碼 {{ game.pin }}・請避開其他玩家</div>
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
						<span :class="roleCard[roleID].position">{{ roleCard[roleID].text }}</span>
						<span v-if="deaths[index + 1]" class="deal-role-death">
							<span>第 {{ deaths[index + 1].day }} 天{{ deaths[index + 1].cause ? "・" : "" }}</span
							><span v-if="deaths[index + 1].cause">{{ shortCause(deaths[index + 1].cause) }}</span
							><span v-else>出局</span>
						</span>
					</span>
					<span v-if="!deaths[index + 1]" class="deal-small">{{ campOf(roleID).short }}</span>
				</button>
			</div>
			<div class="center" role="status">
				<b class="deal-alive">{{ aliveText }}</b>
				<div class="deal-small">點號碼可以記錄出局</div>
			</div>
			<div class="deal-actions">
				<button type="button" class="deal-btn secondary" @click="isReading = true">主持人參考讀稿</button>
				<button type="button" class="deal-btn" @click="close">關閉</button>
			</div>
		</div>

		<death-sheet
			v-if="editing > 0"
			:title="`${editing} 號・${roleCard[roles[editing - 1]].text}`"
			:causes="causes"
			:death="deaths[editing] || null"
			:last-day="lastDay"
			@save="saveDeath"
			@close="editing = 0"
		></death-sheet>
		<host-script
			v-if="isReading"
			:roles="roles"
			:deaths="deaths"
			:tab="tab"
			@choose="chooseTab"
			@close="isReading = false"
		></host-script>
	</div>
</template>

<script>
import overlay from "@/assets/js/overlay.js";
import deathSheet from "@/components/deal/deathSheet.vue";
import hostScript from "@/components/deal/hostScript.vue";
import {roleCard} from "@/assets/js/const.js";
import {campOf, countCamps} from "@/assets/js/roles.js";
import {listCauses, shortCause} from "@/assets/js/hosting.js";
import {saveHostGame} from "@/assets/js/deal.js";

export default {
	components: {deathSheet, hostScript},
	mixins: [overlay],
	props: {
		game: {type: Object, required: true},
		roles: {type: Array, required: true},
	},
	data: function() {
		return {
			roleCard: roleCard,
			// 跟著這一場存在主持人的手機，重新發牌就是新的一場，自然清空
			deaths: this.game.deaths || {},
			lastDay: this.game.lastDay || 1,
			tab: this.game.scriptTab || 0,
			editing: 0,
			isReading: false,
		};
	},
	computed: {
		causes: function() {
			return listCauses(this.roles);
		},
		aliveText: function() {
			var alive = this.roles.filter((roleID, index) => !this.deaths[index + 1]);
			var camps = countCamps(_.countBy(alive));
			return `存活 ${alive.length} 人：${camps.wolves} 狼・${camps.priesthood} 神・${camps.villagers} 民`;
		},
	},
	methods: {
		campOf: campOf,
		shortCause: shortCause,
		saveDeath: function(death) {
			var others = _.omit(this.deaths, this.editing);
			this.deaths = death ? Object.assign(others, {[this.editing]: death}) : others;
			if (death) {
				this.lastDay = death.day;
			}
			this.save();
		},
		chooseTab: function(tab) {
			this.tab = tab;
			this.save();
		},
		save: function() {
			Object.assign(this.game, {deaths: this.deaths, lastDay: this.lastDay, scriptTab: this.tab});
			saveHostGame(this.game);
		},
	},
};
</script>
