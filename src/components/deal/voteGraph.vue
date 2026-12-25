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
			<text
				v-for="(text, index) in node.texts"
				:key="'text' + index"
				:class="{small: text.isSmall}"
				:font-size="text.isSmall ? SMALL : 16"
				:x="text.x"
				:y="text.y"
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
import {COLORS, drawArrow, nameFor, seatLabel, STAR} from "@/assets/js/voting.js";

const CENTER = {x: 175, y: 190};
const RING = {x: 104, y: 138};

// 暱稱和「誰投他」的字級
const SMALL = 13;
// 左右兩邊的字最多多寬
const SIDE = 54;

// 一行字大概多寬
const widthOfChar = (char) => (/[\u2e80-\uffff]/.test(char) ? 1 : /[MWmw@%]/.test(char) ? 0.96 : /[A-Z]/.test(char) ? 0.74 : 0.58);
const widthOf = (text, size) => _.sumBy(Array.from(text), widthOfChar) * size;

// 太長的暱稱拆成兩行
function wrapName(name) {
	const chars = Array.from(name);
	return widthOf(name, SMALL) <= SIDE ? [name] : _.map(_.chunk(chars, Math.ceil(chars.length / 2)), (part) => part.join(""));
}

export default {
	props: {
		round: {type: Object, required: true},
		sheriff: {type: Number, required: true},
		// 自己的號碼，排在正下方；0 是主持人，改放 1 號
		number: {type: Number, required: true},
		names: {type: Array, required: true},
	},
	data: function() {
		return {
			SMALL: SMALL,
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
			var labels = this.placeLabels();
			return this.round.votes.map((target, i) => this.drawNode(i + 1, target, labels[i + 1]));
		},
		// 上下留多少，看字排到哪裡
		top: function() {
			return Math.min(...this.nodes.map((node) => node.y - node.r), ..._.flatMap(this.nodes, "texts").map((text) => text.y - 16)) - 4;
		},
		bottom: function() {
			return Math.max(...this.nodes.map((node) => node.y + node.r), ..._.flatMap(this.nodes, "texts").map((text) => text.y)) + 10;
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
			return number == this.number ? 21 : 16;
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
			return {
				from: from,
				isHot: this.isHot(from, to),
				color: this.colors[to],
				...drawArrow(this.place(from, 0), this.place(to, 0), {
					from: this.radius(from) + 2,
					to: this.radius(to) + 2,
					side: this.round.votes[to - 1] == from ? 5 : 0,
					size: {length: 10, width: 5.5},
				}),
			};
		},
		drawNode: function(number, target, texts) {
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
				texts: texts,
				label: seatLabel(number, [
					nameFor(this.names, number, this.number),
					number == this.sheriff && t("警長"),
					did,
					voters.length > 0 && t("得到 {n} 票：{list} 號", {n: voters.length, list: listText(voters)}),
				]),
			});
		},
		// 圓圈外側的字：暱稱、幾票、幾號投的
		listTexts: function(number, isSide) {
			var name = nameFor(this.names, number, this.number);
			var voters = this.voters[number] || [];
			var texts =
				number == this.number
					? [{value: name, height: 18}]
					: wrapName(name).filter(Boolean).map((part) => ({value: part, height: 15, isSmall: true}));
			if (voters.length > 0) {
				texts.push({value: t("{n} 票#連線圖上", {n: voters.length}), height: 19});
				// 左右兩邊比較窄，每行少放一點
				var rows = _.chunk(voters, isSide ? 3 : 5);
				rows.forEach((row, i) => {
					texts.push({value: listText(row) + (i < rows.length - 1 ? t("、") : ""), height: 15, isSmall: true});
				});
			}
			return texts;
		},
		// 從左右兩側開始，往上、往下一個一個排；會疊到別的字或圓圈，就再往外移
		placeLabels: function() {
			var numbers = _.range(1, this.round.votes.length + 1);
			var circles = numbers.map((number) => {
				var {x, y} = this.place(number, 0);
				var r = this.radius(number);
				return {number: number, left: x - r, right: x + r, top: y - r, bottom: y + r};
			});
			var boxes = [];
			var labels = {};
			// 先排左右兩邊，再排只有暱稱的，最後才排有票數的，暱稱才會貼著自己的號碼
			var isAtSide = (number) => Math.abs(Math.sin(this.angle(number))) > 0.8;
			var order = _.sortBy(numbers, [
				(number) => !isAtSide(number),
				(number) => !isAtSide(number) && _.includes(this.round.votes, number),
				(number) => _.round(Math.abs(Math.cos(this.angle(number))), 3),
			]);
			order.forEach((number) => {
				var sin = Math.sin(this.angle(number));
				var cos = Math.cos(this.angle(number));
				var isSide = isAtSide(number);
				var texts = this.listTexts(number, isSide);
				var height = _.sumBy(texts, "height");
				var width = Math.max(0, ...texts.map((text) => widthOf(text.value, text.isSmall ? SMALL : 16)));
				var node = this.place(number, 0);
				var r = this.radius(number);
				var x = isSide ? node.x - Math.sign(sin) * (r + 5 + width / 2) : node.x - sin * (texts.length > 1 ? r + width / 2 - 4 : 14);
				// 十幾票時字比較寬，不要超出左右兩邊
				x = _.clamp(x, 3 + width / 2, 347 - width / 2);
				var top = (isSide ? node.y + cos * 8 : node.y + Math.sign(cos) * (r + 3 + height / 2)) - height / 2;
				var isHit = (box) =>
					box.left < x + width / 2 + 2 && box.right > x - width / 2 - 2 && box.top < top + height && box.bottom > top;
				while (height > 0 && (_.some(boxes, isHit) || _.some(circles, isHit))) {
					top += cos > 0 ? 3 : -3;
				}
				boxes.push({left: x - width / 2, right: x + width / 2, top: top, bottom: top + height});
				labels[number] = texts.map((text) => {
					top += text.height;
					return {value: text.value, isSmall: text.isSmall, x: _.round(x, 1), y: _.round(top - 3.5, 1)};
				});
			});
			return labels;
		},
	},
};
</script>
