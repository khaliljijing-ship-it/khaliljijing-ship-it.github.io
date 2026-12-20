# JJijing 的小站

用 [Astro](https://astro.build) 5 搭的静态博客：暗色极简风格，支持标签、归档、RSS，文章是 `src/content/posts/` 下的 Markdown 文件。

## 目录结构

```
blog/
├── src/
│   ├── consts.ts              # 站点名字、简介、导航（改这里）
│   ├── content.config.ts      # 文章 frontmatter 的字段校验
│   ├── content/posts/         # ✍️ 文章都在这里
│   ├── layouts/BaseLayout.astro
│   ├── components/            # Header / Footer / PostList
│   ├── pages/                 # 首页、文章、标签、归档、关于、RSS、404
│   ├── lib/posts.ts           # 日期、阅读时间等小工具
│   └── styles/global.css      # 全部样式
├── public/                    # 静态资源（favicon、图片）
├── astro.config.mjs
└── package.json
```

## 本地预览

需要 Node.js 20+。在 `blog` 目录里：

```bash
npm install
npm run dev        # 打开 http://localhost:4321
```

或者在这台电脑上直接双击 **`start.cmd`**（内置了本机 Node 的路径）。

构建生产版本：

```bash
npm run build      # 输出到 dist/
npm run preview    # 预览构建结果
```

## 写一篇新文章

在 `src/content/posts/` 新建 `my-post.md`：

```md
---
title: "文章标题"
description: "一句话摘要"
date: 2026-12-20
tags: ["随笔"]
---

正文……
```

- 文件名决定网址：`/posts/my-post/`
- `draft: true` 可以暂时隐藏文章
- 支持中文、代码块、引用、表格、图片等标准 Markdown

## 常见修改

| 想改什么 | 改哪里 |
|---|---|
| 站点名 / 简介 / 作者 | `src/consts.ts` |
| 导航菜单 | `src/consts.ts` 里的 `NAV` |
| 配色、字号 | `src/styles/global.css` 顶部的变量 |
| 「关于」页内容 | `src/pages/about.astro` |
| 站点域名（RSS 用） | `astro.config.mjs` 里的 `site` |

## 部署到 GitHub Pages（khaliljijing-ship-it.github.io）

已经配好了地址和自动部署工作流（`.github/workflows/deploy.yml`）：

1. 在 GitHub 新建仓库，名字必须是 **`khaliljijing-ship-it.github.io`**（用户主页仓库，URL 才能是根路径）；
2. 把 `blog/` 里的内容作为仓库根目录推上去（`git init` → 推到 `main` 分支）；
3. 仓库 **Settings → Pages → Build and deployment → Source** 选 **GitHub Actions**；
4. 推送后 Actions 会自动构建并发布，地址是 **https://khaliljijing-ship-it.github.io**（首次生效可能要等 1–2 分钟）。

如果仓库名不是 `khaliljijing-ship-it.github.io`（比如叫 `blog`），网址会变成 `https://khaliljijing-ship-it.github.io/blog/`，
这时需要在 `astro.config.mjs` 里加 `base: '/blog'`，并同步改 `src/consts.ts` 的 `url`。
