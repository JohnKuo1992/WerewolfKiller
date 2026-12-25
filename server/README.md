# 座位登記伺服器

放在 Cloudflare Workers，網址是 `wkap.fun/api/*`；允許使用的網站寫在 `wrangler.toml` 的 `ALLOWED_ORIGINS`。每一場遊戲存 24 小時後自動刪除，除了玩家自己填的暱稱（可以不填），不存任何個人資料。

投票也存在同一場裡：玩家鎖定後不能改，主持人公布以前，伺服器不會把別人投給誰傳給任何人。

- 規則都在 `src/index.js`
- 在自己電腦測試：`npm install` 後 `npm run dev`
- 上線：Cloudflare 連結這個 GitHub 專案後，推送就會自動部署（根目錄設成 `server`，部署指令 `npx wrangler deploy`）
