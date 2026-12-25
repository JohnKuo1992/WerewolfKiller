<template>
	<div class="deal-page" :class="{looking: isLooking}">
		<div v-if="playerNum == 0" class="deal-content">
			<h1 class="deal-title">這個連結打不開</h1>
			<div>連結可能不完整，請重新掃描主持人的 QR code。</div>
		</div>

		<!-- 輸入 PIN 碼、選號碼 -->
		<form v-else-if="step == 'join'" class="deal-content" @submit.prevent="submit">
			<h1 class="deal-title">PIN 碼</h1>
			<button type="button" class="deal-pin-input" :aria-label="`PIN 碼 ${pin}，點一下可以修改`" @click="openPad('')">
				<span v-for="i in 4" :key="i">{{ pin[i - 1] }}</span>
			</button>
			<div class="deal-note">輸入錯了？點上面的數字可以修改</div>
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
					:class="{taken: isTaken(i)}"
					:aria-label="i + ' 號' + (isTaken(i) ? '，已經有人坐' : '')"
					:aria-pressed="String(i == number)"
					:disabled="viewed > 0 && i != viewed"
					@click="pick(i)"
				>
					{{ i }}
				</button>
			</div>
			<div v-if="taken.length > 0 && viewed == 0" class="deal-legend">
				<span><i class="seated"></i>可以選</span><span><i class="taken"></i>已經有人坐</span>
			</div>
			<div ref="actions" class="deal-actions join">
				<!-- 看過牌就固定了。不用 maxlength，否則注音打到一半會被截斷 -->
				<label v-if="room.hasRecords && viewed == 0" class="deal-name-input" :class="{filled: name != ''}">
					<span>你的暱稱</span>
					<input
						v-model="name"
						type="text"
						placeholder="不填也可以"
						autocomplete="off"
						enterkeyhint="done"
						@keydown.enter="finishName"
					/>
					<small v-if="name != ''">{{ nameLength }} / {{ maxName }}</small>
				</label>
				<button type="submit" class="deal-btn" :disabled="!pin || number == 0 || isBusy">
					{{ isBusy ? "入座中…" : "入座" }}
				</button>
			</div>
		</form>

		<!-- 看牌：按住才看得到，放開就蓋回去 -->
		<div v-else class="deal-content look">
			<div class="deal-note center">
				本場 PIN 碼 {{ pin }}<template v-if="isLooking">・{{ number }} 號玩家</template>
			</div>
			<div class="deal-card-area">
				<div class="deal-card">
					<div v-if="isLooking" class="deal-card-face" aria-live="polite">
						<h1>{{ role.text }}</h1>
						<div>{{ campOf(role.id).name }}</div>
						<div>{{ firstLine(role.id) }}</div>
					</div>
					<div class="deal-card-back">
						<svg aria-hidden="true" class="deal-moon" viewBox="0 0 132 132">
							<path fill="#f4d77a" d="M66 0A66 66 0 1 0 122.600 100A58 58 0 1 1 66 0Z" />
						</svg>
						<div v-if="!isLooking" class="deal-card-number"><b>{{ number }}</b>你是 {{ number }} 號玩家</div>
					</div>
				</div>
			</div>
			<div class="deal-actions still">
				<button type="button" class="deal-link" @click="isShowIntro = true">查看所有角色介紹</button>
				<div class="deal-note center">{{ hint }}</div>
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
				<!-- 看過牌就不能換號碼，同一個位置改放投票和筆記區，按住的按鈕才不會移動 -->
				<div class="deal-pair">
					<button v-if="viewed == 0" type="button" class="deal-btn secondary" @click="step = 'join'">選錯號碼，返回</button>
					<button v-if="viewed > 0" type="button" class="deal-btn secondary" @click="openVote">投票・筆記區</button>
				</div>
			</div>
		</div>

		<page-menu v-if="step == 'join'"></page-menu>
		<role-intro v-if="isShowIntro" :game-roles="gameRoles" start-with-all @close="isShowIntro = false"></role-intro>

		<player-vote
			v-if="isVoting"
			:code="code"
			:room="room"
			:pin="pin"
			:number="number"
			@fail="failVote"
			@close="closeVote"
		></player-vote>

		<!-- 掃完碼先問 PIN 碼，對了才選號碼 -->
		<pin-pad
			v-if="isPadOpen && playerNum > 0"
			ref="pad"
			:title="padTitle"
			:problem="padProblem != ''"
			:can-cancel="pin != ''"
			:is-covered="problem != ''"
			@done="checkPin"
			@cancel="closePad"
		>
			<template v-if="padProblem == 'pin'">請再輸入一次。如果還是不對，<br />請重新掃描主持人的 QR code。</template>
			<template v-else-if="padProblem == 'limit'">請等一分鐘，<br />再看主持人的手機輸入。</template>
			<template v-else>PIN 碼在主持人的手機上</template>
		</pin-pad>
		<!-- 切到別的 App 再回來，或重新打開連結 -->
		<confirm-dialog
			v-if="problem == 'back'"
			title="還是這一場嗎？"
			ok-text="正確，繼續"
			cancel-text="不是這一場"
			@ok="comeBack"
			@cancel="problem = 'rescan'"
		>
			看一下主持人的 PIN 碼一不一樣
			<div class="deal-same-game">
				<div><span>本場 PIN 碼</span><b>{{ pin }}</b></div>
				<div>
					<span>你是</span><b>{{ number }}<small> 號</small></b>
				</div>
			</div>
		</confirm-dialog>
		<confirm-dialog v-if="problem == 'rescan'" title="請重新掃碼" ok-text="回上一步" @ok="problem = 'back'">
			請掃主持人畫面上的 QR code<br />就會加入新的一場
		</confirm-dialog>
		<confirm-dialog v-if="problem == 'taken'" :title="`${wanted} 號已經有人坐了`" ok-text="重新選號碼" @ok="problem = ''">
			請再確認一次自己的號碼。<br />如果你真的是 {{ wanted }} 號，<br />請主持人釋放這個座位。
		</confirm-dialog>
		<confirm-dialog v-if="problem == 'seat'" title="你的座位被釋放了" ok-text="重新選號碼" @ok="problem = ''">
			主持人釋放了 {{ wanted }} 號。<br />請重新選自己的號碼。
		</confirm-dialog>
		<confirm-dialog v-if="problem == 'gone'" title="這一場已經結束" ok-text="知道了" @ok="problem = ''">
			請重新掃描主持人的 QR code。
		</confirm-dialog>
		<confirm-dialog v-if="problem == 'offline'" title="連不上網路" ok-text="再試一次" @ok="tryAgain">
			請連上網路再試一次。<template v-if="step == 'look'"><br />你的 {{ number }} 號座位會保留。</template>
		</confirm-dialog>
	</div>
</template>

<script>
import pageMenu from "@/components/deal/pageMenu.vue";
import roleIntro from "@/components/deal/roleIntro.vue";
import confirmDialog from "@/components/deal/confirmDialog.vue";
import playerVote from "@/components/deal/playerVote.vue";
import pinPad from "@/components/deal/pinPad.vue";
import {roleCard} from "@/assets/js/const.js";
import {campOf, firstLine} from "@/assets/js/roles.js";
import {joinRoom, getName, saveName, getViewed, saveViewed, getSeat, saveSeat, forgetSeat, MAX_NAME} from "@/assets/js/room.js";

export default {
	components: {pageMenu, roleIntro, confirmDialog, pinPad, playerVote},
	data: function() {
		var code = this.$route.params.code;
		var viewed = getViewed(code);
		// 已經在這一場坐好了，確認過就能繼續
		var seat = getSeat(code);
		return {
			isShowIntro: false,
			code: code,
			room: joinRoom(code),
			// 打開投票和筆記區
			isVoting: false,
			playerNum: joinRoom(code).playerNum,
			// 別人已經坐的號碼
			taken: [],
			viewed: viewed,
			number: seat ? seat.number : viewed,
			// 同一支手機會記住上次的暱稱
			name: getName(),
			maxName: MAX_NAME,
			// 檢查過的 PIN 碼，還沒輸入對就是空的
			pin: seat ? seat.pin : "",
			isPadOpen: !seat,
			// 小視窗要說明的錯誤：pin 不符、limit 試太多次
			padProblem: "",
			isBusy: false,
			// 跳出哪個視窗，名稱跟 room.js 的錯誤一樣；back 確認是不是同一場、rescan 請他重新掃碼
			problem: seat ? "back" : "",
			// 視窗裡提到的號碼
			wanted: 0,
			role: null,
			gameRoles: seat ? seat.gameRoles : [],
			isHolding: false,
			step: seat ? "look" : "join",
		};
	},
	computed: {
		nameLength: function() {
			return Array.from(this.name).length;
		},
		padTitle: function() {
			if (this.padProblem) {
				return this.padProblem == "pin" ? "PIN 碼不符" : "試太多次了";
			}
			return this.pin ? "修改 PIN 碼" : "請輸入 PIN 碼";
		},
		isLooking: function() {
			return this.isHolding && this.role != null;
		},
		hint: function() {
			if (!this.isHolding) {
				return this.viewed > 0 ? "忘記身份可以再按住看一次" : "等主持人宣布後再看牌";
			}
			return this.isLooking ? "放開手指，牌就蓋回去" : "翻牌中…";
		},
	},
	watch: {
		name: function() {
			if (this.nameLength > MAX_NAME) {
				this.name = Array.from(this.name).slice(0, MAX_NAME).join("");
			}
		},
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
		// 切到別的 App 或關螢幕就收起牌，回來先問是不是同一場，避免看到上一場的牌
		lockWhenHidden: function() {
			if (document.hidden && this.isVoting) {
				// 投票和筆記沒有身份，等主持人喊 3、2、1 時螢幕暗掉也不用重來；離開後再問
				this.isHolding = false;
				this.isLockLater = true;
			} else if (document.hidden) {
				this.lock();
			}
		},
		lock: function() {
			if (this.step != "join") {
				this.role = null;
				this.isHolding = false;
				this.isShowIntro = false;
				this.problem = "back";
			}
		},
		// 不等網路，馬上就能繼續；連得上的話，順便看座位有沒有被釋放
		comeBack: async function() {
			this.problem = "";
			if (!this.room.hasRecords) {
				return;
			}
			try {
				var data = await this.room.enter(this.pin);
				if (this.step != "look") {
					return;
				}
				this.taken = data.taken;
				if (data.mine != this.number) {
					this.isVoting = false;
					this.loseSeat();
				}
			} catch (e) {
				if (e.message == "gone") {
					this.problem = "gone";
				}
			}
		},
		openVote: function() {
			this.isHolding = false;
			this.isLockLater = false;
			this.isVoting = true;
		},
		closeVote: function() {
			this.isVoting = false;
			if (this.isLockLater) {
				this.isLockLater = false;
				this.lock();
			}
		},
		// 座位被釋放、這一場結束等等，回到玩家頁說明
		failVote: function(error) {
			this.isLockLater = false;
			this.fail(error, () => {});
		},
		isTaken: function(i) {
			return this.taken.indexOf(i) >= 0;
		},
		pick: function(i) {
			if (this.isTaken(i)) {
				this.wanted = i;
				this.problem = "taken";
				return;
			}
			this.number = i;
			// 螢幕放不下時，滑到暱稱和入座
			this.$refs.actions.scrollIntoView({block: "nearest", behavior: "smooth"});
		},
		// 按鍵盤的完成只收起鍵盤，不要直接入座；選字中的 Enter 不算
		finishName: function(event) {
			if (!event.isComposing) {
				event.preventDefault();
				event.target.blur();
			}
		},
		openPad: function(problem) {
			this.padProblem = problem;
			this.isPadOpen = true;
			this.checking = null;
			if (this.$refs.pad) {
				this.$refs.pad.clear();
			}
		},
		closePad: function() {
			this.isPadOpen = false;
			this.checking = null;
		},
		// 檢查 PIN 碼，順便看哪些號碼有人坐
		checkPin: async function(pin) {
			// 檢查到一半按了取消或重新打開視窗，結果就不算數
			var checking = {};
			this.checking = checking;
			try {
				var data = await this.room.enter(pin);
				if (checking == this.checking) {
					this.pin = pin;
					this.closePad();
					this.showSeats(data);
				}
			} catch (e) {
				if (checking == this.checking) {
					if (e.message == "gone") {
						this.openPad("");
					}
					this.fail(e, () => this.checkPin(pin));
				}
			}
		},
		showSeats: function(data) {
			this.taken = data.taken;
			if (data.mine > 0) {
				this.number = data.mine;
				this.viewed = data.viewed ? data.mine : 0;
			} else if (this.viewed > 0) {
				this.loseSeat();
			} else if (this.isTaken(this.number)) {
				this.wanted = this.number;
				this.number = 0;
				this.problem = "taken";
			}
		},
		loseSeat: function() {
			this.wanted = this.number;
			this.number = 0;
			this.viewed = 0;
			this.role = null;
			this.isHolding = false;
			this.step = "join";
			saveViewed(this.code, 0);
			forgetSeat(this.code);
			this.problem = "seat";
		},
		fail: function(error, again) {
			this.again = again;
			if (error.message == "seat") {
				this.loseSeat();
				this.enterQuietly();
				return;
			}
			if (error.message == "pin" || error.message == "limit") {
				this.step = "join";
				this.openPad(error.message);
				return;
			}
			this.problem = ["taken", "gone"].indexOf(error.message) >= 0 ? error.message : "offline";
		},
		enterQuietly: async function() {
			try {
				this.taken = (await this.room.enter(this.pin)).taken;
			} catch (e) {
				// 只是更新有人坐的號碼，失敗沒關係，入座時還會再檢查
			}
		},
		tryAgain: function() {
			this.problem = "";
			this.again();
		},
		submit: async function() {
			if (!this.pin || this.number == 0 || this.isBusy) {
				return;
			}
			var number = this.number;
			var pin = this.pin;
			var name = this.name.trim();
			if (this.viewed == 0) {
				saveName(name);
			}
			this.isBusy = true;
			try {
				var data = await this.room.claim(pin, number, name);
				if (pin != this.pin) {
					return;
				}
				this.number = number;
				this.viewed = data.viewed ? number : 0;
				this.gameRoles = data.roles;
				this.role = null;
				var seat = getSeat(this.code);
				this.keepSeat(seat && seat.number == number ? seat.role : "");
				this.problem = "";
				this.step = "look";
				window.scrollTo(0, 0);
			} catch (e) {
				if (e.message == "taken") {
					this.wanted = number;
					this.number = 0;
					this.taken = this.taken.concat(number);
				}
				if (e.message == "locked") {
					this.checkPin(pin);
					return;
				}
				this.fail(e, this.submit);
			} finally {
				this.isBusy = false;
			}
		},
		// role 是看過的牌，還沒看是空字串
		keepSeat: function(role) {
			saveSeat(this.code, {pin: this.pin, number: this.number, gameRoles: this.gameRoles, role: role});
		},
		hold: function(event) {
			if (event.button > 0 || this.isHolding) {
				return;
			}
			this.isHolding = true;
			var seat = getSeat(this.code);
			if (!this.role && seat && seat.role) {
				// 看過的牌記在手機，沒有網路也能再看
				this.role = roleCard[seat.role];
			} else if (!this.role) {
				this.loadCard();
			}
		},
		loadCard: async function() {
			if (this.isLoadingCard) {
				return;
			}
			this.isLoadingCard = true;
			try {
				var id = await this.room.card(this.pin, this.number);
				this.viewed = this.number;
				saveViewed(this.code, this.number);
				if (this.step == "look") {
					this.keepSeat(id);
					this.role = roleCard[id];
				}
			} catch (e) {
				if (this.step == "look") {
					this.isHolding = false;
					this.fail(e, this.loadCard);
				}
			} finally {
				this.isLoadingCard = false;
			}
		},
		release: function() {
			this.isHolding = false;
		},
	},
};
</script>
