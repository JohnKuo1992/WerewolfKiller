<template>
	<section class="deal-reader" aria-label="主持人參考讀稿">
		<div class="deal-tabs three">
			<button
				v-for="(script, index) in scripts"
				:key="index"
				type="button"
				:aria-pressed="String(index == tab)"
				@click="choose(index)"
			>
				{{ script.name }}
			</button>
		</div>
		<div ref="scroll" class="deal-reader-scroll">
			<div class="deal-script-tip">大字照著念，括號裡的小字是給你看的提示。</div>
			<section v-for="block in scripts[tab].blocks" :key="block.name" class="deal-script">
				<div class="deal-script-head">
					<h2>{{ block.name }}</h2>
					<!-- 出局的號碼用紅線劃掉 -->
					<div v-if="block.isOut">
						<s>{{ block.numbers.map((item) => item.number).join("、") }} 號</s>
						<div class="deal-script-tip">（仍要唸完）</div>
					</div>
					<div v-else-if="block.numbers">
						<template v-for="(item, index) in block.numbers"
							><template v-if="index > 0">、</template
							><component :is="item.isOut ? 's' : 'span'" :key="item.number">{{ item.number }}</component></template
						>
						號
					</div>
					<div v-else>{{ block.note }}</div>
				</div>
				<template v-for="(line, index) in block.lines">
					<div v-if="line.say" :key="index" class="deal-script-say">
						{{ line.say }}<span v-if="line.then">{{ line.then }}</span>
					</div>
					<div v-else :key="index" class="deal-script-tip">（{{ line.tip }}）</div>
				</template>
				<button v-if="block.hasVote && canVote" type="button" class="deal-btn dark strong" @click="$emit('vote')">
					打開投票
				</button>
			</section>
			<div class="deal-note center">{{ scripts[tab].ending }}</div>
		</div>
	</section>
</template>

<script>
import overlay from "@/assets/js/overlay.js";
import {getScripts} from "@/assets/js/hosting.js";

export default {
	mixins: [overlay],
	props: {
		roles: {type: Array, required: true},
		deaths: {type: Object, required: true},
		canVote: {type: Boolean, required: true},
		// 上次看到哪一頁
		tab: {type: Number, required: true},
	},
	computed: {
		scripts: function() {
			return getScripts(this.roles, this.deaths);
		},
	},
	methods: {
		choose: function(index) {
			this.$emit("choose", index);
			this.$refs.scroll.scrollTop = 0;
		},
	},
};
</script>
