# 内容工作流

## 三种写入方式

### A. 手动链路（推荐日常使用）

```bash
npm run note:new -- "标题" --platform wechat
npm run note:edit -- <slug>
npm run note:list
npm run note:publish -- <slug>
```

- `new`：创建 `draft: true` 的 Markdown，默认日期为今天
- `edit`：用 `$EDITOR` 打开；没有设置时用 macOS 的 TextEdit
- `list`：列出全部文章和草稿状态
- `publish`：把 `draft` 改为 `false`，作为“确认”动作
- `draft`：把已发布文章退回草稿

### B. AI 写入

给 AI 两份文件：

1. `docs/PROJECT-BRIEF.md`（我是谁、写什么、不写什么）
2. `docs/WRITING-GUIDE.md`（frontmatter、结构、排版）

让 AI 直接写入 `src/content/notes/<slug>.md`，并保持 `draft: true`。写入后由你运行 `npm run note:list` 检查，再 `npm run note:publish` 确认。

### C. 作品更新

作品不是文章，直接编辑 `src/content/works/<slug>.md`：

- 旗舰项目：`detail: true`，正文写“为什么做 / 怎么做 / 结果”
- 非旗舰：`detail: false`，填 `links` 外链即可
- 封面图：`public/images/works/<slug>/cover.jpg`，没有就先用 `coverTone` 排版占位
- `cover` 只用于首页/作品列表缩略图和 OG 图；作品详情页不自动插入封面，正文展示由 WorkBuddy 写入
- 如果正文需要头图，直接在正文 Markdown 里写图片，模板不会再额外渲染一张

## 状态流转

```
新建（draft: true）
  → 编辑
  → 检查（note:list）
  → 确认（note:publish → draft: false）
  → 构建上线
```

## 约定

- 一篇文章一个文件，不把多篇塞进同一个 Markdown
- 不在页面模板里硬编码文章
- 草稿不会进入生产构建，但会出现在本地开发环境
- 发布前检查：标题、摘要、日期、平台、原文链接、错别字、假数据
