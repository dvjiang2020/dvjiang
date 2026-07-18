# 与 David 合作经验教训

## 背景

本项目是一个纯前端 PWA 学习规划工具（`study-planner.html`），通过 GitHub Pages 部署到 `https://dvjiang2020.github.io/dvjiang/study-planner.html`。

## 本次问题：新用户引导层反复无法显示

### 根本原因

内嵌的 JavaScript `<script>` 块被放置在了引导层 DOM（`#onboarding-overlay`）之前执行。JS 初始化时找不到目标元素，`initOnboarding()` 判定 DOM 缺失后直接返回，导致引导层永远不显示。

### 时间浪费在哪里

1. 过早依赖外部脚本和缓存假设：先拆分 `app.js`，再加版本戳、内联兜底脚本、缓存清除，做了多轮“防御性”修复，但没有定位真正的 DOM 顺序问题。
2. 本地测试和线上部署不同步：GitHub Pages 缓存、Service Worker 缓存、浏览器缓存叠加，导致每次修改后无法快速确认是否生效。
3. 没有第一时间查看最基础的 DOM/脚本执行顺序，而是反复在“加载失败”“缓存”方向上绕远路。

### 今后合作原则

1. **先验证最小可用版本，再做优化拆分。** 在用户没有要求拆分前，不要把一个能用的 HTML 拆成 HTML+JS。
2. **DOM 顺序优先检查。** 任何需要在页面加载时初始化的 UI（弹窗、引导、导航），必须确保相关 DOM 元素在脚本执行前已解析。`<script>` 放在 `</body>` 之前是最稳妥的默认做法。
3. **修改后先做本地 HTTP 测试，再推送。** 使用 `python3 -m http.server` 在本地访问页面，检查元素是否存在、脚本是否报错、功能是否正常。
4. **缓存问题要一次性处理。** 涉及 PWA/Service Worker 时，每次修改核心 HTML 都应同步升级 `service-worker.js` 的 `CACHE_NAME`，否则已安装用户看不到更新。
5. **直接验证，不要让用户反复试。** 能本地复现的 bug 先在本地复现并确认修复，再推给用户测试。
6. **用户反馈后先确认现象再改。** 如果用户说“点击按钮无反应”，应先检查按钮监听器是否绑定、目标元素是否存在，而不是直接改缓存策略。
7. **保持沟通语言一致。** 用户主要使用简体中文，后续会话全程使用简体中文。

## 项目结构说明

- `study-planner.html`：主页面，目前内嵌了完整应用逻辑，保证引导层可用。
- `app.js`：外部 JS 备份文件。
- `service-worker.js`：PWA 离线缓存，修改 HTML 时需同步更新 `CACHE_NAME`。
- `manifest.json`：PWA 应用清单。
- `dvjiang-dvjiang-cc/study-planner-backup.html`：拆分前的原始 3000 行版本备份。
