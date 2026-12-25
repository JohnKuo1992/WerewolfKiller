<template>
	<!-- 發牌前先問怎麼玩，整桌只問主持人一次 -->
	<div class="deal-mask">
		<div class="deal-dialog modes" role="dialog" aria-modal="true" :aria-label="$t('請問你們是？')">
			<h2><center-text :text="$t('請問你們是？')"></center-text></h2>
			<button type="button" :class="{last: last == 'local'}" @click="$emit('choose', 'local')">
				<b>{{ $t("現場玩家") }}</b>
				<em v-if="last == 'local'">{{ $t("上次選的") }}</em>
			</button>
			<button type="button" :class="{last: last == 'online'}" @click="$emit('choose', 'online')">
				<b>{{ $t("線上會議玩家") }}</b>
				<em v-if="last == 'online'">{{ $t("上次選的") }}</em>
				<span>{{ $t("可使用連線投票功能") }}</span>
				<small>{{ $t("現場玩家也可以選這個\n但需要所有人都願意用手機投票") }}</small>
			</button>
			<button type="button" class="plain" @click="$emit('cancel')">{{ $t("先不發牌") }}</button>
		</div>
	</div>
</template>

<script>
import centerText from "@/components/deal/centerText.vue";

export default {
	components: {centerText},
	emits: ["choose", "cancel"],
	props: {
		// 上次選的玩法，沒有就是空字串
		last: {type: String, default: ""},
	},
};
</script>
