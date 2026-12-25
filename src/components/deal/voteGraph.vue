<template>
	<!-- 誰投給誰的連線圖：自己在正下方，其他人順時針排。點號碼只看跟他有關的線，點旁邊恢復 -->
	<svg
		class="deal-graph"
		:viewBox="`0 ${top} 350 ${bottom - top}`"
		role="group"
		:aria-label="$t('誰投給誰的連線圖')"
		@click="focus = 0"
	>
		<defs>
			<linearGradient id="deal-gold" x1="0.15" y1="0" x2="0.85" y2="1">
				<stop v-for="stop in gold" :key="stop[1]" :offset="stop[1]" :stop-color="stop[0]" />
			</linearGradient>
		</defs>
		<g v-for="line in lines" :key="'line' + line.from" class="line" :opacity="line.isHot ? 1 : 0.14">
			<path
				:d="line.path"
				fill="none"
				:stroke="line.color"
				:stroke-width="focus > 0 && line.isHot ? 3.4 : 2.4"
				stroke-linecap="round"
			/>
			<path :d="line.head" :fill="line.color" />
		</g>
		<g
			v-for="node in nodes"
			:key="node.number"
			role="button"
			tabindex="0"
			:aria-label="node.label"
			:aria-pressed="String(focus == node.number)"
			:opacity="isNear(node.number) ? 1 : 0.3"
			@click.stop="toggle(node.number)"
			@keydown.enter="toggle(node.number)"
		>
			<!-- 比較好點 -->
			<circle :cx="node.x" :cy="node.y" r="22" fill="transparent" />
			<circle class="node" :class="node.kind" :cx="node.x" :cy="node.y" :r="node.r" :style="{fill: node.color}" />
			<text
				class="number"
				:class="node.kind"
				:x="node.x"
				:y="node.y + (node.r > 15 ? 7.8 : 5.8)"
				:font-size="node.r > 15 ? 22 : 16"
			>
				{{ node.number }}
			</text>
			<path v-if="node.kind == 'dead'" class="strike" :d="`M${node.x - 10} ${node.y}h20`" />
			<!-- 實際是 8px。有些瀏覽器會限制最小字級，所以用 16px 再縮一半 -->
			<text
				v-for="(text, index) in node.texts"
				:key="'text' + index"
				:class="{small: text.isSmall}"
				font-size="16"
				:transform="`translate(${text.x} ${text.y}) scale(${text.isSmall ? 0.5 : 1})`"
			>
				{{ text.value }}
			</text>
			<g v-if="node.number == sheriff" :transform="`translate(${node.x + node.r * 0.74} ${node.y + node.r * 0.74})`">
				<circle class="medal" r="9" fill="url(#deal-gold)" />
				<path :d="star" transform="translate(-6 -6) scale(0.5)" fill="#4a2a00" />
			</g>
		</g>
	</svg>
</template>

<script>
import * as _ from "lodash-es";
import {listText, t} from "@/assets/js/i18n.js";
import {seatLabel, STAR} from "@/assets/js/voting.js";

const CENTER = {x: 175, y: 190};
const RING = {x: 116, y: 136};
// 每位被投的人一種顏色，前幾種差最多
const COLORS = ["#f4d77a", "#ff9a76", "#c9b8ff", "#9fd4ea", "#9fdf9a", "#ff9fce", "#d8b08c", "#e8e8e8"];

// 16px 的字大概多寬
const widthOf = (char) => (/[\u2e80-\uffff]/.test(char) ? 16 : 9);

export default {
	props: {
		round: {type: Object, required: true},
		sheriff: {type: Number, required: true},
		// 自己的號碼，排在正下方；0 是主持人，改放 1 號
		number: {type: Number, required: true},
	},
	data: function() {
		return {
			star: STAR,
			gold: [["#fffbe0", 0], ["#ffe27a", 0.22], ["#e9ae2c", 0.48], ["#fff0a8", 0.62], ["#c98a1a", 0.82], ["#8f5a0c", 1]],
			// 只看跟幾號有關的線，0 是全部
			focus: 0,
		};
	},
	computed: {
		// 被投的人：{號碼: [誰投的]}
		voters: function() {
			var voters = {};
			this.round.votes.forEach((target, i) => {
				if (target > 0) {
					voters[target] = (voters[target] || []).concat(i + 1);
				}
			});
			return voters;
		},
		colors: function() {
			return _.mapValues(this.voters, (list, target) => COLORS[_.keys(this.voters).indexOf(target) % COLORS.length]);
		},
		lines: function() {
			var lines = [];
			this.round.votes.forEach((target, i) => {
				if (target > 0 && target != i + 1) {
					lines.push(this.drawLine(i + 1, target));
				}
			});
			// 特別要看的畫在上面
			return _.sortBy(lines, "isHot");
		},
		nodes: function() {
			return this.round.votes.map((target, i) => this.drawNode(i + 1, target));
		},
		// 字比較多時才加高
		top: function() {
			return Math.min(0, ..._.flatMap(this.nodes, "texts").map((text) => text.y - 18));
		},
		bottom: function() {
			return Math.max(388, ..._.flatMap(this.nodes, "texts").map((text) => text.y + 14));
		},
	},
	methods: {
		toggle: function(number) {
			this.focus = this.focus == number ? 0 : number;
		},
		isHot: function(from, to) {
			return this.focus == 0 || from == this.focus || to == this.focus;
		},
		isNear: function(number) {
			var votes = this.round.votes;
			return this.isHot(number, votes[number - 1]) || votes[this.focus - 1] == number;
		},
		radius: function(number) {
			return number == this.number ? 21 : 15;
		},
		angle: function(number) {
			return ((number - (this.number || 1)) / this.round.votes.length) * 2 * Math.PI;
		},
		place: function(number, more) {
			var angle = this.angle(number);
			return {
				x: _.round(CENTER.x - Math.sin(angle) * (RING.x + more), 1),
				y: _.round(CENTER.y + Math.cos(angle) * (RING.y + more), 1),
			};
		},
		drawLine: function(from, to) {
			var a = this.place(from, 0);
			var b = this.place(to, 0);
			var length = Math.hypot(b.x - a.x, b.y - a.y);
			var ux = (b.x - a.x) / length;
			var uy = (b.y - a.y) / length;
			// 兩個人互投時，兩條線各讓開一點才不會疊在一起
			var side = this.round.votes[to - 1] == from ? 5 : 0;
			var at = (x, y, forward, right) =>
				`${_.round(x + ux * forward - uy * right, 1)} ${_.round(y + uy * forward + ux * right, 1)}`;
			var end = -this.radius(to) - 2;
			return {
				from: from,
				isHot: this.isHot(from, to),
				color: this.colors[to],
				path: `M${at(a.x, a.y, this.radius(from) + 2, side)}L${at(b.x, b.y, end - 10, side)}`,
				head: `M${at(b.x, b.y, end, side)}L${at(b.x, b.y, end - 10, side + 5.5)}L${at(b.x, b.y, end - 10, side - 5.5)}Z`,
			};
		},
		drawNode: function(number, target) {
			var isMe = number == this.number;
			var isDead = (this.round.dead || []).indexOf(number) >= 0;
			var voters = this.voters[number] || [];
			var isPending = !this.round.closed && this.round.waiting.indexOf(number) >= 0;
			var kind = target > 0 ? "voted" : target === 0 ? "none" : isDead ? "dead" : isPending ? "pending" : "waiting";
			var did = {
				voted: t("投給 {n} 號", {n: target}),
				none: t("棄票"),
				dead: t("出局"),
				waiting: t("沒投"),
				pending: t("還沒投票"),
			}[kind];
			return Object.assign(this.place(number, 0), {
				number: number,
				r: this.radius(number),
				kind: kind,
				color: this.colors[target],
				texts: this.drawTexts(number, isMe, voters),
				label: seatLabel(number, [
					isMe && t("你"),
					number == this.sheriff && t("警長"),
					did,
					voters.length > 0 && t("得到 {n} 票：{list} 號", {n: voters.length, list: listText(voters)}),
				]),
			});
		},
		// 圓圈外側的字：你、幾票、幾號投的；左右兩邊比較窄，每行少放一點
		drawTexts: function(number, isMe, voters) {
			var sin = Math.abs(Math.sin(this.angle(number)));
			var cos = Math.abs(Math.cos(this.angle(number)));
			var texts = isMe ? [{value: t("你"), height: 17}] : [];
			if (voters.length > 0) {
				texts.push({value: t("{n} 票#連線圖上", {n: voters.length}), height: isMe ? 24 : 17});
				var rows = _.chunk(voters, sin > 0.95 ? 2 : cos > 0.95 ? 6 : 4);
				rows.forEach((row, i) => {
					var value = (i == 0 ? t("（") : "") + listText(row) + (i == rows.length - 1 ? t("）") : t("、"));
					texts.push({value: value, height: 10, isSmall: true});
				});
			}
			var height = _.sumBy(texts, "height");
			var full = Math.max(0, ...texts.map((text) => _.sumBy(text.value, widthOf) * (text.isSmall ? 0.5 : 1)));
			var width = Math.min(42, full);
			var place = this.place(number, this.radius(number) + 4 + (width / 2) * sin + (height / 2) * cos);
			var y = place.y - height / 2;
			// 十幾票時字比較寬，不要超出左右兩邊
			var x = _.clamp(place.x, 3 + full / 2, 347 - full / 2);
			return texts.map((text) => {
				y += text.height;
				return {value: text.value, isSmall: text.isSmall, x: x, y: _.round(y - (text.isSmall ? 2.2 : 3.7), 1)};
			});
		},
	},
};
</script>
