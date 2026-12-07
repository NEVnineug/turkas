import { h, esc, icon, url, img, formatDate, readingTime, excerpt } from './lib.mjs';
import { topics, newsImages } from '../data/site.mjs';

export const topicTitle = (id) => (topics.find((t) => t.id === id) || {}).title || '';

export const sectionHead = ({ eyebrow, title, lead, id, light = false, align = '', action = '' }) => h`
  <header class="shead ${align ? 'shead--' + align : ''}" data-reveal>
    ${eyebrow ? `<p class="eyebrow ${light ? 'eyebrow--light' : ''}">${eyebrow}</p>` : ''}
    <div class="shead__row">
      <h2 class="shead__title" ${id ? `id="${id}"` : ''}>${title}</h2>
      ${action}
    </div>
    ${lead ? `<p class="shead__lead">${lead}</p>` : ''}
  </header>`;

export function postCard(p, { compact = false } = {}) {
  const image = p.category === 'news' && newsImages[p.slug];
  return h`
  <article class="pcard ${image ? 'pcard--img' : ''} ${compact ? 'pcard--compact' : ''}" data-topic="${p.topic || ''}">
    ${image ? `<div class="pcard__media">${img(image, { alt: '', sizes: '(min-width: 1024px) 400px, 100vw' })}</div>` : ''}
    <div class="pcard__body">
      <p class="pcard__meta">
        ${p.category === 'news' ? '<span class="tag">Новина</span>' : p.topic ? `<span class="tag">${topicTitle(p.topic)}</span>` : ''}
        ${p.date ? `<time datetime="${p.date}">${formatDate(p.date)}</time>` : ''}
      </p>
      <h3 class="pcard__title"><a href="${url(p.slug)}">${esc(p.title)}</a></h3>
      ${compact ? '' : `<p class="pcard__excerpt">${esc(excerpt(p.html, 150))}</p>`}
      <p class="pcard__foot"><span>${readingTime(p.html)} хв читання</span>${icon('arrowUpRight')}</p>
    </div>
  </article>`;
}

export function serviceRow(s, i) {
  return h`
  <li class="srow" data-reveal>
    <a class="srow__link" href="${url(s.slug)}" data-preview="${s.image}">
      <span class="srow__num">${String(i + 1).padStart(2, '0')}</span>
      <span class="srow__title">${esc(s.title)}</span>
      <span class="srow__text">${esc(s.short)}</span>
      <span class="srow__arrow">${icon('arrow')}</span>
    </a>
  </li>`;
}

export function ctaInline({ title = 'Потрібна допомога адвоката?', text = 'Опишіть свою ситуацію — і отримайте відповідь щодо перспектив та можливих шляхів вирішення.', service = '' } = {}) {
  return h`
  <aside class="cta-inline" data-reveal>
    <div>
      <p class="cta-inline__title">${title}</p>
      <p class="cta-inline__text">${text}</p>
    </div>
    <div class="cta-inline__actions">
      <a class="btn btn--primary" href="#zapys" data-scroll-form ${service ? `data-service="${esc(service)}"` : ''}>Записатися на консультацію</a>
      <a class="btn btn--ghost-light" href="tel:+380958229330">${icon('phone')} (095) 822-93-30</a>
    </div>
  </aside>`;
}

export function asideCard({ service = '' } = {}) {
  return h`
  <div class="acard">
    <p class="acard__eyebrow">Консультація адвоката</p>
    <p class="acard__title">Обговоримо вашу ситуацію</p>
    <p class="acard__text">Зателефонуйте або залиште заявку — визначимо перспективи справи та наступні кроки.</p>
    <a class="btn btn--primary btn--block" href="#zapys" data-scroll-form ${service ? `data-service="${esc(service)}"` : ''}>Записатися</a>
    <ul class="acard__list">
      <li><a href="tel:+380958229330">${icon('phone')} (095) 822-93-30</a></li>
      <li><a href="tel:+380983873862">${icon('phone')} (098) 387-38-62</a></li>
      <li><a href="viber://chat?number=%2B380983873862">${icon('viber')} Написати у Viber</a></li>
    </ul>
    <p class="acard__hours">${icon('clock')}<span>Пн–Пт 09:00–19:00<br><span>Сб–Нд — за домовленістю</span></span></p>
  </div>`;
}
