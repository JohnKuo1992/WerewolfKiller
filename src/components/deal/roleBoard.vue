<template>
	<!-- 首頁的全部角色：狼人在左、好人在右，亮起來的是這場有的 -->
	<div>
		<div class="deal-board">
			<section v-for="side in sides" :key="side.camp">
				<button type="button" class="deal-board-head" @click="introCamp = side.camp">
					{{ $t(side.name) }}
					<svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18">
						<circle cx="9" cy="9" r="7.5" />
						<path d="M9 8.5v4M9 5.5v.1" />
					</svg>
				</button>
				<button
					v-for="id in side.roles"
					:key="id"
					type="button"
					class="deal-board-role"
					:class="roleCard[id].position"
					:aria-pressed="String(picks[id] > 0)"
					:disabled="isFull && !picks[id]"
					@click="$emit('change', id, picks[id] > 0 ? 0 : 1)"
				>
					{{ $t(roleCard[id].text) }}
				</button>
				<div v-if="side.camp == 'bad'" class="deal-board-count">
					<button
						type="button"
						:aria-label="$t('減少狼人')"
						:disabled="!picks.werewolves"
						@click="$emit('change', 'werewolves', picks.werewolves - 1)"
					>
						−
					</button>
					<div class="deal-board-role wolves" :class="{on: picks.werewolves > 0}">{{ $t("狼人") }}</div>
					<span aria-live="polite">x{{ picks.werewolves }}</span>
					<button
						type="button"
						:aria-label="$t('增加狼人')"
						:disabled="isFull"
						@click="$emit('change', 'werewolves', picks.werewolves + 1)"
					>
						+
					</button>
				</div>
				<div v-else class="deal-board-count">
					<div class="deal-board-role villagers" :class="{on: villagers > 0}">{{ $t("平民") }}</div>
					<span>x{{ villagers }}</span>
				</div>
			</section>
		</div>
		<role-intro v-if="introCamp" :camp="introCamp" @close="introCamp = ''"></role-intro>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import roleIntro from "@/components/deal/roleIntro.vue";
import {roleCard} from "@/assets/js/const.js";

// 狼人和平民有數量，另外畫在最下面
const listCamp = (camp) => _.keys(roleCard).filter((id) => roleCard[id].camp == camp && id != "werewolves" && id != "villagers");

export default {
	components: {roleIntro},
	emits: ["change"],
	props: {
		// 除了平民以外，每個角色有幾個
		picks: {type: Object, required: true},
		// 剩下的名額都是平民
		villagers: {type: Number, required: true},
	},
	data: function() {
		return {
			roleCard: roleCard,
			sides: [
				{camp: "bad", name: "狼人陣營", roles: listCamp("bad")},
				{camp: "good", name: "好人陣營", roles: listCamp("good")},
			],
			// 正在看哪一邊的角色介紹
			introCamp: "",
		};
	},
	computed: {
		isFull: function() {
			return this.villagers <= 0;
		},
	},
};
</script>
