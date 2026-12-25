<template>
	<div class="deal-page">
		<div class="deal-content home">
			<header class="deal-hero">
				<svg aria-hidden="true" viewBox="0 0 390 210" preserveAspectRatio="xMidYMax slice">
					<rect x="-300" width="990" height="210" fill="#6b1419" />
					<circle cx="264" cy="78" r="52" fill="#f4d77a" />
					<circle cx="248" cy="64" r="9" fill="#e6c561" />
					<circle cx="284" cy="90" r="13" fill="#e6c561" />
					<g fill="#fff">
						<circle cx="40" cy="40" r="1.6" />
						<circle cx="120" cy="24" r="1.6" />
						<circle cx="188" cy="58" r="1.6" />
						<circle cx="352" cy="82" r="1.6" />
					</g>
					<path
						fill="#4c0f13"
						d="M-300 148H0C90 106 170 170 250 140C310 118 350 134 390 124H690V210H-300Z"
					/>
					<path
						fill="#340a0d"
						d="M30 115L47 149H38.5L52 183H8L21.5 149H13ZM66 137L79 163H72.5L83 189H49L59.5 163H53ZM352 105L371 143H361.5L377 181H327L342.5 143H333ZM318 140L330 164H324L333.6 188H302.4L312 164H306Z"
					/>
					<path fill="#220508" d="M144 172L170 147L196 172H190V210H150V172ZM206 178L229 157L252 178H246V210H212V178Z" />
					<path fill="#f4d77a" d="M164 182h11v13h-11zM224 187h9v10h-9z" />
				</svg>
				<h1>{{ $t("狼人殺") }}</h1>
				<div>{{ $t("輔助程式") }}・wkap.fun</div>
			</header>

			<div class="deal-players">
				<b>{{ $t("幾個人玩？") }}</b>
				<button type="button" :aria-label="$t('減少人數')" :disabled="playerNum <= 6" @click="setPlayerNum(playerNum - 1)">
					−
				</button>
				<span aria-live="polite">{{ playerNum }}</span>
				<button type="button" :aria-label="$t('增加人數')" :disabled="playerNum >= 15" @click="setPlayerNum(playerNum + 1)">
					+
				</button>
			</div>

			<h2 class="deal-subtitle">{{ $t("選一組常用的角色組合") }}</h2>
			<button
				v-for="(setting, index) in choices"
				:key="playerNum + '-' + index"
				type="button"
				class="deal-preset"
				:aria-pressed="String(index == chosenIndex)"
				@click="chosenIndex = index"
			>
				<span class="deal-preset-text">
					<b>{{ $t(setting.title) }}</b>
					<span><i class="deal-dot wolves">{{ $t("狼#一個字") }}</i>{{ listRoles(setting.countOfRole, "wolves") }}</span>
					<span v-if="listRoles(setting.countOfRole, 'priesthood')">
						<i class="deal-dot priesthood">{{ $t("神#一個字") }}</i>{{ listRoles(setting.countOfRole, "priesthood") }}
					</span>
				</span>
				<svg class="deal-check" aria-hidden="true" width="26" height="26" viewBox="0 0 26 26">
					<circle cx="13" cy="13" r="11" />
					<path d="M8 13l4 4l7-8" />
				</svg>
			</button>
			<button type="button" class="deal-btn secondary" @click="isPicking = true">{{ $t("自己挑角色") }}</button>

			<div class="deal-actions">
				<button type="button" class="deal-btn" :disabled="isDealing" @click="submit(createRoom)">
					{{ isDealing ? $t("發牌中…") : $t("發牌") }}
				</button>
			</div>
		</div>
		<page-menu :game-roles="gameRoles"></page-menu>
		<deal-failed
			v-if="isFailed"
			@retry="submit(createRoom)"
			@local="submit(createLocalGame)"
			@cancel="isFailed = false"
		></deal-failed>
		<role-picker
			v-if="isPicking"
			:player-num="playerNum"
			:count-of-role="chosen.countOfRole"
			@use="useCustom"
			@close="isPicking = false"
		></role-picker>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import pageMenu from "@/components/deal/pageMenu.vue";
import rolePicker from "@/components/deal/rolePicker.vue";
import dealFailed from "@/components/deal/dealFailed.vue";
import {recommendedSetting} from "@/assets/js/const.js";
import {countCamps, listRoles} from "@/assets/js/roles.js";
import {createRoom, createLocalGame} from "@/assets/js/room.js";
import {getHostGame, saveHostGame} from "@/assets/js/deal.js";

export default {
	components: {pageMenu, rolePicker, dealFailed},
	data: function() {
		return {
			playerNum: 12,
			// 自己挑的組合；沒有就是 null
			custom: null,
			// 選了 choices 的第幾個，自己挑的排在最後
			chosenIndex: 0,
			isPicking: false,
			isDealing: false,
			isFailed: false,
		};
	},
	computed: {
		choices: function() {
			return recommendedSetting[this.playerNum].concat(this.custom || []);
		},
		chosen: function() {
			return this.choices[this.chosenIndex];
		},
		gameRoles: function() {
			return _.keys(_.pickBy(this.chosen.countOfRole, (num) => num > 0));
		},
	},
	methods: {
		listRoles: listRoles,
		createRoom: createRoom,
		createLocalGame: createLocalGame,
		setPlayerNum: function(num) {
			var isCustom = this.chosenIndex == recommendedSetting[this.playerNum].length;
			var presets = recommendedSetting[num];
			var custom = this.custom && this.resize(this.custom, num);
			if (isCustom) {
				this.chosenIndex = custom ? presets.length : 0;
			} else if (this.chosenIndex >= presets.length) {
				this.chosenIndex = 0;
			}
			this.custom = custom;
			this.playerNum = num;
		},
		// 人數改變時，自己挑的角色留著，只增減平民；放不下就回到推薦組合
		resize: function(setting, num) {
			var camps = countCamps(setting.countOfRole);
			var villagers = num - camps.wolves - camps.priesthood;
			if (villagers < 0 || camps.wolves >= num) {
				return null;
			}
			var countOfRole = _.pickBy(Object.assign({}, setting.countOfRole, {villagers: villagers}), (n) => n > 0);
			return {title: setting.title, countOfRole: countOfRole};
		},
		useCustom: function(countOfRole) {
			var index = _.findIndex(recommendedSetting[this.playerNum], (setting) =>
				_.isEqual(_.pickBy(setting.countOfRole, (num) => num > 0), countOfRole)
			);
			if (index < 0) {
				this.custom = {title: "自己挑的角色", countOfRole: countOfRole};
				index = this.choices.length - 1;
			}
			this.chosenIndex = index;
		},
		submit: async function(create) {
			var board = {title: this.chosen.title, countOfRole: this.chosen.countOfRole};
			var game;
			this.isFailed = false;
			this.isDealing = true;
			try {
				game = await create(board.countOfRole, _.get(getHostGame(), "pin", ""));
			} catch (e) {
				this.isFailed = true;
				return;
			} finally {
				this.isDealing = false;
			}
			game.board = board;
			saveHostGame(game);
			this.$router.push("/host");
			window.scrollTo(0, 0);
		},
	},
};
</script>
