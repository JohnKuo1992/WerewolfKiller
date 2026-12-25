<template>
	<div class="deal-mask">
		<div class="deal-dialog" role="dialog" aria-modal="true" :aria-label="$t('選警長')">
			<h2><center-text :text="isNew ? $t('誰當選警長？') : $t('現在誰是警長？')"></center-text></h2>
			<div v-if="isNew && suggested > 0">{{ $t("先幫你選了票數最高的") }}</div>
			<div v-else-if="!isNew">{{ $t("警徽移交時，選新的警長") }}</div>
			<div class="deal-sheriff-grid">
				<button
					v-for="i in playerNum"
					:key="i"
					type="button"
					:aria-label="$t('{n} 號', {n: i})"
					:aria-pressed="String(i == number)"
					@click="number = i"
				>
					{{ i }}<sheriff-star v-if="i == number" corner></sheriff-star>
				</button>
			</div>
			<button type="button" class="deal-btn" :disabled="number == 0" @click="finish(number)">
				{{ number > 0 ? $t("{n} 號當警長", {n: number}) : $t("請選號碼") }}
			</button>
			<button v-if="!isNew" type="button" class="deal-btn dark" @click="finish(0)">{{ $t("沒有警長") }}</button>
			<button type="button" class="deal-btn dark" @click="close">{{ $t("取消") }}</button>
		</div>
	</div>
</template>

<script>
import overlay from "@/assets/js/overlay.js";
import centerText from "@/components/deal/centerText.vue";
import sheriffStar from "@/components/deal/sheriffStar.vue";

export default {
	components: {centerText, sheriffStar},
	mixins: [overlay],
	emits: ["save"],
	props: {
		playerNum: {type: Number, required: true},
		// 先選好的號碼，0 表示沒有
		suggested: {type: Number, required: true},
		// 第一次選警長，還是之後要更換
		isNew: {type: Boolean, required: true},
	},
	data: function() {
		return {number: this.suggested};
	},
	methods: {
		finish: function(number) {
			if (!this.isClosing) {
				this.$emit("save", number);
				this.close();
			}
		},
	},
};
</script>
