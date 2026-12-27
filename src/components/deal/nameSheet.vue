<template>
	<!-- 只使用筆記：一頁填完所有玩家的暱稱，邊打邊存 -->
	<div class="deal-overlay">
		<div class="deal-content names">
			<top-bar :title="$t('玩家暱稱')" @back="close"></top-bar>
			<div class="deal-note center">{{ $t("不用全部填，最多 {n} 個字。\n只存在你的手機，其他人看不到", {n: max}) }}</div>
			<!-- 由上往下排，左邊一欄、右邊一欄；按鍵盤的下一個也照這個順序 -->
			<div class="deal-names" :style="{gridTemplateRows: `repeat(${Math.ceil(playerNum / 2)}, auto)`}">
				<label v-for="i in playerNum" :key="i">
					<b>{{ i }}</b>
					<!-- 不用 maxlength，否則注音打到一半會被截斷 -->
					<input
						ref="inputs"
						:value="names[i - 1]"
						type="text"
						:aria-label="seatLabel(i, [$t('暱稱')])"
						:placeholder="$t('暱稱')"
						autocomplete="off"
						:enterkeyhint="i < playerNum ? 'next' : 'done'"
						@input="save(i, $event)"
						@change="save(i, $event)"
						@keydown.enter="next(i, $event)"
					/>
				</label>
			</div>
			<div class="deal-actions">
				<button type="button" class="deal-btn" @click="close">{{ $t("完成") }}</button>
			</div>
		</div>
	</div>
</template>

<script>
import * as _ from "lodash-es";
import overlay from "@/assets/js/overlay.js";
import topBar from "@/components/deal/topBar.vue";
import {MAX_NAME} from "@/assets/js/room.js";
import {seatLabel} from "@/assets/js/voting.js";

export default {
	components: {topBar},
	mixins: [overlay],
	emits: ["save"],
	props: {
		names: {type: Array, required: true},
		playerNum: {type: Number, required: true},
	},
	data: function() {
		return {max: MAX_NAME};
	},
	methods: {
		seatLabel: seatLabel,
		save: function(i, event) {
			var input = event.target;
			// 選字中先不要動它，選好再存
			if (event.isComposing) {
				return;
			}
			var name = Array.from(input.value).slice(0, MAX_NAME).join("");
			if (name != input.value) {
				input.value = name;
			}
			// 比這次人數多的號碼也留著，下次人多時還在
			var names = _.times(Math.max(this.names.length, i), (n) => this.names[n] || "");
			names[i - 1] = name.trim();
			// 正在打的那一格不要因為去掉空白而跳動
			if (names[i - 1] != (this.names[i - 1] || "") || event.type == "change") {
				this.$emit("save", names);
			}
		},
		// 跳到下一號，最後一號就收起鍵盤；選字中的 Enter 不算
		next: function(i, event) {
			if (event.isComposing) {
				return;
			}
			event.preventDefault();
			if (i < this.playerNum) {
				this.$refs.inputs[i].focus();
			} else {
				event.target.blur();
			}
		},
	},
};
</script>
