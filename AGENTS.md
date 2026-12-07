# AGENTS.md · 慢壹格 LENTO 个人站

这是项目的开发宪法。只写长期有效的约定；临时任务、讨论过程、素材清单不放这里。

## 1. 项目是什么

慢壹格 LENTO 的个人站。它不是简历，也不是 SaaS 落地页，而是一个“慢速总入口 + 可维护索引”：

- 收拢分散在公众号、小红书、小程序、网页、iOS 里的东西
- 让访客在 10 秒内知道“这是谁、做了什么、去哪里继续看”
- 保持“慢一点，把喜欢的事做完整”的气质

## 2. 技术栈

- Astro 6.4.x，`output: 'static'`（本机 Node 22.20.0；Astro 7 需要 Node >= 22.23.4，升级 Node 后再考虑）
- 原生 CSS + design tokens，不引入 UI 组件库
- 内容用 Astro Content Collections（`src/content/works`、`src/content/notes`）
- 部署目标：Cloudflare Pages 或 Vercel；上线前再定域名
- 不引入后端、数据库、登录、评论

## 3. 目录约定

```
src/
  components/      可复用展示组件
  content/         作品与文章（Markdown）
  data/            站点配置、导航、二维码路径
  layouts/         页面外壳
  pages/           路由（4 个一级页面 + 详情页）
  styles/          全局样式与 tokens
public/
  images/          作品封面、二维码、照片
  favicon.svg
scripts/           内容工作流脚本
docs/              规划、内容规范、素材盘点
```

- 新文件按职责放进对应目录，不堆根目录。
- 页面里不硬编码作品/文章列表，一律从 content collections 读取。
- 图片放 `public/images/`，按 `works/<slug>/`、`qr/`、`about/` 分类。
- 临时文件放 `tmp/`（已 gitignore）或系统临时目录。

## 4. 常用命令

```bash
npm run dev          # 本地开发 http://localhost:4321
npm run build        # 生产构建
npm run check        # Astro + TypeScript 检查
npm run note:list    # 查看文章状态
npm run note:new -- "标题" --platform wechat
npm run note:edit -- <slug>
npm run note:publish -- <slug>
```

## 5. 内容规则

- 作品：`src/content/works/<slug>.md`，frontmatter 必填 `title/type/status/year/summary`。
- 文章：`src/content/notes/<slug>.md`，frontmatter 必填 `title/date/platform/summary`。
- 草稿：`draft: true`，生产构建自动排除；`npm run note:publish` 设为 `false`。
- 文章默认是中文长文；标题、摘要、正文都要是人话，不用“赋能/闭环/颠覆”。
- 不编造数据、用户评价、媒体报道。没有就留空或写“待补”。
- 当前作品与文章是占位示例，替换内容时保留 frontmatter 结构。
- 发布链路：新增 → 编辑 → 草稿 → 确认（publish）。AI 写入也必须走同一套 frontmatter。
- 作品详情页不自动插入封面；`cover` 只用于首页/作品列表缩略图和 OG 图。正文里的图片、排版和展示形式由内容源（WorkBuddy / 飞书同步）决定，模板不重复渲染。

## 6. 设计规则

- 方向：纸上索引（A）+ 工作台的秩序（C）。纸白、墨色、朱砂少量点缀。
- 标题用宋体栈，正文用黑体栈，编号/元信息用等宽栈。
- 一屏只讲一件事；不做自动轮播、无限滚动、滚动劫持、粒子背景。
- 首页必须有真实作品画面；没有截图时用诚实的排版占位，不假装是产品截图。
- 可读性底线：正文 ≥16px，移动端可点区域 ≥44px，对比度 ≥4.5:1。
- 动效只服务理解：页面载入一次编排，hover 微变化；不做每块 fade-up。
- 二维码先用占位图，替换 `public/images/qr/` 下的文件即可，不改代码。

## 7. Git 规则

- 一个可交付的改动一次 commit；提交信息用 `feat:` / `fix:` / `docs:` / `chore:` 前缀。
- `v0.1.0` = 静态页设计完成；`v1.0.0` = 首次正式上线。
- 不提交 `node_modules/`、`dist/`、`.env`、个人隐私素材。

### 远端推送由 Codex 负责（每次开工先做）

内容可能由本机另一个写作工作区（WorkBuddy「跨agent写作管理器」）同步进来：
它只做 `同步 → 构建 → commit`，**不 push**。推送统一由 Codex 完成。

**开工第一件事，先执行：**

```bash
git status -sb
git log --oneline @{u}..HEAD 2>/dev/null || echo "没有 upstream"
```

按结果处理，不要问用户：

| 情况 | 怎么做 |
|---|---|
| 有未推送的 commit | 直接 `git push` |
| 有未提交的改动（如 `src/content/works/*.md`、`public/images/works/*`） | 确认不是垃圾/临时文件后 commit，再 push |
| 推送报认证失败 | 本仓库已配好 gh 认证，别改 remote；若仍失败，检查 `~/.zshrc` 里的 `GITHUB_TOKEN` 是否过期（它会盖掉 gh 登录态） |

**远端**：`https://github.com/kevinzhoudyy/manyige.git`（私有，`main` 分支）。
不要改远端地址，不要新建仓库。

推完回报：commit hash + 远端地址。

## 8. 不要做

- 不要把作品/文章直接写进页面模板。
- 不要为了“看起来丰富”加假数据、假 logo 墙、假评价。
- 不要引入后端、数据库、登录、评论区。
- 不要把规划、素材清单、临时笔记塞进根目录或 AGENTS.md。
