---
title: "一格天气"
type: "ios"
status: "building"
year: 2026
summary: "把天气做成一张每天翻一页的纸，不推送、不提醒。"
cover: "/images/works/one-grid-weather.svg"
coverTone: "sky"
screenshots: []
links:
  - label: "App Store"
    url: ""
stack: ["SwiftUI", "WeatherKit"]
role: "设计 / 开发"
featured: true
detail: true
order: 2
---

## 为什么做

天气应用都在比谁的信息更全：小时预报、降水概率、空气质量、日出日落、生活指数。但我出门前只想知道一件事：今天要不要带伞。

所以我想做一个“只看一格”的天气应用。打开是一张纸，上面有今天的温度、天气和一句很短的提醒。没有推送，没有小组件，也没有“连续查看 7 天”的成就。

## 怎么做

主界面是一张可翻页的卡片，向左翻是明天，向右翻是昨天。动效做得很慢，翻页要 600ms，像翻一本纸书。

数据用 WeatherKit，定位只请求一次。离线时显示最后一次更新的天气，并明确标注“这是昨天的天气”，不假装实时。

## 现在

还在开发中。最大的问题是：如何在“信息极少”和“真的有用”之间找到平衡。目前的答案是：只保留会影响你今天出门的三件事。
