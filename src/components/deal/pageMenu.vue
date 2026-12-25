<template>
	<div>
		<button type="button" class="deal-menu-btn" :aria-label="$t('選單')" @click="isOpen = true">
			<svg aria-hidden="true" width="20" height="16" viewBox="0 0 20 16">
				<path d="M1 2h18M1 8h18M1 14h18" stroke="currentColor" stroke-width="2.4" />
			</svg>
		</button>
		<div v-if="isOpen" class="deal-mask bottom" @click.self="isOpen = false">
			<div class="deal-sheet" role="dialog" aria-modal="true" :aria-label="$t('選單')">
				<h2>{{ $t("選單") }}</h2>
				<button type="button" @click="choose('isShowIntro')">{{ $t("角色介紹") }}</button>
				<!-- 2020 年的筆記頁只有中文 -->
				<button v-if="language == 'zh-Hant'" type="button" @click="$router.push('/note')">
					{{ $t("玩家筆記") }}<span class="deal-small">{{ $t("測試中") }}</span>
				</button>
				<button v-if="$route.path != '/'" type="button" @click="$router.push('/')">{{ $t("回首頁重新開局") }}</button>
				<button type="button" @click="choose('isShowLanguage')">
					{{ $t("語言") }}<template v-if="language != 'en'"> Language</template><span class="deal-small">{{ languageName }}</span>
				</button>
				<button type="button" @click="choose('isShowDonateModal')">{{ $t("贊助支持") }}</button>
				<a href="https://www.facebook.com/wkap.fun" target="_blank" rel="noopener" @click="isOpen = false">
					{{ $t("Facebook 粉絲專頁") }}
				</a>
				<div class="deal-sheet-close">
					<button type="button" class="deal-btn dark" @click="isOpen = false">{{ $t("關閉") }}</button>
				</div>
			</div>
		</div>
		<role-intro v-if="isShowIntro" :game-roles="gameRoles" @close="isShowIntro = false"></role-intro>
		<donate-dialog v-if="isShowDonateModal" @close="isShowDonateModal = false"></donate-dialog>
		<language-picker v-if="isShowLanguage" @close="isShowLanguage = false"></language-picker>
	</div>
</template>

<script>
import roleIntro from "@/components/deal/roleIntro.vue";
import donateDialog from "@/components/deal/donateDialog.vue";
import languagePicker from "@/components/deal/languagePicker.vue";
import {getLanguage, LANGUAGES} from "@/assets/js/i18n.js";

export default {
	components: {roleIntro, donateDialog, languagePicker},
	props: {
		gameRoles: {type: Array, default: () => []},
	},
	data: function() {
		return {
			isOpen: false,
			isShowIntro: false,
			isShowDonateModal: false,
			isShowLanguage: false,
			language: getLanguage(),
			languageName: LANGUAGES.find(({id}) => id == getLanguage()).name,
		};
	},
	methods: {
		choose: function(name) {
			this.isOpen = false;
			this[name] = true;
		},
	},
};
</script>
