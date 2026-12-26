<template>
	<div class="deal-overlay">
		<div class="deal-content">
			<div class="deal-bar">
				<button type="button" class="deal-back" :aria-label="$t('返回')" @click="close">‹</button>
				<h1 class="deal-title">{{ $t(camp ? CAMP_NAMES[camp] : "角色介紹") }}</h1>
			</div>
			<div v-if="gameRoles.length > 0" class="deal-tabs">
				<button type="button" :aria-pressed="String(!isAll)" @click="isAll = false">{{ $t("本場角色") }}</button>
				<button type="button" :aria-pressed="String(isAll)" @click="isAll = true">{{ $t("全部角色") }}</button>
			</div>
			<div v-for="id in shownRoles" :key="id" class="deal-intro">
				<div class="deal-intro-head">
					<span class="deal-dot" :class="roleCard[id].position">{{ campOf(id).short }}</span>
					<h2>{{ $t(roleCard[id].text) }}</h2>
					<span class="deal-small">{{ campOf(id).name }}</span>
				</div>
				<div class="deal-intro-text">
					<div v-for="(line, index) in listIntro(id)" :key="index" :class="line.type">{{ line.text }}</div>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import overlay from "@/assets/js/overlay.js";
import {roleCard} from "@/assets/js/const.js";
import {campOf, listIntro} from "@/assets/js/roles.js";

const CAMP_NAMES = {bad: "狼人陣營", good: "好人陣營"};

export default {
	mixins: [overlay],
	props: {
		// 本場有的角色；空的就只顯示全部角色
		gameRoles: {type: Array, default: () => []},
		// 只看一個陣營（bad 或 good）；空的就是全部
		camp: {type: String, default: ""},
		startWithAll: {type: Boolean, default: false},
	},
	data: function() {
		return {
			CAMP_NAMES: CAMP_NAMES,
			roleCard: roleCard,
			isAll: this.startWithAll || this.gameRoles.length == 0,
		};
	},
	computed: {
		shownRoles: function() {
			return _.keys(roleCard).filter((id) => (this.camp ? roleCard[id].camp == this.camp : this.isAll) || this.gameRoles.indexOf(id) >= 0);
		},
	},
	methods: {
		campOf: campOf,
		listIntro: listIntro,
	},
};
</script>
