# 慢壹格 LENTO · 个人站

一个“慢速总入口 + 可维护索引”：收拢作品与文章，给访客一个继续了解你的地方。

## 快速开始

```bash
npm install
npm run dev
```

本地地址：http://localhost:4321

## 页面

- `/` 首页：身份、精选作品、最近文章、关注入口
- `/works` 作品索引：小程序 / 网页 / iOS / 其他
- `/works/[slug]` 旗舰作品详情
- `/notes` 文章索引
- `/notes/[slug]` 文章正文
- `/about` 关于慢壹格

## 内容怎么写

### 新文章（手动链路）

```bash
npm run note:new -- "文章标题" --platform wechat
npm run note:edit -- <slug>
npm run note:publish -- <slug>
```

`note:new` 会创建 `draft: true` 的 Markdown；`note:publish` 把它变成可发布状态。生产构建会自动排除草稿。

### 让 AI 写入

把 `docs/WRITING-GUIDE.md` 和 `docs/PROJECT-BRIEF.md` 一起给 AI，让它按 frontmatter 和语气要求写入 `src/content/notes/`。写入后仍然走 `note:list` 检查、`note:publish` 确认。

### 新作品

复制 `src/content/works/` 里的任意一个 `.md`，改 frontmatter；旗舰项目设 `detail: true`，其余保持 `false` 并填外链。

## 目录

```
src/
  components/   组件
  content/      作品与文章
  data/         站点配置
  layouts/      页面外壳
  pages/        路由
  styles/       全局样式
public/images/  封面、二维码、照片
scripts/        内容工作流
docs/           规划与写作规范
```

## 当前版本

`v0.1.0`：静态页设计完成。作品、文章、二维码均为占位内容，等待替换。
