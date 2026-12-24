<template>
	<div class="deal-page" :class="{looking: isHolding}">
		<div v-if="playerNum == 0" class="deal-content">
			<h1 class="deal-title">這個連結打不開</h1>
			<div>連結可能不完整，請重新掃描主持人的 QR code。</div>
		</div>

		<!-- 輸入 PIN 碼、選號碼 -->
		<form v-else-if="step == 'join'" class="deal-content" @submit.prevent="submit">
			<h1 class="deal-title"><label for="pin">請輸入 PIN 碼</label></h1>
			<div class="deal-pin-input">
				<div v-for="i in 4" :key="i" :class="{next: i == pin.length + 1}">{{ pin[i - 1] }}</div>
				<input
					id="pin"
					ref="pin"
					:value="pin"
					type="text"
					inputmode="numeric"
					autocomplete="off"
					@input="typePin($event.target)"
				/>
			</div>
			<div class="deal-note">PIN 碼在主持人的手機上</div>
			<h2 class="deal-title center seat">你坐幾號？</h2>
			<div v-if="viewed > 0" class="deal-small center">你已經看過 {{ viewed }} 號的牌，這一場不能再換號碼。</div>
			<div v-else class="deal-small center">（請務必與左右玩家核對，再次確認清楚自己的號碼）</div>
			<div class="deal-table">
				<div class="deal-table-center" aria-hidden="true">
					<b>{{ number || "？" }}</b
					>號玩家
				</div>
				<button
					v-for="i in playerNum"
					:key="i"
					type="button"
					:style="seatStyle(i)"
					:aria-label="i + ' 號'"
					:aria-pressed="String(i == number)"
					:disabled="viewed > 0 && i != viewed"
					@click="number = i"
				>
					{{ i }}
				</button>
			</div>
			<div class="deal-actions">
				<button type="submit" class="deal-btn" :disabled="pin.length < 4 || number == 0">入座</button>
			</div>
		</form>

		<!-- 看牌：按住才看得到，放開就蓋回去 -->
		<div v-else class="deal-content look">
			<div class="deal-note center">
				本場 PIN 碼 {{ pin }}<template v-if="isHolding">・{{ number }} 號玩家</template>
			</div>
			<div class="deal-card-area">
				<div class="deal-card">
					<div v-if="isHolding" class="deal-card-face" aria-live="polite">
						<h1>{{ role.text }}</h1>
						<div>{{ campOf(role.id).name }}</div>
						<div>{{ firstLine(role.id) }}</div>
					</div>
					<div class="deal-card-back">
						<svg aria-hidden="true" class="deal-moon" viewBox="0 0 132 132">
							<path fill="#f4d77a" d="M66 0A66 66 0 1 0 122.600 100A58 58 0 1 1 66 0Z" />
						</svg>
						<div v-if="!isHolding" class="deal-card-number"><b>{{ number }}</b>你是 {{ number }} 號玩家</div>
					</div>
				</div>
			</div>
			<div class="deal-actions still">
				<button type="button" class="deal-link" @click="isShowIntro = true">查看所有角色介紹</button>
				<div class="deal-note center">{{ isHolding ? "放開手指，牌就蓋回去" : "等主持人宣布後再看牌" }}</div>
				<button
					type="button"
					class="deal-btn hold"
					@pointerdown.prevent="hold"
					@keydown.space.prevent="hold"
					@keydown.enter.prevent="hold"
					@keyup="release"
					@blur="release"
					@contextmenu.prevent
				>
					按住看牌
				</button>
				<!-- 看過牌以後只是藏起來，位置留著，按住的按鈕才不會移動 -->
				<button type="button" class="deal-btn secondary" :class="{gone: viewed > 0}" @click="step = 'join'">
					選錯號碼，返回
				</button>
			</div>
		</div>

		<page-menu v-if="step == 'join'"></page-menu>
		<role-intro v-if="isShowIntro" :game-roles="gameRoles" start-with-all @close="isShowIntro = false"></role-intro>
		<confirm-dialog v-if="isWrong" title="PIN 碼不符" ok-text="重新輸入" @ok="retry">
			你開的可能是上一場的頁面，<br />請重新掃描主持人的 QR code。
		</confirm-dialog>
	</div>
</template>

<script>
import pageMenu from "@/components/deal/pageMenu.vue";
import roleIntro from "@/components/deal/roleIntro.vue";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import {roleCard} from "@/assets/js/const.js";
import {campOf, firstLine} from "@/assets/js/roles.js";
import {countPlayers, openGame, getViewed, saveViewed} from "@/assets/js/deal.js";

export default {
	components: {pageMenu, roleIntro, confirmDialog},
	data: function() {
		var code = this.$route.params.code;
		var viewed = getViewed(code);
		return {
			isShowIntro: false,
			code: code,
			playerNum: countPlayers(code),
			viewed: viewed,
			number: viewed,
			pin: "",
			isWrong: false,
			role: null,
			gameRoles: [],
			isHolding: false,
			step: "join",
		};
	},
	created: function() {
		document.addEventListener("visibilitychange", this.lockWhenHidden);
		window.addEventListener("pointerup", this.release);
		window.addEventListener("pointercancel", this.release);
	},
	beforeDestroy: function() {
		document.removeEventListener("visibilitychange", this.lockWhenHidden);
		window.removeEventListener("pointerup", this.release);
		window.removeEventListener("pointercancel", this.release);
	},
	methods: {
		campOf: campOf,
		firstLine: firstLine,
		// 號碼圍成一圈，1 號在正上方，順時針排
		seatStyle: function(i) {
			var angle = ((i - 1) / this.playerNum) * 2 * Math.PI;
			return {
				left: `calc(50% + (50% - 23px) * ${Math.sin(angle).toFixed(4)})`,
				top: `calc(50% - (50% - 23px) * ${Math.cos(angle).toFixed(4)})`,
			};
		},
		// 切到別的 App 或關螢幕就收起牌，回來要重新輸入 PIN 碼，避免留在上一場的牌
		lockWhenHidden: function() {
			if (document.hidden && this.step != "join") {
				this.step = "join";
				this.pin = "";
				this.role = null;
				this.isHolding = false;
				this.isShowIntro = false;
			}
		},
		typePin: function(input) {
			// 中文輸入法可能打出全形數字
			this.pin = input.value
				.replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 65248))
				.replace(/\D/g, "")
				.slice(0, 4);
			input.value = this.pin;
			if (this.pin.length == 4) {
				// 收起手機鍵盤，才看得到下面的號碼
				input.blur();
			}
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
			this.gameRoles = _.uniq(roles);
			this.step = "look";
			window.scrollTo(0, 0);
		},
		retry: function() {
			this.isWrong = false;
			this.pin = "";
			this.$refs.pin.focus();
		},
		hold: function(event) {
			if (event.button > 0 || this.isHolding) {
				return;
			}
			this.isHolding = true;
			if (this.viewed == 0) {
				this.viewed = this.number;
				saveViewed(this.code, this.number);
			}
		},
		release: function() {
			this.isHolding = false;
		},
	},
};
</script>
