<template>
	<span>{{ words }}<span v-if="mark" class="deal-hang">{{ last }}<i>{{ mark }}</i></span></span>
</template>

<script>
/*
 * 置中的字。全形問號佔一個字寬，會把前面的字擠歪，所以掛在旁邊、不算寬度。
 * 問號跟最後一個字綁在一起，才不會自己掉到下一行。
 */
export default {
	props: {
		text: {type: String, required: true},
	},
	computed: {
		mark: function() {
			return this.text.slice(-1) == "\uff1f" ? this.text.slice(-1) : "";
		},
		words: function() {
			return this.mark ? this.text.slice(0, -2) : this.text;
		},
		last: function() {
			return this.text.slice(-2, -1);
		},
	},
};
</script>
