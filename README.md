# Vibe Coding 前端後台模板

這是一個基於 Vue 3 + Vite + TypeScript 的前端後台管理模板，支援混合登入模式（本地硬編碼 + SSO）和完整的權限控制系統。

## 🚀 功能特點

### 核心技術棧
- **Vue 3** - 使用 Composition API
- **Vite** - 快速的建構工具
- **TypeScript** - 型別安全
- **Pinia** - 現代化的狀態管理
- **Vue Router** - 路由管理
- **Axios** - HTTP 請求庫
- **Vitest** - 單元測試框架

### 主要功能
- 🔐 **混合登入模式**：支援本地硬編碼帳密登入和企業 SSO 登入
- 👥 **角色權限控制**：支援 admin、editor、viewer 三種角色
- 📱 **響應式設計**：小於 1366px 時側邊欄改為抽屜式
- 🎨 **現代化 UI**：無第三方 UI 套件，採用原生設計
- 🛡️ **路由守衛**：完整的認證和授權控制
- 🔧 **開發友善**：包含測試、型別檢查等開發工具

## 📁 專案結構

```
src/
├── features/           # 功能模組（feature-based 架構）
│   ├── auth/          # 認證相關
│   │   └── views/     # 登入、SSO回調、無權限頁面
│   ├── dashboard/     # 儀表板功能
│   ├── layout/        # 佈局組件
│   └── settings/      # 系統設定功能
├── router/            # 路由配置
├── stores/            # Pinia 狀態管理
├── types/             # TypeScript 型別定義
├── utils/             # 工具函數
├── App.vue           # 根組件
├── main.ts           # 應用入口
└── vite-env.d.ts     # Vite 環境變數型別
```

## 🔧 開發環境設置

### 前置需求
- Node.js 22+
- pnpm (推薦) 或 npm

### 安裝依賴
\`\`\`bash
# 使用 pnpm（推薦）
pnpm install

# 或使用 npm
npm install
\`\`\`

### 開發伺服器
\`\`\`bash
# 啟動開發伺服器
pnpm dev

# 或
npm run dev
\`\`\`

### 建構
\`\`\`bash
# 建構生產版本
pnpm build

# 預覽建構結果
pnpm preview
\`\`\`

### 測試
\`\`\`bash
# 執行單元測試
pnpm test

# 執行測試並開啟 UI
pnpm test:ui

# 執行測試一次
pnpm test:run
\`\`\`

## 🌐 環境變數

在專案根目錄創建 \`.env\` 檔案：

\`\`\`env
VITE_API_BASE_URL=http://localhost:999
VITE_SSO_LOGIN_URL=https://sso.example.com/auth
VITE_APP_NAME=Vibe Coding Admin
VITE_AUTH_MODE=local
\`\`\`

### 環境變數說明
- **VITE_API_BASE_URL**: 後端 API 基礎 URL
- **VITE_SSO_LOGIN_URL**: SSO 登入頁面 URL
- **VITE_APP_NAME**: 應用程式名稱
- **VITE_AUTH_MODE**: 認證模式（\`local\` 或 \`sso\`）

## 👤 測試帳號

系統內建以下測試帳號：

| 帳號 | 密碼 | 角色 | 權限 |
|------|------|------|------|
| admin | admin123 | admin | 所有功能權限 |
| editor | editor123 | editor | 編輯權限（無系統設定） |
| viewer | viewer123 | viewer | 僅查看權限 |

## 🛣️ 路由結構

| 路徑 | 名稱 | 權限要求 | 角色限制 | 說明 |
|------|------|----------|----------|------|
| \`/\` | Home | - | - | 自動導向 \`/dashboard\` |
| \`/login\` | Login | 公開 | - | 登入頁面 |
| \`/sso-callback\` | SsoCallback | 公開 | - | SSO 回調處理 |
| \`/dashboard\` | Dashboard | 需登入 | viewer, editor, admin | 系統儀表板 |
| \`/settings\` | Settings | 需登入 | admin | 系統設定 |
| \`/not-allowed\` | NotAllowed | 需登入 | - | 無權限提示頁 |

## 🏗️ 架構設計

### 認證流程
1. **本地登入**：驗證硬編碼測試帳號
2. **SSO 登入**：導向企業 SSO 系統，回調後處理 sessionId
3. **權限檢查**：根據使用者角色過濾可存取的路由和功能
4. **自動登出**：token 過期時自動導向登入頁

### 狀態管理
使用 Pinia 管理全域狀態：
- **認證狀態**：使用者資訊、登入狀態、權限
- **持久化**：使用 localStorage 保存登入狀態

### HTTP 請求
- **統一攔截器**：自動添加認證 header
- **錯誤處理**：401 錯誤自動導向登入頁
- **請求超時**：預設 10 秒超時

## 📱 響應式設計

- **桌面版**（≥ 1366px）：固定側邊欄
- **平板/手機版**（< 1366px）：抽屜式側邊欄
- **Header 高度**：固定 60px
- **Sidebar 寬度**：250px（可收合）

## 🎨 UI 設計規範

### 色彩系統
- **主色調**：淺藍色（\`#007bff\`）
- **背景色**：淺灰色（\`#f8f9fa\`）
- **文字色**：深灰色（\`#333\`）
- **邊框色**：\`#e9ecef\`

### 字體
- **系統字體**：-apple-system, BlinkMacSystemFont, 'Segoe UI', 'PingFang SC', 'Hiragino Sans GB', 'Microsoft YaHei'
- **無需額外字體檔案**

## 🧪 測試

專案包含單元測試，使用 Vitest 作為測試框架：

- **認證邏輯測試**：登入、登出、權限檢查
- **HTTP 工具測試**：攔截器、錯誤處理
- **組件測試**：關鍵組件的功能測試

## 📦 建構和部署

### 建構輸出
\`\`\`bash
npm run build
\`\`\`

建構檔案會輸出到 \`dist/\` 目錄，可以直接部署到任何靜態檔案伺服器。

### Proxy 設定
開發環境下，\`/api\` 請求會代理到 \`http://localhost:999\`，可在 \`vite.config.ts\` 中修改。

## 🤝 貢獻指南

1. Fork 這個專案
2. 創建功能分支 (\`git checkout -b feature/AmazingFeature\`)
3. 提交更改 (\`git commit -m 'Add some AmazingFeature'\`)
4. 推送到分支 (\`git push origin feature/AmazingFeature\`)
5. 開啟 Pull Request

## 📄 授權

本專案採用 MIT 授權條款。詳見 [LICENSE](LICENSE) 檔案。

## ❓ 常見問題

### Q: 如何新增新的路由？
A: 在 \`src/router/index.ts\` 中添加路由配置，並設定相應的權限要求。

### Q: 如何自訂權限角色？
A: 修改 \`src/stores/auth.ts\` 中的測試使用者資料和權限檢查邏輯。

### Q: 如何整合真實的後端 API？
A: 修改 \`src/utils/http.ts\` 中的 baseURL，並調整認證相關的 API 呼叫。

### Q: 如何自訂主題色彩？
A: 修改 \`src/App.vue\` 中的 CSS 自訂屬性（CSS Variables）。

---

如有任何問題或建議，請創建 [Issue](../../issues) 或聯繫開發團隊。
