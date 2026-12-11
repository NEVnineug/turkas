import { site } from '../data/site.mjs';
import { services } from '../data/services.mjs';
import { h, esc, icon, url, img } from './lib.mjs';
import { layout } from './layout.mjs';

// Англійська версія головної (в оригіналі англійською була лише головна сторінка;
// детальні сторінки послуг — українською).
const EN = {
  'vijskovyj-advokat': ['Military lawyer', 'Protection of the rights of military personnel and military pensioners. Advice on mobilization, deferments, discharge and payments.'],
  'advokat-simejni-spravy-lviv': ['Family matters', 'Divorce, division of marital property, alimony, child’s place of residence, marriage contracts.'],
  'yurydychna-konsultatsiya-lviv': ['Legal advice', 'A precise and timely answer from a professional lawyer on current legislation — orally, in writing or online.'],
  'advokat-tsyvilni-spravy-lviv': ['Civil cases', 'Contract disputes, property rights, inheritance, compensation for damage, labour, land and housing cases.'],
  'advokat-kryminalni-spravy-lviv': ['Criminal cases', 'Defence of suspects and accused persons, representation of victims — from pre-trial investigation to cassation.'],
  'advokat-spravy-pro-admin-pravoporushennya-lviv': ['Administrative offences', 'Defence of persons brought to administrative liability, appeals against resolutions.'],
  'advokat-gospodarski-spravy-lviv': ['Commercial cases', 'Settlements for goods and services, commercial contracts, damages, property rights.'],
  'yurydychnyj-suprovid-biznesu-lviv': ['Legal outsourcing', 'Subscription legal support for business — without the cost of an in-house lawyer.'],
  'rozrobka-ta-analiz-dogovoriv': ['Contract drafting and review', 'The contract is the basis of civil rights and obligations — have it reviewed by a lawyer before signing.'],
  'pidgotovka-zvernen-do-yevropejskogo-sudu-z-prav-ludyny': ['Applications to the European Court of Human Rights', 'Admissibility assessment and preparation of applications by individuals and legal entities.'],
  'oformlennya-spadkovyh-prav-inozemchiv-v-ukrayini': ['Inheritance in Ukraine for foreign citizens', 'A full package of services for remote registration of inheritance in Ukraine and disposal of property.'],
};

export function enHomePage() {
  const body = h`
  <section class="hero hero--en" aria-labelledby="hero-title">
    <div class="hero__texture" aria-hidden="true"></div>
    <div class="container hero__grid">
      <div class="hero__content">
        <h1 class="hero__title" id="hero-title">
          <span class="hero__kicker">Lawyer in Lviv — Oksana Turkas</span>
          A lawyer’s experience and knowledge&nbsp;— <em>the client’s success</em> and well-being
        </h1>
        <p class="hero__lead">Legal protection of your rights and legal support for your projects. Qualified legal services in Lviv, throughout Ukraine, and representation of foreign citizens’ interests in Ukraine.</p>
        <div class="hero__actions">
          <a class="btn btn--primary btn--lg" href="#zapys" data-scroll-form>Book a consultation ${icon('arrow')}</a>
          <a class="btn btn--ghost-light btn--lg" href="tel:${site.phones[0].tel}">${icon('phone')} +38 095 822 93 30</a>
        </div>
      </div>
      <figure class="hero__portrait">
        <div class="hero__frame">${img('oksana-turkas-portrait', { alt: 'Lawyer Oksana Turkas in her office in Lviv', sizes: '(min-width: 1024px) 440px, 90vw', eager: true })}</div>
        <figcaption class="hero__caption"><span><span class="hero__caption-name">Oksana Turkas</span><span class="hero__caption-role">Lawyer · Lviv, Ukraine</span></span><span class="hero__badge" aria-hidden="true">${icon('scale')}</span></figcaption>
      </figure>
    </div>
    <div class="container">
      <ul class="hero__bar">
        <li>${icon('shield')}<div><strong>Professionalism and responsibility</strong><span>Your case is constantly under control</span></div></li>
        <li>${icon('map')}<div><strong>Lviv, all of Ukraine, foreign clients</strong><span>Ready to travel to other regions</span></div></li>
        <li>${icon('handshake')}<div><strong>Reliability, honesty, individual approach</strong><span>Honest forecasts and honest fees</span></div></li>
      </ul>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <header class="shead" data-reveal>
        <p class="eyebrow">A wide range of legal services</p>
        <div class="shead__row"><h2 class="shead__title">Services</h2></div>
        <p class="shead__lead">Detailed service pages are available in Ukrainian. For a consultation in English, please call or send a request below.</p>
      </header>
      <ol class="sindex__list sindex__list--full">
        ${services.map((s, i) => h`<li class="srow" data-reveal><a class="srow__link" href="${url(s.slug)}" hreflang="uk"><span class="srow__num">${String(i + 1).padStart(2, '0')}</span><span class="srow__title">${EN[s.slug][0]}</span><span class="srow__text">${EN[s.slug][1]}</span><span class="srow__arrow">${icon('arrow')}</span></a></li>`)}
      </ol>
    </div>
  </section>

  <section class="section section--paper">
    <div class="container principles__grid">
      <div class="principles__head" data-reveal>
        <p class="eyebrow">Why choose Oksana Turkas</p>
        <h2 class="principles__title">Main advantages</h2>
        <p class="principles__lead">The main place of activity is Lviv; however, if the client’s interests require travel to other regions of Ukraine, I am always ready for business trips. I also represent the interests of foreign citizens in Ukraine.</p>
      </div>
      <ol class="principles__list" data-reveal>
        ${['Efficiency', 'Affordable prices', 'Professionalism', 'Responsibility', 'Honesty with clients', 'Attention to detail', 'Correct communication', 'Effectiveness', 'Individual approach', 'Confidentiality'].map((p, i) => `<li><span>${String(i + 1).padStart(2, '0')}</span>${p}</li>`)}
      </ol>
    </div>
  </section>

  <section class="consult" id="zapys" aria-labelledby="consult-title">
    <div class="consult__bg">${img('desk', { alt: '', sizes: '100vw' })}</div>
    <div class="container consult__grid">
      <div class="consult__intro" data-reveal>
        <p class="eyebrow eyebrow--light">Contact for professional advice</p>
        <h2 class="consult__title" id="consult-title">Book a consultation</h2>
        <p class="consult__text">Since the lawyer is often in court hearings, at state authorities or in negotiations, please call in advance to arrange a meeting at the office.</p>
        <ul class="consult__contacts">
          ${site.phones.map((p) => h`<li><a class="consult__phone" href="tel:${p.tel}"><small>${p.label}</small>${p.display}</a><a class="icon-btn icon-btn--glass" href="${p.messenger.url}" aria-label="${p.messenger.name}">${icon(p.messenger.name.toLowerCase())}</a></li>`)}
        </ul>
        <p class="consult__note">${icon('pin')} <span>Office 412, 57A Okruzhna St., Lviv, 79041, Ukraine · Mon–Fri 09:00–19:00, Sat–Sun by appointment · <a href="mailto:${site.email}">${site.email}</a></span></p>
      </div>
      <div class="consult__formwrap" data-reveal>
        <form class="form" action="${site.formEndpoint}" method="post" novalidate data-form>
          <p class="form__title">Consultation request</p>
          <input type="hidden" name="service" value="EN">
          <div class="form__hp" aria-hidden="true"><label>Leave empty <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
          <div class="field"><label for="e-name">Your name <span aria-hidden="true">*</span></label><input id="e-name" name="name" type="text" autocomplete="name" required minlength="2" maxlength="80" aria-describedby="e-name-err"><p class="field__err" id="e-name-err" data-err></p></div>
          <div class="field"><label for="e-phone">Phone <span aria-hidden="true">*</span></label><input id="e-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required maxlength="20" aria-describedby="e-phone-err"><p class="field__err" id="e-phone-err" data-err></p></div>
          <div class="field"><label for="e-email">Email</label><input id="e-email" name="email" type="email" autocomplete="email" maxlength="120" aria-describedby="e-email-err"><p class="field__err" id="e-email-err" data-err></p></div>
          <div class="field"><label for="e-msg">Describe your question and preferred time</label><textarea id="e-msg" name="message" rows="4" maxlength="2000"></textarea></div>
          <button class="btn btn--primary btn--block btn--lg" type="submit"><span>Get an answer</span>${icon('arrow')}</button>
          <div class="form__status" role="status" aria-live="polite" data-status></div>
        </form>
      </div>
    </div>
  </section>`;

  return layout({
    lang: 'en', title: 'Lawyer in Lviv — Oksana Turkas', path: '/en/', current: 'en', body, bodyClass: 'page-home',
    description: 'Lawyer in Lviv Oksana Turkas: family, civil, commercial and criminal cases, military lawyer, ECHR applications, contracts, legal outsourcing, inheritance in Ukraine for foreigners.',
    alternates: [{ lang: 'uk', href: '/' }, { lang: 'en', href: '/en/' }],
  });
}
