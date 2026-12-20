// 新建一篇文章的交互脚本：node scripts/new-post.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as readline from 'node:readline/promises';
import { spawn } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dir = path.join(root, 'src', 'content', 'posts');

const today = new Date();
const yyyy = today.getFullYear();
const mm = String(today.getMonth() + 1).padStart(2, '0');
const dd = String(today.getDate()).padStart(2, '0');
const dateStr = `${yyyy}-${mm}-${dd}`;

try {
  // 也可以通过参数直接传：node scripts/new-post.mjs "标题" "slug" "标签1,标签2"
  const args = process.argv.slice(2);
  let title, slugIn, tagsIn;
  if (args.length > 0) {
    title = args[0] || '未命名文章';
    slugIn = args[1] || '';
    tagsIn = args[2] || '';
  } else {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    title = (await rl.question('文章标题: ')).trim() || '未命名文章';
    slugIn = (await rl.question(`文件名（英文/数字，留空自动用 post-${dateStr}）: `)).trim();
    tagsIn = (await rl.question('标签（用逗号或空格分隔，可留空）: ')).trim();
    rl.close();
  }

  let slug = slugIn || `post-${dateStr}`;
  slug = slug.toLowerCase().replace(/[^a-z0-9\-_]/g, '-').replace(/-+/g, '-').replace(/^-|-$/g, '');
  if (!slug) slug = `post-${dateStr}`;

  const tags = tagsIn
    .split(/[,，\s]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  const file = path.join(dir, `${slug}.md`);
  if (fs.existsSync(file)) {
    console.log(`\n已存在：${slug}.md，换一个文件名吧。`);
    process.exit(1);
  }

  const fm = [
    '---',
    `title: "${title.replace(/"/g, '\\"')}"`,
    'description: "一句话摘要，会显示在列表里"',
    `date: ${dateStr}`,
    `tags: [${tags.map((t) => `"${t}"`).join(', ')}]`,
    '---',
    '',
    '在这里写正文……',
    '',
  ].join('\n');

  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(file, fm, 'utf8');
  console.log(`\n已创建: src/content/posts/${slug}.md`);
  console.log('正在用记事本打开……改完保存，然后双击 publish.cmd 发布。\n');
  if (!process.env.NEW_POST_NO_OPEN) {
    spawn('notepad.exe', [file], { detached: true, stdio: 'ignore' }).unref();
  }
} catch (e) {
  console.error('出错了:', e.message);
  process.exit(1);
}
