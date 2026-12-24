<template>
	<div class="deal-page">
		<div v-if="game" class="deal-content">
			<h1 class="deal-title center">掃碼入座</h1>
			<div ref="qrcode" class="deal-qrcode" role="img" aria-label="加入本場遊戲的 QR code"></div>
			<div class="deal-pin-block">
				<div>本場 PIN 碼</div>
				<div class="deal-pin">{{ game.pin }}</div>
				<div>{{ summary }}</div>
			</div>
			<div class="deal-actions two">
				<button type="button" class="deal-btn secondary" @click="share">{{ isCopied ? "已複製連結" : "分享連結" }}</button>
				<button type="button" class="deal-btn secondary" @click="confirming = 'redeal'">重新發牌</button>
				<button type="button" class="deal-btn secondary wide" @click="confirming = 'roles'">主持人看身份</button>
			</div>
		</div>
		<page-menu v-if="game" :game-roles="gameRoles"></page-menu>

		<confirm-dialog
			v-if="confirming == 'redeal'"
			title="要重新發牌嗎？"
			ok-text="重新發牌"
			cancel-text="取消"
			@ok="redeal"
			@cancel="confirming = ''"
		>
			會產生新的 QR code 和 PIN 碼，<br />所有玩家都要重新掃碼。
		</confirm-dialog>
		<confirm-dialog
			v-if="confirming == 'roles'"
			title="要看全部身份嗎？"
			ok-text="我是主持人"
			cancel-text="取消"
			@ok="showRoles"
			@cancel="confirming = ''"
		>
			只有主持人能看。<br />如果你也下場玩，請不要打開。
		</confirm-dialog>

		<div v-if="roles.length > 0" class="deal-overlay">
			<div class="deal-content">
				<h1 class="deal-title center">全部身份</h1>
				<div class="deal-note center">本場 PIN 碼 {{ game.pin }}・請避開其他玩家</div>
				<!-- 每一格長得一樣，只用細底線分陣營，避免旁邊的人瞄到 -->
				<div class="deal-role-list" :style="{gridTemplateRows: `repeat(${Math.ceil(roles.length / 2)}, auto)`}">
					<div v-for="(roleID, index) in roles" :key="index" class="deal-role">
						<b>{{ index + 1 }}</b>
						<span class="deal-role-name"
							><span :class="roleCard[roleID].position">{{ roleCard[roleID].text }}</span></span
						>
						<span class="deal-small">{{ campOf(roleID).short }}</span>
					</div>
				</div>
				<div class="deal-actions">
					<button type="button" class="deal-btn" @click="roles = []">關閉</button>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import pageMenu from "@/components/deal/pageMenu.vue";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import {roleCard} from "@/assets/js/const.js";
import {campOf, countCamps} from "@/assets/js/roles.js";
import {dealGame, openGame, getHostGame, saveHostGame} from "@/assets/js/deal.js";

export default {
	components: {pageMenu, confirmDialog},
	data: function() {
		return {
			roleCard: roleCard,
			game: getHostGame(),
			confirming: "",
			roles: [],
			isCopied: false,
		};
	},
	computed: {
		gameRoles: function() {
			return _.keys(_.pickBy(this.game.board.countOfRole, (num) => num > 0));
		},
		summary: function() {
			var camps = countCamps(this.game.board.countOfRole);
			return `${this.game.board.title}・${camps.wolves} 狼 ${camps.priesthood} 神 ${camps.villagers} 民`;
		},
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
		campOf: campOf,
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
