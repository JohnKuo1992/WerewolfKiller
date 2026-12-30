<template>
	<div class="deal-page">
		<div v-if="game" class="deal-content">
			<h1 class="deal-title center">{{ $t("掃碼入座") }}</h1>
			<div class="deal-qrcode" role="img" :aria-label="$t('加入本場遊戲的 QR code')">
				<canvas ref="qrcode"></canvas>
			</div>
			<div class="deal-pin-block">
				<div>{{ $t("本場房號") }}</div>
				<div class="deal-pin">{{ game.pin }}</div>
				<div>{{ summary }}</div>
				<b v-if="game.mode != 'local'">{{ $t("線上會議玩家") }}</b>
			</div>
			<section v-if="game.hostKey" class="deal-seats">
				<div class="deal-ring-box">
					<!-- 還沒入座的號碼，外框有一段亮的繞著跑 -->
					<div class="deal-ring seats" :class="{many: isMany, waiting: !isPaused}">
						<svg aria-hidden="true" :viewBox="`0 0 ${size.width} ${size.height}`"></svg>
						<button
							v-for="(state, index) in seats"
							:key="index"
							type="button"
							:class="[seatClass[state], {up: isUpper(index + 1)}]"
							:style="seatStyle(index + 1)"
							:disabled="state == 0"
							:aria-label="seatLabel(index + 1, [seatText[state], names[index]])"
							@click="releasing = index + 1"
						>
							{{ index + 1 }}<span aria-hidden="true" :class="'length-' + nameLength(names[index])">{{
								names[index]
							}}</span>
						</button>
						<div class="deal-ring-center">
							<b v-if="seatedCount < seats.length"
								>{{ $t("等待大家入座") }}<span v-if="!isPaused" class="deal-dots" aria-hidden="true"><i>.</i><i>.</i><i>.</i></span></b
							>
							<b v-else>{{ $t("大家都入座了") }}</b>
							<b class="count">{{ seatedCount }} / {{ seats.length }}</b>
							<button v-if="isPaused" type="button" class="deal-link" @click="refresh">{{ $t("更新座位") }}</button>
							<div v-else>{{ $t("點號碼可以釋放座位\n（若有玩家點錯）") }}</div>
						</div>
					</div>
					<turn-buttons @turn="turn"></turn-buttons>
				</div>
				<div v-if="seatError" class="deal-warn" role="status">{{ seatError }}</div>
				<div v-else class="deal-legend">
					<span v-for="(text, state) in seatText" :key="state"><i :class="seatClass[state]"></i>{{ text }}</span>
				</div>
			</section>
			<div v-else class="deal-small center">{{ $t("這一場沒有登記座位") }}</div>
			<div class="deal-actions two">
				<button type="button" class="deal-btn secondary wide" @click="confirming = 'roles'">{{ $t("進入主持人介面") }}</button>
				<button type="button" class="deal-link" @click="share">{{ isCopied ? $t("已複製連結") : $t("分享連結") }}</button>
				<button type="button" class="deal-link" @click="$router.push('/again')">{{ $t("重新發牌") }}</button>
			</div>
		</div>
		<page-menu v-if="game"></page-menu>

		<confirm-dialog
			v-if="confirming == 'roles'"
			:title="$t('要進入主持人介面嗎？')"
			:text="$t('裡面看得到全部身份，\n只有主持人能看。\n如果你也下場玩，請不要打開。')"
			:ok-text="$t('我是主持人')"
			:cancel-text="$t('取消')"
			@ok="showRoles"
			@cancel="confirming = ''"
		></confirm-dialog>
		<confirm-dialog
			v-if="releasing > 0"
			:title="$t('要釋放 {n} 號嗎？', {n: releasing})"
			:text="
				seats[releasing - 1] == 2
					? $t('{n} 號已經看過牌了。\n如果不是本人看的，\n建議重新發牌。', {n: releasing})
					: $t('換手機或選錯號碼時使用。\n釋放後，這個號碼可以重新入座。')
			"
			:ok-text="$t('釋放 {n} 號', {n: releasing})"
			:cancel-text="$t('取消')"
			@ok="release"
			@cancel="releasing = 0"
		></confirm-dialog>
		<confirm-dialog
			v-if="confirming == 'offline'"
			:title="$t('連不上網路')"
			:text="$t('請連上網路再試一次。')"
			:ok-text="$t('知道了')"
			@ok="confirming = ''"
		></confirm-dialog>

		<host-roles
			v-if="roles.length > 0"
			:game="game"
			:roles="roles"
			:names="names"
			:votes="votes"
			:is-voting="isVoting"
			@votes="votes = $event"
			@death="saveDeath"
			@vote="isVoting = true"
			@close="roles = []"
		></host-roles>
		<host-vote
			v-if="isVoting"
			:game="game"
			:player-num="seats.length"
			@votes="votes = $event"
			@out="saveDeath($event.number, {day: $event.day, cause: $event.cause})"
			@close="isVoting = false"
		></host-vote>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import qrcode from "qrcode-generator";
import pageMenu from "@/components/deal/pageMenu.vue";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import turnButtons from "@/components/deal/turnButtons.vue";
import hostRoles from "@/components/deal/hostRoles.vue";
import hostVote from "@/components/deal/hostVote.vue";
import {t} from "@/assets/js/i18n.js";
import ring from "@/assets/js/ring.js";
import {seatLabel} from "@/assets/js/voting.js";
import {countCamps} from "@/assets/js/roles.js";
import {canVote, getSeats, releaseSeat, getAllRoles, hostVotes} from "@/assets/js/room.js";
import {getHostGame, saveHostGame} from "@/assets/js/deal.js";

const REFRESH_MS = 5000;
// 這麼久都沒變化就先停，避免主持人忘了關而整晚一直更新
const IDLE_MS = 10 * 60 * 1000;

export default {
	components: {pageMenu, confirmDialog, turnButtons, hostRoles, hostVote},
	mixins: [ring],
	data: function() {
		var game = getHostGame();
		var seats = this.emptySeats(game);
		return {
			game: game,
			seats: seats,
			// 圓圈最下面是幾號；沒轉過時 1 號在最上面
			bottom: _.get(game, "bottom") || 1 + seats.length / 2,
			names: [],
			seatText: [t("空位"), t("已入座"), t("已看牌")],
			seatClass: ["empty", "seated", "viewed"],
			seatError: "",
			isPaused: false,
			releasing: 0,
			confirming: "",
			roles: [],
			isVoting: false,
			// 最近一次看到的投票狀況，主持人介面和投票操作區共用
			votes: null,
			isCopied: false,
		};
	},
	computed: {
		playerNum: function() {
			return this.seats.length;
		},
		seatedCount: function() {
			return _.reject(this.seats, (state) => state == 0).length;
		},
		summary: function() {
			var camps = countCamps(this.game.board.countOfRole);
			return t("{title}・{w} 狼 {g} 神 {v} 民", {
				title: t(this.game.board.title),
				w: camps.wolves,
				g: camps.priesthood,
				v: camps.villagers,
			});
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
		this.refresh();
		document.addEventListener("visibilitychange", this.refreshWhenShown);
	},
	beforeUnmount: function() {
		this.isLeft = true;
		clearTimeout(this.timer);
		document.removeEventListener("visibilitychange", this.refreshWhenShown);
	},
	methods: {
		seatLabel: seatLabel,
		canVote: canVote,
		emptySeats: function(game) {
			return game ? _.times(_.sum(_.values(game.board.countOfRole)), () => 0) : [];
		},
		nameLength: function(name) {
			return Array.from(name || "").length;
		},
		saveBottom: function(bottom) {
			this.game.bottom = bottom;
			saveHostGame(this.game);
		},
		refreshWhenShown: function() {
			if (!document.hidden) {
				this.refresh();
			}
		},
		// 開始更新座位；全員看過牌、離開頁面或太久沒變化就停
		refresh: function() {
			this.isPaused = false;
			this.lastChange = Date.now();
			this.loadSeats();
		},
		loadSeats: async function() {
			clearTimeout(this.timer);
			var game = this.game;
			if (!game.hostKey || document.hidden || this.isLeft) {
				return;
			}
			try {
				var data = await getSeats(game);
				if (game != this.game) {
					return;
				}
				this.setSeats(data);
				this.seatError = "";
			} catch (e) {
				if (game != this.game) {
					return;
				}
				if (e.message == "gone") {
					this.seatError = t("這一場已經過期，請重新發牌");
					return;
				}
				this.seatError = t("連不上網路，座位可能不是最新的");
			}
			this.planNext();
		},
		setSeats: function(data) {
			this.names = data.names;
			if (!_.isEqual(data.seats, this.seats)) {
				this.seats = data.seats;
				this.lastChange = Date.now();
			}
		},
		planNext: function() {
			clearTimeout(this.timer);
			if (this.isLeft || _.every(this.seats, (state) => state == 2)) {
				return;
			}
			if (Date.now() - this.lastChange > IDLE_MS) {
				this.isPaused = true;
				return;
			}
			this.timer = setTimeout(this.loadSeats, REFRESH_MS);
		},
		release: async function() {
			var number = this.releasing;
			var game = this.game;
			this.releasing = 0;
			try {
				var data = await releaseSeat(game, number);
				if (game == this.game) {
					this.setSeats(data);
					this.refresh();
				}
			} catch (e) {
				this.confirming = "offline";
			}
		},
		drawQrcode: function() {
			var qr = qrcode(0, "M");
			qr.addData(this.joinUrl);
			qr.make();
			var size = qr.getModuleCount();
			var canvas = this.$refs.qrcode;
			// 每一格用整數大小，邊緣才清楚
			var cell = Math.ceil(720 / size);
			// 四周一定要留 4 格白邊，手機才容易掃到
			var margin = cell * 4;
			canvas.width = canvas.height = cell * size + margin * 2;
			var context = canvas.getContext("2d");
			_.times(size, (y) =>
				_.times(size, (x) => {
					if (qr.isDark(y, x)) {
						context.fillRect(margin + x * cell, margin + y * cell, cell, cell);
					}
				})
			);
		},
		showRoles: async function() {
			this.confirming = "";
			try {
				var data = await getAllRoles(this.game);
				this.names = data.names;
				this.roles = data.roles;
			} catch (e) {
				this.confirming = "offline";
			}
		},
		// death 是 null 表示恢復存活
		saveDeath: function(number, death) {
			var deaths = _.omit(this.game.deaths, number);
			if (death) {
				deaths[number] = death;
				this.game.lastDay = death.day;
			}
			this.game.deaths = deaths;
			saveHostGame(this.game);
			if (canVote(this.game)) {
				// 投票不用等出局的人；沒送到的話，打開投票頁時會再送一次
				hostVotes(this.game, "ballots").catch(() => {});
			}
		},
		share: function() {
			// 分享的文字不放房號，否則點到舊訊息就會進到上一場
			if (navigator.share) {
				navigator
					.share({title: t("狼人殺"), text: t("加入狼人殺！房號請看主持人的手機。"), url: this.joinUrl})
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
