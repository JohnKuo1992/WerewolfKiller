/*
 * 號碼排成一圈、可以左右轉（筆記頁、QR code 頁共用）。
 * 用的頁面要有 bottom（圓圈最下面是幾號）、playerNum，還有轉完要記住的 saveBottom。
 */
import * as _ from "lodash-es";

const SIZE = {width: 350, height: 356};
const RING = {x: 130, y: 140};
// 轉一格花多久
const TURN_MS = 220;

export default {
	data: function() {
		return {size: SIZE};
	},
	computed: {
		isMany: function() {
			return this.playerNum > 12;
		},
		// 停著的時候，最下面剛好是一個號碼，或在兩個號碼正中間
		isTurning: function() {
			return !Number.isInteger(this.bottom * 2);
		},
	},
	beforeUnmount: function() {
		cancelAnimationFrame(this.frame);
	},
	methods: {
		place: function(i) {
			var angle = ((i - this.bottom) / this.playerNum) * 2 * Math.PI;
			return {x: SIZE.width / 2 - Math.sin(angle) * RING.x, y: SIZE.height / 2 + Math.cos(angle) * RING.y};
		},
		// 換下一號到最下面。連點時從正要轉到的那一號接著算
		turn: function(way) {
			var from = this.bottom;
			var now = this.goal === undefined ? from : this.goal;
			// 人數是單數時，一開始最下面在兩個號碼中間，先轉到最近的那一號
			var goal = way > 0 ? Math.floor(now) + 1 : Math.ceil(now) - 1;
			var start = performance.now();
			var isStill = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			this.goal = goal;
			// 1 號的前一號是最後一號
			this.saveBottom(_.range(1, this.playerNum + 1)[(((goal - 1) % this.playerNum) + this.playerNum) % this.playerNum]);
			cancelAnimationFrame(this.frame);
			var step = (time) => {
				var part = isStill ? 1 : _.clamp((time - start) / TURN_MS, 0, 1);
				this.bottom = part == 1 ? goal : from + (goal - from) * (1 - Math.pow(1 - part, 3));
				if (part < 1) {
					this.frame = requestAnimationFrame(step);
				}
			};
			step(start);
		},
		seatStyle: function(i) {
			var {x, y} = this.place(i);
			return {
				left: `${_.round((x / SIZE.width) * 100, 2)}%`,
				top: `${_.round((y / SIZE.height) * 100, 2)}%`,
				"--out": `${_.round((x - SIZE.width / 2) / 11)}px`,
			};
		},
		// 上半圈的暱稱放在號碼上面
		isUpper: function(i) {
			return this.place(i).y < SIZE.height / 2 - 1;
		},
	},
};
