---
title: "写文章的 Markdown 速查"
description: "这个站点支持的基本语法，以及 frontmatter 怎么写。"
date: 2026-11-28
tags: ["指南", "随笔"]
---

写新文章只需要在 `src/content/posts/` 里新建一个 `.md` 文件。文件名就是文章的网址。

## Frontmatter

文章开头必须有这样一段：

```md
---
title: "文章标题"
description: "一句话摘要，会显示在列表和 RSS 里"
date: 2026-11-28
tags: ["标签一", "标签二"]
draft: false
---
```

把 `draft` 改成 `true`，这篇文章就不会被发布。

## 常用语法

```md
# 一级标题（一般不用，正文从二级开始）
## 二级标题
### 三级标题

**加粗**、*斜体*、`行内代码`

> 引用

- 列表项
1. 有序列表

[链接](https://astro.build)
![图片描述](/images/example.png)
```

## 代码块

````md
```python
print("hello")
```
````

## 图片放哪

把图片放进 `public/images/`，然后在文章里用 `/images/文件名.png` 引用即可。
