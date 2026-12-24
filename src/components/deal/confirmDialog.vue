<template>
	<div class="deal-mask">
		<div class="deal-dialog" role="alertdialog" aria-modal="true" :aria-label="title">
			<h2>{{ title }}</h2>
			<div><slot></slot></div>
			<button ref="ok" type="button" class="deal-btn" @click="$emit('ok')">{{ okText }}</button>
			<button v-if="secondText" type="button" class="deal-btn dark" @click="$emit('second')">{{ secondText }}</button>
			<button v-if="cancelText" type="button" class="deal-btn dark" @click="$emit('cancel')">{{ cancelText }}</button>
		</div>
	</div>
</template>

<script>
export default {
	props: {
		title: {type: String, required: true},
		okText: {type: String, required: true},
		secondText: {type: String, default: ""},
		cancelText: {type: String, default: ""},
	},
	mounted: function() {
		this.$refs.ok.focus();
	},
};
</script>
