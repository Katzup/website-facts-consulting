// Link previews for blog posts. Runs after `vite build`.
//
// The site is a single-page app, so every URL returns the same index.html and
// link previews on X, LinkedIn and Facebook show only the generic site title.
// For each post this writes dist/blog/<slug>.html: a copy of index.html with the
// post's own title, description, image and URL in the <head>. Netlify serves
// /blog/<slug> from that file; the page then loads the same app as before.
import { build } from 'vite';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = 'https://factservices.com';
const root = process.cwd();
const tmp = resolve(root, 'node_modules/.og-pages');

// Bundle the post data (TypeScript) into one ES module we can import.
await build({
  configFile: false,
  logLevel: 'silent',
  build: {
    ssr: resolve(root, 'src/data/blogPosts.ts'),
    outDir: tmp,
    emptyOutDir: true,
    rollupOptions: { output: { format: 'es', entryFileNames: 'blogPosts.mjs' } },
  },
});
const { blogPosts } = await import(pathToFileURL(resolve(tmp, 'blogPosts.mjs')).href);

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const plain = (s) =>
  String(s)
    .replace(/<[^>]+>/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
const clip = (s, n) => (s.length <= n ? s : s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…');
const abs = (u) => (/^https?:\/\//.test(u) ? u : SITE + (u.startsWith('/') ? '' : '/') + u);
// LinkedIn's preview doesn't reliably read WebP, so use the JPG copy in
// public/images/og/ when one exists.
const ogImage = (u) => {
  if (/\.webp$/i.test(u) && !/^https?:/.test(u)) {
    const jpg = `/images/og/${basename(u, '.webp')}.jpg`;
    if (existsSync(resolve(root, 'public' + jpg))) return abs(jpg);
  }
  return abs(u);
};

const template = readFileSync(resolve(root, 'dist/index.html'), 'utf8');
if (!template.includes('<title>')) throw new Error('og-pages: dist/index.html has no <title>');
mkdirSync(resolve(root, 'dist/blog'), { recursive: true });

let n = 0;
for (const p of blogPosts) {
  if (!p.slug || !/^[a-z0-9][a-z0-9-]*$/i.test(p.slug)) continue;
  const title = plain(p.title);
  const desc = clip(plain(p.excerpt || ''), 300);
  const url = `${SITE}/blog/${p.slug}`;
  const meta = [
    `<title>${esc(title)} | FACTS Consulting</title>`,
    `<meta name="description" content="${esc(desc)}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:site_name" content="FACTS Consulting" />`,
    `<meta property="og:title" content="${esc(title)}" />`,
    `<meta property="og:description" content="${esc(desc)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    p.image ? `<meta property="og:image" content="${esc(ogImage(p.image))}" />` : '',
    p.author ? `<meta name="author" content="${esc(p.author)}" />` : '',
    p.date ? `<meta property="article:published_time" content="${esc(p.date)}" />` : '',
    `<meta name="twitter:card" content="${p.image ? 'summary_large_image' : 'summary'}" />`,
    `<meta name="twitter:title" content="${esc(title)}" />`,
    `<meta name="twitter:description" content="${esc(desc)}" />`,
    p.image ? `<meta name="twitter:image" content="${esc(ogImage(p.image))}" />` : '',
  ]
    .filter(Boolean)
    .join('\n    ');
  const html = template.replace(/<title>[\s\S]*?<\/title>/, () => meta);
  writeFileSync(resolve(root, `dist/blog/${p.slug}.html`), html);
  n++;
}
rmSync(tmp, { recursive: true, force: true });
console.log(`og-pages: wrote link-preview pages for ${n} posts`);
