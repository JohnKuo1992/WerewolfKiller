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
			<section v-if="game.hostKey" class="deal-seats">
				<div class="deal-seats-head">
					<b>已入座 {{ seatedCount }} / {{ seats.length }}</b>
					<button v-if="isPaused" type="button" class="deal-link" @click="refresh">更新座位</button>
					<span v-else class="deal-small">點號碼可以釋放座位</span>
				</div>
				<div class="deal-seat-grid">
					<div v-for="(state, index) in seats" :key="index">
						<button
							type="button"
							:class="seatClass[state]"
							:disabled="state == 0"
							:aria-label="`${index + 1} 號，${seatText[state]}${names[index] ? `，${names[index]}` : ''}`"
							@click="releasing = index + 1"
						>
							{{ index + 1
							}}<svg v-if="state == 2" aria-hidden="true" width="11" height="10" viewBox="0 0 14 12">
								<path d="M1 6l4 4l8-9" fill="none" stroke="currentColor" stroke-width="2.6" />
							</svg>
						</button>
						<!-- 沒有暱稱也留著位置，有人入座時畫面才不會跳 -->
						<span :class="'length-' + nameLength(names[index])" aria-hidden="true">{{ names[index] }}</span>
					</div>
				</div>
				<div v-if="seatError" class="deal-warn" role="status">{{ seatError }}</div>
				<div v-else class="deal-legend">
					<span v-for="(text, state) in seatText" :key="state"><i :class="seatClass[state]"></i>{{ text }}</span>
				</div>
			</section>
			<div v-else class="deal-small center">這一場沒有登記座位</div>
			<div class="deal-actions two">
				<button type="button" class="deal-btn secondary" @click="share">{{ isCopied ? "已複製連結" : "分享連結" }}</button>
				<button type="button" class="deal-btn secondary" @click="confirming = 'redeal'">重新發牌</button>
				<button type="button" class="deal-btn secondary" :class="{wide: !game.hostKey}" @click="confirming = 'roles'">
					主持人看身份
				</button>
				<button v-if="game.hostKey" type="button" class="deal-btn secondary" @click="isVoting = true">投票</button>
			</div>
		</div>
		<page-menu v-if="game" :game-roles="gameRoles"></page-menu>

		<confirm-dialog
			v-if="confirming == 'redeal'"
			title="要重新發牌嗎？"
			ok-text="重新發牌"
			cancel-text="取消"
			@ok="redeal(createRoom)"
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
		<confirm-dialog
			v-if="releasing > 0"
			:title="`要釋放 ${releasing} 號嗎？`"
			:ok-text="`釋放 ${releasing} 號`"
			cancel-text="取消"
			@ok="release"
			@cancel="releasing = 0"
		>
			<template v-if="seats[releasing - 1] == 2">
				{{ releasing }} 號已經看過牌了。<br />如果不是本人看的，<br />建議重新發牌。
			</template>
			<template v-else>換手機或選錯號碼時使用。<br />釋放後，這個號碼可以重新入座。</template>
		</confirm-dialog>
		<deal-failed
			v-if="confirming == 'failed'"
			@retry="redeal(createRoom)"
			@local="redeal(createLocalGame)"
			@cancel="confirming = ''"
		></deal-failed>
		<confirm-dialog v-if="confirming == 'offline'" title="連不上網路" ok-text="知道了" @ok="confirming = ''">
			請連上網路再試一次。
		</confirm-dialog>

		<host-roles
			v-if="roles.length > 0"
			:game="game"
			:roles="roles"
			:names="names"
			@death="saveDeath"
			@vote="isVoting = true"
			@close="roles = []"
		></host-roles>
		<host-vote
			v-if="isVoting"
			:game="game"
			:player-num="seats.length"
			@out="saveDeath($event.number, {day: $event.day, cause: $event.cause})"
			@close="isVoting = false"
		></host-vote>
	</div>
</template>

<script>
import pageMenu from "@/components/deal/pageMenu.vue";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import dealFailed from "@/components/deal/dealFailed.vue";
import hostRoles from "@/components/deal/hostRoles.vue";
import hostVote from "@/components/deal/hostVote.vue";
import {countCamps} from "@/assets/js/roles.js";
import {createRoom, createLocalGame, getSeats, releaseSeat, getAllRoles, hostVotes} from "@/assets/js/room.js";
import {getHostGame, saveHostGame} from "@/assets/js/deal.js";

const REFRESH_MS = 5000;
// 這麼久都沒變化就先停，避免主持人忘了關而整晚一直更新
const IDLE_MS = 10 * 60 * 1000;

export default {
	components: {pageMenu, confirmDialog, dealFailed, hostRoles, hostVote},
	data: function() {
		var game = getHostGame();
		return {
			game: game,
			seats: this.emptySeats(game),
			names: [],
			seatText: ["空位", "已入座", "已看牌"],
			seatClass: ["empty", "seated", "viewed"],
			seatError: "",
			isPaused: false,
			releasing: 0,
			confirming: "",
			roles: [],
			isVoting: false,
			isCopied: false,
		};
	},
	computed: {
		seatedCount: function() {
			return _.reject(this.seats, (state) => state == 0).length;
		},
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
		this.refresh();
		document.addEventListener("visibilitychange", this.refreshWhenShown);
	},
	beforeDestroy: function() {
		this.isLeft = true;
		clearTimeout(this.timer);
		document.removeEventListener("visibilitychange", this.refreshWhenShown);
	},
	methods: {
		createRoom: createRoom,
		createLocalGame: createLocalGame,
		emptySeats: function(game) {
			return game ? _.times(_.sum(_.values(game.board.countOfRole)), () => 0) : [];
		},
		nameLength: function(name) {
			return Array.from(name || "").length;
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
					this.seatError = "這一場已經過期，請重新發牌";
					return;
				}
				this.seatError = "連不上網路，座位可能不是最新的";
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
			$(this.$refs.qrcode)
				.empty()
				.qrcode({render: "canvas", width: 720, height: 720, correctLevel: 0, text: this.joinUrl});
		},
		redeal: async function(create) {
			var board = this.game.board;
			var game;
			this.confirming = "";
			if (this.isDealing) {
				return;
			}
			this.isDealing = true;
			try {
				game = await create(board.countOfRole, this.game.pin);
			} catch (e) {
				this.confirming = "failed";
				return;
			} finally {
				this.isDealing = false;
			}
			game.board = board;
			this.game = game;
			saveHostGame(game);
			this.seats = this.emptySeats(game);
			this.names = [];
			this.seatError = "";
			this.refresh();
			this.isCopied = false;
			this.drawQrcode();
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
				this.$set(this.game, "lastDay", death.day);
			}
			this.$set(this.game, "deaths", deaths);
			saveHostGame(this.game);
			if (this.game.hostKey) {
				// 投票不用等出局的人；沒送到的話，打開投票頁時會再送一次
				hostVotes(this.game, "ballots").catch(() => {});
			}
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
