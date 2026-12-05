# 文章写作与发布规范

## 1. 文件位置

`src/content/notes/<slug>.md`

`slug` 用英文小写、短横线；没有合适英文名时用 `note-YYYYMMDD-HHmm`。

## 2. Frontmatter

```yaml
---
title: "文章标题"
date: 2026-12-05
platform: wechat        # wechat | xhs | site
summary: "一句话摘要，30-60 字。"
externalUrl: ""         # 可选：公众号/小红书原文链接
featured: false         # 是否进入首页/置顶
draft: true             # 草稿为 true；确认后改 false
tags: ["慢", "产品"]
---
```

## 3. 正文结构

建议 800-2000 字，最多 3000 字。

```markdown
开头：一个具体的场景或问题，不要先讲大道理。

中间：2-4 个小节，每节只讲一件事。
## 小标题
用具体的选择、数字、失败和转折支撑观点。

结尾：回到人，不要喊口号。
```

## 4. 排版

- 一段 2-4 行，别写整屏大段
- 小标题用 `##`，不要用 `#`（页面已有标题）
- 引用用 `>`，只放真正值得停一下的句子
- 列表只在真的并列时用，不要把所有段落都拆成 bullet
- 图片放 `public/images/notes/<slug>/`，正文用 `![alt](/images/notes/<slug>/01.jpg)`

## 5. 发布链路

```bash
# 1. 新建草稿
npm run note:new -- "标题" --platform wechat

# 2. 编辑
npm run note:edit -- <slug>

# 3. 检查
npm run note:list

# 4. 确认发布
npm run note:publish -- <slug>
```

生产构建会排除 `draft: true` 的文章。发布前至少通读一遍，确认没有假数据。

## 6. 平台标记

- `wechat`：公众号「慢壹格LENTO」
- `xhs`：小红书「慢壹格LENTO」
- `site`：只在站内发布

如果文章先在公众号/小红书发布，站内版本可以作为归档；`externalUrl` 填原文链接，站内正文可以是同一篇。
