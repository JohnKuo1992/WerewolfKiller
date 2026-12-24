<template>
	<div class="deal-page main-bg-color">
		<main-menu-btn @click="isShowMainMenu = true"></main-menu-btn>
		<main-menu v-show="isShowMainMenu" @close="isShowMainMenu = false"></main-menu>
		<donateModal v-show="isShowDonateModal" />

		<div v-if="playerNum == 0" class="deal-content">
			<h1 class="deal-title">這個連結打不開</h1>
			<div class="deal-card">連結可能不完整，請重新掃描主持人的 QR code。</div>
		</div>

		<!-- 輸入 PIN 碼、選號碼 -->
		<form v-else-if="step == 'join'" class="deal-content" @submit.prevent="submit">
			<h1 class="deal-title">加入本場遊戲</h1>
			<div class="deal-card">
				<label for="pin"><b>請輸入 PIN 碼</b></label>
				<div class="deal-pin-input" :class="{wrong: isWrong}">
					<div v-for="i in 4" :key="i" :class="{next: i == pin.length + 1}">{{ pin[i - 1] }}</div>
					<input
						id="pin"
						:value="pin"
						type="text"
						inputmode="numeric"
						autocomplete="off"
						@input="typePin($event.target)"
					/>
				</div>
				<div v-if="isWrong" class="deal-error" role="alert">
					PIN 碼不符。你開的可能是上一場的頁面，請重新掃描主持人的 QR code。
				</div>
				<div class="fs-7">PIN 碼在主持人的手機上</div>
			</div>
			<div class="deal-card">
				<b>你是幾號玩家？</b>
				<div class="deal-numbers">
					<button
						v-for="i in playerNum"
						:key="i"
						type="button"
						:class="{selected: i == number}"
						:aria-pressed="i == number ? 'true' : 'false'"
						:disabled="viewed > 0 && i != viewed"
						@click="number = i"
					>
						{{ i }}
					</button>
				</div>
				<div v-if="viewed > 0" class="fs-7">你已經看過 {{ viewed }} 號的牌，這一場不能再換號碼。</div>
			</div>
			<div class="deal-actions">
				<button type="submit" class="deal-btn" :disabled="pin.length < 4 || number == 0">確認</button>
			</div>
		</form>

		<!-- 看牌前 -->
		<div v-else-if="step == 'cover'" class="deal-content">
			<div class="deal-pin-note">本場 PIN 碼 {{ pin }}</div>
			<div class="deal-face cover">
				<div class="deal-face-number">{{ number }}</div>
				<div class="fs-5">你是 {{ number }} 號玩家</div>
				<div>等主持人宣布後再看牌</div>
			</div>
			<div class="deal-actions">
				<button class="deal-btn" @click="open">看牌</button>
				<button v-if="viewed == 0" class="deal-btn secondary" @click="step = 'join'">選錯號碼，返回</button>
			</div>
		</div>

		<!-- 看到身分 -->
		<div v-else class="deal-content">
			<div class="deal-pin-note">本場 PIN 碼 {{ pin }}</div>
			<div class="deal-face">
				<div>{{ number }} 號玩家</div>
				<h1 class="deal-face-role">{{ role.text }}</h1>
				<div>{{ campText }}</div>
				<div class="deal-face-intro" v-html="roleIntroduction[role.id]"></div>
				<button class="deal-link" @click="isShowIntroduce = true">查看其他角色介紹</button>
			</div>
			<div class="deal-actions">
				<button class="deal-btn" @click="step = 'cover'">蓋牌</button>
			</div>
			<rule-modal :is-show="isShowIntroduce" @close="isShowIntroduce = false"></rule-modal>
		</div>
	</div>
</template>

<script>
import MainMenuBtn from "@/components/hostPage/mainMenuBtn.vue";
import MainMenu from "@/components/hostPage/mainMenu.vue";
import donateModal from "@/components/common/donateModal.vue";
import ruleModal from "@/components/common/ruleModal.vue";
import {roleCard, roleIntroduction} from "@/assets/js/const.js";
import {countPlayers, openGame, getViewed, saveViewed} from "@/assets/js/deal.js";

export default {
	components: {MainMenuBtn, MainMenu, donateModal, ruleModal},
	data: function() {
		var code = this.$route.params.code;
		var viewed = getViewed(code);
		return {
			isShowMainMenu: false,
			isShowDonateModal: false,
			isShowIntroduce: false,
			roleIntroduction: roleIntroduction,
			code: code,
			playerNum: countPlayers(code),
			viewed: viewed,
			number: viewed,
			pin: "",
			isWrong: false,
			role: null,
			step: "join",
		};
	},
	computed: {
		campText: function() {
			if (this.role.camp == "bad") {
				return "狼人陣營";
			}
			return this.role.position == "priesthood" ? "好人陣營・神職" : "好人陣營・平民";
		},
	},
	created: function() {
		document.addEventListener("visibilitychange", this.lockWhenHidden);
	},
	beforeDestroy: function() {
		document.removeEventListener("visibilitychange", this.lockWhenHidden);
	},
	methods: {
		// 切到別的 App 或關螢幕就收起牌，回來要重新輸入 PIN 碼，避免留在上一場的牌
		lockWhenHidden: function() {
			if (document.hidden && this.step != "join") {
				this.step = "join";
				this.pin = "";
				this.role = null;
				this.isShowIntroduce = false;
			}
		},
		typePin: function(input) {
			// 中文輸入法可能打出全形數字
			this.pin = input.value
				.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248))
				.replace(/\D/g, "")
				.slice(0, 4);
			input.value = this.pin;
			this.isWrong = false;
		},
		submit: function() {
			if (this.pin.length < 4 || this.number == 0) {
				return;
			}
			var roles = openGame(this.code, this.pin);
			if (!roles) {
				this.isWrong = true;
				return;
			}
			this.role = roleCard[roles[this.number - 1]];
			this.step = "cover";
			window.scrollTo(0, 0);
		},
		open: function() {
			this.viewed = this.number;
			saveViewed(this.code, this.number);
			this.step = "open";
		},
	},
};
</script>
