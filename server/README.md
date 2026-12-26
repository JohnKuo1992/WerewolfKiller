# 座位登記伺服器

放在 Cloudflare Workers。`werewolfcards.com` 整個網站都由這裡提供（部署時會先打包上一層的網頁），`wkap.fun` 導到新網址，只有 `/2020`（2020 年的第一版，留作紀念）照舊由 GitHub Pages 提供；允許使用的網站寫在 `wrangler.toml` 的 `ALLOWED_ORIGINS`。每一場遊戲存 24 小時後自動刪除，除了玩家自己填的暱稱（可以不填），不存任何個人資料。

投票也存在同一場裡：投完就定案（由手機控制，主持人可以解鎖讓他重投）。大家都投完就公布誰投給誰；還沒投完時，投過的人也可以先讀取（`votes` 帶上 `read`）。

- 規則都在 `src/index.js`
- 在自己電腦測試：`npm install` 後 `npm run dev`
- 上線：Cloudflare 連結這個 GitHub 專案後，推送就會自動部署（根目錄設成 `server`，部署指令 `npx wrangler deploy`）
