<template>
	<div ref="tabs" class="deal-rounds">
		<button
			v-for="id in rounds"
			:key="id"
			type="button"
			:aria-pressed="String(id == round)"
			:aria-label="roundName(id) + (done.indexOf(id) >= 0 ? '，' + doneText : '')"
			@click="$emit('choose', id)"
		>
			{{ roundName(id) }}
			<svg v-if="done.indexOf(id) >= 0" aria-hidden="true" width="14" height="12" viewBox="0 0 14 12">
				<path d="M1 6l4 4l8-9" fill="none" stroke="currentColor" stroke-width="2.6" />
			</svg>
		</button>
	</div>
</template>

<script>
import {listRounds, roundName} from "@/assets/js/voting.js";

export default {
	props: {
		state: {type: Object, required: true},
		round: {type: String, required: true},
		// 要打勾的那幾輪
		done: {type: Array, required: true},
		doneText: {type: String, required: true},
	},
	computed: {
		rounds: function() {
			return listRounds(this.state);
		},
	},
	watch: {
		round: "showCurrent",
	},
	mounted: function() {
		this.showCurrent();
	},
	methods: {
		roundName: roundName,
		// 天數多的時候要左右滑，把目前這一輪滑到中間
		showCurrent: function() {
			this.$nextTick(() => {
				var tabs = this.$refs.tabs;
				var tab = tabs.children[this.rounds.indexOf(this.round)];
				if (tab) {
					tabs.scrollLeft = tab.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2;
				}
			});
		},
	},
};
</script>
