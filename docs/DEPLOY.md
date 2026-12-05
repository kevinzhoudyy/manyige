# 上线清单（留给 v1.0.0）

## 1. 先把内容换掉

- [ ] `src/content/works/`：替换 6 个示例作品，补真实截图和链接
- [ ] `src/content/notes/`：替换 6 篇示例文章，或删掉后重新写
- [ ] `public/images/qr/`：用真实公众号/小红书二维码替换占位图
- [ ] `public/images/about/`：放一张真实照片，并更新 `about.astro`
- [ ] `src/data/site.ts`：改邮箱、GitHub、域名、当前状态

## 2. 构建检查

```bash
npm run check
npm run build
npm run preview
```

逐页看：首页 / 作品 / 3 个作品详情 / 文字 / 文章正文 / 关于 / 404。
手机宽度至少看 390px。

## 3. 部署

### Cloudflare Pages（最快）

1. 把仓库推到 GitHub
2. Cloudflare Pages → Connect to Git → 选仓库
3. Build command：`npm run build`
4. Output directory：`dist`
5. 绑定域名

### 腾讯云（大陆更快，需要备案）

1. 腾讯云 COS 静态网站托管
2. 上传 `dist/`
3. 绑定已备案域名 + CDN
4. 开启 HTTPS

## 4. 上线后

- 把 `astro.config.mjs` 的 `site` 改成真实域名
- 提交 sitemap / robots
- 在公众号、小红书、App 里放站点链接
- 打 tag：`git tag v1.0.0`
