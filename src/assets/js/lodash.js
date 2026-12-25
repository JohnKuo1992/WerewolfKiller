/*
 * 只放有用到的 lodash 功能，整包太大。webpack 會把 import _ from "lodash" 換成這個檔案。
 * 要用新的功能時，在這裡加一行。
 */
import chunk from "lodash/chunk";
import clamp from "lodash/clamp";
import clone from "lodash/clone";
import cloneDeep from "lodash/cloneDeep";
import compact from "lodash/compact";
import concat from "lodash/concat";
import countBy from "lodash/countBy";
import difference from "lodash/difference";
import each from "lodash/each";
import every from "lodash/every";
import find from "lodash/find";
import findKey from "lodash/findKey";
import findLast from "lodash/findLast";
import flatMap from "lodash/flatMap";
import forEach from "lodash/forEach";
import get from "lodash/get";
import has from "lodash/has";
import intersection from "lodash/intersection";
import isEmpty from "lodash/isEmpty";
import isEqual from "lodash/isEqual";
import join from "lodash/join";
import keys from "lodash/keys";
import map from "lodash/map";
import mapValues from "lodash/mapValues";
import max from "lodash/max";
import omit from "lodash/omit";
import padStart from "lodash/padStart";
import pickBy from "lodash/pickBy";
import range from "lodash/range";
import reduce from "lodash/reduce";
import reject from "lodash/reject";
import round from "lodash/round";
import some from "lodash/some";
import sortBy from "lodash/sortBy";
import sum from "lodash/sum";
import sumBy from "lodash/sumBy";
import takeRight from "lodash/takeRight";
import throttle from "lodash/throttle";
import times from "lodash/times";
import toNumber from "lodash/toNumber";
import toString from "lodash/toString";
import union from "lodash/union";
import uniq from "lodash/uniq";
import values from "lodash/values";
import without from "lodash/without";

export default {
	chunk,
	clamp,
	clone,
	cloneDeep,
	compact,
	concat,
	countBy,
	difference,
	each,
	every,
	find,
	findKey,
	findLast,
	flatMap,
	forEach,
	get,
	has,
	intersection,
	isEmpty,
	isEqual,
	join,
	keys,
	map,
	mapValues,
	max,
	omit,
	padStart,
	pickBy,
	range,
	reduce,
	reject,
	round,
	some,
	sortBy,
	sum,
	sumBy,
	takeRight,
	throttle,
	times,
	toNumber,
	toString,
	union,
	uniq,
	values,
	without,
};
