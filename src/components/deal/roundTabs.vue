<template>
	<div ref="tabs" class="deal-rounds">
		<!-- 一天一組，平票接在同一天後面 -->
		<div v-for="day in days" :key="day[0]" class="deal-round-day" :class="{grouped: day.length > 1}">
			<button
				v-for="(id, times) in day"
				:key="id"
				type="button"
				:aria-pressed="String(id == round)"
				:aria-label="roundName(id) + (done.indexOf(id) >= 0 ? $t('，') + doneText : '')"
				@click="$emit('choose', id)"
			>
				{{ times > 0 ? tieName(id) : roundName(id) }}
				<svg v-if="done.indexOf(id) >= 0" aria-hidden="true" width="14" height="12" viewBox="0 0 14 12">
					<path d="M1 6l4 4l8-9" fill="none" stroke="currentColor" stroke-width="2.6" />
				</svg>
			</button>
		</div>
	</div>
</template>

<script>
import {listDays, roundName, tieName} from "@/assets/js/voting.js";

export default {
	emits: ["choose"],
	props: {
		state: {type: Object, required: true},
		round: {type: String, required: true},
		// 要打勾的那幾輪
		done: {type: Array, required: true},
		doneText: {type: String, required: true},
	},
	data: function() {
		return {visited: [this.round]};
	},
	computed: {
		days: function() {
			return listDays(this.state, this.visited, this.round);
		},
	},
	watch: {
		round: function(id) {
			// 按過平票但還沒鎖定，切到別天再回來，那一格也還在
			this.visited.push(id);
			this.showCurrent();
		},
	},
	mounted: function() {
		this.showCurrent();
	},
	methods: {
		roundName: roundName,
		tieName: tieName,
		// 天數多的時候要左右滑，把目前這一輪滑到中間
		showCurrent: function() {
			this.$nextTick(() => {
				var tabs = this.$refs.tabs;
				var tab = tabs.querySelector("[aria-pressed=true]");
				if (tab) {
					tabs.scrollLeft = tab.offsetLeft - tabs.offsetLeft - (tabs.clientWidth - tab.offsetWidth) / 2;
				}
			});
		},
	},
};
</script>
