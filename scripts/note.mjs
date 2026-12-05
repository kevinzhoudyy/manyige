#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import matter from 'gray-matter';

const ROOT = process.cwd();
const NOTES_DIR = path.join(ROOT, 'src', 'content', 'notes');
const PLATFORMS = new Set(['wechat', 'xhs', 'site']);

function usage() {
  console.log(`
慢壹格 · 文章工作流

用法：
  npm run note:new -- "标题" [--platform wechat|xhs|site] [--slug my-slug] [--summary "摘要"] [--no-edit]
  npm run note:list
  npm run note:edit -- <slug>
  npm run note:draft -- <slug>
  npm run note:publish -- <slug> [--force]

说明：
  note:new      创建 draft: true 的 Markdown
  note:list     查看全部文章与草稿状态
  note:edit     用 $EDITOR 打开；macOS 默认 TextEdit
  note:draft    把文章退回草稿
  note:publish  确认发布（draft: false），会检查摘要和正文长度
`);
}

function parseArgs(argv) {
  const args = [...argv];
  const command = args.shift();
  const options = {};
  const positional = [];

  for (let i = 0; i < args.length; i += 1) {
    const item = args[i];
    if (item.startsWith('--')) {
      const key = item.slice(2);
      if (key === 'force' || key === 'no-edit') {
        options[key] = true;
      } else {
        options[key] = args[i + 1];
        i += 1;
      }
    } else {
      positional.push(item);
    }
  }

  return { command, options, positional };
}

function pad(n) {
  return String(n).padStart(2, '0');
}

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function normalizeDate(value) {
  if (value instanceof Date) {
    return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())}`;
  }
  return String(value).slice(0, 10);
}

function slugify(input) {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function defaultSlug(title) {
  const ascii = slugify(title);
  if (ascii) return ascii;
  const d = new Date();
  return `note-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}`;
}

function notePath(slug) {
  return path.join(NOTES_DIR, `${slug}.md`);
}

function readNote(slug) {
  const file = notePath(slug);
  if (!fs.existsSync(file)) {
    console.error(`找不到文章：${slug}`);
    console.error(`可用文章：\n${listSlugs().join('\n') || '(暂无)'}`);
    process.exit(1);
  }
  const raw = fs.readFileSync(file, 'utf8');
  return { file, ...matter(raw) };
}

function writeNote(file, data, body) {
  const clean = { ...data, date: normalizeDate(data.date) };
  fs.writeFileSync(file, matter.stringify(body, clean), 'utf8');
}

function listSlugs() {
  if (!fs.existsSync(NOTES_DIR)) return [];
  return fs
    .readdirSync(NOTES_DIR)
    .filter((name) => name.endsWith('.md'))
    .map((name) => name.replace(/\.md$/, ''))
    .sort();
}

function openEditor(file) {
  const editor = process.env.EDITOR || process.env.VISUAL;
  if (editor) {
    execFileSync(editor, [file], { stdio: 'inherit' });
    return;
  }
  if (process.platform === 'darwin') {
    execFileSync('open', ['-e', file], { stdio: 'inherit' });
    return;
  }
  execFileSync('nano', [file], { stdio: 'inherit' });
}

function cmdNew(options, positional) {
  const title = positional.join(' ').trim();
  if (!title) {
    console.error('请提供标题，例如：npm run note:new -- "慢一点，反而更快"');
    process.exit(1);
  }

  const platform = options.platform || 'wechat';
  if (!PLATFORMS.has(platform)) {
    console.error(`platform 只能是 wechat / xhs / site，当前是：${platform}`);
    process.exit(1);
  }

  const slug = options.slug || defaultSlug(title);
  const file = notePath(slug);
  if (fs.existsSync(file)) {
    console.error(`文章已存在：${file}`);
    process.exit(1);
  }

  const data = {
    title,
    date: today(),
    platform,
    summary: options.summary || '',
    externalUrl: '',
    featured: false,
    draft: true,
    tags: [],
  };

  const body = `
在这里写正文。开头先写一个具体的场景或问题，不要先讲大道理。

## 小标题

中间用 2-4 个小节，每节只讲一件事。

## 结尾

回到人，不要喊口号。
`;

  if (!fs.existsSync(NOTES_DIR)) fs.mkdirSync(NOTES_DIR, { recursive: true });
  writeNote(file, data, body);

  console.log(`已创建草稿：${path.relative(ROOT, file)}`);
  console.log(`slug: ${slug}`);
  console.log('下一步：npm run note:edit -- ' + slug);

  if (!options['no-edit']) openEditor(file);
}

function cmdList() {
  const slugs = listSlugs();
  if (slugs.length === 0) {
    console.log('还没有文章。');
    return;
  }

  const rows = slugs.map((slug) => {
    const { data } = matter(fs.readFileSync(notePath(slug), 'utf8'));
    return {
      slug,
      status: data.draft ? '草稿' : '已发布',
      date: normalizeDate(data.date),
      platform: data.platform || 'site',
      title: data.title || '(无标题)',
    };
  });

  rows.sort((a, b) => b.date.localeCompare(a.date));

  console.log('状态\t日期\t\t平台\t\t标题');
  console.log('─'.repeat(72));
  for (const row of rows) {
    console.log(`${row.status}\t${row.date}\t${row.platform}\t\t${row.title}  [${row.slug}]`);
  }
  console.log(`\n共 ${rows.length} 篇，其中草稿 ${rows.filter((r) => r.status === '草稿').length} 篇。`);
}

function cmdEdit(options, positional) {
  const slug = positional[0] || options.slug;
  if (!slug) {
    console.error('请提供 slug，例如：npm run note:edit -- slow-is-faster');
    process.exit(1);
  }
  const { file } = readNote(slug);
  console.log(`编辑：${path.relative(ROOT, file)}`);
  openEditor(file);
}

function cmdSetDraft(value, options, positional) {
  const slug = positional[0] || options.slug;
  if (!slug) {
    console.error('请提供 slug。');
    process.exit(1);
  }
  const { file, data, content } = readNote(slug);
  data.draft = value;
  writeNote(file, data, content);
  console.log(`${slug} 已${value ? '退回草稿' : '确认发布'}。`);
}

function cmdPublish(options, positional) {
  const slug = positional[0] || options.slug;
  if (!slug) {
    console.error('请提供 slug。');
    process.exit(1);
  }

  const { file, data, content } = readNote(slug);
  const warnings = [];

  if (!String(data.summary || '').trim()) warnings.push('summary 为空');
  if (String(content || '').trim().length < 100) warnings.push('正文太短（少于 100 字）');
  if (!String(data.title || '').trim()) warnings.push('title 为空');

  if (warnings.length > 0 && !options.force) {
    console.error('未发布，先补一下：');
    for (const warning of warnings) console.error(`  - ${warning}`);
    console.error('确认没问题后可以加 --force 强制发布。');
    process.exit(1);
  }

  data.draft = false;
  writeNote(file, data, content);
  console.log(`${slug} 已确认发布。生产构建会包含这篇文章。`);
}

const { command, options, positional } = parseArgs(process.argv.slice(2));

switch (command) {
  case 'new':
    cmdNew(options, positional);
    break;
  case 'list':
    cmdList();
    break;
  case 'edit':
    cmdEdit(options, positional);
    break;
  case 'draft':
    cmdSetDraft(true, options, positional);
    break;
  case 'publish':
    cmdPublish(options, positional);
    break;
  case 'help':
  case undefined:
  default:
    usage();
    if (command && command !== 'help') process.exit(command ? 1 : 0);
}
