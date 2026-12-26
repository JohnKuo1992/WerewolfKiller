<template>
	<!-- 從下面滑出來的常用組合，點一組就套用並收起來 -->
	<div class="deal-mask bottom" @click.self="close">
		<div class="deal-sheet presets" role="dialog" aria-modal="true" :aria-label="$t('常用組合')">
			<h2>{{ $t("{n} 人常用組合", {n: playerNum}) }}</h2>
			<div class="deal-preset-list">
				<button
					v-for="(setting, index) in choices"
					:key="index"
					type="button"
					class="deal-preset"
					:aria-pressed="String(index == chosenIndex)"
					@click="choose(setting)"
				>
					<span class="deal-preset-text">
						<b>{{ $t(setting.title) }}<em v-if="isLast(setting)">{{ $t("上次選的") }}</em></b>
						<span><i class="deal-dot wolves">{{ $t("狼#一個字") }}</i>{{ listRoles(setting.countOfRole, "wolves") }}</span>
						<span v-if="listRoles(setting.countOfRole, 'priesthood')">
							<i class="deal-dot priesthood">{{ $t("神#一個字") }}</i>{{ listRoles(setting.countOfRole, "priesthood") }}
						</span>
					</span>
					<svg class="deal-check" aria-hidden="true" width="26" height="26" viewBox="0 0 26 26">
						<circle cx="13" cy="13" r="11" />
						<path d="M8 13l4 4l7-8" />
					</svg>
				</button>
			</div>
			<div class="deal-sheet-close">
				<button type="button" class="deal-btn dark" @click="close">{{ $t("關閉") }}</button>
			</div>
		</div>
	</div>
</template>

<script>
import overlay from "@/assets/js/overlay.js";
import {listRoles} from "@/assets/js/roles.js";

export default {
	mixins: [overlay],
	emits: ["choose"],
	props: {
		playerNum: {type: Number, required: true},
		choices: {type: Array, required: true},
		chosenIndex: {type: Number, required: true},
		// 是不是上一場選的
		isLast: {type: Function, required: true},
	},
	methods: {
		listRoles: listRoles,
		choose: function(setting) {
			this.$emit("choose", setting);
			this.close();
		},
	},
};
</script>
