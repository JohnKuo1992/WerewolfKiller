<template>
	<div class="deal-mask">
		<div class="deal-dialog" role="dialog" aria-modal="true" :aria-label="$t('贊助支持')">
			<h2>{{ $t("贊助支持") }}</h2>
			<div class="deal-dialog-text">{{ $t("你喜歡這個程式嗎？\n歡迎透過一杯咖啡的錢\n來贊助支持我們\n我們會繼續努力") }}</div>
			<!-- 街口只有台灣能用 -->
			<template v-if="isTaiwan">
				<a class="deal-donate" href="https://www.jkopay.com/transfer?j=Transfer:900533530" target="_blank" rel="noopener">
					<img :src="jkospayImg" :alt="$t('街口支付')" />
				</a>
				<div class="deal-small">{{ $t("（不限金額，10塊也能贊助哦！）") }}</div>
			</template>
			<a class="deal-donate deal-btn" href="https://www.buymeacoffee.com/johnkuo" target="_blank" rel="noopener">
				☕ Buy me a coffee
			</a>
			<div class="deal-small">{{ $t("（透過PayPal使用信用卡，最低1美元）") }}</div>
			<button type="button" class="deal-btn dark" @click="$emit('close')">{{ $t("關閉") }}</button>
		</div>
	</div>
</template>

<script>
import jkospayImg from "@/assets/img/jkospay.png";
import {getLanguage} from "@/assets/js/i18n.js";

export default {
	emits: ["close"],
	data: function() {
		return {
			isTaiwan: getLanguage() == "zh-Hant",
			jkospayImg: jkospayImg,
		};
	},
};
</script>
