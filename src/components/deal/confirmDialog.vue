<template>
	<div class="deal-mask">
		<div class="deal-dialog" role="alertdialog" aria-modal="true" :aria-label="title">
			<h2>
				<center-text :text="title"></center-text><span v-if="subtitle" class="deal-dialog-name">{{ subtitle }}</span>
			</h2>
			<div>
				<div v-if="text" class="deal-dialog-text"><center-text :text="text"></center-text></div>
				<slot></slot>
			</div>
			<button ref="ok" type="button" class="deal-btn" @click="$emit('ok')">{{ okText }}</button>
			<button v-if="secondText" type="button" class="deal-btn dark" @click="$emit('second')">{{ secondText }}</button>
			<button v-if="cancelText" type="button" class="deal-btn dark" @click="$emit('cancel')">{{ cancelText }}</button>
		</div>
	</div>
</template>

<script>
import centerText from "@/components/deal/centerText.vue";

export default {
	components: {centerText},
	emits: ["ok", "second", "cancel"],
	props: {
		title: {type: String, required: true},
		// 標題下面的暱稱
		subtitle: {type: String, default: ""},
		// 說明，用 \n 換行
		text: {type: String, default: ""},
		okText: {type: String, required: true},
		secondText: {type: String, default: ""},
		cancelText: {type: String, default: ""},
	},
	mounted: function() {
		this.$refs.ok.focus();
	},
};
</script>
