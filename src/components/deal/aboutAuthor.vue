<template>
	<div class="deal-overlay">
		<div class="deal-content deal-about">
			<div class="deal-bar">
				<button type="button" class="deal-back" :aria-label="$t('返回')" @click="close">‹</button>
				<h1 class="deal-title">{{ $t("關於作者") }}</h1>
			</div>
			<div class="deal-about-me">
				<div><img v-for="channel in channels" :key="channel.url" :src="channel.img" :alt="channel.name" /></div>
				<b>GameBoy1992</b>
				<div>{{ $t("因為玩線上遊戲，取了 GameBoy 這個 ID") }}</div>
			</div>
			<section>
				<h2>{{ $t("簡介") }}</h2>
				<!-- 時間線：黃點和往下的線 -->
				<p class="deal-timeline">
					<b>{{ $t("2020 年，疫情期間") }}</b>
					{{ $t("為了讓喜歡玩狼人殺的朋友更方便，\n我做了這個簡單的網站\nwkap.fun（狼人殺輔助程式）第一版") }}
				</p>
				<p class="deal-timeline">
					<b>{{ $t("2026 年底，AI 普及後") }}</b>
					{{ $t("重新優化上線\n以 werewolfcards.com 再次推出。") }}
				</p>
			</section>
			<section>
				<h2>{{ $t("聯絡我") }}</h2>
				<p>{{ $t("這是我的 YouTube 頻道：") }}</p>
				<a v-for="channel in channels" :key="channel.url" class="deal-channel" :href="channel.url" target="_blank" rel="noopener">
					<svg aria-hidden="true" width="28" height="20" viewBox="0 0 28 20">
						<rect width="28" height="20" rx="5" fill="#d23435" />
						<path d="M11 5.5l7.5 4.5l-7.5 4.5z" fill="#fff" />
					</svg>
					<span>
						<span class="deal-small">{{ channel.type }}</span>
						<b>{{ channel.name }}</b>
					</span>
					<svg aria-hidden="true" width="9" height="16" viewBox="0 0 9 16">
						<path d="M1.5 2l6 6l-6 6" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
					</svg>
				</a>
				<p>
					{{ $t("有想法或想回報問題，歡迎寫信給我：") }}
					<a :href="'mailto:' + email">{{ email }}</a>
				</p>
			</section>
			<div class="deal-actions">
				<a class="deal-btn" :href="donateUrl" target="_blank" rel="noopener" @click="sendEvent('donate', {place: 'about'})">☕ {{ $t("請作者喝杯咖啡") }}</a>
			</div>
		</div>
	</div>
</template>

<script>
import {sendEvent} from "@/assets/js/events.js";
import overlay from "@/assets/js/overlay.js";
import {DONATE_URL, listChannels} from "@/assets/js/author.js";
import {EMAIL} from "@/assets/js/contact.js";

export default {
	mixins: [overlay],
	data: function() {
		return {channels: listChannels(), donateUrl: DONATE_URL, email: EMAIL};
	},
	methods: {sendEvent: sendEvent},
};
</script>
