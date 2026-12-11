/* Адвокат Оксана Туркас — інтерактивність сайту (без залежностей) */
(() => {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isEn = document.documentElement.lang === 'en';

  /* ---------- Шапка: тінь при скролі ---------- */
  const header = $('[data-header]');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Мега-меню послуг ---------- */
  const megaBtn = $('[data-mega-toggle]');
  const mega = $('#mega-services');
  if (megaBtn && mega) {
    const item = megaBtn.closest('.nav__item');
    let closeTimer, openedAt = 0;
    const open = () => { clearTimeout(closeTimer); if (mega.hidden) openedAt = Date.now(); mega.hidden = false; megaBtn.setAttribute('aria-expanded', 'true'); };
    const close = () => { mega.hidden = true; megaBtn.setAttribute('aria-expanded', 'false'); };
    const later = () => { clearTimeout(closeTimer); closeTimer = setTimeout(close, 180); };
    // Якщо меню щойно відкрилося від наведення, клік по стрілці не повинен його закривати
    megaBtn.addEventListener('click', () => (mega.hidden ? open() : Date.now() - openedAt > 600 && close()));
    if (window.matchMedia('(hover: hover)').matches) {
      item.addEventListener('mouseenter', open);
      item.addEventListener('mouseleave', later);
      mega.addEventListener('mouseenter', open);
      mega.addEventListener('mouseleave', later);
    }
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !mega.hidden) { close(); megaBtn.focus(); } });
    document.addEventListener('click', (e) => { if (!mega.hidden && !mega.contains(e.target) && !item.contains(e.target)) close(); });
    mega.addEventListener('focusout', (e) => { if (!mega.contains(e.relatedTarget) && !item.contains(e.relatedTarget)) close(); });
    $$('[data-close-menu]', mega).forEach((a) => a.addEventListener('click', close));
  }

  /* ---------- Мобільне меню ---------- */
  const burger = $('[data-burger]');
  const mnav = $('#mobile-menu');
  if (burger && mnav) {
    const setOpen = (on) => {
      burger.setAttribute('aria-expanded', String(on));
      burger.setAttribute('aria-label', on ? (isEn ? 'Close menu' : 'Закрити меню') : (isEn ? 'Open menu' : 'Відкрити меню'));
      document.body.classList.toggle('menu-open', on);
      if (on) {
        mnav.hidden = false;
        requestAnimationFrame(() => mnav.classList.add('is-open'));
        const first = $('a, button', mnav); first && first.focus({ preventScroll: true });
      } else {
        mnav.classList.remove('is-open');
        setTimeout(() => { if (!mnav.classList.contains('is-open')) mnav.hidden = true; }, reduced ? 0 : 300);
      }
    };
    burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && burger.getAttribute('aria-expanded') === 'true') { setOpen(false); burger.focus(); }
      // Утримання фокуса всередині відкритого меню
      if (e.key === 'Tab' && burger.getAttribute('aria-expanded') === 'true') {
        const f = [burger, ...$$('a[href], button:not([disabled])', mnav).filter((el) => el.offsetParent !== null)];
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    });
    $$('a', mnav).forEach((a) => a.addEventListener('click', () => setOpen(false)));
    window.addEventListener('resize', () => { if (window.innerWidth >= 1024 && burger.getAttribute('aria-expanded') === 'true') setOpen(false); });
    $$('[data-acc]', mnav).forEach((btn) => btn.addEventListener('click', () => {
      const panel = document.getElementById(btn.getAttribute('aria-controls'));
      const on = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(on));
      panel.hidden = !on;
    }));
  }

  /* ---------- Плавний перехід до форми + підстановка послуги ---------- */
  $$('[data-scroll-form]').forEach((a) => a.addEventListener('click', (e) => {
    const target = $('#zapys');
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    const svc = a.getAttribute('data-service');
    const form = $('[data-form]', target);
    if (form && svc) { const hidden = form.querySelector('[name="service"]'); if (hidden) hidden.value = svc; }
    setTimeout(() => { const f = form && form.querySelector('input[name="name"]'); f && f.focus({ preventScroll: true }); }, reduced ? 0 : 650);
    history.replaceState(null, '', '#zapys');
  }));

  /* ---------- Поява блоків ---------- */
  const reveals = $$('[data-reveal]');
  if ('IntersectionObserver' in window && !reduced) {
    // Затримка для дочірніх елементів сіток
    reveals.forEach((el) => {
      if (el.matches('.pgrid, .steps, .adv, .principles__list, .feature__list')) {
        el.classList.add('stagger');
        Array.from(el.children).forEach((k, i) => k.style.setProperty('--d', `${Math.min(i, 10) * 0.06}s`));
      }
    });
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) {
        const el = en.target;
        el.classList.add('is-visible');
        io.unobserve(el);
        if (el.classList.contains('stagger')) setTimeout(() => el.classList.add('is-done'), 1500);
      }
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }

  /* ---------- Вкладки ---------- */
  $$('[data-tabs]').forEach((root) => {
    const tabs = $$('[role="tab"]', root);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        document.getElementById(t.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tab.focus();
      tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => select(t));
      t.addEventListener('keydown', (e) => {
        const map = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 };
        if (e.key in map) { e.preventDefault(); select(tabs[(map[e.key] + tabs.length) % tabs.length], true); }
      });
    });
  });

  /* ---------- Індекс послуг: прев’ю зображення ---------- */
  const sindex = $('[data-sindex]');
  if (sindex) {
    const imgs = $$('.sindex__img', sindex);
    const links = $$('[data-preview]', sindex);
    const show = (name) => {
      imgs.forEach((im) => im.classList.toggle('is-active', im.dataset.img === name));
      links.forEach((a) => a.classList.toggle('is-current', a.dataset.preview === name));
    };
    links.forEach((a) => { a.addEventListener('mouseenter', () => show(a.dataset.preview)); a.addEventListener('focus', () => show(a.dataset.preview)); });
    if (links[0]) show(links[0].dataset.preview);
  }

  /* ---------- Фільтр статей ---------- */
  const filters = $('[data-filters]');
  if (filters) {
    const grid = $('[data-filter-grid]');
    const status = $('[data-filter-status]');
    const cards = $$('.pcard', grid);
    const chips = $$('[data-filter]', filters);
    const apply = (topic, push) => {
      let n = 0;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === topic)));
      cards.forEach((c) => { const on = !topic || c.dataset.topic === topic; c.classList.toggle('is-hidden', !on); if (on) n++; });
      if (status) status.textContent = `Показано статей: ${n}`;
      if (push) { const u = new URL(location.href); topic ? u.searchParams.set('topic', topic) : u.searchParams.delete('topic'); history.replaceState(null, '', u); }
    };
    chips.forEach((c) => c.addEventListener('click', () => apply(c.dataset.filter, true)));
    const initial = new URLSearchParams(location.search).get('topic');
    if (initial && chips.some((c) => c.dataset.filter === initial)) apply(initial, false);
  }

  /* ---------- Мапа (завантаження за запитом) ---------- */
  $$('[data-map-load]').forEach((btn) => btn.addEventListener('click', () => {
    const box = btn.closest('[data-map]');
    const f = document.createElement('iframe');
    f.src = box.dataset.map;
    f.title = 'Мапа: офіс адвоката Оксани Туркас';
    f.loading = 'lazy';
    f.referrerPolicy = 'no-referrer-when-downgrade';
    f.allowFullscreen = true;
    box.innerHTML = '';
    box.appendChild(f);
  }));

  /* ---------- Ховати нижню панель, коли форма у полі зору ---------- */
  const consult = $('#zapys');
  if (consult && 'IntersectionObserver' in window) {
    new IntersectionObserver((e) => document.body.classList.toggle('form-in-view', e[0].isIntersecting), { threshold: 0.15 }).observe(consult);
  }

  /* ---------- Форма заявки ---------- */
  const T = isEn ? {
    name: 'Please enter your name', phone: 'Please enter a valid phone number', email: 'Please check the email address',
    sending: 'Sending…', ok: 'Thank you! Your request has been sent. We will contact you shortly.',
    fail: 'The request could not be sent automatically. Please call <a href="tel:+380958229330">+38 095 822 93 30</a>, write in <a href="viber://chat?number=%2B380983873862">Viber</a> or <a href="__MAIL__">send it by email</a>.',
  } : {
    name: 'Вкажіть, будь ласка, ваше ім’я', phone: 'Вкажіть коректний номер телефону', email: 'Перевірте адресу email',
    sending: 'Надсилаємо…', ok: 'Дякуємо! Заявку надіслано — ми з вами зв’яжемося.',
    fail: 'Не вдалося надіслати заявку автоматично. Зателефонуйте <a href="tel:+380958229330">(095) 822-93-30</a>, напишіть у <a href="viber://chat?number=%2B380983873862">Viber</a> або <a href="__MAIL__">надішліть її поштою</a> — текст уже підготовлено.',
  };

  $$('[data-form]').forEach((form) => {
    const status = $('[data-status]', form);
    const btn = $('button[type="submit"]', form);
    const fields = { name: form.elements.name, phone: form.elements.phone, email: form.elements.email };

    const setErr = (input, msg) => {
      const err = document.getElementById(input.getAttribute('aria-describedby'));
      input.setAttribute('aria-invalid', msg ? 'true' : 'false');
      if (err) err.textContent = msg || '';
    };
    const validate = (input) => {
      const v = input.value.trim();
      if (input === fields.name) return v.length >= 2 ? '' : T.name;
      if (input === fields.phone) return v.replace(/\D/g, '').length >= 9 && /^[+\d\s()\-]+$/.test(v) ? '' : T.phone;
      if (input === fields.email) return !v || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : T.email;
      return '';
    };
    Object.values(fields).forEach((input) => {
      if (!input) return;
      input.addEventListener('blur', () => { if (input.value) setErr(input, validate(input)); });
      input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') setErr(input, validate(input)); });
    });
    // Лише допустимі символи в номері телефону
    fields.phone && fields.phone.addEventListener('input', () => {
      const clean = fields.phone.value.replace(/[^\d+\s()\-]/g, '');
      if (clean !== fields.phone.value) fields.phone.value = clean;
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      let firstBad = null;
      Object.values(fields).forEach((input) => { if (!input) return; const m = validate(input); setErr(input, m); if (m && !firstBad) firstBad = input; });
      if (firstBad) { firstBad.focus(); return; }
      if (form.elements.website && form.elements.website.value) return; // бот

      const data = Object.fromEntries(new FormData(form).entries());
      data.page = location.pathname;
      const label = btn.querySelector('span');
      const initial = label.textContent;
      btn.classList.add('is-loading'); label.textContent = T.sending;
      status.className = 'form__status'; status.textContent = '';

      const body = `${isEn ? 'Name' : 'Ім’я'}: ${data.name}\n${isEn ? 'Phone' : 'Телефон'}: ${data.phone}\n${data.email ? 'Email: ' + data.email + '\n' : ''}${data.service ? (isEn ? 'Service' : 'Послуга') + ': ' + data.service + '\n' : ''}\n${data.message || ''}`;
      const mailto = `mailto:oksana.turkas@gmail.com?subject=${encodeURIComponent(isEn ? 'Consultation request' : 'Заявка на консультацію')}&body=${encodeURIComponent(body)}`;

      try {
        const ctrl = new AbortController();
        const timer = setTimeout(() => ctrl.abort(), 15000);
        const res = await fetch(form.action, { method: 'POST', body: new URLSearchParams(data), headers: { Accept: 'application/json' }, signal: ctrl.signal });
        clearTimeout(timer);
        let ok = res.ok;
        try { const j = await res.json(); if (j && j.ok === false) ok = false; } catch (_) { ok = false; }
        if (!ok) throw new Error('send failed');
        status.classList.add('is-success'); status.textContent = T.ok;
        form.classList.add('is-sent');
        form.reset();
      } catch (_) {
        status.classList.add('is-error');
        status.innerHTML = T.fail.replace('__MAIL__', mailto);
      } finally {
        btn.classList.remove('is-loading'); label.textContent = initial;
      }
    });
  });
})();
