<template>
	<div class="deal-mask">
		<div class="deal-dialog" role="dialog" aria-modal="true" aria-label="選警長">
			<h2>{{ isNew ? "誰當選警長？" : "現在誰是警長？" }}</h2>
			<div v-if="isNew && suggested > 0">先幫你選了票數最高的</div>
			<div v-else-if="!isNew">警徽移交時，選新的警長</div>
			<div class="deal-sheriff-grid">
				<button
					v-for="i in playerNum"
					:key="i"
					type="button"
					:aria-label="i + ' 號'"
					:aria-pressed="String(i == number)"
					@click="number = i"
				>
					{{ i }}<sheriff-star v-if="i == number" corner></sheriff-star>
				</button>
			</div>
			<button type="button" class="deal-btn" :disabled="number == 0" @click="finish(number)">
				{{ number > 0 ? `${number} 號當警長` : "請選號碼" }}
			</button>
			<button v-if="!isNew" type="button" class="deal-btn dark" @click="finish(0)">沒有警長</button>
			<button type="button" class="deal-btn dark" @click="close">取消</button>
		</div>
	</div>
</template>

<script>
import overlay from "@/assets/js/overlay.js";
import sheriffStar from "@/components/deal/sheriffStar.vue";

export default {
	components: {sheriffStar},
	mixins: [overlay],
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
