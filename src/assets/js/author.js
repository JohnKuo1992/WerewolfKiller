// 作者的連結，改這裡就好
import gameImg from "@/assets/img/channel-game.webp";
import lifeImg from "@/assets/img/channel-life.webp";
import {t} from "@/assets/js/i18n.js";

export const DONATE_URL = "https://buymeacoffee.com/gameboy1992";
export const EMAIL = "gameboyforwork@gmail.com";
// 用到時才翻譯，這時語言才確定
export const listChannels = () => [
	{type: t("生活類"), name: "GameBoy 生活存檔", url: "https://www.youtube.com/@GameBoy1992_sav", img: lifeImg},
	{type: t("遊戲類"), name: "GameBoy 玩想完的", url: "https://www.youtube.com/@GameBoy-1992", img: gameImg},
];
