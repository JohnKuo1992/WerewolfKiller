<template>
	<confirm-dialog
		:title="$t('連不上伺服器')"
		:text="
			isOnline
				? $t('座位登記和連線投票需要網路。\n不登記也能玩，\n但不能連線投票，\n也防不了換瀏覽器偷看。')
				: $t('座位登記需要網路。\n不登記也能玩，\n但防不了換瀏覽器偷看。')
		"
		:ok-text="$t('再試一次')"
		:second-text="$t('改用不登記座位的發牌')"
		:cancel-text="$t('取消')"
		@ok="$emit('retry')"
		@second="$emit('local')"
		@cancel="$emit('cancel')"
	></confirm-dialog>
</template>

<script>
import confirmDialog from "@/components/deal/confirmDialog.vue";

export default {
	components: {confirmDialog},
	emits: ["retry", "local", "cancel"],
	props: {
		// 選了線上會議玩家
		isOnline: {type: Boolean, required: true},
	},
};
</script>
