<template>
	<div class="deal-page main-bg-color">
		<main-menu-btn @click="isShowMainMenu = true"></main-menu-btn>
		<main-menu v-show="isShowMainMenu" @close="isShowMainMenu = false"></main-menu>
		<donateModal v-show="isShowDonateModal" />

		<div v-if="game" class="deal-content">
			<h1 class="deal-title">請玩家掃碼加入</h1>
			<div class="deal-qr-card">
				<div ref="qrcode" class="deal-qrcode"></div>
				<div>本場 PIN 碼</div>
				<div class="deal-pin">{{ game.pin }}</div>
			</div>
			<board class="deal-card" :setting="game.board" :role-card="roleCard"></board>
			<div class="deal-actions two">
				<button class="deal-btn secondary" @click="share">{{ isCopied ? "已複製連結" : "分享連結" }}</button>
				<button class="deal-btn secondary" @click="confirming = 'redeal'">重新發牌</button>
			</div>
			<div class="deal-actions">
				<button class="deal-btn secondary" @click="confirming = 'roles'">主持人看身分</button>
			</div>
		</div>

		<modal v-if="confirming == 'redeal'">
			<div slot="header">要重新發牌嗎？</div>
			<div slot="body" class="text-center">會產生新的 QR code 和 PIN 碼，<br />所有玩家都要重新掃碼。</div>
			<div slot="footer" class="text-center flex-center ht-50">
				<button class="modal-btn btn-color-white" @click="redeal">重新發牌</button>
				<button class="modal-btn btn-color-white" @click="confirming = ''">取消</button>
			</div>
		</modal>
		<modal v-if="confirming == 'roles'">
			<div slot="header">要看全部身分嗎？</div>
			<div slot="body" class="text-center">只有主持人能看。<br />如果你也下場玩，請不要打開。</div>
			<div slot="footer" class="text-center flex-center ht-50">
				<button class="modal-btn btn-color-white" @click="showRoles">我是主持人</button>
				<button class="modal-btn btn-color-white" @click="confirming = ''">取消</button>
			</div>
		</modal>

		<div v-if="roles.length > 0" class="deal-overlay main-bg-color">
			<div class="deal-content">
				<h1 class="deal-title">全部身分</h1>
				<div class="deal-pin-note">本場 PIN 碼 {{ game.pin }}</div>
				<div class="deal-role-list">
					<div v-for="(roleID, index) in roles" :key="index" class="deal-role" :class="roleCard[roleID].camp">
						<b>{{ index + 1 }}</b
						><span>{{ roleCard[roleID].text }}</span>
					</div>
				</div>
				<div class="deal-actions">
					<button class="deal-btn" @click="roles = []">關閉</button>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import MainMenuBtn from "@/components/hostPage/mainMenuBtn.vue";
import MainMenu from "@/components/hostPage/mainMenu.vue";
import modal from "@/components/hostPage/modal.vue";
import donateModal from "@/components/common/donateModal.vue";
import board from "@/components/hostSettingPage/board.vue";
import {roleCard} from "@/assets/js/const.js";
import {dealGame, openGame, getHostGame, saveHostGame} from "@/assets/js/deal.js";

export default {
	components: {MainMenuBtn, MainMenu, modal, donateModal, board},
	data: function() {
		return {
			isShowMainMenu: false,
			isShowDonateModal: false,
			roleCard: roleCard,
			game: getHostGame(),
			confirming: "",
			roles: [],
			isCopied: false,
		};
	},
	computed: {
		joinUrl: function() {
			return window.location.origin + window.location.pathname + "#/join/" + this.game.code;
		},
	},
	mounted: function() {
		if (!this.game) {
			this.$router.replace("/");
			return;
		}
		this.drawQrcode();
	},
	methods: {
		drawQrcode: function() {
			$(this.$refs.qrcode)
				.empty()
				.qrcode({render: "canvas", width: 720, height: 720, correctLevel: 0, text: this.joinUrl});
		},
		redeal: function() {
			this.game = Object.assign({}, this.game, dealGame(this.game.board.countOfRole, this.game.pin));
			saveHostGame(this.game);
			this.confirming = "";
			this.isCopied = false;
			this.drawQrcode();
		},
		showRoles: function() {
			this.confirming = "";
			this.roles = openGame(this.game.code, this.game.pin) || [];
		},
		share: function() {
			// 分享的文字不放 PIN 碼，否則點到舊訊息就會進到上一場
			if (navigator.share) {
				navigator
					.share({title: "狼人殺", text: "加入狼人殺！PIN 碼請看主持人的手機。", url: this.joinUrl})
					.catch(() => {});
				return;
			}
			var input = document.createElement("textarea");
			input.value = this.joinUrl;
			document.body.appendChild(input);
			input.select();
			this.isCopied = document.execCommand("copy");
			document.body.removeChild(input);
		},
	},
};
</script>
