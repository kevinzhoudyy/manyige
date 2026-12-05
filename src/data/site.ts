export const site = {
  name: '慢壹格',
  nameEn: 'LENTO',
  title: '慢壹格 LENTO',
  description:
    '慢壹格 LENTO 的个人站：小程序、网页、iOS 应用，以及一些关于慢下来的文字。',
  tagline: '慢一点，把喜欢的事做完整。',
  intro:
    '我做小程序、网页和 iOS 应用，也写一些关于慢下来的文字。这里是一个慢慢变厚的索引。',
  current: '正在做：一个新的小程序，和几篇不着急的长文。',
  since: '2026',
  email: 'hello@manyige.com',
  socials: {
    wechat: '慢壹格LENTO',
    xhs: '慢壹格LENTO',
    github: '',
  },
  qr: {
    wechat: '/images/qr/wechat-placeholder.svg',
    xhs: '/images/qr/xhs-placeholder.svg',
  },
  nav: [
    { href: '/', label: '首页' },
    { href: '/works', label: '作品' },
    { href: '/notes', label: '文字' },
    { href: '/about', label: '关于' },
  ],
} as const;

export const workType = {
  miniprogram: '小程序',
  web: '网页',
  ios: 'iOS',
  other: '其他',
} as const;

export const workStatus = {
  online: '在线',
  building: '开发中',
  archived: '已归档',
} as const;

export const notePlatform = {
  wechat: '公众号',
  xhs: '小红书',
  site: '站内',
} as const;
