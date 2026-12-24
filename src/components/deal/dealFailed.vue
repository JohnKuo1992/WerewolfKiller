<template>
	<confirm-dialog
		title="連不上伺服器"
		ok-text="再試一次"
		second-text="改用不登記座位的發牌"
		cancel-text="取消"
		@ok="$emit('retry')"
		@second="$emit('local')"
		@cancel="$emit('cancel')"
	>
		座位登記需要網路。<br />不登記也能玩，<br />但防不了換瀏覽器偷看。
	</confirm-dialog>
</template>

<script>
import confirmDialog from "@/components/deal/confirmDialog.vue";

export default {
	components: {confirmDialog},
};
</script>
