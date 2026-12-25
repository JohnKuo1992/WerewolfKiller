<template>
	<div class="deal-overlay">
		<div class="deal-content picker">
			<div class="deal-bar">
				<button type="button" class="deal-back" :aria-label="$t('返回')" @click="close">‹</button>
				<h1 class="deal-title">{{ $t("自己挑角色") }}</h1>
				<button type="button" class="deal-link" @click="isShowIntro = true">{{ $t("角色介紹") }}</button>
			</div>

			<section>
				<h2><span class="deal-dot wolves">{{ $t("狼#一個字") }}</span>{{ $t("狼人陣營") }}<small>{{ $t("（共{n}狼）", {n: camps.wolves}) }}</small></h2>
				<div class="deal-picks two">
					<button
						v-for="id in wolves"
						:key="id"
						type="button"
						class="wolves"
						:aria-pressed="String(count[id] > 0)"
						:disabled="isFull && count[id] == 0"
						@click="toggle(id)"
					>
						{{ $t(roleCard[id].text) }}
					</button>
				</div>
				<div class="deal-pick-row" :class="{wolves: count.werewolves > 0}">
					<b>{{ $t("狼人") }}</b>
					<button type="button" :aria-label="$t('減少狼人')" :disabled="count.werewolves == 0" @click="count.werewolves--">
						−
					</button>
					<span class="deal-pick-num" aria-live="polite">{{ count.werewolves }}</span>
					<button type="button" :aria-label="$t('增加狼人')" :disabled="isFull" @click="count.werewolves++">+</button>
				</div>
			</section>

			<section>
				<h2><span class="deal-dot priesthood">{{ $t("神#一個字") }}</span>{{ $t("好人陣營") }}<small>{{ $t("（共{n}神）", {n: camps.priesthood}) }}</small></h2>
				<div class="deal-picks">
					<button
						v-for="id in gods"
						:key="id"
						type="button"
						class="priesthood"
						:aria-pressed="String(count[id] > 0)"
						:disabled="isFull && count[id] == 0"
						@click="toggle(id)"
					>
						{{ $t(roleCard[id].text) }}
					</button>
				</div>
			</section>

			<section>
				<h2><span class="deal-dot villagers">{{ $t("民#一個字") }}</span>{{ $t("平民") }}<small>{{ $t("（共{n}民）", {n: villagers}) }}</small></h2>
				<div class="deal-pick-row" :class="{villagers: villagers > 0}">
					<b>{{ $t("平民 {n} 人", {n: villagers}) }}</b>
					<span class="deal-small">{{ $t("剩下的名額自動補滿") }}</span>
				</div>
			</section>

			<div class="deal-actions">
				<div v-if="problem" class="deal-warn" role="status">{{ problem }}</div>
				<div class="deal-sum">
					{{
						$t("{n} 人 = {w} 狼 + {g} 神 + {v} 民", {
							n: playerNum,
							w: camps.wolves,
							g: camps.priesthood,
							v: villagers,
						})
					}}
				</div>
				<button type="button" class="deal-btn" :disabled="!isPlayable" @click="use">{{ $t("用這組角色") }}</button>
			</div>
		</div>
		<role-intro v-if="isShowIntro" :game-roles="gameRoles" @close="isShowIntro = false"></role-intro>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import {t} from "@/assets/js/i18n.js";
import overlay from "@/assets/js/overlay.js";
import roleIntro from "@/components/deal/roleIntro.vue";
import {roleCard} from "@/assets/js/const.js";
import {countCamps} from "@/assets/js/roles.js";

export default {
	components: {roleIntro},
	mixins: [overlay],
	emits: ["use"],
	props: {
		playerNum: {type: Number, required: true},
		countOfRole: {type: Object, required: true},
	},
	data: function() {
		var ids = _.keys(roleCard);
		return {
			roleCard: roleCard,
			wolves: ids.filter((id) => roleCard[id].position == "wolves" && id != "werewolves"),
			gods: ids.filter((id) => roleCard[id].position == "priesthood"),
			// 平民不放進來，由剩下的名額算出
			count: _.mapValues(_.omit(roleCard, "villagers"), (role) => this.countOfRole[role.id] || 0),
			isShowIntro: false,
		};
	},
	computed: {
		camps: function() {
			return countCamps(this.count);
		},
		villagers: function() {
			return this.playerNum - this.camps.wolves - this.camps.priesthood;
		},
		isFull: function() {
			return this.villagers <= 0;
		},
		result: function() {
			return _.pickBy(Object.assign({}, this.count, {villagers: this.villagers}), (num) => num > 0);
		},
		gameRoles: function() {
			return _.keys(this.result);
		},
		// 沒有狼人或沒有好人都不能玩；沒有神職只提醒，不阻止
		isPlayable: function() {
			return this.camps.wolves > 0 && this.camps.wolves < this.playerNum;
		},
		problem: function() {
			if (this.camps.wolves == 0) {
				return t("至少要有 1 個狼人陣營的角色");
			}
			if (!this.isPlayable) {
				return t("至少要有 1 個好人陣營的角色");
			}
			return this.camps.priesthood == 0 ? t("提醒：這一場沒有神職") : "";
		},
	},
	methods: {
		toggle: function(id) {
			this.count[id] = this.count[id] > 0 ? 0 : 1;
		},
		use: function() {
			this.$emit("use", this.result);
			this.close();
		},
	},
};
</script>
