# 慢壹格 LENTO

> 把一件件做完的东西，收进一个能慢慢看的地方。

![作品详情页](docs/images/readme-detail.png)

## 这是什么

这不是一套作品集模板，是我自己用的入口。

平时我用几个不同的 AI 智能体干活——Codex、Claude Code、WorkBuddy、豆包、Zcode，每个负责不同的项目。做完之后，那些东西散在各自的目录里，谁也看不见。这个站把它们收拢到一处，变成别人能打开、能读的东西。

内容分两条线，互不混淆：

| | 路径 | 是什么 |
|---|---|---|
| **作品** | `/works` | 做完的东西——网页、小游戏、小程序、App。有详情的会生成独立页面 |
| **文章** | `/notes` | 长文。发在公众号、小红书的，或者只在站内写的 |

作品和文章在数据结构上就是两套东西：作品有类型、状态、角色、技术栈、入口链接；文章有日期、平台、外链。字段不通用，页面也不一样。

## 已经收进来的

| 作品 | 类型 | 状态 | 入口 |
|---|---|---|---|
| 哈哈鸟 | 网页小游戏 | 在线 | [试玩](https://kevinzhoudyy.github.io/hahaniao/) · [源码](https://github.com/kevinzhoudyy/hahaniao) |

> 目录里还有几篇搭站时的设计占位内容（慢读、周末地图之类），不是真项目，会随真实作品逐个替换掉。

## 内容从哪里来

**不手写页面。** 页面只负责渲染，内容全在 `src/content/` 里的 Markdown。

真实链路是这样的：

```
写完一个项目
   ↓
在飞书「项目档案」知识库写一篇介绍（分层结构 + 末尾字段区）
   ↓
本地跑同步脚本：lark-cli 拉文档 → 解析字段和正文 → 下载图片 → 写成带 frontmatter 的 md
   ↓
npm run build，页面自动生成
```

之所以用飞书当母版：写的时候有目录结构、能插图、手机也能改，而且和公众号那套写作流程共用一份原文。

同步脚本在 `scripts/sync-feishu.mjs`，用法见下文。

## 技术栈

- **Astro 6** —— 纯静态，`output: 'static'`，没有后端、没有数据库、没有 CMS
- **Content Collections** —— 用 TypeScript schema 约束 frontmatter，字段写错构建就失败
- **原生 CSS** —— 没用 UI 框架，样式全在 `src/styles/global.css`
- 产出一堆 HTML，扔哪都能跑

## 本地跑

```bash
npm install
npm run dev        # http://localhost:4321
npm run build      # 输出到 dist/
```

## 加一个作品

两步：拿到内容，然后构建。

```bash
# 1. 从飞书同步（slug 对应脚本里 DOCUMENTS 表的键）
node scripts/sync-feishu.mjs hahaniao --cover "/path/to/封面-4x3.png"

# 2. 构建
npm run build
```

`--cover` 是可选的。站点封面容器是 4:3，公众号封面是 900×383，比例不同，所以两边分开出图；不传就用正文第一张图。

想手写也行，直接往 `src/content/works/` 放一个 md：

```yaml
---
title: 哈哈鸟
type: web            # miniprogram | web | ios | other
status: online       # online | building | archived
year: 2026
summary: 用笑声操控的 Flappy Bird
cover: /images/works/hahaniao/cover.png
stack: 原生 JavaScript / Canvas
role: 设计 / 开发
detail: true         # 只有 true 才生成 /works/[slug] 详情页
order: 1
---
正文写这里。
```

## 加一篇文章

```bash
npm run note:new -- "文章标题" --platform wechat
npm run note:edit -- <slug>
npm run note:publish -- <slug>     # 去掉 draft 标记
```

`draft: true` 的文章在生产构建里会被剔除，所以草稿不会误发。

两个坑记一下：`note:new` 的 slug 只保留 ASCII，中文标题会退化成 `note-20261207-0011` 这种，中文 slug 要手动 `--slug`；`note:publish` 会拦摘要为空、正文不足 100 字的情况。

## 目录

```
src/
  components/   组件（封面、作品卡、状态徽章…）
  content/
    works/      作品（一个项目一个 md）
    notes/      文章
  data/         站点配置：导航、身份信息、类型词典
  layouts/      页面外壳
  pages/        路由
  styles/       全局样式
  content.config.ts   ← 内容 schema，改字段先改这里
public/images/  封面、正文图、二维码
scripts/        同步脚本与内容工作流
docs/           写作指南、部署说明、项目简报
```

## 版本状态

`v0.1.0` —— 静态页设计完成，哈哈鸟已入库。待办：清掉占位作品、绑定域名。

## 说明

站里不放后端、不放数据库、不放评论。它只是把内容渲染成页面的东西，内容本身在飞书上维护。
