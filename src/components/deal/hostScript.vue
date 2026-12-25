<template>
	<section class="deal-reader" :aria-label="$t('主持人參考讀稿')">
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
			<div class="deal-script-tip">{{ $t("大字照著念，括號裡的小字是給你看的提示。") }}</div>
			<section v-for="block in scripts[tab].blocks" :key="block.name" class="deal-script">
				<div class="deal-script-head">
					<h2>{{ block.name }}</h2>
					<!-- 出局的號碼用紅線劃掉 -->
					<div v-if="block.isOut">
						<s>{{ $t("{n} 號", {n: listText(block.numbers.map((item) => item.number))}) }}</s>
						<div class="deal-script-tip">{{ $t("（仍要唸完）") }}</div>
					</div>
					<div v-else-if="block.numbers">
						{{ $t("#號碼前面") }}<template v-for="(item, index) in block.numbers" :key="item.number"
							><template v-if="index > 0">{{ $t("、") }}</template
							><component :is="item.isOut ? 's' : 'span'">{{ item.number }}</component></template
						>
						{{ $t("號#號碼後面") }}
					</div>
					<div v-else>{{ block.note }}</div>
				</div>
				<template v-for="(line, index) in block.lines" :key="index">
					<div v-if="line.say" class="deal-script-say">
						{{ line.say }}<span v-if="line.then">{{ line.then }}</span>
					</div>
					<div v-else class="deal-script-tip">{{ $t("（{text}）", {text: line.tip}) }}</div>
				</template>
				<button v-if="block.hasVote && canVote" type="button" class="deal-btn dark strong" @click="$emit('vote')">
					{{ $t("打開投票") }}
				</button>
			</section>
			<div class="deal-note center">{{ scripts[tab].ending }}</div>
		</div>
	</section>
</template>

<script>
import {listText} from "@/assets/js/i18n.js";
import overlay from "@/assets/js/overlay.js";
import {getScripts} from "@/assets/js/hosting.js";

export default {
	mixins: [overlay],
	emits: ["vote", "choose"],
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
		listText: listText,
		choose: function(index) {
			this.$emit("choose", index);
			this.$refs.scroll.scrollTop = 0;
		},
	},
};
</script>
