<template>
	<div class="deal-mask">
		<div class="deal-dialog" role="dialog" aria-modal="true" :aria-label="$t('語言')">
			<h2>{{ $t("語言") }}</h2>
			<button
				v-for="language in languages"
				:key="language.id"
				type="button"
				class="deal-btn"
				:class="{dark: language.id != current}"
				:lang="language.id"
				:aria-pressed="String(language.id == current)"
				@click="choose(language.id)"
			>
				{{ language.name }}
			</button>
			<button type="button" class="deal-link" @click="$emit('close')">{{ $t("取消") }}</button>
		</div>
	</div>
</template>

<script>
import {chooseLanguage, getLanguage, LANGUAGES} from "@/assets/js/i18n.js";

export default {
	emits: ["close"],
	data: function() {
		return {languages: LANGUAGES, current: getLanguage()};
	},
	methods: {
		choose: function(id) {
			if (id == this.current) {
				this.$emit("close");
			} else {
				chooseLanguage(id);
			}
		},
	},
};
</script>
