# portfolio

Sammy Yang 的 Vue 3 個人作品集，使用 Vite、Vue Router 與繁體中文介面。

## 目錄結構

```text
portfolio/
├── .github/workflows/deploy.yml     # 建置並部署 GitHub Pages
├── .gitignore
├── index.html                      # 語系、網頁標題、Google Fonts
├── package.json
├── package-lock.json
├── vite.config.js
├── README.md
├── 網站色彩規範表.png
└── src/
    ├── main.js
    ├── App.vue                     # 共用導覽與 RouterView 頁面出口
    ├── style.css
    ├── projects.js                 # 三件作品共用資料
    ├── assets/
    │   ├── avatar.jpg              # 海景原圖
    │   ├── avatar-cutout.png       # 首頁去背人像
    │   ├── travel.png              # 旅遊
    │   ├── reading.png             # 閱讀
    │   ├── walks.png               # 城市漫步
    │   └── sports.png              # 球類運動
    ├── router/index.js
    ├── components/
    │   ├── NavBar.vue
    │   ├── ProfileCard.vue
    │   ├── SkillCard.vue
    │   ├── ProjectCard.vue
    │   └── ProjectDetail.vue
    └── views/
        ├── HomeView.vue
        ├── SkillsView.vue
        ├── ProjectsView.vue
        └── ProjectDetailView.vue
```

## 1. 本機執行

安裝 Node.js 22.12 或更新的 22.x 版本。在本專案資料夾開啟 PowerShell，執行下列指令。Windows 可使用 `npm.cmd` 代替 `npm`。

```powershell
npm ci
npm run dev
```

開啟終端機顯示的 Local 網址，預設為 `http://localhost:5173/portfolio/`。按 Ctrl+C 停止服務。

## 2. 選擇部署路徑並預覽成品

| GitHub Repo | vite.config.js 的 base | 部署後的首頁 |
| --- | --- | --- |
| sesame00/portfolio（目前 origin） | `'/portfolio/'` | `https://sesame00.github.io/portfolio/` |
| 帳號/其他名稱 | `'/其他名稱/'` | `https://帳號.github.io/其他名稱/` |
| 帳號/帳號.github.io | `'/'` | `https://帳號.github.io/` |

`/<portfolio>/` 中的角括號是佔位符。請在 `vite.config.js` 填入實際路徑，保留前後斜線。路由已使用 `createWebHashHistory(import.meta.env.BASE_URL)`，例如直接開啟或重新整理 `/portfolio/#/projects/quiet-shelf`，Pages 會載入同一份入口，再由 Vue 顯示對應作品。

```powershell
npm run build
npm run preview
```

開啟預覽網址（預設 `http://localhost:4173/portfolio/`）。依序確認首頁照片、六項技能、三件作品、收藏切換，以及每張「查看作品」按鈕的詳情內容。可複製詳情網址到新分頁檢查直接進入的效果。

## 3. 啟用 GitHub Pages

到 GitHub 開啟部署目標 Repo，進入 **Settings → Pages → Build and deployment**，將 **Source** 設成 **GitHub Actions**。本專案已附上 `.github/workflows/deploy.yml`。[Vite 官方部署指南](https://vite.dev/guide/static-deploy.html#github-pages)

## 4. 推送到 GitHub

目前資料夾已經設定 `origin`，分支為 `main`。在此資料夾執行：

```powershell
git remote -v
git status
git add .
git commit -m "Build Sammy Yang's Vue portfolio"
git push -u origin main
```

若在全新的資料夾使用這份程式碼，先在 GitHub 建立空的 Repo，在本機執行 `git init -b main` 與 `git remote add origin https://github.com/你的帳號/你的Repo.git`，再執行上方提交與推送指令。

## 5. 確認發布

在 Repo 的 **Actions → Deploy portfolio to Pages** 查看本次執行。流程會安裝鎖定版本的套件、建置、上傳 `dist/` 並發布。成功後，點選部署結果中的 **github-pages** 網址。往後推送到 `main` 會自動更新。若先推送才啟用 Pages，可在該 workflow 頁點 **Run workflow**，選擇 `main` 重新執行。

## 作業互動對照

| 路由 | 頁面與互動 |
| --- | --- |
| `/` | HomeView 載入 ProfileCard。首屏左側是引言與去背人像，右側是分成兩行的姓名、職稱與作品集入口；下方呈現自介、性格標籤與四張興趣插畫。 |
| `/skills` | SkillsView 以 v-for 將六筆技能逐筆用 props 傳給 SkillCard。 |
| `/projects` | ProjectsView 傳入作品與收藏狀態。ProjectCard 發出 view-detail 或 toggle-favorite，兩個事件均攜帶作品 id。父層執行 router.push 或更新收藏與計數。收藏保存在目前瀏覽器的 localStorage。 |
| `/projects/:id` | ProjectDetailView 讀取 route.params.id，比對共用作品資料後傳入 ProjectDetail，顯示說明、技術標籤、GitHub 與 Demo。無效 id 會顯示返回列表入口。 |
