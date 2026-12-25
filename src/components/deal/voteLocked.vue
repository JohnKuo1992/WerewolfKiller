<template>
	<div class="deal-overlay">
		<div class="deal-content">
			<top-bar :title="name" @back="close"></top-bar>
			<div class="deal-waiting">
				<!-- 顏色淡一點，免得還沒喊 3、2、1 就被旁邊的人看到 -->
				<div class="deal-waiting-vote">已鎖定，你{{ target === 0 ? "棄票" : `投給 ${target}` }}</div>
				<div>等待主持人喊 3、2、1<br />點亮出號碼<br />並且把手機畫面給大家看</div>
			</div>
			<!-- 亮完按「收起來」會連同這一頁一起關掉，直接回到投票頁 -->
			<div class="deal-actions">
				<button type="button" class="deal-btn show" @click="isShowing = true">亮出號碼</button>
			</div>
		</div>
		<vote-show v-if="isShowing" :number="number" :target="target" @done="finish" @close="isShowing = false"></vote-show>
	</div>
</template>

<script>
import overlay from "@/assets/js/overlay.js";
import topBar from "@/components/deal/topBar.vue";
import voteShow from "@/components/deal/voteShow.vue";

export default {
	components: {topBar, voteShow},
	mixins: [overlay],
	props: {
		name: {type: String, required: true},
		number: {type: Number, required: true},
		target: {type: Number, required: true},
	},
	data: function() {
		return {isShowing: false};
	},
	methods: {
		finish: function() {
			this.$emit("shown");
			this.close();
		},
	},
};
</script>
