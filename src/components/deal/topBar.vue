<template>
	<div class="deal-top">
		<button type="button" :aria-label="$t('返回')" @click="$emit('back')">
			<svg aria-hidden="true" width="14" height="24" viewBox="0 0 14 24">
				<path d="M12 2L2 12l10 10" />
			</svg>
		</button>
		<h1 class="deal-title center">{{ title }}</h1>
	</div>
</template>

<script>
export default {
	emits: ["back"],
	props: {
		title: {type: String, required: true},
	},
};
</script>
