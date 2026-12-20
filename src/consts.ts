// 站点信息：改这里就能换掉全站的名字和简介
export const SITE = {
  title: 'Khalil JiJing',
  author: 'Khalil JiJing',
  tagline: 'A quiet corner of the internet',
  description: 'Notes on books, games, and code — things I tinker with in my spare time.',
  url: 'https://khaliljijing-ship-it.github.io',
} as const;

export const NAV = [
  { label: '首页', href: '/' },
  { label: '文章', href: '/posts/' },
  { label: '归档', href: '/archive/' },
  { label: '标签', href: '/tags/' },
  { label: '关于', href: '/about/' },
] as const;
