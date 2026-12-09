import { site, topics, principles, advantages } from '../data/site.mjs';
import { services, servicesOverview } from '../data/services.mjs';
import { h, esc, icon, url, img, formatDate, readingTime, excerpt, imgManifest } from './lib.mjs';

const largestImg = (name) => imgManifest[name][imgManifest[name].length - 1].src;
import { layout, consultSection, breadcrumbs, breadcrumbLd, servicesByGroup, form } from './layout.mjs';
import { sectionHead, postCard, ctaInline, asideCard, topicTitle } from './components.mjs';

const pageHero = ({ crumbs, eyebrow, title, lead, extra = '', cls = '' }) => h`
  <section class="phero ${cls}">
    <div class="phero__texture" aria-hidden="true"></div>
    <div class="container">
      ${breadcrumbs(crumbs)}
      ${eyebrow ? `<p class="eyebrow eyebrow--light">${eyebrow}</p>` : ''}
      <h1 class="phero__title">${title}</h1>
      ${lead ? `<p class="phero__lead">${lead}</p>` : ''}
      ${extra}
    </div>
  </section>`;

/* ---------- Послуги: хаб ---------- */
export function servicesPage() {
  const crumbs = [{ label: 'Послуги', href: '/category/services/' }];
  const body = h`
  ${pageHero({ crumbs, eyebrow: 'Юридичні послуги адвоката у Львові', title: 'Послуги', lead: 'Адвокат Оксана Туркас надає широкий спектр правових послуг, забезпечуючи юридичну підтримку ваших справ та проєктів. Оберіть напрям — або опишіть ситуацію, і я підкажу, з чого почати.',
    extra: h`<nav class="phero__jump" aria-label="Групи послуг">${servicesByGroup().map((g) => `<a href="#${g.id}">${g.title}</a>`)}</nav>` })}
  <section class="section">
    <div class="container">
      ${servicesByGroup().map((g) => h`
        <div class="sgroup" id="${g.id}">
          <header class="sgroup__head" data-reveal>
            <h2 class="sgroup__title">${g.title}</h2>
            <p class="sgroup__lead">${g.lead}</p>
          </header>
          <div class="scards">
            ${g.items.map((s) => h`
              <a class="scard" href="${url(s.slug)}" data-reveal>
                <div class="scard__media">${img(s.image, { alt: '', sizes: '(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw' })}</div>
                <div class="scard__body">
                  <h3 class="scard__title">${esc(s.title)}</h3>
                  <p class="scard__text">${esc(s.short)}</p>
                  <span class="link-arrow">Детальніше ${icon('arrow')}</span>
                </div>
              </a>`)}
          </div>
        </div>`)}
    </div>
  </section>
  <section class="section section--paper">
    <div class="container overview">
      <div class="overview__head" data-reveal>
        <p class="eyebrow">Перелік адвокатських послуг</p>
        <h2 class="overview__title">Що ще входить у практику</h2>
        <p>Адвокати намагаються йти в ногу з потребами клієнтів. Економічні, політичні та законодавчі зміни в житті країни породжують нові спори: у період кризи — щодо стягнення заборгованості за кредитами, звернення стягнення на майно боржника, банкрутства; у 90-ті — щодо приватизації державного майна та житла, права на земельну частку (пай). Водночас завжди актуальні справи, що виникають із житлових, трудових, земельних і сімейних правовідносин, спадкові справи.</p>
      </div>
      <dl class="overview__list" data-reveal>
        ${servicesOverview.map((o) => `<div><dt>${o.title}</dt>${o.text ? `<dd>${o.text}</dd>` : ''}</div>`)}
      </dl>
      <p class="overview__foot" data-reveal>Наведений перелік не є вичерпним. Справа кожного клієнта унікальна, тому в кожному випадку адвокат Оксана Туркас шукає той алгоритм і ту сукупність послуг, які будуть найдієвішими та економічно вигідними саме для вас.</p>
    </div>
  </section>
  ${consultSection({ text: 'Не впевнені, до якої категорії належить ваше питання? Опишіть ситуацію у заявці — я зв’яжуся з вами та підкажу, з чого почати.' })}`;
  return layout({
    title: 'Юридичні послуги адвоката у Львові', path: '/category/services/', current: 'category/services', body,
    description: 'Юридичні послуги адвоката у Львові Оксани Туркас: військовий адвокат, сімейні, цивільні, господарські, кримінальні справи, адмінправопорушення, договори, аутсорсинг, ЄСПЛ, спадщина для іноземців.',
    ld: [breadcrumbLd(crumbs)],
  });
}

/* ---------- Сторінка послуги ---------- */
function renderSection(sec, s, posts) {
  const title = sec.title ? `<h2 class="block__title">${sec.title}</h2>` : '';
  switch (sec.type) {
    case 'list':
      return h`<section class="block" data-reveal>${title}<ul class="blist ${sec.columns ? 'blist--cols' : ''}">${sec.items.map((i) => `<li>${icon('check')}<span>${i}</span></li>`)}</ul></section>`;
    case 'steps':
      return h`<section class="block" data-reveal>${title}<ol class="olist">${sec.items.map((i) => `<li><span>${i}</span></li>`)}</ol></section>`;
    case 'text':
      return h`<section class="block prose" data-reveal>${title}${sec.paragraphs.map((p) => `<p>${p}</p>`)}</section>`;
    case 'note':
      return h`<aside class="note" data-reveal>${sec.title ? `<p class="note__title">${sec.title}</p>` : ''}<p>${sec.text}</p></aside>`;
    case 'formats':
      return h`<section class="block" data-reveal>${title}<div class="tiles tiles--3">${sec.items.map((t, i) => `<div class="tile"><span class="tile__num">${String(i + 1).padStart(2, '0')}</span><h3 class="tile__title">${t.title}</h3><p>${t.text}</p></div>`)}</div></section>`;
    case 'benefits':
    case 'facts':
      return h`<section class="block" data-reveal>${title}<div class="tiles ${sec.items.length === 4 ? 'tiles--2' : 'tiles--3'}">${sec.items.map((t) => `<div class="tile"><h3 class="tile__title">${t.title}</h3><p>${t.text}</p></div>`)}</div></section>`;
    case 'groups':
      return h`<section class="block" data-reveal>${title}
        <div class="mgroups">${sec.groups.map((g, gi) => h`
          <div class="mgroup" id="mg-${gi + 1}">
            <h3 class="mgroup__title"><span class="mgroup__icon">${icon(g.icon)}</span>${g.title}</h3>
            <ul>${g.items.map((it) => it.href ? `<li><a href="${url(it.href)}">${it.text}${icon('arrowUpRight')}</a></li>` : `<li><span>${it.text}</span></li>`)}</ul>
          </div>`)}
        </div>
        <p class="mgroups__legend">${icon('arrowUpRight')} — детальна стаття на тему</p>
      </section>`;
    default:
      return '';
  }
}

export function servicePage(s, posts) {
  const crumbs = [{ label: 'Послуги', href: '/category/services/' }, { label: s.navTitle || s.title, href: url(s.slug) }];
  const group = servicesByGroup().find((g) => g.id === s.group);
  const related = posts.filter((p) => p.topic === s.topic && !p.duplicate).sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 3);
  const siblings = services.filter((x) => x.slug !== s.slug);
  const body = h`
  <section class="shero">
    <div class="shero__texture" aria-hidden="true"></div>
    <div class="container shero__grid">
      <div class="shero__content">
        ${breadcrumbs(crumbs)}
        <p class="eyebrow eyebrow--light">${group.title}</p>
        <h1 class="shero__title">${esc(s.title)}</h1>
        <p class="shero__lead">${s.lead}</p>
        <div class="shero__actions">
          <a class="btn btn--primary btn--lg" href="#zapys" data-scroll-form data-service="${esc(s.title)}">Записатися на консультацію</a>
          <a class="btn btn--ghost-light btn--lg" href="tel:${site.phones[0].tel}">${icon('phone')} ${site.phones[0].display}</a>
        </div>
      </div>
      <div class="shero__media">${img(s.image, { alt: s.imageAlt, sizes: '(min-width: 1024px) 520px, 100vw', eager: true })}</div>
    </div>
  </section>
  <div class="section section--tight">
    <div class="container with-aside">
      <article class="with-aside__main">
        ${s.sections.map((sec) => renderSection(sec, s, posts))}
        ${ctaInline({ service: s.title })}
      </article>
      <aside class="with-aside__side">
        <div class="sticky">
          ${asideCard({ service: s.title })}
          <nav class="side-nav" aria-label="Інші послуги">
            <p class="side-nav__title">Інші послуги</p>
            <ul>${siblings.map((x) => `<li><a href="${url(x.slug)}">${esc(x.navTitle || x.title)}</a></li>`)}</ul>
          </nav>
        </div>
      </aside>
    </div>
  </div>
  ${related.length ? h`
  <section class="section section--paper">
    <div class="container">
      ${sectionHead({ eyebrow: 'Читайте також', title: 'Статті на тему', action: `<a class="link-arrow" href="/category/articles/?topic=${s.topic}">Усі статті розділу «${topicTitle(s.topic)}» ${icon('arrow')}</a>` })}
      <div class="pgrid pgrid--3" data-reveal>${related.map((p) => postCard(p))}</div>
    </div>
  </section>` : ''}
  ${consultSection({ service: s.title })}`;
  return layout({
    title: s.metaTitle, description: s.metaDescription, path: url(s.slug), current: s.slug, body,
    ogImage: `/assets/img/${largestImg(s.image)}`,
    ld: [breadcrumbLd(crumbs), {
      '@context': 'https://schema.org', '@type': 'Service', name: s.title, description: s.metaDescription,
      serviceType: s.title, areaServed: 'Україна', provider: { '@id': site.url + '/#org' }, url: site.url + url(s.slug),
    }],
  });
}


/* ---------- Про адвоката ---------- */
export function aboutPage() {
  const crumbs = [{ label: 'Про адвоката', href: '/pro-advokata/' }];
  const body = h`
  <section class="ahero">
    <div class="ahero__texture" aria-hidden="true"></div>
    <div class="container ahero__grid">
      <div class="ahero__content">
        ${breadcrumbs(crumbs)}
        <p class="eyebrow eyebrow--light">Про адвоката</p>
        <h1 class="ahero__title">Оксана Туркас</h1>
        <p class="ahero__role">Адвокат у Львові</p>
        <p class="ahero__lead">Юрист, що протягом тривалого часу працює у сфері юриспруденції, любить свою роботу, має здобутки в результаті своєї діяльності та відповідально ставиться до кожного клієнта.</p>
      </div>
      <figure class="ahero__media">${img('oksana-turkas-portrait', { alt: 'Адвокат Оксана Туркас', sizes: '(min-width: 1024px) 420px, 80vw', eager: true })}</figure>
    </div>
  </section>

  <section class="section">
    <div class="container narrow-grid">
      <div class="prose prose--lg" data-reveal>
        <h2>Роль адвоката сьогодні</h2>
        <p>Важко переоцінити роль адвоката у сьогоденні. Практично щодня людині доводиться стикатися з труднощами та проблемами, для вирішення яких потрібні порада і підтримка фахового юриста — того, хто добре орієнтується в чинному законодавстві, зможе всебічно та об’єктивно оцінити ситуацію, обґрунтовано спрогнозувати наслідки розвитку подій для клієнта, а головне — знайти шляхи вирішення поставленої задачі.</p>
        <p>У вирішенні ваших питань і складних ситуацій вам завжди радо допоможе адвокат у Львові Оксана Туркас, яка:</p>
        <ul class="checks">
          <li>${icon('check')} здійснить глибокий аналіз законодавства щодо вашого питання;</li>
          <li>${icon('check')} комплексно та всебічно дослідить проблему;</li>
          <li>${icon('check')} допоможе знайти можливі шляхи вирішення вашого питання;</li>
          <li>${icon('check')} зможе здійснити представництво ваших інтересів.</li>
        </ul>
        <h2>Як не помилитися з вибором адвоката</h2>
        <p>Кількість адвокатів в Україні щоразу збільшується. Пам’ятайте: помилившись у виборі способу і стратегії захисту своїх інтересів, ви ризикуєте затягнути вирішення питання в часі, понести зайві витрати або навіть втратити можливість захисту.</p>
        <p>Обираючи адвоката, варто враховувати його:</p>
        <ol class="criteria"><li>кваліфікацію</li><li>професіоналізм</li><li>досвід роботи</li><li>відповідальність</li></ol>
        <p>Якщо ви шукаєте послуги професійного адвоката у Львові та області і хочете знайти дійсно відповідального і чесного юриста — ви звернулися за адресою. За потреби адвокат Оксана Туркас здійснює представництво клієнтів і в інших регіонах України, а також надає послуги іноземцям, чиї інтереси та спірні питання потребують вирішення на території України.</p>
      </div>
      <aside class="narrow-grid__side" data-reveal>
        <blockquote class="pull">
          ${icon('quote')}
          <p>Кожен клієнт для мене дуже важливий та особливий, тому я завжди намагаюсь віднайти індивідуальний підхід у роботі з кожним.</p>
          <cite>Оксана Туркас</cite>
        </blockquote>
      </aside>
    </div>
  </section>

  <section class="section section--paper">
    <div class="container">
      ${sectionHead({ eyebrow: 'Переваги', title: 'Що ви отримуєте, обираючи співпрацю' })}
      <div class="adv" data-reveal>
        ${advantages.map((a, i) => h`<article class="adv__item"><span class="adv__icon">${icon(a.icon)}</span><span class="adv__num">${String(i + 1).padStart(2, '0')}</span><h3 class="adv__title">${a.title}</h3><p>${a.text}</p></article>`)}
      </div>
    </div>
  </section>

  <section class="section principles">
    <div class="container principles__grid">
      <div class="principles__head" data-reveal>
        <p class="eyebrow">Чому варто обрати адвоката Оксану Туркас</p>
        <h2 class="principles__title">Основні переваги</h2>
      </div>
      <ol class="principles__list" data-reveal>${principles.map((p, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${p}</li>`)}</ol>
    </div>
  </section>

  <section class="section section--ink">
    <div class="container mission">
      <div data-reveal>
        <p class="eyebrow eyebrow--light">Ідея цього сайту</p>
        <h2 class="mission__title">Оперативна юридична допомога — зрозуміло і без зайвих кроків</h2>
      </div>
      <div class="mission__text" data-reveal>
        <p>Обираючи адвоката, ви розраховуєте на кваліфіковані, якісні та оперативні послуги. Ми живемо в час динамічного розвитку як інформаційних технологій, так і суспільства загалом, тож адвокатські послуги мають бути професійними, якісними та максимально зрозумілими для людей, а вирішення важливих питань — швидким.</p>
        <p>Саме тому на сайті кожен клієнт може скористатися безоплатною онлайн-консультацією, заповнивши заявку та вказавши свою електронну пошту.</p>
        <p>Вартість послуг залежить від складності задачі, обсягу роботи, термінів виконання доручення та можливостей клієнта, тому встановлюється індивідуально; для постійних клієнтів пропонується вигідна цінова політика.</p>
        <a class="link-arrow link-arrow--light" href="/vartist-poslug-advokata-lviv/">Як формується вартість ${icon('arrow')}</a>
      </div>
    </div>
  </section>
  ${consultSection()}`;
  return layout({
    title: 'Про адвоката Оксану Туркас', path: '/pro-advokata/', current: 'pro-advokata', body,
    description: 'Адвокат у Львові Оксана Туркас: професіоналізм та відповідальність, чесність та індивідуальний підхід. Представництво у Львові, по всій Україні та для іноземних громадян.',
    ld: [breadcrumbLd(crumbs), { '@context': 'https://schema.org', '@type': 'Person', name: 'Оксана Туркас', jobTitle: 'Адвокат', worksFor: { '@id': site.url + '/#org' }, image: site.url + '/assets/img/oksana-turkas-portrait-652.webp', telephone: site.phones[0].tel, email: site.email, address: { '@type': 'PostalAddress', addressLocality: 'Львів', addressCountry: 'UA' } }],
  });
}

/* ---------- Вартість ---------- */
export function pricingPage(posts) {
  const crumbs = [{ label: 'Вартість послуг', href: '/vartist-poslug-advokata-lviv/' }];
  const body = h`
  ${pageHero({ crumbs, eyebrow: 'Вартість послуг адвоката у Львові', title: 'Вартість послуг', lead: 'Ціни на юридичні послуги узгоджуються та встановлюються за домовленістю між адвокатом і клієнтом і, як правило, фіксуються в угоді про надання правової допомоги.' })}
  <div class="section section--tight">
    <div class="container with-aside">
      <article class="with-aside__main">
        <section class="block" data-reveal>
          <h2 class="block__title">Що впливає на ціну</h2>
          <p class="block__lead">Питання вартості юридичних послуг важливе для кожного клієнта — поряд із професійністю адвоката та його практичним досвідом. Основні критерії, що впливають на формування ціни:</p>
          <ol class="factors">
            <li><span>01</span>Складність справи</li>
            <li><span>02</span>Необхідна затрата часу</li>
            <li><span>03</span>Терміновість питання для клієнта</li>
            <li><span>04</span>Фінансовий стан клієнта</li>
            <li><span>05</span>Тривалість співпраці адвоката з клієнтом</li>
          </ol>
        </section>
        <section class="block" data-reveal>
          <h2 class="block__title">Разова послуга чи ведення справи</h2>
          <div class="tiles tiles--2">
            <div class="tile"><h3 class="tile__title">Разові послуги</h3><p>Вартість просто визначити, коли послуга має разовий характер: наприклад, потрібна лише усна консультація або написання позовної заяви чи іншого процесуального документа.</p></div>
            <div class="tile"><h3 class="tile__title">Ведення справи «під результат»</h3><p>Коли потрібні позов до суду, інші правові документи, представництво інтересів, залучення експертів і фахівців, участь у переговорах — можливе лише попереднє встановлення ціни.</p></div>
          </div>
        </section>
        <section class="block" data-reveal>
          <h2 class="block__title">Як визначається попередня вартість</h2>
          <p class="block__lead">Попередню (орієнтовну) вартість ведення справи можна встановити після:</p>
          <ol class="olist">
            <li><span>ознайомлення з матеріалами справи клієнта;</span></li>
            <li><span>аналізу обставин справи;</span></li>
            <li><span>дослідження нормативно-правової бази;</span></li>
            <li><span>вивчення судової практики.</span></li>
          </ol>
        </section>
        <section class="block prose" data-reveal>
          <h2 class="block__title">Фіксована чи погодинна оплата</h2>
          <p>Закон України «Про адвокатуру та адвокатську діяльність» передбачає можливість як фіксованої, так і погодинної оплати винагороди адвоката. Той чи інший вид винагороди застосовується залежно від особливостей справи.</p>
          <p>Як правило, адвокати прив’язують вартість роботи до кількості затраченого часу, водночас практика показує, що клієнти більше зацікавлені оплачувати результат виконаної роботи. Кожен клієнт індивідуальний, тож і вартість юридичних послуг має бути оптимальною та належною саме для нього.</p>
        </section>
        <aside class="note note--accent" data-reveal>
          <p class="note__title">Для юридичних осіб</p>
          <p>Суттєво зменшити витрати на юридичні послуги можна, обравши один із пакетів юридичного обслуговування (аутсорсингу): ви не оплачуєте кожну дію адвоката окремо і не працевлаштовуєте штатного юриста.</p>
          <a class="link-arrow" href="/yurydychnyj-suprovid-biznesu-lviv/">Юридичний аутсорсинг ${icon('arrow')}</a>
        </aside>
        ${ctaInline({ title: 'Дізнайтеся вартість для вашої ситуації', text: 'Опишіть питання — і отримайте попередню оцінку після ознайомлення з матеріалами.' })}
      </article>
      <aside class="with-aside__side"><div class="sticky">${asideCard()}</div></aside>
    </div>
  </div>
  ${consultSection()}`;
  return layout({
    title: 'Вартість послуг адвоката у Львові', path: '/vartist-poslug-advokata-lviv/', current: 'vartist-poslug-advokata-lviv', body,
    description: 'Вартість послуг адвоката у Львові: ціни узгоджуються між адвокатом та клієнтом. Що впливає на ціну, фіксована та погодинна оплата, пакети для бізнесу. (095) 822-93-30.',
    ld: [breadcrumbLd(crumbs)],
  });
}

/* ---------- Статті ---------- */
export function articlesPage(posts) {
  const list = posts.filter((p) => p.category === 'articles' && !p.duplicate).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const crumbs = [{ label: 'Статті', href: '/category/articles/' }];
  const counts = Object.fromEntries(topics.map((t) => [t.id, list.filter((p) => p.topic === t.id).length]));
  const body = h`
  ${pageHero({ crumbs, eyebrow: 'Корисне', title: 'Статті', lead: 'Роз’яснення адвоката щодо прав військовослужбовців, сімейних і спадкових питань, майна, договорів та судового захисту.',
    extra: `<p class="phero__switch"><a href="/category/articles/" aria-current="page">Статті · ${list.length}</a><a href="/category/news/">Новини · ${posts.filter((p) => p.category === 'news').length}</a></p>` })}
  <section class="section section--tight">
    <div class="container">
      <div class="filters" role="group" aria-label="Фільтр за темою" data-filters>
        <button type="button" class="chip" aria-pressed="true" data-filter="">Усі <span>${list.length}</span></button>
        ${topics.map((t) => `<button type="button" class="chip" aria-pressed="false" data-filter="${t.id}">${t.title} <span>${counts[t.id]}</span></button>`)}
      </div>
      <p class="sr-only" role="status" aria-live="polite" data-filter-status></p>
      <div class="pgrid pgrid--3" data-filter-grid>${list.map((p) => postCard(p))}</div>
    </div>
  </section>
  ${consultSection()}`;
  return layout({
    title: 'Статті адвоката', path: '/category/articles/', current: 'category/articles', body,
    description: 'Статті адвоката Оксани Туркас: виплати та відстрочки для військових, аліменти й спадщина, договори та нерухомість, судовий збір, права іноземців в Україні.',
    ld: [breadcrumbLd(crumbs)],
  });
}

export function newsPage(posts) {
  const list = posts.filter((p) => p.category === 'news').sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  const crumbs = [{ label: 'Новини', href: '/category/news/' }];
  const body = h`
  ${pageHero({ crumbs, eyebrow: 'Корисне', title: 'Новини', lead: 'Зміни в законодавстві та судова практика, які варто знати.',
    extra: `<p class="phero__switch"><a href="/category/articles/">Статті · ${posts.filter((p) => p.category === 'articles' && !p.duplicate).length}</a><a href="/category/news/" aria-current="page">Новини · ${list.length}</a></p>` })}
  <section class="section section--tight">
    <div class="container">
      <div class="pgrid pgrid--3">${list.map((p) => postCard(p))}</div>
    </div>
  </section>
  ${consultSection()}`;
  return layout({
    title: 'Новини', path: '/category/news/', current: 'category/news', body,
    description: 'Юридичні новини від адвоката Оксани Туркас: зміни законодавства, рішення ЄСПЛ та судова практика.',
    ld: [breadcrumbLd(crumbs)],
  });
}

/* ---------- Стаття / новина ---------- */
export function postPage(p, posts, bySlug) {
  const isNews = p.category === 'news';
  const crumbs = [isNews ? { label: 'Новини', href: '/category/news/' } : { label: 'Статті', href: '/category/articles/' }, { label: p.title, href: url(p.slug) }];
  const related = (p.related || []).map((s) => bySlug[s]).filter((x) => x && !x.duplicate && x.slug !== p.slug);
  const sameTopic = posts.filter((x) => x.topic && x.topic === p.topic && x.slug !== p.slug && !x.duplicate && !related.includes(x));
  const more = [...sameTopic, ...related].slice(0, 3);
  const svc = services.find((s) => s.topic === p.topic && (p.topic !== 'military' || s.slug === 'vijskovyj-advokat'));
  const body = h`
  <article class="post">
    <header class="post__head">
      <div class="phero__texture" aria-hidden="true"></div>
      <div class="container container--post">
        ${breadcrumbs(crumbs)}
        <p class="post__meta">
          <span class="tag tag--light">${isNews ? 'Новина' : topicTitle(p.topic) || 'Стаття'}</span>
          ${p.date ? `<time datetime="${p.date}">${formatDate(p.date)}</time>` : ''}
          <span>${readingTime(p.html)} хв читання</span>
        </p>
        <h1 class="post__title">${esc(p.title)}</h1>
        <p class="post__author">${img('oksana-turkas-portrait', { alt: '', sizes: '48px', cls: 'post__avatar', width: 480 })}<span>Адвокат <strong>Оксана Туркас</strong></span></p>
      </div>
    </header>
    <div class="section section--tight">
      <div class="container with-aside with-aside--post">
        <div class="with-aside__main">
          <div class="prose prose--article">${p.html}</div>
          ${ctaInline({ title: 'Залишилися запитання?', text: 'Якщо потрібна допомога адвоката у вашій ситуації — заповніть заявку або телефонуйте.' })}
        </div>
        <aside class="with-aside__side">
          <div class="sticky">
            ${asideCard()}
            ${svc ? h`<a class="svc-link" href="${url(svc.slug)}"><span class="svc-link__eyebrow">Послуга</span><span class="svc-link__title">${esc(svc.title)}</span>${icon('arrow')}</a>` : ''}
          </div>
        </aside>
      </div>
    </div>
  </article>
  ${more.length ? h`
  <section class="section section--paper">
    <div class="container">
      ${sectionHead({ eyebrow: 'Читайте також', title: 'Інші матеріали', action: `<a class="link-arrow" href="${isNews ? '/category/news/' : '/category/articles/'}">${isNews ? 'Усі новини' : 'Усі статті'} ${icon('arrow')}</a>` })}
      <div class="pgrid pgrid--3">${more.map((x) => postCard(x))}</div>
    </div>
  </section>` : ''}
  ${consultSection()}`;
  return layout({
    title: p.title.replace(/\.+$/, ''), path: url(p.slug), current: 'post:' + p.slug, body,
    canonical: p.duplicate ? url(p.duplicate) : undefined,
    description: p.meta_description || excerpt(p.html, 155),
    ld: [breadcrumbLd(crumbs), {
      '@context': 'https://schema.org', '@type': isNews ? 'NewsArticle' : 'Article', headline: p.title, datePublished: p.date,
      author: { '@type': 'Person', name: 'Оксана Туркас' }, publisher: { '@id': site.url + '/#org' }, mainEntityOfPage: site.url + url(p.slug), inLanguage: 'uk',
    }],
  });
}

/* ---------- Контакти ---------- */
export function contactsPage() {
  const crumbs = [{ label: 'Контакти', href: '/contacts/' }];
  const body = h`
  ${pageHero({ crumbs, eyebrow: 'Зв’язатися з адвокатом', title: 'Контакти', lead: 'Зустріч в офісі варто попередньо узгодити телефоном: так ми визначимо складність і терміновість вашого питання та збережемо ваш час.' })}
  <section class="section section--tight">
    <div class="container contacts">
      <div class="contacts__info">
        <div class="cblock" data-reveal>
          <p class="cblock__label">${icon('phone')} Телефон</p>
          ${site.phones.map((p) => h`<div class="cblock__row"><a class="cblock__big" href="tel:${p.tel}">${p.display}</a><span class="cblock__muted">${p.label}</span><a class="btn btn--line btn--sm" href="${p.messenger.url}" ${p.messenger.name === 'WhatsApp' ? 'target="_blank" rel="noopener"' : ''}>${icon(p.messenger.name.toLowerCase())} ${p.messenger.name}</a></div>`)}
        </div>
        <div class="cblock" data-reveal>
          <p class="cblock__label">${icon('pin')} Адреса офісу</p>
          <p class="cblock__big cblock__big--text">${esc(site.address.street)}</p>
          <p class="cblock__muted">${site.address.postal}, м. Львів</p>
          <a class="link-arrow" href="${site.address.mapUrl}" target="_blank" rel="noopener">Прокласти маршрут ${icon('arrowUpRight')}</a>
        </div>
        <div class="cblock cblock--half" data-reveal>
          <p class="cblock__label">${icon('clock')} Графік роботи</p>
          <p class="cblock__big cblock__big--text">Пн–Пт: 09:00–19:00</p>
          <p class="cblock__muted">Сб–Нд: за домовленістю</p>
        </div>
        <div class="cblock cblock--half" data-reveal>
          <p class="cblock__label">${icon('mail')} Email</p>
          <a class="cblock__big cblock__big--text cblock__email" href="mailto:${site.email}">${site.email}</a>
          <a class="cblock__muted" href="${site.facebook}" target="_blank" rel="noopener">${icon('facebook')} Facebook</a>
        </div>
      </div>
      <div class="contacts__form" id="zapys" data-reveal>${form({ idp: 'c' })}</div>
    </div>
  </section>
  <section class="mapbox" aria-label="Мапа">
    <div class="mapbox__inner" data-map="${esc(site.address.mapEmbed)}">
      ${img('scales', { alt: '', sizes: '100vw', cls: 'mapbox__bg' })}
      <div class="mapbox__card">
        <p class="mapbox__title">${esc(site.address.full)}</p>
        <div class="mapbox__actions">
          <button class="btn btn--primary" type="button" data-map-load>${icon('map')} Показати мапу</button>
          <a class="btn btn--ghost-light" href="${site.address.mapUrl}" target="_blank" rel="noopener">Відкрити в Google Maps ${icon('arrowUpRight')}</a>
        </div>
        <p class="mapbox__hint">Мапа завантажується з Google лише після натискання.</p>
      </div>
    </div>
  </section>`;
  return layout({
    title: 'Контакти адвоката у Львові', path: '/contacts/', current: 'contacts', body,
    description: 'Контакти адвоката Оксани Туркас: м. Львів, вул. Окружна 57А, каб. 412. Тел.: (095) 822-93-30, (098) 387-38-62. Пн–Пт 09:00–19:00.',
    ld: [breadcrumbLd(crumbs)],
  });
}

/* ---------- 404 ---------- */
// Відкритий кодекс: статті 403 і 405 на місці, а замість статті 404 — порожні рядки.
const nfLinks = [
  ['/category/services/', 'Усі послуги'],
  ['/vijskovyj-advokat/', 'Військовий адвокат'],
  ['/advokat-simejni-spravy-lviv/', 'Сімейні справи'],
  ['/advokat-kryminalni-spravy-lviv/', 'Кримінальні справи'],
  ['/vartist-poslug-advokata-lviv/', 'Вартість'],
  ['/category/articles/', 'Статті'],
  ['/pro-advokata/', 'Про адвоката'],
  ['/contacts/', 'Контакти'],
];

const nfLines = (x, y, widths, color = '#CFC9C2') =>
  widths.map((w, i) => `<rect x="${x}" y="${y + i * 15}" width="${w}" height="5" rx="2.5" fill="${color}"/>`).join('');

export function notFoundPage() {
  const body = h`
  <style>
  .tk404{padding:clamp(48px,7vw,112px) 0}
  .tk404__grid{position:relative;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(32px,5vw,80px);align-items:center}
  .tk404 .nf__title{margin-top:0;font-size:clamp(2.2rem,1.4rem + 3vw,3.9rem);line-height:1.06;max-width:none}
  .tk404 .nf__title em{color:var(--red-on-dark)}
  .tk404 .nf__text{font-size:1.0625rem;line-height:1.65}
  .tk404__label{margin:36px 0 12px;font:600 12.5px/1.3 var(--f-sans);letter-spacing:.16em;text-transform:uppercase;color:var(--muted-dark)}
  .tk404__links{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}
  .tk404__links a{display:inline-flex;align-items:center;min-height:42px;padding:0 16px;border:1px solid var(--line-dark);border-radius:var(--r);color:#fff;font-size:14.5px;text-decoration:none;transition:border-color .25s var(--ease),background .25s var(--ease)}
  .tk404__links a:hover{border-color:var(--red-on-dark);background:rgba(255,255,255,.05)}
  .tk404__phone{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin-top:28px;color:var(--muted-dark)}
  .tk404__phone .i{color:var(--red-on-dark)}
  .tk404__phone a{color:#fff;font-weight:600;text-decoration:none;white-space:nowrap;border-bottom:1px solid var(--red-bright)}
  .tk404__phone a:hover{color:var(--red-on-dark)}
  .tk404__art{position:relative;margin:0;width:100%;max-width:580px;justify-self:center}
  .tk404__art svg{display:block;width:100%;height:auto}
  .tk404__ribbon{transform-origin:280px 352px;animation:tk404Sway 5s ease-in-out infinite}
  .tk404__turn{transform-origin:280px 200px;animation:tk404Turn 8s ease-in-out infinite;opacity:0}
  .tk404__gap{animation:tk404Blink 2.6s ease-in-out infinite}
  @keyframes tk404Sway{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}
  @keyframes tk404Turn{0%,58%{opacity:0;transform:scaleX(1)}60%{opacity:1;transform:scaleX(1)}80%{opacity:1;transform:scaleX(-1)}82%,100%{opacity:0;transform:scaleX(-1)}}
  @keyframes tk404Blink{0%,100%{opacity:1}50%{opacity:.35}}
  @media (max-width:960px){
    .tk404__grid{grid-template-columns:1fr}
    .tk404__art{order:-1;max-width:480px}
  }
  @media (max-width:520px){
    .tk404 .nf__links .btn{flex:1 1 100%}
  }
  @media (prefers-reduced-motion:reduce){
    .tk404 *{animation:none!important}
  }
  </style>
  <section class="nf tk404" aria-labelledby="tk404-title">
    <div class="phero__texture" aria-hidden="true"></div>
    <div class="container tk404__grid">
      <div>
        <p class="eyebrow eyebrow--light">Помилка 404</p>
        <h1 class="nf__title" id="tk404-title">Такої сторінки немає <em>в&nbsp;жодному кодексі</em></h1>
        <p class="nf__text">Ми уважно перечитали весь сайт: за цією адресою нічого немає. Можливо, сторінку перенесено або в посиланні помилка. Оберіть потрібний розділ — або зателефонуйте, і адвокат підкаже, з чого почати.</p>
        <div class="nf__links">
          <a class="btn btn--primary" href="/">На головну ${icon('arrow')}</a>
          <a class="btn btn--ghost-light" href="/contacts/">Записатися на консультацію</a>
        </div>
        <p class="tk404__label">Корисні розділи</p>
        <ul class="tk404__links" aria-label="Корисні розділи сайту">
          ${nfLinks.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`)}
        </ul>
        <p class="tk404__phone">${icon('phone')}<span>Телефон:</span> ${site.phones.map((p) => `<a href="tel:${p.tel}">${p.display}</a>`).join(' ')}</p>
      </div>
      <figure class="tk404__art" aria-hidden="true">
        <svg viewBox="0 0 560 440" focusable="false">
          <defs>
            <linearGradient id="tk404L" x1="0" x2="1"><stop offset="0" stop-color="#ECE9E5"/><stop offset=".85" stop-color="#F5F4F3"/><stop offset="1" stop-color="#CFC9C2"/></linearGradient>
            <linearGradient id="tk404R" x1="0" x2="1"><stop offset="0" stop-color="#CFC9C2"/><stop offset=".12" stop-color="#FAF9F7"/><stop offset="1" stop-color="#F1EEEA"/></linearGradient>
          </defs>
          <ellipse cx="280" cy="392" rx="250" ry="18" fill="#000" opacity=".35"/>
          <!-- cover -->
          <path d="M22 82Q150 68 280 78Q410 68 538 82V378Q410 364 280 380Q150 364 22 378Z" fill="#760C0C"/>
          <path d="M22 82Q150 68 280 78Q410 68 538 82" fill="none" stroke="#A81212" stroke-width="2"/>
          <!-- page edges -->
          <path d="M34 78Q156 66 280 74V370Q156 356 34 368Z" fill="#E0DBD5"/>
          <path d="M526 78Q404 66 280 74V370Q404 356 526 368Z" fill="#E0DBD5"/>
          <!-- left page -->
          <path d="M40 70Q160 58 280 68V362Q160 348 40 360Z" fill="url(#tk404L)"/>
          <!-- right page -->
          <path d="M520 70Q400 58 280 68V362Q400 348 520 360Z" fill="url(#tk404R)"/>
          <path d="M280 68V362" stroke="#B3ADA8" stroke-width="1.2"/>

          <!-- left page content -->
          <g>
            <text x="70" y="100" fill="#5E5A5E" font-family="Open Sans Variable, Arial, sans-serif" font-size="9" font-weight="600" letter-spacing="2">КОДЕКС САЙТУ</text>
            <text x="70" y="130" fill="#1D1B1D" font-family="'Source Serif 4 Variable', Georgia, serif" font-size="17" font-weight="700">Стаття 403.</text>
            ${nfLines(70, 144, [182, 170, 186, 120])}
            <text x="70" y="226" fill="#1D1B1D" font-family="'Source Serif 4 Variable', Georgia, serif" font-size="12" font-style="italic">1. Чинні сторінки сайту:</text>
            ${nfLines(70, 238, [176, 184, 150, 180, 96])}
            <text x="150" y="340" text-anchor="middle" fill="#5E5A5E" font-family="'Source Serif 4 Variable', Georgia, serif" font-size="11">403</text>
          </g>
          <!-- right page content -->
          <g>
            <text x="304" y="108" fill="#A81212" font-family="'Source Serif 4 Variable', Georgia, serif" font-size="22" font-weight="700">Стаття 404.</text>
            <text x="304" y="130" fill="#A81212" font-family="'Source Serif 4 Variable', Georgia, serif" font-size="12.5" font-style="italic">Сторінку не знайдено.</text>
            <g class="tk404__gap" fill="none" stroke="#D61F1F" stroke-opacity=".55" stroke-width="1.4" stroke-dasharray="5 5">
              <path d="M304 150H490M304 166H470M304 182H488M304 198H430"/>
            </g>
            <text x="304" y="244" fill="#1D1B1D" font-family="'Source Serif 4 Variable', Georgia, serif" font-size="17" font-weight="700">Стаття 405.</text>
            ${nfLines(304, 258, [180, 166, 186, 140, 172])}
            <text x="410" y="340" text-anchor="middle" fill="#5E5A5E" font-family="'Source Serif 4 Variable', Georgia, serif" font-size="11">404</text>
          </g>

          <!-- turning page -->
          <path class="tk404__turn" d="M520 70Q400 58 280 68V362Q400 348 520 360Z" fill="#FAF9F7" stroke="#CFC9C2"/>

          <!-- ribbon bookmark -->
          <path class="tk404__ribbon" d="M274 352h12v62l-6-7-6 7Z" fill="#D61F1F"/>

          <!-- fountain pen -->
          <g transform="translate(512 396) rotate(-75)">
            <rect x="-6" y="-92" width="12" height="74" rx="6" fill="#151315" stroke="#3A373A"/>
            <rect x="-6.5" y="-46" width="13" height="5" fill="#B3ADA8"/>
            <path d="M-5-18h10l-5 22Z" fill="#B3ADA8"/>
            <path d="M0-14V0" stroke="#3A373A" stroke-width="1"/>
            <rect x="4" y="-86" width="2.5" height="30" rx="1.2" fill="#B3ADA8"/>
          </g>
        </svg>
      </figure>
    </div>
  </section>`;
  return layout({ title: 'Сторінку не знайдено', path: '/404.html', body, noindex: true });
}

/* ---------- Сторінки-перенаправлення (старі адреси пагінації) ---------- */
export const redirectPage = (to) => `<!DOCTYPE html><html lang="uk"><head><meta charset="utf-8"><title>Перенаправлення…</title><meta name="robots" content="noindex"><link rel="canonical" href="${site.url}${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><p>Сторінку перенесено: <a href="${to}">${site.url}${to}</a></p></body></html>`;
