// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // GitHub Pages 地址（仓库名 khaliljijing-ship-it.github.io 时 URL 为根路径）
  site: 'https://khaliljijing-ship-it.github.io',
  markdown: {
    shikiConfig: {
      theme: 'github-dark',
      wrap: true,
    },
  },
});
