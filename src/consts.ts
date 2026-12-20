// 站点信息：改这里就能换掉全站的名字和简介
export const SITE = {
  title: 'JJijing 的小站',
  author: 'JJijing',
  tagline: 'A quiet corner of the internet',
  description: '记录读书、游戏与代码的日常。业余时间折腾点有意思的东西。',
  url: 'https://khaliljijing-ship-it.github.io',
} as const;

export const NAV = [
  { label: '首页', href: '/' },
  { label: '文章', href: '/posts/' },
  { label: '归档', href: '/archive/' },
  { label: '标签', href: '/tags/' },
  { label: '关于', href: '/about/' },
] as const;
