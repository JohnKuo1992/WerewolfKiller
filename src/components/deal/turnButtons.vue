<template>
	<!-- 右邊往上是逆時鐘，左邊往上是順時鐘 -->
	<button
		v-for="way in [-1, 1]"
		:key="way"
		type="button"
		class="deal-line-btn turn"
		:class="{right: way > 0}"
		:aria-label="way > 0 ? $t('逆時鐘轉一格') : $t('順時鐘轉一格')"
		@click="$emit('turn', way)"
	>
		<svg aria-hidden="true" width="24" height="24" viewBox="0 0 32 32"><path :d="ARROW" /></svg>
	</button>
</template>

<script>
// 由細到粗、往右上彎的箭頭，左邊那顆左右翻過來
const ARROW =
	"M2.8 26.6L3.9 26.8L5.1 27.0L6.2 27.1L7.4 27.1L8.5 27.1L9.7 26.9L10.8 26.7L12.0 26.5L13.1 26.2L14.2 25.8L15.3 25.3L16.4 24.7L17.4 24.1L18.4 23.5L19.4 22.8L20.3 22.0L21.2 21.1L22.0 20.2L22.8 19.3L23.5 18.3L24.2 17.2L24.8 16.1L25.4 15.0L25.8 13.8L29.3 15.2L23.8 2.7L17.0 11.5L20.6 12.3L20.4 13.2L20.2 14.2L19.9 15.1L19.5 16.0L19.1 16.8L18.6 17.7L18.1 18.5L17.5 19.3L16.9 20.1L16.2 20.8L15.5 21.5L14.7 22.2L13.9 22.8L13.0 23.4L12.1 23.9L11.2 24.3L10.2 24.8L9.3 25.1L8.2 25.4L7.2 25.6L6.2 25.8L5.1 25.9L4.0 25.9L2.9 25.9Z";

// 圓圈左下、右下的旋轉按鈕，放在 deal-ring-box 裡
export default {
	emits: ["turn"],
	created: function() {
		this.ARROW = ARROW;
	},
};
</script>
