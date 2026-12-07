#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const ROOT = process.cwd();
const WORKS_DIR = path.join(ROOT, 'src', 'content', 'works');
const COVERS_DIR = path.join(ROOT, 'public', 'images', 'works');

// 文档_token → slug。新增项目在这里加一行。
const DOCUMENTS = {
  hahaniao: 'Srq9dwKK2oDiRlxtqcVcWpXTnAd',
};

function fetchDoc(token) {
  const out = execFileSync(
    'lark-cli',
    ['docs', '+fetch', '--doc', token, '--doc-format', 'markdown', '--as', 'user'],
    { encoding: 'utf8', maxBuffer: 10 * 1024 * 1024 },
  );
  const data = JSON.parse(out);
  if (!data.ok) throw new Error(`飞书读取失败：${token}`);
  return data.data.document.content;
}

function parseFields(markdown) {
  const marker = '## 个人站字段（同步用）';
  const idx = markdown.indexOf(marker);
  if (idx === -1) throw new Error('文档里没有「个人站字段（同步用）」区块');
  const section = markdown.slice(idx + marker.length);
  const fields = {};
  for (const line of section.split('\n')) {
    const m = line.match(/^-\s*([\w\u4e00-\u9fa5]+):\s*(.+)$/);
    if (m) fields[m[1]] = m[2].trim();
  }
  return fields;
}

function parseBody(markdown, slug) {
  let body = markdown;
  const idx = markdown.indexOf('---\n\n## 附：素材来源');
  if (idx !== -1) body = markdown.slice(0, idx);

  // 去掉文档标题（第一行 # ...）
  body = body.replace(/^#[^\n]*\n+/, '');

  // 所有飞书图片改成本地路径，按出现顺序编号
  const images = [];
  body = body.replace(
    /!\[([^\]]*)\]\(https:\/\/feishu\.cn\/file\/([^)]+)\)/g,
    (_, alt, token) => {
      const index = images.length + 1;
      const file = `${String(index).padStart(2, '0')}.png`;
      images.push({ alt, token, file });
      return `![${alt}](/images/works/${slug}/${file})`;
    },
  );

  // 第一张图当封面
  const coverFile = images.length ? images[0].file : '';
  return { body: body.trim(), coverFile, images };
}

function yamlArray(str) {
  if (!str) return '[]';
  return `[${str.split('/').map((s) => `"${s.trim()}"`).join(', ')}]`;
}

function main() {
  const slug = process.argv[2];
  if (!slug) {
    console.error('用法：npm run sync:feishu -- <slug>');
    console.error(`可用 slug: ${Object.keys(DOCUMENTS).join(', ')}`);
    process.exit(1);
  }
  const token = DOCUMENTS[slug];
  if (!token) {
    console.error(`没登记这个 slug：${slug}`);
    process.exit(1);
  }

  const markdown = fetchDoc(token);
  const fields = parseFields(markdown);
  const { body, coverFile, images } = parseBody(markdown, slug);

  const required = ['title', 'type', 'status', 'year', 'summary'];
  for (const key of required) {
    if (!fields[key]) throw new Error(`字段 ${key} 缺失`);
  }

  const links = [];
  for (const [key, value] of Object.entries(fields)) {
    if (key.startsWith('link_') && value.startsWith('http')) {
      links.push(`  - label: "${key.slice(5)}"\n    url: "${value}"`);
    }
  }

  // --cover <路径>：指定封面（站点容器是 4:3，公众号是 900×383，比例不同必须分开出图）
  const coverIdx = process.argv.indexOf('--cover');
  const coverOverride = coverIdx !== -1 ? process.argv[coverIdx + 1] : '';

  const cover = coverOverride
    ? `/images/works/${slug}/cover${path.extname(coverOverride) || '.png'}`
    : (coverFile ? `/images/works/${slug}/${coverFile}` : (fields.cover || ''));

  const fm = [
    '---',
    `title: "${fields.title}"`,
    `type: "${fields.type}"`,
    `status: "${fields.status}"`,
    `year: ${fields.year}`,
    `summary: "${fields.summary}"`,
    `cover: "${cover}"`,
    `coverTone: "${fields.coverTone || 'clay'}"`,
    'screenshots: []',
    'links:',
    ...(links.length ? links : ['  - label: ""\n    url: ""']),
    `stack: ${yamlArray(fields.stack)}`,
    `role: "${fields.role || ''}"`,
    `featured: ${fields.featured || 'false'}`,
    `detail: ${fields.detail || 'true'}`,
    `order: ${fields.order || '99'}`,
    '---',
  ].join('\n');

  if (!fs.existsSync(WORKS_DIR)) fs.mkdirSync(WORKS_DIR, { recursive: true });
  const out = path.join(WORKS_DIR, `${slug}.md`);
  fs.writeFileSync(out, `${fm}\n\n${body}\n`, 'utf8');
  console.log(`已写入：${path.relative(ROOT, out)}`);

  // 图片：全部从飞书下载，按正文顺序编号
  if (images.length || coverOverride) {
    const targetDir = path.join(COVERS_DIR, slug);
    if (!fs.existsSync(targetDir)) fs.mkdirSync(targetDir, { recursive: true });

    if (coverOverride) {
      if (!fs.existsSync(coverOverride)) throw new Error(`封面文件不存在：${coverOverride}`);
      const dest = path.join(targetDir, path.basename(cover));
      fs.copyFileSync(coverOverride, dest);
      console.log(`封面：${path.relative(ROOT, dest)}（指定）`);
    }

    for (const img of images) {
      const target = path.join(targetDir, img.file);
      try {
        execFileSync(
          'lark-cli',
          ['docs', '+media-download', '--token', img.token, '--output', target, '--overwrite', '--as', 'user'],
          { stdio: 'ignore' },
        );
        console.log(`图片：${path.relative(ROOT, target)}  ${img.alt}`);
      } catch {
        console.error(`图片下载失败：${img.file}（${img.alt}），可手动补`);
      }
    }
  }
}

main();
