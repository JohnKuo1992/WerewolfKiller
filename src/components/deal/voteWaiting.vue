<template>
	<!-- 投完之後：看還有誰沒投，等主持人完成這一輪 -->
	<div class="deal-waiting">
		<div class="deal-waiting-title" role="status">
			<h2 v-if="waiting.length > 0">{{ $t("等待其餘玩家投票中") }}<span class="deal-dots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span></h2>
			<h2 v-else>{{ $t("大家都投完了") }}</h2>
			<div>{{ note || (waiting.length > 0 ? $t("主持人完成此次投票後，就會看到結果") : $t("等主持人完成此次投票，就會看到結果")) }}</div>
		</div>
		<div class="deal-waiting-list">
			<div class="deal-waiting-count">
				<b>{{ $t("已投票") }}</b>
				<b>{{ count }} / {{ count + waiting.length }}</b>
			</div>
			<div class="deal-waiting-bar"><i :style="{width: (count / (count + waiting.length)) * 100 + '%'}"></i></div>
			<template v-if="waiting.length > 0">
				<b>{{ $t("還沒投票") }}</b>
				<ul>
					<li v-for="i in waiting" :key="i"><b>{{ i }}</b>{{ names[i - 1] }}</li>
				</ul>
			</template>
		</div>
		<div class="deal-waiting-mine">
			<template v-if="target > 0">
				{{ $t("你投給") }} <b>{{ $t("{n} 號", {n: target}) }}</b
				>{{ names[target - 1] && $t("（{text}）", {text: names[target - 1]}) }}
			</template>
			<b v-else>{{ $t("你棄票了") }}</b>
		</div>
	</div>
</template>

<script>
import awake from "@/assets/js/awake.js";

export default {
	mixins: [awake],
	props: {
		// 幾個人投了、還在等誰
		count: {type: Number, required: true},
		waiting: {type: Array, required: true},
		names: {type: Array, required: true},
		// 自己投給幾號，0 是棄票
		target: {type: Number, required: true},
		// 沒有訊號之類的狀況，有的話先說明
		note: {type: String, default: ""},
	},
};
</script>
