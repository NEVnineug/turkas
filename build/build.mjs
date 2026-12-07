// Збірка статичного сайту: node build/build.mjs → dist/
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { site, postTopics, duplicates } from '../src/data/site.mjs';
import { services } from '../src/data/services.mjs';
import { homePage } from '../src/templates/home.mjs';
import { enHomePage } from '../src/templates/en.mjs';
import * as P from '../src/templates/pages.mjs';
import { rewriteLinks } from '../src/templates/lib.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const src = (...p) => path.join(root, 'src', ...p);
const dist = path.join(root, 'dist');

// BASE_PATH — підпапка, з якої відкривається сайт (напр. /turkas для GitHub Pages).
// Для власного домену (turkas.com.ua) залишається порожнім.
const BASE = (process.env.BASE_PATH || '').replace(/\/+$/, '');
const PREVIEW = Boolean(BASE);

// Додає BASE до кореневих шляхів ("/assets/...", "/contacts/") у HTML і CSS
const withBase = (text, ext) => {
  if (!BASE) return text;
  if (ext === '.css') return text.replace(/url\(\/(?!\/)/g, `url(${BASE}/`);
  return text
    .replace(/(\s(?:href|src|action|poster)=")\/(?!\/)/g, `$1${BASE}/`)
    .replace(/(\ssrcset=")([^"]+)"/g, (m, a, v) => a + v.replace(/(^|,\s*)\/(?!\/)/g, `$1${BASE}/`) + '"')
    .replace(/(http-equiv="refresh" content="0; url=)\/(?!\/)/g, `$1${BASE}/`)
    .replace(/<head>/, PREVIEW && !/name="robots"/.test(text) ? '<head>\n<meta name="robots" content="noindex">' : '<head>');
};

fs.rmSync(dist, { recursive: true, force: true });
const write = (rel, content) => {
  const f = path.join(dist, rel);
  fs.mkdirSync(path.dirname(f), { recursive: true });
  const ext = path.extname(rel);
  fs.writeFileSync(f, ext === '.html' || ext === '.css' ? withBase(content, ext) : content);
};
const copyDir = (from, to, filter = () => true) => {
  fs.mkdirSync(to, { recursive: true });
  for (const e of fs.readdirSync(from, { withFileTypes: true })) {
    const a = path.join(from, e.name), b = path.join(to, e.name);
    if (e.isDirectory()) copyDir(a, b, filter);
    else if (filter(e.name)) fs.copyFileSync(a, b);
  }
};

/* ---------- Ассети ---------- */
copyDir(src('assets/img'), path.join(dist, 'assets/img'), (n) => n.endsWith('.webp'));
copyDir(src('static'), dist);

const fontDir = path.join(root, 'node_modules/@fontsource-variable');
const fonts = [
  ['open-sans', 'open-sans-cyrillic-wght-normal.woff2'], ['open-sans', 'open-sans-latin-wght-normal.woff2'],
  ['source-serif-4', 'source-serif-4-cyrillic-opsz-normal.woff2'], ['source-serif-4', 'source-serif-4-latin-opsz-normal.woff2'],
  ['source-serif-4', 'source-serif-4-cyrillic-opsz-italic.woff2'], ['source-serif-4', 'source-serif-4-latin-opsz-italic.woff2'],
];
for (const [pkg, f] of fonts) {
  fs.mkdirSync(path.join(dist, 'assets/fonts'), { recursive: true });
  fs.copyFileSync(path.join(fontDir, pkg, 'files', f), path.join(dist, 'assets/fonts', f));
}

const cssFiles = fs.readdirSync(src('styles')).filter((f) => f.endsWith('.css')).sort();
const css = cssFiles.map((f) => fs.readFileSync(src('styles', f), 'utf8')).join('\n')
  .replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').replace(/\n+/g, '\n').replace(/\s*([{};,])\s*/g, '$1').replace(/;}/g, '}').trim();
write('assets/css/main.css', css);
const js = fs.readFileSync(src('scripts/main.js'), 'utf8');
write('assets/js/main.js', js);
const V = crypto.createHash('md5').update(css + js).digest('hex').slice(0, 8);

/* ---------- Контент ---------- */
const rawPosts = JSON.parse(fs.readFileSync(src('data/posts.json'), 'utf8'));
const known = new Set([...rawPosts.map((p) => p.slug), ...services.map((s) => s.slug), 'vartist-poslug-advokata-lviv', 'pro-advokata']);
const posts = rawPosts.map((p) => ({
  ...p,
  topic: postTopics[p.slug] || (p.category === 'news' ? '' : ''),
  duplicate: duplicates[p.slug] || null,
  html: rewriteLinks(p.html, known)
    .replace(/<a href="(\/[^"]*)">([^<]*)<\/a>/g, (m) => m)
    .replace(/<img src="https?:\/\/turkas\.com\.ua[^"]*"[^>]*>/g, ''),
}));
const bySlug = Object.fromEntries(posts.map((p) => [p.slug, p]));

/* ---------- Сторінки ---------- */
const pages = [];
const page = (rel, html, { sitemap = true, priority = 0.6 } = {}) => {
  write(rel, html.replaceAll('__V__', V));
  if (sitemap) pages.push({ loc: '/' + rel.replace(/index\.html$/, ''), priority });
};

page('index.html', homePage({ posts }), { priority: 1 });
page('en/index.html', enHomePage(), { priority: 0.5 });
page('category/services/index.html', P.servicesPage(), { priority: 0.9 });
for (const s of services) page(`${s.slug}/index.html`, P.servicePage(s, posts), { priority: 0.8 });
page('pro-advokata/index.html', P.aboutPage(), { priority: 0.7 });
page('vartist-poslug-advokata-lviv/index.html', P.pricingPage(posts), { priority: 0.7 });
page('category/articles/index.html', P.articlesPage(posts), { priority: 0.7 });
page('category/news/index.html', P.newsPage(posts), { priority: 0.5 });
page('contacts/index.html', P.contactsPage(), { priority: 0.8 });
for (const p of posts) page(`${p.slug}/index.html`, P.postPage(p, posts, bySlug), { sitemap: !p.duplicate, priority: 0.5 });
page('404.html', P.notFoundPage(), { sitemap: false });

// Старі адреси пагінації та мовних версій оригінального сайту
const redirects = {
  'category/articles/page/2': '/category/articles/', 'category/articles/page/3': '/category/articles/', 'category/articles/page/4': '/category/articles/',
  'category/services/page/2': '/category/services/', 'page/2': '/', 'ua': '/', 'ua/category/services': '/category/services/',
  'en/category/services': '/en/', 'ru': '/', 'ru/category/services': '/category/services/',
};
for (const [from, to] of Object.entries(redirects)) write(`${from}/index.html`, P.redirectPage(to));

const today = new Date().toISOString().slice(0, 10);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.map((p) => `  <url><loc>${site.url}${p.loc}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\n`);

// GitHub Pages: не обробляти сайт Jekyll'ом (інакше теки, що починаються з "_", зникнуть)
if (PREVIEW) write('.nojekyll', '');

console.log(`✓ Зібрано ${pages.length} сторінок у sitemap, ${Object.keys(redirects).length} перенаправлень → dist/ (v${V})${BASE ? `, базовий шлях ${BASE}` : ''}`);
