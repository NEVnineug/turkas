import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
export const imgManifest = JSON.parse(fs.readFileSync(path.join(here, '../assets/img/manifest.json'), 'utf8'));

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Склеює масиви/значення в рядок, відкидаючи false/null/undefined
export const h = (strings, ...vals) =>
  strings.reduce((acc, s, i) => {
    let v = vals[i - 1];
    if (Array.isArray(v)) v = v.join('');
    if (v === false || v === null || v === undefined) v = '';
    return acc + v + s;
  });

export const url = (slug) => (slug ? `/${slug.replace(/^\/|\/$/g, '')}/` : '/');

const MONTHS = ['січня', 'лютого', 'березня', 'квітня', 'травня', 'червня', 'липня', 'серпня', 'вересня', 'жовтня', 'листопада', 'грудня'];
export const formatDate = (iso) => {
  if (!iso) return '';
  const [y, m, d] = iso.split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
};

export const readingTime = (html) => {
  const words = html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
};

export const plain = (html) => html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
export const excerpt = (html, n = 170) => {
  const t = plain(html);
  if (t.length <= n) return t;
  return t.slice(0, t.lastIndexOf(' ', n)).replace(/[,.;:–—-]$/, '') + '…';
};

// Адаптивне зображення з маніфесту
export function img(name, { alt = '', sizes = '100vw', cls = '', eager = false, width } = {}) {
  const set = imgManifest[name];
  if (!set) throw new Error(`Немає зображення ${name}`);
  const largest = set[set.length - 1];
  const srcset = set.map((v) => `/assets/img/${v.src} ${v.w}w`).join(', ');
  return `<img class="${cls}" src="/assets/img/${(width ? set.find((v) => v.w >= width) || largest : largest).src}" srcset="${srcset}" sizes="${sizes}" width="${largest.w}" height="${largest.h}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

// SVG-іконки (24×24, stroke)
const ICONS = {
  phone: '<path d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 6.3 6.3l1.4-2.2L20 15.5V19a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="1"/><path d="m3.5 6 8.5 7 8.5-7"/>',
  pin: '<path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17 17 7M8 7h9v9"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
  menu: '<path d="M4 7h16M4 12h16M4 17h10"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6L12 3z"/><path d="m9 12 2 2 4-4"/>',
  map: '<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6 9 4z"/><path d="M9 4v14M15 6v14"/>',
  handshake: '<path d="m11 17 2 2a1.4 1.4 0 0 0 2-2"/><path d="m14 14 2.5 2.5a1.4 1.4 0 0 0 2-2L15 11"/><path d="m21 7-3-3-4 1.5-3.5-1-3.5 3.5 1 1.5 3-1.5 1.5 1.5"/><path d="M3 7l3-3M3 12l5 5a1.4 1.4 0 0 0 2-2"/><path d="m6 14 3 3"/>',
  doc: '<path d="M14 3H6.5A1.5 1.5 0 0 0 5 4.5v15A1.5 1.5 0 0 0 6.5 21h11a1.5 1.5 0 0 0 1.5-1.5V8l-5-5z"/><path d="M14 3v5h5M8.5 13h7M8.5 17h5"/>',
  coins: '<ellipse cx="9" cy="7" rx="5.5" ry="2.5"/><path d="M3.5 7v4c0 1.4 2.5 2.5 5.5 2.5s5.5-1.1 5.5-2.5V7"/><path d="M9.5 16.4c.9.4 2.1.6 3.5.6 3 0 5.5-1.1 5.5-2.5v-4"/><path d="M3.5 11v4c0 1.4 2.5 2.5 5.5 2.5"/><path d="M14.5 10.6c2.3.3 4 1.2 4 2.4"/>',
  scale: '<path d="M12 3v18M7 21h10M4 7h16"/><path d="m6.5 7-3 6.5a3.2 3.2 0 0 0 6 0L6.5 7zM17.5 7l-3 6.5a3.2 3.2 0 0 0 6 0L17.5 7z"/>',
  door: '<path d="M14 3H6v18h8"/><path d="M14 3l5 2v15l-5 1V3z"/><path d="M11.5 12h.01"/>',
  chart: '<path d="M4 20V4M4 20h16"/><path d="m7.5 15 4-4 3 3 5-6"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.6a3.5 3.5 0 0 1 0 6.8M18 14a6.5 6.5 0 0 1 3.5 6"/>',
  briefcase: '<rect x="3" y="7" width="18" height="13" rx="1"/><path d="M9 7V5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2M3 12.5h18"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z"/>',
  chat: '<path d="M4 5h16v11H9l-5 4V5z"/><path d="M8 9.5h8M8 12.5h5"/>',
  facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2.5H7.5v4H10V21h4v-6.5h3l.5-4H14V8.6a.6.6 0 0 1 .6-.6z"/>',
  viber: '<path d="M12 3c5 0 8 2.3 8 7.5S17 18 12 18c-.8 0-1.6-.1-2.3-.2L6.5 21v-3.9C4.9 15.8 4 13.5 4 10.5 4 5.3 7 3 12 3z"/><path d="M9.4 7.6c-.5.2-1 .8-.8 1.6.6 2.4 2.5 4.4 4.9 5.1.8.2 1.4-.2 1.7-.8l.2-.4-1.7-1.1-.8.7c-1-.4-1.8-1.2-2.2-2.2l.7-.8-1-1.7-.6-.4zM12.5 6.5a4 4 0 0 1 3.5 3.5M12.5 8.3a2.2 2.2 0 0 1 1.8 1.8"/>',
  whatsapp: '<path d="M4 20l1.2-4.1A8.5 8.5 0 1 1 8.3 19L4 20z"/><path d="M9 8.3c-.4.3-.9.9-.7 1.8.5 2.1 2.3 3.9 4.4 4.5.9.2 1.5-.2 1.8-.7l.2-.5-1.8-1-.8.7c-.9-.4-1.6-1.1-2-2l.6-.8-.9-1.8-.8-.2z"/>',
  quote: '<path d="M9.5 6C6.5 7 5 9.5 5 13v5h5v-5H7.5c0-2.5 1-4 3-5L9.5 6zM18.5 6c-3 1-4.5 3.5-4.5 7v5h5v-5h-2.5c0-2.5 1-4 3-5l-1-2z"/>',
  sparkle: '<path d="M12 3v18M3 12h18"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15" rx="1"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
};

export const icon = (name, cls = '') =>
  `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href="#i-${name}"/></svg>`;

export const iconSprite = () =>
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.entries(ICONS)
    .map(([k, v]) => `<symbol id="i-${k}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${v}</symbol>`)
    .join('')}</defs></svg>`;

// Переписує посилання оригінального сайту на відносні шляхи
export function rewriteLinks(html, knownSlugs) {
  return html.replace(/href="https?:\/\/(?:www\.)?turkas\.com\.ua\/([^"#?]*)"/g, (m, p) => {
    const slug = p.replace(/\/$/, '');
    if (!slug) return 'href="/"';
    if (knownSlugs.has(slug) || slug.startsWith('category/') || slug === 'contacts') return `href="/${slug}/"`;
    return m;
  }).replace(/<a href="(https?:\/\/(?!turkas\.com\.ua)[^"]+)"/g, '<a href="$1" target="_blank" rel="noopener noreferrer"');
}
