<template>
	<!-- 還沒記任何票時，一隻手指示範先點誰、再點誰。蓋在圓圈上，不擋點擊；號碼的顏色由 deal-ring 的 demo 樣式變 -->
	<div class="deal-demo" aria-hidden="true" :style="{'--far': `${to.x - from.x}px`}">
		<svg :viewBox="`0 0 ${size.width} ${size.height}`">
			<path class="trail" pathLength="1" :d="`M${from.x + radius + 3} ${from.y}H${tip - 11}`" />
			<path class="head" :d="`M${tip} ${from.y}l-12 -6v12Z`" />
			<circle class="tap" :cx="from.x" :cy="from.y" :r="radius" />
			<circle class="tap second" :cx="to.x" :cy="to.y" :r="radius" />
			<g :transform="`translate(${from.x - 16} ${from.y + 9})`">
				<g class="hand">
					<path class="finger" :d="HAND" />
				</g>
			</g>
		</svg>
		<div class="steps" :style="{top: `${(Math.max(158, from.y + 52) / size.height) * 100}%`}">
			<div><i>1</i>{{ $t("先點投票的人") }}</div>
			<div class="second"><i>2</i>{{ $t("再點他投給誰") }}</div>
		</div>
	</div>
</template>

<script>
const HAND =
	"M14.5 5.5a4.2 4.2 0 0 1 8.4 0V20.5l1.2-.2a4 4 0 0 1 4.3 2.3 4 4 0 0 1 5.6 2 3.9 3.9 0 0 1 5.7 3.5V35c0 7.5-5 12.5-12.5 12.5h-3.7c-4.5 0-7.7-2-10-5.7L5.8 29.8c-1.2-2-.6-4.2 1.2-5.2 1.7-1 3.8-.5 5 1.1l2.5 3.3Z";

export default {
	props: {
		// 圓圈的大小、兩個號碼的位置和半徑
		size: {type: Object, required: true},
		from: {type: Object, required: true},
		to: {type: Object, required: true},
		radius: {type: Number, required: true},
	},
	computed: {
		// 箭頭停在被投的號碼旁邊
		tip: function() {
			return this.to.x - this.radius - 3;
		},
	},
	created: function() {
		this.HAND = HAND;
	},
};
</script>
