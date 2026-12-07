import { site, serviceGroups } from '../data/site.mjs';
import { services } from '../data/services.mjs';
import { h, esc, icon, iconSprite, url, img } from './lib.mjs';

const T = {
  uk: { services: 'Послуги', about: 'Про адвоката', fees: 'Вартість', articles: 'Статті', contacts: 'Контакти', book: 'Записатися', bookFull: ' на консультацію', menu: 'Меню', call: 'Подзвонити', contactInfo: 'Контактна інформація', addressFull: '79041, м. Львів, вул. Окружна 57А, каб. 412', wd: 'Пн–Пт: 09:00–19:00', we: 'Сб–Нд: за домовленістю', langNav: 'Мова сайту', mainNav: 'Головне меню', mobileNav: 'Мобільне меню', openServices: 'Відкрити список послуг', allServices: 'Усі послуги', news: 'Новини', bookLong: 'Записатися на консультацію', quick: 'Швидкий зв’язок', write: 'Написати у', home: 'на головну' },
  en: { services: 'Services', about: 'About', fees: 'Fees', articles: 'Articles', contacts: 'Contacts', book: 'Book', bookFull: ' a consultation', menu: 'Menu', call: 'Call', contactInfo: 'Contact information', addressFull: 'Office 412, 57A Okruzhna St., Lviv 79041', wd: 'Mon–Fri: 09:00–19:00', we: 'Sat–Sun: by appointment', langNav: 'Site language', mainNav: 'Main menu', mobileNav: 'Mobile menu', openServices: 'Open the list of services', allServices: 'All services', news: 'News', bookLong: 'Book a consultation', quick: 'Quick contact', write: 'Message via', home: 'home page' },
};

const nav = [
  { href: '/category/services/', label: 'Послуги', mega: true, match: ['category/services', ...services.map((s) => s.slug)] },
  { href: '/pro-advokata/', label: 'Про адвоката', match: ['pro-advokata'] },
  { href: '/vartist-poslug-advokata-lviv/', label: 'Вартість', match: ['vartist-poslug-advokata-lviv'] },
  { href: '/category/articles/', label: 'Статті', match: ['category/articles', 'category/news', 'post'] },
  { href: '/contacts/', label: 'Контакти', match: ['contacts'] },
];

const isActive = (item, current) => item.match.some((m) => current === m || (m === 'post' && current.startsWith('post:')));

export const logo = (variant = '') => h`
  <a class="logo ${variant}" href="/" aria-label="Адвокат Оксана Туркас — на головну">
    <span class="logo__top">Адвокат</span>
    <span class="logo__name">Оксана Туркас</span>
  </a>`;

export const servicesByGroup = () =>
  serviceGroups.map((g) => ({ ...g, items: services.filter((s) => s.group === g.id) }));

function megaMenu() {
  return h`
  <div class="mega" id="mega-services" hidden>
    <div class="mega__inner container">
      <div class="mega__groups">
        ${servicesByGroup().map((g) => h`
          <div class="mega__group">
            <p class="mega__title">${g.title}</p>
            <ul>${g.items.map((s) => `<li><a href="${url(s.slug)}">${esc(s.navTitle || s.title)}</a></li>`)}</ul>
          </div>`)}
      </div>
      <a class="mega__feature" href="/yurydychna-konsultatsiya-lviv/">
        <span class="eyebrow eyebrow--light">Почніть звідси</span>
        <span class="mega__feature-title">Юридична консультація</span>
        <span class="mega__feature-text">Усна, письмова або онлайн — точна відповідь щодо вашої ситуації та прогноз її вирішення.</span>
        <span class="link-arrow">Детальніше ${icon('arrow')}</span>
      </a>
    </div>
    <div class="mega__foot container">
      <a class="link-arrow" href="/category/services/">Усі послуги та напрями практики ${icon('arrow')}</a>
      <span class="mega__hint">Не знаєте, до якої категорії належить ваше питання? <a href="#zapys" data-close-menu>Опишіть ситуацію</a> — підкажу.</span>
    </div>
  </div>`;
}

function header(current, lang) {
  const [p1] = site.phones;
  const t = T[lang] || T.uk;
  const labels = { '/category/services/': t.services, '/pro-advokata/': t.about, '/vartist-poslug-advokata-lviv/': t.fees, '/category/articles/': t.articles, '/contacts/': t.contacts };
  return h`
  <div class="topbar" role="complementary" aria-label="${t.contactInfo}">
    <div class="container topbar__inner">
      <p class="topbar__item">${icon('pin')} <a href="${site.address.mapUrl}" target="_blank" rel="noopener">${esc(t.addressFull)}</a></p>
      <p class="topbar__item">${icon('clock')} ${t.wd} <span class="topbar__muted">· ${t.we}</span></p>
      <div class="topbar__right">
        ${site.phones.map((p) => h`<span class="topbar__phone"><a href="tel:${p.tel}">${p.display}</a><a class="topbar__msg" href="${p.messenger.url}" aria-label="${p.messenger.name}: ${p.display}" ${p.messenger.name === 'WhatsApp' ? 'target="_blank" rel="noopener"' : ''}>${icon(p.messenger.name.toLowerCase())}</a></span>`)}
        <nav class="lang" aria-label="${t.langNav}">
          <a href="/" ${lang === 'uk' ? 'aria-current="true"' : ''} lang="uk" hreflang="uk">UA</a>
          <a href="/en/" ${lang === 'en' ? 'aria-current="true"' : ''} lang="en" hreflang="en">EN</a>
        </nav>
      </div>
    </div>
  </div>
  <header class="header" data-header>
    <div class="container header__inner">
      ${logo()}
      <nav class="nav" aria-label="${t.mainNav}">
        <ul class="nav__list">
          ${nav.map((n) => n.mega
            ? h`<li class="nav__item nav__item--mega">
                <a class="nav__link ${isActive(n, current) ? 'is-active' : ''}" href="${n.href}" ${isActive(n, current) ? 'aria-current="page"' : ''}>${labels[n.href]}</a>
                <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="mega-services" aria-label="${t.openServices}" data-mega-toggle>${icon('chevron')}</button>
              </li>`
            : h`<li class="nav__item"><a class="nav__link ${isActive(n, current) ? 'is-active' : ''}" href="${n.href}" ${isActive(n, current) ? 'aria-current="page"' : ''}>${labels[n.href]}</a></li>`)}
        </ul>
      </nav>
      <div class="header__actions">
        <a class="header__phone" href="tel:${p1.tel}">${icon('phone')}<span>${p1.display}</span></a>
        <a class="btn btn--primary btn--sm header__cta" href="#zapys" data-scroll-form><span>${t.book}<span class="hide-md">${t.bookFull}</span></span></a>
        <a class="icon-btn header__call" href="tel:${p1.tel}" aria-label="${t.call} ${p1.display}">${icon('phone')}</a>
        <button class="icon-btn header__burger" type="button" aria-expanded="false" aria-controls="mobile-menu" data-burger>
          <span class="sr-only">${t.menu}</span>${icon('menu', 'i-open')}${icon('close', 'i-close')}
        </button>
      </div>
    </div>
    ${megaMenu()}
  </header>
  <div class="mnav" id="mobile-menu" hidden>
    <nav class="mnav__inner" aria-label="${t.mobileNav}">
      <ul class="mnav__list">
        <li>
          <button class="mnav__link mnav__acc" type="button" aria-expanded="false" aria-controls="mnav-services" data-acc>${t.services} ${icon('chevron')}</button>
          <div class="mnav__sub" id="mnav-services" hidden>
            ${servicesByGroup().map((g) => h`<p class="mnav__group">${g.title}</p><ul>${g.items.map((s) => `<li><a href="${url(s.slug)}">${esc(s.navTitle || s.title)}</a></li>`)}</ul>`)}
            <a class="link-arrow mnav__all" href="/category/services/">${t.allServices} ${icon('arrow')}</a>
          </div>
        </li>
        ${nav.filter((n) => !n.mega).map((n) => `<li><a class="mnav__link" href="${n.href}" ${isActive(n, current) ? 'aria-current="page"' : ''}>${labels[n.href]}</a></li>`)}
        <li><a class="mnav__link" href="/category/news/">${t.news}</a></li>
      </ul>
      <div class="mnav__contacts">
        ${site.phones.map((p) => h`<div class="mnav__phone"><a href="tel:${p.tel}"><small>${p.label}</small>${p.display}</a><a class="icon-btn icon-btn--line" href="${p.messenger.url}" aria-label="${p.messenger.name}">${icon(p.messenger.name.toLowerCase())}</a></div>`)}
        <p class="mnav__meta">${icon('clock')} ${t.wd}<br>${t.we}</p>
        <a class="btn btn--primary btn--block" href="#zapys" data-close-menu data-scroll-form>${t.bookLong}</a>
        <nav class="lang lang--mnav" aria-label="${t.langNav}"><a href="/" ${lang === 'uk' ? 'aria-current="true"' : ''}>Українська</a><a href="/en/" ${lang === 'en' ? 'aria-current="true"' : ''}>English</a></nav>
      </div>
    </nav>
  </div>`;
}

function footer(lang) {
  const t = T[lang] || T.uk;
  return h`
  <footer class="footer">
    <div class="container">
      <div class="footer__grid">
        <div class="footer__brand">
          ${logo('logo--light')}
          <p class="footer__tagline">${esc(site.tagline)}.</p>
          <a class="footer__social" href="${site.facebook}" target="_blank" rel="noopener">${icon('facebook')} Facebook</a>
        </div>
        <nav class="footer__col" aria-label="Послуги">
          <p class="footer__title">Послуги</p>
          <ul>${services.map((s) => `<li><a href="${url(s.slug)}">${esc(s.navTitle || s.title)}</a></li>`)}</ul>
        </nav>
        <nav class="footer__col" aria-label="Розділи сайту">
          <p class="footer__title">Сайт</p>
          <ul>
            <li><a href="/">Головна</a></li>
            <li><a href="/pro-advokata/">Про адвоката</a></li>
            <li><a href="/category/services/">Усі послуги</a></li>
            <li><a href="/vartist-poslug-advokata-lviv/">Вартість послуг</a></li>
            <li><a href="/category/articles/">Статті</a></li>
            <li><a href="/category/news/">Новини</a></li>
            <li><a href="/contacts/">Контакти</a></li>
            <li><a href="/en/" lang="en">English</a></li>
          </ul>
        </nav>
        <div class="footer__col footer__contacts">
          <p class="footer__title">Контакти</p>
          <address>
            <a class="footer__line" href="${site.address.mapUrl}" target="_blank" rel="noopener">${icon('pin')}<span>${esc(site.address.full)}</span></a>
            ${site.phones.map((p) => `<a class="footer__line" href="tel:${p.tel}">${icon('phone')}<span><small>${p.label}</small> ${p.display}</span></a>`).join('')}
            <a class="footer__line" href="mailto:${site.email}">${icon('mail')}<span>${site.email}</span></a>
            <p class="footer__line">${icon('clock')}<span>${site.hours.weekdays}<br>${site.hours.weekend}</span></p>
          </address>
        </div>
      </div>
      <div class="footer__bottom">
        <p>© ${new Date().getFullYear()} ${esc(site.name)}. Львів.</p>
        <a href="#top" class="footer__top">Нагору ${icon('arrow', 'i-up')}</a>
      </div>
    </div>
  </footer>
  <div class="actionbar" aria-label="${t.quick}">
    <a href="tel:${site.phones[0].tel}">${icon('phone')}<span>${t.call}</span></a>
    <a href="${site.phones[1].messenger.url}">${icon('viber')}<span>Viber</span></a>
    <a href="#zapys" class="actionbar__cta" data-scroll-form>${icon('calendar')}<span>${t.book}</span></a>
  </div>`;
}

export function consultSection({ title = 'Попередній запис на консультацію', text, service = '' } = {}) {
  return h`
  <section class="consult" id="zapys" aria-labelledby="consult-title">
    <div class="consult__bg">${img('desk', { alt: '', sizes: '100vw' })}</div>
    <div class="container consult__grid">
      <div class="consult__intro" data-reveal>
        <p class="eyebrow eyebrow--light">Звертайтеся за професійною консультацією</p>
        <h2 class="consult__title" id="consult-title">${title}</h2>
        <p class="consult__text">${text || 'Залиште заявку — я зв’яжуся з вами, щоб уточнити питання й узгодити час. Онлайн-консультацію можна отримати, вказавши свою електронну пошту.'}</p>
        <ul class="consult__contacts">
          ${site.phones.map((p) => h`<li><a class="consult__phone" href="tel:${p.tel}"><small>${p.label}</small>${p.display}</a><a class="icon-btn icon-btn--glass" href="${p.messenger.url}" aria-label="Написати у ${p.messenger.name}" ${p.messenger.name === 'WhatsApp' ? 'target="_blank" rel="noopener"' : ''}>${icon(p.messenger.name.toLowerCase())}</a></li>`)}
        </ul>
        <p class="consult__note">${icon('clock')} <span>Адвокат часто перебуває в судових засіданнях, державних органах та на переговорах, тому зустріч в офісі варто попередньо узгодити телефоном. Так ви збережете свій час.</span></p>
      </div>
      <div class="consult__formwrap" data-reveal>
        ${form({ service })}
      </div>
    </div>
  </section>`;
}

export function form({ service = '', idp = 'f' } = {}) {
  return h`
  <form class="form" action="${site.formEndpoint}" method="post" novalidate data-form>
    <p class="form__title">Заявка на консультацію</p>
    <input type="hidden" name="service" value="${esc(service)}">
    <div class="form__hp" aria-hidden="true"><label>Не заповнюйте це поле <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
    <div class="field">
      <label for="${idp}-name">Ваше ім’я <span aria-hidden="true">*</span></label>
      <input id="${idp}-name" name="name" type="text" autocomplete="name" required minlength="2" maxlength="80" aria-describedby="${idp}-name-err">
      <p class="field__err" id="${idp}-name-err" data-err></p>
    </div>
    <div class="field">
      <label for="${idp}-phone">Телефон <span aria-hidden="true">*</span></label>
      <input id="${idp}-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="+380" maxlength="20" aria-describedby="${idp}-phone-err">
      <p class="field__err" id="${idp}-phone-err" data-err></p>
    </div>
    <div class="field">
      <label for="${idp}-email">Email <span class="field__opt">— для онлайн-консультації</span></label>
      <input id="${idp}-email" name="email" type="email" autocomplete="email" maxlength="120" aria-describedby="${idp}-email-err">
      <p class="field__err" id="${idp}-email-err" data-err></p>
    </div>
    <div class="field">
      <label for="${idp}-msg">Опишіть, що вас цікавить, та бажаний час консультації</label>
      <textarea id="${idp}-msg" name="message" rows="4" maxlength="2000"></textarea>
    </div>
    <button class="btn btn--primary btn--block btn--lg" type="submit"><span>Отримати відповідь</span>${icon('arrow')}</button>
    <p class="form__fine">${icon('shield')} Конфіденційність — один із принципів моєї роботи.</p>
    <div class="form__status" role="status" aria-live="polite" data-status></div>
  </form>`;
}

export function breadcrumbs(items) {
  return h`<nav class="crumbs" aria-label="Навігаційний ланцюжок"><ol>
    <li><a href="/">Головна</a></li>
    ${items.map((it, i) => i === items.length - 1 ? `<li><span aria-current="page">${esc(it.label)}</span></li>` : `<li><a href="${it.href}">${esc(it.label)}</a></li>`)}
  </ol></nav>`;
}

export function breadcrumbLd(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ label: 'Головна', href: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem', position: i + 1, name: it.label, item: site.url + (it.href || ''),
    })),
  };
}

export const orgLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  '@id': site.url + '/#org',
  name: site.name,
  url: site.url + '/',
  image: site.url + '/assets/img/oksana-turkas-988.webp',
  description: site.defaultDescription,
  telephone: site.phones.map((p) => p.tel),
  email: site.email,
  priceRange: 'За домовленістю',
  areaServed: [{ '@type': 'City', name: 'Львів' }, { '@type': 'Country', name: 'Україна' }],
  address: { '@type': 'PostalAddress', streetAddress: site.address.street, addressLocality: 'Львів', postalCode: site.address.postal, addressCountry: 'UA' },
  geo: { '@type': 'GeoCoordinates', latitude: site.address.geo.lat, longitude: site.address.geo.lng },
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '19:00' }],
  founder: { '@type': 'Person', name: 'Оксана Туркас', jobTitle: 'Адвокат' },
  sameAs: [site.facebook],
});

export function layout({ title, description, path = '/', current = '', body, ld = [], lang = 'uk', canonical, ogImage = '/assets/img/oksana-turkas-988.webp', noindex = false, bodyClass = '', alternates }) {
  const full = title.includes('Туркас') ? title : `${title} — Адвокат Оксана Туркас`;
  const canon = site.url + (canonical || path);
  const html = h`<!DOCTYPE html>
<html lang="${lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(full)}</title>
<meta name="description" content="${esc(description || site.defaultDescription)}">
<link rel="canonical" href="${canon}">
${noindex ? '<meta name="robots" content="noindex, follow">' : ''}
${alternates ? alternates.map((a) => `<link rel="alternate" hreflang="${a.lang}" href="${site.url}${a.href}">`) : ''}
<meta property="og:type" content="website">
<meta property="og:locale" content="${lang === 'en' ? 'en_US' : 'uk_UA'}">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(full)}">
<meta property="og:description" content="${esc(description || site.defaultDescription)}">
<meta property="og:url" content="${canon}">
<meta property="og:image" content="${site.url}${ogImage}">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#1D1B1D">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="preload" href="/assets/fonts/open-sans-cyrillic-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/source-serif-4-cyrillic-opsz-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/css/main.css?v=__V__">
<script>document.documentElement.classList.replace('no-js','js')</script>
<script src="/assets/js/main.js?v=__V__" defer></script>
${[orgLd(), ...ld].map((o) => `<script type="application/ld+json">${JSON.stringify(o)}</script>`)}
</head>
<body class="${bodyClass}" id="top">
${iconSprite()}
<a class="skip" href="#main">${lang === 'en' ? 'Skip to content' : 'Перейти до змісту'}</a>
${header(current, lang)}
<main id="main">
${body}
</main>
${footer(lang)}
</body>
</html>`;
  // На сторінках без форми заявки посилання «Записатися» ведуть на форму в контактах
  return /\sid="zapys"/.test(body) ? html : html.replace(/href="#zapys"/g, 'href="/contacts/#zapys"');
}
