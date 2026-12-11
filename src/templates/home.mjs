import { site, principles, advantages } from '../data/site.mjs';
import { services, serviceBySlug } from '../data/services.mjs';
import { h, esc, icon, url, img } from './lib.mjs';
import { layout, consultSection, servicesByGroup } from './layout.mjs';
import { sectionHead, postCard, serviceRow } from './components.mjs';

const groupIcons = { personal: 'users', military: 'shield', business: 'briefcase', international: 'globe' };

export function homePage({ posts }) {
  const military = serviceBySlug['vijskovyj-advokat'];
  const latest = posts.filter((p) => p.category === 'articles' && !p.duplicate).sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 3);

  const body = h`
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero__texture" aria-hidden="true"></div>
    <div class="container hero__grid">
      <div class="hero__content">
        <h1 class="hero__title" id="hero-title">
          <span class="hero__kicker">Адвокат у Львові — Оксана Туркас</span>
          Досвід і знання адвоката&nbsp;— <em>успіх та&nbsp;добробут</em> клієнта
        </h1>
        <p class="hero__lead">Юридичний захист ваших прав і правова підтримка ваших проєктів. Широкий спектр послуг для людей і бізнесу — у Львові, по всій Україні та для іноземних громадян.</p>
        <div class="hero__actions">
          <a class="btn btn--primary btn--lg" href="#zapys" data-scroll-form>Записатися на консультацію ${icon('arrow')}</a>
          <a class="btn btn--ghost-light btn--lg" href="tel:${site.phones[0].tel}">${icon('phone')} ${site.phones[0].display}</a>
        </div>
        <p class="hero__note">${icon('check')} Онлайн-консультація — безоплатно, за заявкою з вашим email</p>
      </div>
      <figure class="hero__portrait">
        <div class="hero__frame">
          ${img('oksana-turkas-portrait', { alt: 'Адвокат Оксана Туркас у своєму офісі у Львові', sizes: '(min-width: 1024px) 440px, (min-width: 640px) 60vw, 90vw', eager: true })}
        </div>
        <figcaption class="hero__caption">
          <span><span class="hero__caption-name">Оксана Туркас</span><span class="hero__caption-role">Адвокат · Львів, вул. Окружна 57А</span></span>
          <span class="hero__badge" aria-hidden="true">${icon('scale')}</span>
        </figcaption>
      </figure>
    </div>
    <div class="container">
      <ul class="hero__bar">
        ${advantages.map((a) => h`<li>${icon(a.icon)}<div><strong>${a.title}</strong><span>${a.short}</span></div></li>`)}
      </ul>
    </div>
  </section>

  <section class="section audience" aria-labelledby="aud-title">
    <div class="container">
      ${sectionHead({ eyebrow: 'Широкий спектр правових послуг', title: 'З яким питанням ви звертаєтесь?', id: 'aud-title', lead: 'Оберіть свою ситуацію — і перейдіть одразу до потрібної послуги.' })}
      <div class="tabs" data-tabs data-reveal>
        <div class="tabs__list" role="tablist" aria-label="Категорії клієнтів">
          ${servicesByGroup().map((g, i) => h`<button class="tabs__tab" role="tab" type="button" id="tab-${g.id}" aria-controls="panel-${g.id}" aria-selected="${i === 0}" ${i ? 'tabindex="-1"' : ''}>${icon(groupIcons[g.id])}<span>${g.short}</span></button>`)}
        </div>
        ${servicesByGroup().map((g, i) => h`
          <div class="tabs__panel" role="tabpanel" id="panel-${g.id}" aria-labelledby="tab-${g.id}" ${i ? 'hidden' : ''} tabindex="0">
            <div class="tabs__intro">
              <p class="tabs__count">${String(g.items.length).padStart(2, '0')}<span>${g.items.length === 1 ? 'напрям' : g.items.length < 5 ? 'напрями' : 'напрямів'}</span></p>
              <h3 class="tabs__title">${g.title}</h3>
              <p>${g.lead}</p>
              <a class="link-arrow" href="#zapys" data-scroll-form>Обговорити свою ситуацію ${icon('arrow')}</a>
            </div>
            <ul class="tabs__items">
              ${g.items.map((s) => h`<li><a href="${url(s.slug)}"><span class="tabs__item-title">${esc(s.title)}</span><span class="tabs__item-text">${esc(s.short)}</span>${icon('arrowUpRight')}</a></li>`)}
            </ul>
          </div>`)}
      </div>
    </div>
  </section>

  <section class="feature" aria-labelledby="mil-title">
    <div class="feature__media" aria-hidden="true">${img('military', { alt: '', sizes: '(min-width: 1024px) 50vw, 100vw' })}</div>
    <div class="container feature__grid">
      <div class="feature__content" data-reveal>
        <p class="eyebrow eyebrow--light">Напрям у фокусі</p>
        <h2 class="feature__title" id="mil-title">Військовий адвокат</h2>
        <p class="feature__lead">${military.lead}</p>
        <div class="feature__actions">
          <a class="btn btn--primary" href="${url(military.slug)}">Усі напрями допомоги ${icon('arrow')}</a>
          <a class="btn btn--ghost-light" href="/category/articles/?topic=military">Статті для військових</a>
        </div>
      </div>
      <ol class="feature__list" data-reveal>
        ${military.sections[0].groups.map((g, i) => h`<li><a href="${url(military.slug)}#mg-${i + 1}"><span class="feature__icon">${icon(g.icon)}</span><span class="feature__item-title">${g.title}</span>${icon('arrow')}</a></li>`)}
      </ol>
    </div>
  </section>

  <section class="section services-index" aria-labelledby="svc-title">
    <div class="container">
      ${sectionHead({ eyebrow: 'Послуги', title: 'Усі напрями практики', id: 'svc-title', action: `<a class="link-arrow" href="/category/services/">Перелік послуг ${icon('arrow')}</a>` })}
      <div class="sindex" data-sindex>
        <ol class="sindex__list">${services.map((s, i) => serviceRow(s, i))}</ol>
        <div class="sindex__preview" aria-hidden="true">
          ${services.map((s) => `<div class="sindex__img" data-img="${s.image}">${img(s.image, { alt: '', sizes: '420px' })}</div>`)}
        </div>
      </div>
    </div>
  </section>

  <section class="section about" aria-labelledby="about-title">
    <div class="container about__grid">
      <figure class="about__media" data-reveal>
        ${img('oksana-turkas', { alt: 'Оксана Туркас за робочим столом в офісі', sizes: '(min-width: 1024px) 600px, 100vw' })}
        <figcaption class="about__chip">${icon('pin')} Офіс у Львові · вул. Окружна 57А</figcaption>
      </figure>
      <div class="about__content" data-reveal>
        <p class="eyebrow">Про адвоката</p>
        <h2 class="about__title" id="about-title">Ваш адвокат у Львові — Оксана Туркас</h2>
        <p class="about__lead">Практично щодня людина стикається з труднощами, для вирішення яких потрібна порада фахового юриста: того, хто добре орієнтується в чинному законодавстві, всебічно й об’єктивно оцінить ситуацію, обґрунтовано спрогнозує наслідки — і головне, знайде шляхи вирішення.</p>
        <p class="about__sub">У вирішенні ваших питань адвокат Оксана Туркас:</p>
        <ul class="checks">
          <li>${icon('check')} здійснить глибокий аналіз законодавства щодо вашого питання;</li>
          <li>${icon('check')} комплексно та всебічно дослідить проблему;</li>
          <li>${icon('check')} допоможе знайти можливі шляхи вирішення;</li>
          <li>${icon('check')} представлятиме ваші інтереси.</li>
        </ul>
        <a class="link-arrow" href="/pro-advokata/">Більше про підхід до роботи ${icon('arrow')}</a>
      </div>
    </div>
  </section>

  <section class="section principles" aria-labelledby="pr-title">
    <div class="container principles__grid">
      <div class="principles__head" data-reveal>
        <p class="eyebrow">Чому варто обрати</p>
        <h2 class="principles__title" id="pr-title">Десять принципів, на яких тримається співпраця</h2>
        <p class="principles__lead">Обираючи адвоката, враховуйте його кваліфікацію, професіоналізм, досвід роботи та відповідальність. Помилка у виборі способу і стратегії захисту може затягнути вирішення питання, спричинити зайві витрати або навіть позбавити можливості захисту.</p>
      </div>
      <ol class="principles__list" data-reveal>
        ${principles.map((p, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${p}</li>`)}
      </ol>
    </div>
  </section>

  <section class="section process" aria-labelledby="proc-title">
    <div class="container">
      ${sectionHead({ eyebrow: 'Як розпочати', title: 'Від першого дзвінка до результату', id: 'proc-title', lead: 'Прозорий порядок роботи: ви заздалегідь знаєте, що відбуватиметься і скільки це коштуватиме.' })}
      <ol class="steps" data-reveal>
        <li class="step">
          <span class="step__num">01</span>
          <h3 class="step__title">Зателефонуйте або залиште заявку</h3>
          <p>Зустріч в офісі потрібно попередньо узгодити: адвокат буває в судових засіданнях, державних органах, на переговорах. Так ми збережемо ваш час.</p>
        </li>
        <li class="step">
          <span class="step__num">02</span>
          <h3 class="step__title">Консультація та документи</h3>
          <p>Візьміть із собою матеріали справи: листування з держорганами, рішення суду, правовстановлюючі документи, довідки, листи — це зробить консультацію ґрунтовною.</p>
        </li>
        <li class="step">
          <span class="step__num">03</span>
          <h3 class="step__title">Оцінка перспектив і вартості</h3>
          <p>Після ознайомлення з матеріалами, аналізу обставин, нормативної бази та судової практики визначається стратегія і попередня вартість ведення справи.</p>
        </li>
        <li class="step">
          <span class="step__num">04</span>
          <h3 class="step__title">Угода та робота над справою</h3>
          <p>Умови фіксуються в угоді про надання правової допомоги. Ваша справа постійно перебуває на контролі адвоката.</p>
        </li>
      </ol>
    </div>
  </section>

  <section class="section pricing-teaser" aria-labelledby="price-title">
    <div class="container pt__grid">
      <div class="pt__content" data-reveal>
        <p class="eyebrow">Вартість послуг</p>
        <h2 class="pt__title" id="price-title">Ціна&nbsp;— за&nbsp;домовленістю. Чесно й&nbsp;індивідуально</h2>
        <p>Вартість послуг адвоката залежить від складності задачі, обсягу роботи, термінів виконання доручення та можливостей клієнта. Тому для кожного клієнта вона встановлюється індивідуально, а для постійних клієнтів діє вигідна цінова політика.</p>
        <p>Для бізнесу — можливість суттєво зменшити витрати завдяки пакетам <a href="/yurydychnyj-suprovid-biznesu-lviv/">юридичного аутсорсингу</a>.</p>
        <a class="btn btn--dark" href="/vartist-poslug-advokata-lviv/">Як формується вартість ${icon('arrow')}</a>
      </div>
      <div class="pt__card" data-reveal>
        <p class="pt__card-title">Що впливає на ціну</p>
        <ol class="pt__factors">
          <li>Складність справи</li>
          <li>Необхідні затрати часу</li>
          <li>Терміновість питання для клієнта</li>
          <li>Фінансовий стан клієнта</li>
          <li>Тривалість співпраці адвоката з клієнтом</li>
        </ol>
      </div>
    </div>
  </section>

  <section class="section section--paper latest" aria-labelledby="art-title">
    <div class="container">
      ${sectionHead({ eyebrow: 'Корисне', title: 'Нові статті', id: 'art-title', action: `<a class="link-arrow" href="/category/articles/">Усі статті ${icon('arrow')}</a>` })}
      <div class="pgrid pgrid--3" data-reveal>${latest.map((p) => postCard(p))}</div>
    </div>
  </section>

  ${consultSection()}`;

  return layout({
    title: 'Адвокат у Львові — Оксана Туркас. Чесний, кваліфікований, з досвідом',
    description: 'Адвокат у Львові Оксана Туркас: сімейні, цивільні, господарські та кримінальні справи, військовий адвокат, ЄСПЛ, договори, юридичний супровід бізнесу. Вартість — за домовленістю.',
    path: '/',
    current: 'home',
    body,
    bodyClass: 'page-home',
    alternates: [{ lang: 'uk', href: '/' }, { lang: 'en', href: '/en/' }],
  });
}
