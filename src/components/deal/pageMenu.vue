<template>
	<div>
		<button type="button" class="deal-menu-btn" aria-label="選單" @click="isOpen = true">
			<svg aria-hidden="true" width="20" height="16" viewBox="0 0 20 16">
				<path d="M1 2h18M1 8h18M1 14h18" stroke="currentColor" stroke-width="2.4" />
			</svg>
		</button>
		<div v-if="isOpen" class="deal-mask bottom" @click.self="isOpen = false">
			<div class="deal-sheet" role="dialog" aria-modal="true" aria-label="選單">
				<h2>選單</h2>
				<button type="button" @click="choose('isShowIntro')">角色介紹</button>
				<button type="button" @click="$router.push('/note')">玩家筆記<span class="deal-small">測試中</span></button>
				<button v-if="$route.path != '/'" type="button" @click="$router.push('/')">回首頁重新開局</button>
				<button type="button" @click="choose('isShowDonateModal')">贊助支持</button>
				<a href="https://www.facebook.com/wkap.fun" target="_blank" rel="noopener" @click="isOpen = false">
					Facebook 粉絲專頁
				</a>
				<div class="deal-sheet-close">
					<button type="button" class="deal-btn dark" @click="isOpen = false">關閉</button>
				</div>
			</div>
		</div>
		<role-intro v-if="isShowIntro" :game-roles="gameRoles" @close="isShowIntro = false"></role-intro>
		<donate-modal v-if="isShowDonateModal" class="color-deep-gray"></donate-modal>
	</div>
</template>

<script>
import roleIntro from "@/components/deal/roleIntro.vue";
import donateModal from "@/components/common/donateModal.vue";

export default {
	components: {roleIntro, donateModal},
	props: {
		gameRoles: {type: Array, default: () => []},
	},
	data: function() {
		return {
			isOpen: false,
			isShowIntro: false,
			isShowDonateModal: false,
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
