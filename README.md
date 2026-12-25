# WerewolfKiller

這是一個提供狼人殺遊戲 主持人方便記錄&避免出錯的輔助程式～
點擊連結使用哦
https://werewolfcards.com/

## 開發

Vue 3 + Vite，需要 Node.js 22 以上。

- `npm install`：第一次先安裝
- `npm run dev`：在自己的電腦上打開
- `npm run build`：打包到 `dist/`
- `npm run check-lang`：檢查六種語言有沒有漏翻
- `npm run make-fonts`：改了標題文字後，重做標題字型

座位登記和投票的伺服器在 [server/](server/README.md)。要連別的伺服器時，在前面加 `SEAT_SERVER=網址`。
