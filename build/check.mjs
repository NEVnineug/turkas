// Перевірка зібраного сайту: внутрішні посилання, якорі, зображення, базові SEO-вимоги.
// Запуск: npm run check (після npm run build)
import { readFile, readdir, stat } from 'node:fs/promises';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const problems = [];
const warn = (file, msg) => problems.push(`${file}: ${msg}`);

async function walk(dir) {
  const out = [];
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) out.push(...(await walk(p)));
    else out.push(p);
  }
  return out;
}

const exists = async (p) => { try { return (await stat(p)).isFile(); } catch { return false; } };

// BASE_PATH — та сама підпапка, з якою збирали сайт (напр. /turkas для GitHub Pages)
const BASE = (process.env.BASE_PATH || '').replace(/\/+$/, '');

// Переводить URL сайту у шлях до файлу в dist
async function resolveTarget(pathname) {
  if (BASE && pathname !== BASE + '/' && !pathname.startsWith(BASE + '/')) return null; // посилання поза підпапкою
  const clean = decodeURIComponent(BASE ? pathname.slice(BASE.length) : pathname);
  if (clean.endsWith('/')) return (await exists(join(root, clean, 'index.html'))) ? join(root, clean, 'index.html') : null;
  if (await exists(join(root, clean))) return join(root, clean);
  if (await exists(join(root, clean, 'index.html'))) return join(root, clean, 'index.html');
  return null;
}

const files = await walk(root);
const htmlFiles = files.filter((f) => f.endsWith('.html'));
const idCache = new Map();
const idsOf = async (file) => {
  if (!idCache.has(file)) {
    const html = await readFile(file, 'utf8');
    idCache.set(file, new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])));
  }
  return idCache.get(file);
};

let links = 0;
for (const file of htmlFiles) {
  const rel = '/' + relative(root, file).replace(/index\.html$/, '');
  const pageUrl = BASE + rel;
  const html = await readFile(file, 'utf8');
  const isRedirect = /http-equiv="refresh"/.test(html);

  if (!isRedirect) {
    if (!/<title>[^<]{10,}<\/title>/.test(html)) warn(rel, 'немає або закороткий <title>');
    if (!/<meta name="description" content="[^"]{50,}"/.test(html)) warn(rel, 'немає або закоротка meta description');
    const h1 = (html.match(/<h1[\s>]/g) || []).length;
    if (h1 !== 1) warn(rel, `кількість <h1>: ${h1}`);
    for (const m of html.matchAll(/<img\b[^>]*>/g)) if (!/\salt="/.test(m[0])) warn(rel, `зображення без alt: ${m[0].slice(0, 80)}`);
    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    const dup = ids.filter((id, i) => ids.indexOf(id) !== i);
    if (dup.length) warn(rel, `дубльовані id: ${[...new Set(dup)].join(', ')}`);
  }

  const refs = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g), ...html.matchAll(/\ssrcset="([^"]+)"/g)]
    .flatMap((m) => (m[0].includes('srcset') ? m[1].split(',').map((s) => s.trim().split(/\s+/)[0]) : [m[1]]));
  for (const raw of refs) {
    const ref = raw.replace(/&amp;/g, '&');
    if (/^(https?:|mailto:|tel:|viber:|data:|javascript:)/.test(ref) || ref.startsWith('//')) continue;
    links++;
    const u = new URL(ref, 'https://x' + pageUrl);
    const target = ref.startsWith('#') ? file : await resolveTarget(u.pathname);
    if (!target) { warn(rel, `бите посилання: ${ref}`); continue; }
    if (u.hash && u.hash.length > 1 && target.endsWith('.html')) {
      const id = decodeURIComponent(u.hash.slice(1));
      if (!(await idsOf(target)).has(id)) warn(rel, `немає якоря ${u.hash} у ${u.pathname}`);
    }
  }
}

// sitemap: кожна адреса повинна існувати
const sitemap = await readFile(join(root, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
for (const p of locs) if (!(await resolveTarget(BASE + p))) warn('sitemap.xml', `немає сторінки ${p}`);

console.log(`Перевірено ${htmlFiles.length} HTML-файлів, ${links} внутрішніх посилань, ${locs.length} адрес у sitemap.`);
if (problems.length) {
  console.log(`\nЗнайдено проблем: ${problems.length}`);
  for (const p of problems) console.log(' • ' + p);
  process.exit(1);
}
console.log('✓ Проблем не знайдено');
