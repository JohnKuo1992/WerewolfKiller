<template>
	<div class="deal-mask">
		<div class="deal-dialog" role="dialog" aria-modal="true" :aria-label="$t('請作者喝杯咖啡')">
			<div class="deal-donate-cup" aria-hidden="true">☕</div>
			<h2>{{ $t("請作者喝杯咖啡") }}</h2>
			<div class="deal-dialog-text">{{ $t("如果你覺得好用的話，\n歡迎請我喝杯咖啡，\n我會繼續把它做得更好。") }}</div>
			<a class="deal-btn" :href="donateUrl" target="_blank" rel="noopener" @click="sendEvent('donate', {place: 'menu'})">{{ $t("前往贊助") }}</a>
			<div class="deal-small">{{ $t("會打開 Buy Me a Coffee，最低1美元就可贊助") }}</div>
			<button type="button" class="deal-btn dark" @click="$emit('close')">{{ $t("關閉") }}</button>
		</div>
	</div>
</template>

<script>
import {DONATE_URL} from "@/assets/js/author.js";
import {sendEvent} from "@/assets/js/events.js";

export default {
	emits: ["close"],
	data: function() {
		return {donateUrl: DONATE_URL};
	},
	methods: {sendEvent: sendEvent},
};
</script>
