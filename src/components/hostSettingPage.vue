<template>
	<div id="hostSettingPage" class="color-deep-gray" v-cloak>
		<main-menu-btn @click="isShowMainMenu = true"></main-menu-btn>
		<main-menu v-show="isShowMainMenu" @close="isShowMainMenu = false"></main-menu>
		<donateModal v-show="isShowDonateModal" />
		<div class="container-sm lock-mobile-width main-bg-color min-vh-100">
			<div class="row">
				<div class="container p-3">
					<div class="col-12 mt-3 color-clould">
						<div class="ht-20"></div>
						<div class="flex-center text-center fs-2">
							【 狼人殺 輔助程式 】
						</div>
						<div class="flex-center">
							<span class="fs-7 fw-light">https://</span>
							<span class="fs-5 ms-1">wkap.fun</span>
						</div>
						<div>
							<hr />
						</div>

						<div class="col-11 offset-1 px-3 fs-7">
							<div style="display: flex;">
								<div class="fs-4">
									<i class="bi bi-check2-circle"></i>
								</div>
								<div class="ms-2">QR code 自動發牌<br />(沒帶到牌也能玩)<br /></div>
							</div>
							<div class="ht-30"></div>
						</div>
					</div>
				</div>
				<div class="container px-3 py-2">
					<div class="board bg-color-white-t-lv2 p-2">
						<div class="text-center flex-center mt-3">
							<div class="col-6 fs-5"><i class="bi bi-person-fill"></i> 遊戲人數</div>
							<div class="col-6 row">
								<count-btn v-model="playerNum" :max="15" :min="6"></count-btn>
							</div>
						</div>
						<div class="ht-20"></div>
						<div class="p-2">
							<div class="col-12 text-start fs-6"><i class="bi bi-files"></i> 套用組合</div>
							<div
								class="col-12 select-btn flex-center justify-content-start my-2 px-3"
								@click="showBoard = true"
								style="background-color: #ffffff;"
							>
								<span>{{ _.get(recommendedSetting, [playerNum, chooseSet, "title"], "") }}</span
								><i class="bi bi-caret-down-fill"></i>
							</div>
						</div>
						<div class="row text-center flex-center align-items-start mt-2">
							<div class="col-6 p-0">
								<span class="under-line" @click="openInfo('bad')">狼人陣營 <i class="bi bi-info-circle"></i></span>
								<div class="px-3"><hr class="mt-2 mb-1" /></div>
								<div v-for="(role, roleID) in roleCard" :key="roleID + 'bad'">
									<div v-if="role.camp == 'bad'" class="flex-center pb-1" style="position: relative;">
										<div class="col-12 flex-center" v-if="roleID == 'werewolves'">
											<div
												v-if="countOfRole[roleID] == 0"
												@click="joinRole(roleID)"
												class="role-btn mx-2 my-1 flex-center"
												:class="{
													'wolves-bg-color': countOfRole[roleID] >= 1,
													disable: disableAdd && countOfRole[roleID] == 0,
												}"
											>
												{{ role.text }}
											</div>
											<div
												v-else
												class="role-btn mx-2 my-1 flex-center"
												:class="{
													'wolves-bg-color': countOfRole[roleID] >= 1,
													disable: disableAdd && countOfRole[roleID] == 0,
												}"
											>
												{{ role.text }}
												<div v-if="countOfRole[roleID] >= 1" class="pb-1 role-num-tag flex-center">
													<span class="fs-7">x{{ countOfRole[roleID] }}</span>
												</div>

												<button
													v-if="countOfRole[roleID] > 0"
													style="right: -30px;"
													class="add-tag flex-center fs-7 p-1"
													:class="{disabled: disableAdd}"
													:disabled="disableAdd"
													@click="countOfRole[roleID] += 1"
												>
													+
												</button>
												<button
													v-if="countOfRole[roleID] > 0"
													style="left: -30px;"
													class="subtract-tag flex-center fs-7 p-1"
													@click="countOfRole[roleID] -= 1"
												>
													-
												</button>
											</div>
										</div>
										<div class="col-12 flex-center" v-else>
											<div
												@click="joinRole(roleID)"
												class="role-btn mx-2 my-1 flex-center"
												:class="{
													'wolves-bg-color': countOfRole[roleID] >= 1,
													disabled: disableAdd && countOfRole[roleID] == 0,
												}"
											>
												{{ role.text }}
											</div>
										</div>
									</div>
								</div>
							</div>
							<div class="col-6 p-0">
								<span class="under-line" @click="openInfo('good')">好人陣營 <i class="bi bi-info-circle"></i></span>
								<div class="px-3"><hr class="mt-2 mb-1" /></div>
								<div v-for="(role, roleID) in roleCard" :key="roleID">
									<div v-if="role.camp == 'good'" class="flex-center pb-1">
										<div class="flex-center col-12" v-if="roleID == 'villagers'">
											<div
												class="role-btn mx-2 my-1 flex-center"
												:class="{
													'villagers-bg-color': villagers >= 1,
													disabled: villagers == 0,
												}"
											>
												{{ role.text }}
												<div v-if="villagers >= 1" class="pb-1 role-num-tag flex-center">
													<span class="fs-7">x{{ villagers }}</span>
												</div>
											</div>
										</div>
										<div v-else class="flex-center col-12">
											<div
												@click="joinRole(roleID)"
												class="role-btn mx-2 my-1 flex-center"
												:class="{
													'priesthood-bg-color': countOfRole[roleID] >= 1,
													disabled: disableAdd && countOfRole[roleID] == 0,
												}"
											>
												{{ role.text }}
											</div>
										</div>
									</div>
								</div>
							</div>
							<div class="ht-20"></div>
							<div class="mt-2 text-end px-4" :class="{'wolves-color': isWarn}">
								<hr class="m-0" />
								<i v-if="isWarn" class="bi bi-exclamation-triangle-fill"></i>
								{{ sumText }}
							</div>

							<div class="ht-10"></div>
						</div>
					</div>
					<div class="ht-50 my-1"></div>
				</div>
				<button
					class="submit-bar flex-center bg-color-red color-clould lock-mobile-width ht-50 p-2"
					:disabled="isDisableSubmit"
					@click="submit"
				>
					<span class="fs-4">發&ensp;牌</span>
				</button>
			</div>
		</div>
		<rule-modal :is-show="isShowIntroduce" :offset="showInfoOffset" @close="isShowIntroduce = false"></rule-modal>

		<div v-if="showBoard" class="modal-mask">
			<div class="lock-mobile-width">
				<div class="board-modal-title lock-mobile-width col-12 p-3 bg-color-light-red b-shadow-2">
					<div class="col-12 text-center flex-center mt-3 fs-2">套用推薦組合</div>
					<div class="text-center flex-center mt-3">
						<div class="col-6 fs-5"><i class="bi bi-person-fill"></i> 遊戲人數</div>
						<div class="col-6 row">
							<count-btn v-model="chooseNum" :max="15" :min="6"></count-btn>
						</div>
					</div>
				</div>
				<div class="board-modal-content flex-center align-items-start">
					<div class="col-12 px-3">
						<div class="ht-60"></div>
						<div class="ht-60"></div>
						<div class="ht-10"></div>
						<div v-for="(setting, index) in recommendedSetting[chooseNum]" :key="index" @click="setChooseSet(index)">
							<board
								class="board b-shadow-4 bg-color-light-red p-2 my-3 col-12"
								:setting="setting"
								:role-card="roleCard"
							></board>
						</div>
						<div class="ht-30"></div>
						<div class="ht-50"></div>
					</div>
				</div>
				<div
					class="board-modal-bottom bg-color-black-g b-shadow-5 lock-mobile-width ht-50 col-12 p-2 flex-center"
					@click="showBoard = false"
				>
					<span class="color-clould fs-4">關&ensp;閉</span>
				</div>
			</div>
		</div>
	</div>
</template>

<script>
import MainMenuBtn from "@/components/hostPage/mainMenuBtn.vue";
import MainMenu from "@/components/hostPage/mainMenu.vue";
import donateModal from "@/components/common/donateModal.vue";
import ruleModal from "@/components/common/ruleModal.vue";

import countBtn from "@/components/hostSettingPage/countBtn.vue";
import board from "@/components/hostSettingPage/board.vue";
import {roleCard, recommendedSetting} from "@/assets/js/const.js";
import {dealGame, getHostGame, saveHostGame} from "@/assets/js/deal.js";

export default {
	components: {
		MainMenuBtn,
		MainMenu,
		donateModal,
		countBtn,
		board,
		ruleModal,
	},
	data: function() {
		return {
			isShowMainMenu: false,
			isShowIntroduce: false,
			showInfoOffset: "",
			isShowDonateModal: false,
			showBoard: false,
			roleCard: roleCard,
			recommendedSetting: recommendedSetting,
			chooseSet: 0,
			chooseNum: 0,
			playerNum: 0,
			isWarn: false,
			isDisableSubmit: false,
			countOfRole: {},
			wolvesCount: 0,
			priesthoodCount: 0,
		};
	},
	created: function() {
		this.initCountOfRole();
		this.playerNum = 12;
	},
	watch: {
		playerNum: {
			immediate: true,
			handler(val) {
				this.chooseNum = val;

				var recommendData = _.get(
					this,
					["recommendedSetting", val, this.chooseSet],
					_.get(this, ["recommendedSetting", val, 0], {})
				);

				this.applyData(recommendData);
			},
		},
		countOfRole: {
			immediate: true,
			deep: true,
			handler(val) {
				this.wolvesCount = 0;
				this.priesthoodCount = 0;
				_.forEach(val, (roleCount, roleID) => {
					if (this.roleCard[roleID].position == "wolves") {
						this.wolvesCount += roleCount;
					} else if (this.roleCard[roleID].position == "priesthood") {
						this.priesthoodCount += roleCount;
					}
				});

				// 沒有狼人或沒有好人都不能玩；沒有神職只提醒，不阻止
				this.isDisableSubmit = this.wolvesCount == 0 || this.wolvesCount >= this.playerNum;
				this.isWarn = this.isDisableSubmit || this.priesthoodCount == 0;
			},
		},
	},
	methods: {
		applyData: function(data) {
			if (_.size(data) <= 0) {
				return;
			}
			this.initCountOfRole();
			_.forEach(data.countOfRole, (count, roleID) => {
				this.countOfRole[roleID] = count;
			});
		},
		initCountOfRole: function() {
			var tempObj = {};
			_.forEach(this.roleCard, (role) => {
				tempObj[role.id] = 0;
			});

			this.countOfRole = tempObj;
		},
		setChooseSet: function(index) {
			setTimeout(() => {
				this.chooseSet = index;

				if (this.chooseNum == this.playerNum) {
					var chooseData = _.get(this, ["recommendedSetting", this.playerNum, index], {});
					this.applyData(chooseData);
				} else {
					this.playerNum = this.chooseNum;
				}
			}, 500);

			this.showBoard = false;
		},
		joinRole: function(roleID) {
			if (this.countOfRole[roleID] == 0) {
				if (this.disableAdd) {
					return;
				}
				this.countOfRole[roleID] = 1;
			} else {
				this.countOfRole[roleID] = 0;
			}
		},
		submit: function() {
			var countOfRole = _.pickBy(Object.assign({}, this.countOfRole, {villagers: this.villagers}), (count) => count > 0);
			var lastPin = _.get(getHostGame(), "pin", "");
			var game = dealGame(countOfRole, lastPin);
			game.board = {
				title: "本場角色",
				countOfRole: countOfRole,
				highLightRole: _.keys(countOfRole),
			};
			saveHostGame(game);
			this.$router.push("/host");
			window.scrollTo(0, 0);
		},
		openInfo: function(camp) {
			this.isShowIntroduce = true;
			this.showInfoOffset = camp;
		},
	},
	computed: {
		disableAdd: function() {
			var roleTotalNum = _.sum(
				_.values(
					_.reject(this.countOfRole, function(o, key) {
						return key == "villagers";
					})
				)
			);
			return roleTotalNum >= this.playerNum ? true : false;
		},
		villagers: function() {
			return (
				this.playerNum -
				_.sum(
					_.values(
						_.reject(this.countOfRole, function(o, key) {
							return key == "villagers";
						})
					)
				)
			);
		},
		sumText: function() {
			return (
				this.playerNum +
				"人 = " +
				this.wolvesCount +
				"狼 + " +
				this.priesthoodCount +
				"神 + " +
				(this.playerNum - this.wolvesCount - this.priesthoodCount) +
				"民"
			);
		},
	},
};
</script>
