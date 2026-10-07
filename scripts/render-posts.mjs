import { readFile, writeFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const raw = JSON.parse(await readFile(new URL('data/posts.json', root), 'utf8'));
const posts = Array.isArray(raw) ? raw : raw.posts;
if (!Array.isArray(posts)) throw new Error('Invalid posts data');
const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const safeLink = value => { try { const u = new URL(value); return u.protocol === 'https:' ? u.href : null; } catch { return null; } };
const cards = posts.slice(0,6).map(post => {
  const url = safeLink(post.url);
  if (!url) return '';
  const thumb = /^\.\/assets\/blog\/[a-zA-Z0-9.-]+$/.test(post.thumbnail || '') ? `<img src="${esc(post.thumbnail)}" alt="${esc(post.title)}" loading="lazy">` : '<div class="post-placeholder">1000 MISO ART</div>';
  return `<article class="post-card"><a href="${esc(url)}" target="_blank" rel="noopener noreferrer"><div class="post-thumb">${thumb}</div><div class="post-body"><h3>${esc(post.title)}</h3><p>${esc(post.description || post.bodyText)}</p><span class="post-meta">${esc(post.date)}</span></div></a></article>`;
}).join('\n');
const file = new URL('index.html', root);
const html = await readFile(file, 'utf8');
if (!html.includes('<!-- POSTS_START -->') || !html.includes('<!-- POSTS_END -->')) throw new Error('Missing post markers');
await writeFile(file, html.replace(/<!-- POSTS_START -->[\s\S]*?<!-- POSTS_END -->/, `<!-- POSTS_START --><div id="postGrid" class="post-grid">${cards}</div><!-- POSTS_END -->`));
