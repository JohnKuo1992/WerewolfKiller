<template>
	<div class="deal-mask pad">
		<div ref="sheet" class="deal-death" role="dialog" aria-modal="true" :aria-label="title" tabindex="-1">
			<h2>{{ title }}</h2>
			<div class="deal-death-day">
				<b>{{ $t("第幾天出局") }}</b>
				<button type="button" :aria-label="$t('減少一天')" :disabled="day <= 1" @click="day--">−</button>
				<span aria-live="polite">{{ day }}</span>
				<button type="button" :aria-label="$t('增加一天')" :disabled="day >= 30" @click="day++">+</button>
			</div>
			<b>{{ $t("怎麼出局的（選填）") }}</b>
			<div class="deal-death-causes">
				<button
					v-for="item in causes"
					:key="item.id"
					type="button"
					:aria-pressed="String(item.id == cause)"
					@click="cause = item.id == cause ? '' : item.id"
				>
					{{ item.text }}
				</button>
			</div>
			<button type="button" class="deal-btn" @click="finish({day: day, cause: cause})">
				{{ death ? $t("儲存") : $t("記錄出局") }}
			</button>
			<div class="deal-death-more">
				<button v-if="death" type="button" class="deal-btn dark" @click="finish(null)">{{ $t("恢復存活") }}</button>
				<button type="button" class="deal-btn dark" @click="close">{{ $t("取消") }}</button>
			</div>
		</div>
	</div>
</template>

<script>
import overlay from "@/assets/js/overlay.js";

export default {
	mixins: [overlay],
	emits: ["save"],
	props: {
		title: {type: String, required: true},
		causes: {type: Array, required: true},
		// 已經有的紀錄；還活著就是 null
		death: {type: Object, default: null},
		// 還沒有紀錄時，預設第幾天
		lastDay: {type: Number, required: true},
	},
	data: function() {
		return {
			day: this.death ? this.death.day : this.lastDay,
			cause: this.death ? this.death.cause : "",
		};
	},
	mounted: function() {
		this.$refs.sheet.focus();
	},
	methods: {
		// death 是 null 表示恢復存活
		finish: function(death) {
			if (!this.isClosing) {
				this.$emit("save", death);
				this.close();
			}
		},
	},
};
</script>
