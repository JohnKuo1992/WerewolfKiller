<template>
	<div class="deal-page">
		<div class="deal-content home">
			<header class="deal-hero">
				<svg aria-hidden="true" viewBox="0 0 390 210" preserveAspectRatio="xMidYMax slice">
					<rect x="-300" width="990" height="210" fill="#6b1419" />
					<circle cx="306" cy="105" r="28.8" fill="#f4d77a" />
					<circle cx="297.2" cy="97.8" r="4.8" fill="#e6c561" />
					<circle cx="316.4" cy="112.2" r="7.2" fill="#e6c561" />
					<g fill="#fff">
						<circle cx="16" cy="22" r="1.6" />
						<circle cx="120" cy="24" r="1.6" />
						<circle cx="256" cy="40" r="1.6" />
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
				<div class="deal-hero-name">
					<!-- 跟 public/icon.svg 同一個圖，改了要一起改 -->
					<svg aria-hidden="true" width="86" height="86" viewBox="-5.5 -3.5 114 114">
						<circle cx="51.5" cy="53.5" r="55" fill="#3b0b0f" />
						<g transform="translate(5.15 5.35) scale(.9)">
							<rect x="40" y="27" width="46" height="60" rx="8" fill="#8f363b" transform="rotate(16 63 57)" />
							<g transform="translate(-3 5) rotate(-6 48 52) scale(.94)" stroke-linejoin="round">
								<path d="M22 14L38 27H58L74 14V80a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8Z" fill="#3b0b0f" stroke="#3b0b0f" stroke-width="10.4" />
								<path d="M22 14L38 27H58L74 14V80a8 8 0 0 1-8 8H30a8 8 0 0 1-8-8Z" fill="none" stroke="#f4d77a" stroke-width="3.4" />
								<path d="M27.5 46.5L46 56.5Q35.5 61.5 31.5 57Q28.5 53.5 27.5 46.5Z" fill="#f4d77a" stroke="#f4d77a" />
								<path d="M68.5 46.5L50 56.5Q60.5 61.5 64.5 57Q67.5 53.5 68.5 46.5Z" fill="#8f363b" stroke="#8f363b" />
							</g>
						</g>
					</svg>
					<div>
						<h1>{{ $t("狼人殺") }}</h1>
						<div class="deal-hero-subtitle">{{ $t("輔助程式") }}</div>
					</div>
				</div>
				<div class="deal-site"><small>https://</small> <b>WerewolfCards.com</b></div>
				<div class="deal-old-site">{{ $t("（原 wkap.fun）") }}</div>
			</header>

			<section v-if="!isAgain" class="deal-features">
				<div v-for="[name, note] in features" :key="name">
					<svg aria-hidden="true" width="26" height="26" viewBox="0 0 26 26">
						<circle cx="13" cy="13" r="11" />
						<path d="M8 13l4 4l7-8" />
					</svg>
					<div>
						<b>{{ $t(name) }}</b>
						<div class="deal-small">{{ $t(note) }}</div>
					</div>
				</div>
				<div class="deal-small">{{ $t("最近更新時間：{date}", {date: buildDate}) }}</div>
			</section>

			<div class="deal-players">
				<b>{{ $t("幾個人玩？") }}</b>
				<button type="button" :aria-label="$t('減少人數')" :disabled="playerNum <= MIN_PLAYERS" @click="setPlayerNum(playerNum - 1)">
					−
				</button>
				<span aria-live="polite">{{ playerNum }}</span>
				<button type="button" :aria-label="$t('增加人數')" :disabled="playerNum >= MAX_PLAYERS" @click="setPlayerNum(playerNum + 1)">
					+
				</button>
			</div>

			<div class="deal-choice">
				<h2 class="deal-subtitle">{{ $t("常用組合") }}</h2>
				<button type="button" aria-haspopup="dialog" @click="isChoosing = true">
					<span>{{ $t(chosen.title) }}<em v-if="isLast(chosen)">{{ $t("上次選的") }}</em></span>
					<svg aria-hidden="true" width="16" height="10" viewBox="0 0 16 10"><path d="M2 2l6 6l6-6" /></svg>
				</button>
			</div>
			<role-board :picks="picks" :villagers="villagers" @change="changeRole"></role-board>
			<div class="deal-sum">
				{{
					$t("{n} 人 = {w} 狼 + {g} 神 + {v} 民", {
						n: playerNum,
						w: camps.wolves,
						g: camps.priesthood,
						v: villagers,
					})
				}}
			</div>
			<nav class="deal-more" @click="keepDraft">
				<a :href="pageUrl('guide')">{{ $t("玩法和角色介紹") }}</a>
				<a :href="pageUrl('privacy')">{{ $t("隱私權說明") }}</a>
			</nav>

			<div class="deal-actions">
				<div v-if="problem" class="deal-warn" role="status">{{ problem }}</div>
				<div v-if="isAgain" class="deal-small center">{{ $t("發牌後會換新房號，所有玩家要重新掃碼") }}</div>
				<div class="deal-start">
					<button v-if="!isAgain" type="button" class="deal-btn dark" @click="askNote">{{ $t("只使用筆記") }}</button>
					<button type="button" class="deal-btn" :disabled="isDealing || !isPlayable" @click="isAsking = true">
						{{ isDealing ? $t("發牌中…") : $t("發牌") }}
					</button>
				</div>
				<button v-if="last" type="button" class="deal-link" @click="goBack">
					{{ $t("不重發，回到房號 {pin}", {pin: last.pin}) }}
				</button>
			</div>
		</div>
		<page-menu></page-menu>
		<mode-ask v-if="isAsking" :last="isAgain ? last.mode || 'online' : ''" @choose="chooseMode" @cancel="isAsking = false"></mode-ask>
		<note-ask
			v-if="isAskingNote"
			:last="note"
			:player-num="playerNum"
			:min="MIN_PLAYERS"
			:max="MAX_PLAYERS"
			@continue="openNote"
			@start="startNote"
			@cancel="isAskingNote = false"
		></note-ask>
		<local-vote
			v-if="isNoting"
			:room="{playerNum: note.playerNum, hasSeats: false}"
			:code="NOTE_CODE"
			pin=""
			:number="0"
			@close="isNoting = false"
		></local-vote>
		<deal-failed
			v-if="isFailed"
			:is-online="mode == 'online'"
			@retry="submit(createRoom)"
			@local="submit(createLocalGame)"
			@cancel="isFailed = false"
		></deal-failed>
		<!-- 作者自己打開 #/mine 才會看到，一般玩家不會看到 -->
		<confirm-dialog
			v-if="isMine"
			title="這台裝置不列入統計"
			text="之後在這個瀏覽器發牌、測試，都不會算進去。"
			ok-text="知道了"
			second-text="改回列入統計"
			@ok="$router.replace('/')"
			@second="countMe"
		></confirm-dialog>
		<preset-sheet
			v-if="isChoosing"
			:player-num="playerNum"
			:choices="choices"
			:chosen-index="chosenIndex"
			:is-last="isLast"
			@choose="usePreset"
			@close="isChoosing = false"
		></preset-sheet>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import pageMenu from "@/components/deal/pageMenu.vue";
import presetSheet from "@/components/deal/presetSheet.vue";
import roleBoard from "@/components/deal/roleBoard.vue";
import dealFailed from "@/components/deal/dealFailed.vue";
import localVote from "@/components/deal/localVote.vue";
import noteAsk from "@/components/deal/noteAsk.vue";
import modeAsk from "@/components/deal/modeAsk.vue";
import {isSecondGame, prepareAds, showAdBreak} from "@/assets/js/ads.js";
import {sendEvent, setMyDevice} from "@/assets/js/events.js";
import {recommendedSetting, roleCard} from "@/assets/js/const.js";
import {pageUrl, t} from "@/assets/js/i18n.js";
import {countCamps} from "@/assets/js/roles.js";
import {createRoom, createLocalGame, getNote, NOTE_CODE, startNote} from "@/assets/js/room.js";
import {getHostGame, saveDraft, saveHostGame, takeDraft} from "@/assets/js/deal.js";

const MIN_PLAYERS = 6;
const MAX_PLAYERS = 15;

const isSameRoles = (a, b) => _.isEqual(_.pickBy(a, (num) => num > 0), _.pickBy(b, (num) => num > 0));
// 每個角色有幾個；平民不放進來，由剩下的名額算出
const toPicks = (countOfRole) => _.mapValues(_.omit(roleCard, "villagers"), (role) => countOfRole[role.id] || 0);

export default {
	components: {confirmDialog, pageMenu, presetSheet, roleBoard, dealFailed, modeAsk, noteAsk, localVote},
	props: {
		// 從 QR code 頁按了重新發牌
		isAgain: {type: Boolean, default: false},
		// 作者自己的裝置，不列入統計
		isMine: {type: Boolean, default: false},
	},
	data: function() {
		var last = this.isAgain ? getHostGame() : null;
		var board = last ? last.board : recommendedSetting[12][0];
		return {
			// 上一場，不是重新發牌就是 null
			last: last,
			features: [
				["QR code 自動發牌", "（沒帶到牌也能玩）"],
				["簡易記票功能", "（讓你輕鬆 Carry）"],
				["連線投票功能", "（遠端會議也能一起玩）"],
			],
			// 打包那天的日期，每次更新網站會自動變
			buildDate: import.meta.env.BUILD_DATE,
			playerNum: _.sum(_.values(board.countOfRole)),
			picks: toPicks(board.countOfRole),
			// 最近一次自己改過的角色，選了別組還可以選回來；沒有就是 null
			custom: null,
			isChoosing: false,
			// 發牌前問是現場還是線上
			isAsking: false,
			mode: "",
			isDealing: false,
			isFailed: false,
			// 這次發牌已經看過廣告，失敗重試時不用再看
			hasSeenAd: false,
			MIN_PLAYERS: MIN_PLAYERS,
			MAX_PLAYERS: MAX_PLAYERS,
			NOTE_CODE: NOTE_CODE,
			// 只使用筆記：先問人數，再打開記票頁
			note: null,
			isAskingNote: false,
			isNoting: false,
		};
	},
	computed: {
		camps: function() {
			return countCamps(this.picks);
		},
		villagers: function() {
			return this.playerNum - this.camps.wolves - this.camps.priesthood;
		},
		countOfRole: function() {
			return this.fill(this.picks, this.playerNum);
		},
		// 目前這組是第幾個常用組合，都不是就是 -1
		presetIndex: function() {
			return _.findIndex(recommendedSetting[this.playerNum], (setting) => isSameRoles(setting.countOfRole, this.countOfRole));
		},
		choices: function() {
			var countOfRole = this.presetIndex < 0 ? this.countOfRole : this.custom && this.fill(this.custom, this.playerNum);
			var presets = recommendedSetting[this.playerNum];
			if (!countOfRole || presets.some((setting) => isSameRoles(setting.countOfRole, countOfRole))) {
				return presets;
			}
			return presets.concat({title: "自己挑的角色", countOfRole: countOfRole});
		},
		chosenIndex: function() {
			return this.presetIndex < 0 ? this.choices.length - 1 : this.presetIndex;
		},
		chosen: function() {
			return this.choices[this.chosenIndex];
		},
		// 沒有狼人或沒有好人都不能玩；沒有神職只提醒，不阻止
		isPlayable: function() {
			return this.camps.wolves > 0 && this.camps.wolves < this.playerNum;
		},
		problem: function() {
			if (this.camps.wolves == 0) {
				return t("至少要有 1 個狼人陣營的角色");
			}
			if (!this.isPlayable) {
				return t("至少要有 1 個好人陣營的角色");
			}
			return this.camps.priesthood == 0 ? t("提醒：這一場沒有神職") : "";
		},
	},
	created: function() {
		if (this.isAgain && !this.last) {
			this.$router.replace("/");
		}
		if (this.isMine) {
			setMyDevice(true);
		}
		Object.assign(this, takeDraft());
		prepareAds();
	},
	methods: {
		pageUrl: pageUrl,
		countMe: function() {
			setMyDevice(false);
			this.$router.replace("/");
		},
		// 補上平民，湊滿人數；放不下就是 null
		fill: function(picks, num) {
			var camps = countCamps(picks);
			var villagers = num - camps.wolves - camps.priesthood;
			return villagers < 0 ? null : _.pickBy(Object.assign({}, picks, {villagers: villagers}), (n) => n > 0);
		},
		isLast: function(setting) {
			return this.last != null && isSameRoles(setting.countOfRole, this.last.board.countOfRole);
		},
		goBack: function() {
			this.$router.replace("/host");
		},
		chooseMode: function(mode) {
			this.isAsking = false;
			this.mode = mode;
			this.submit(this.createRoom);
		},
		createRoom: createRoom,
		createLocalGame: createLocalGame,
		// 常用組合換成新人數的同一個位置；自己挑的角色留著，只增減平民，放不下就回到常用組合
		setPlayerNum: function(num) {
			var presets = recommendedSetting[num];
			if (this.presetIndex >= 0 || !this.fill(this.picks, num) || this.camps.wolves >= num) {
				this.keepCustom();
				this.picks = toPicks((presets[this.presetIndex] || presets[0]).countOfRole);
			}
			this.playerNum = num;
		},
		usePreset: function(setting) {
			this.keepCustom();
			this.picks = toPicks(setting.countOfRole);
		},
		keepCustom: function() {
			if (this.presetIndex < 0 && this.isPlayable) {
				this.custom = this.picks;
			}
		},
		changeRole: function(id, num) {
			this.picks[id] = num;
		},
		keepDraft: function() {
			saveDraft({playerNum: this.playerNum, picks: this.picks, custom: this.custom});
		},
		askNote: function() {
			this.note = getNote();
			this.isAskingNote = true;
		},
		startNote: function(num) {
			startNote(num);
			sendEvent("note", {players: num});
			this.note = {playerNum: num};
			this.openNote();
		},
		openNote: function() {
			this.isAskingNote = false;
			this.isNoting = true;
		},
		submit: async function(create) {
			var board = {title: this.chosen.title, countOfRole: this.chosen.countOfRole};
			var lastGame = getHostGame();
			// 今天連續玩的第幾場
			var nth = isSecondGame(lastGame) ? (lastGame.nth || 1) + 1 : 1;
			var ad = isSecondGame(lastGame) && !this.hasSeenAd ? showAdBreak() : null;
			var game;
			this.isFailed = false;
			this.isDealing = true;
			this.hasSeenAd = true;
			try {
				game = await create(board.countOfRole, _.get(lastGame, "pin", ""), this.mode, nth);
				// 廣告的時候牌已經在背後發好
				await ad;
			} catch (e) {
				this.isFailed = true;
				return;
			} finally {
				this.isDealing = false;
			}
			game.board = board;
			game.dealtAt = Date.now();
			game.nth = nth;
			// 重新發牌而且人數一樣，通常坐在原位，圓圈轉到哪裡就留著
			if (this.last && _.sum(_.values(this.last.board.countOfRole)) == _.sum(_.values(board.countOfRole))) {
				game.bottom = this.last.bottom;
			}
			saveHostGame(game);
			// 重新發牌的這一頁不留在瀏覽紀錄，上一頁才不會回到這裡
			this.$router[this.isAgain ? "replace" : "push"]("/host");
			window.scrollTo(0, 0);
		},
	},
};
</script>
