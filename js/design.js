/* ============================================================
   DESIGN PAGE — blouse configurator
   Dropdown → animated cards (image, description, price) → WhatsApp
   ============================================================ */
(() => {
  'use strict';
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const DICT = window.KLT_I18N || {};
  const CFG  = window.KLT_CONTACT || {};

  const lang = () => document.documentElement.getAttribute('lang') || 'en';
  const t = k => {
    const d = DICT[lang()] || {};
    return d[k] !== undefined ? d[k] : ((DICT.en || {})[k] !== undefined ? DICT.en[k] : k);
  };
  const digits = v => String(v || '').replace(/\D/g, '');
  const money = n => '₹' + n.toLocaleString('en-IN');
  /* the rupee sign is set in its own span — Cormorant Garamond has no ₹ glyph */
  const moneyHTML = n => '<i>₹</i>' + n.toLocaleString('en-IN');

  /* ---------- the four styles ---------- */
  const ICONS = {
    katori:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 10a8 8 0 0 1 16 0v.5a9.5 9.5 0 0 1-8 9.5 9.5 9.5 0 0 1-8-9.5z"/><path d="M4 10.5h16"/></svg>',
    // 'katori-nl': '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 10a8 8 0 0 1 16 0v.5a9.5 9.5 0 0 1-8 9.5 9.5 9.5 0 0 1-8-9.5z" stroke-dasharray="3 3"/><path d="M4 10.5h16"/></svg>',
    // princess:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 3c0 6 1 9 1 18M12 3c0 5 1 7 1 18M19 3c-1 6-1 9-1 18"/><path d="M5 3h14"/></svg>',
    // padded:  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="8.5" cy="11" r="4"/><circle cx="15.5" cy="11" r="4"/><path d="M4 19h16"/></svg>'
  };

  const STYLES = {
    katori: {
      title: 'st1t', blurb: 'st1b',
      cards: [
        { img: 'assets/bl-katori-classic.jpg',    alt: 'Magenta katori blouse with round neck on a dress form',       pos: '50% 18%', z: 1,    name: 'k1n', desc: 'k1p', price: 550,  badge: true },
        { img: 'assets/bl-katori-elbow.jpg',      alt: 'Teal katori blouse with a sweetheart neckline',               pos: '50% 18%', z: 1,    name: 'k2n', desc: 'k2p', price: 650 },
        { img: 'assets/bl-katori-sweetheart.jpg', alt: 'Violet katori blouse with cuffed elbow sleeves',              pos: '50% 16%', z: 1,    name: 'k3n', desc: 'k3p', price: 1500 }
      ]
    }
  };

  const ACCENTS = ['var(--c-rose)', 'var(--c-teal)', 'var(--c-yellow)'];

  /* ---------- WhatsApp link for one card ---------- */
  const waNumber = () => digits(CFG.whatsapp);
  function waFor(styleKey, card) {
    const num = waNumber();
    if (num.length < 10) return 'index.html#contact';
    const msg =
      '*' + t('d_wa_new') + ' — ' + (CFG.business || 'Kalpana Ladies Tailor') + '*\n\n' +
      '*' + t('d_wa_style') + ':* ' + t(STYLES[styleKey].title) + ' — ' + t(card.name) + '\n' +
      '*' + t('d_wa_price') + ':* ' + money(card.price);
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg);
  }

  /* ---------- card markup ---------- */
  const svgBook = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 12h15M13 6l6 6-6 6"/></svg>';
  const svgTick = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 12.5l5 5L20 6.5"/></svg>';

  const cardHTML = (styleKey, c, i) => `
    <article class="bcard${c.badge ? ' bcard--top' : ''}" style="--d:${i * 110}ms;--acc:${ACCENTS[i % 3]}">
      <div class="bcard__img" style="--z:${c.z || 1};--pos:${c.pos || '50% 20%'}">
        <img src="${c.img}" alt="${c.alt}" loading="lazy">
        <span class="bcard__tint" aria-hidden="true"></span>
        ${c.badge ? `<span class="bcard__badge"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"/></svg>${t('d_badge')}</span>` : ''}
        <span class="bcard__price"><em>${t('d_from')}</em><b data-price="${c.price}">${moneyHTML(c.price)}</b></span>
      </div>
      <div class="bcard__body">
        <h3>${t(c.name)}</h3>
        <p>${t(c.desc)}</p>
        <ul class="bcard__meta">
          <li>${svgTick}<span>${t('d_days')} · <b>${t('d_days_v')}</b></span></li>
          <li>${svgTick}<span>${t('d_alt')}</span></li>
        </ul>
        <a class="bcard__cta" href="${waFor(styleKey, c)}">
          <span>${t('d_book')}</span>${svgBook}
        </a>
      </div>
    </article>`;

  /* ---------- render one style ---------- */
  const cardsWrap = $('#bcards');
  const stylebar  = $('#stylebar');
  const titleEl   = $('#styleTitle');
  const blurbEl   = $('#styleBlurb');
  const icEl      = $('#styleIc');
  const countEl   = $('#styleCount');
  const dWa       = $('#dWa');
  let current = 'katori';

  function paintStyleMeta(key) {
    const S = STYLES[key];
    if (!S) return;
    if (titleEl) titleEl.textContent = t(S.title);
    if (blurbEl) blurbEl.textContent = t(S.blurb);
    if (icEl) icEl.innerHTML = ICONS[key] || '';
    if (countEl) countEl.textContent = S.cards.length;
    if (dWa) dWa.setAttribute('href', waFor(key, S.cards.find(c => c.badge) || S.cards[0]));
  }

  function countUp(el) {
    const to = Number(el.getAttribute('data-price')) || 0;
    if (reduce || to > 5000) return;
    const start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / 650, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.innerHTML = moneyHTML(Math.round(to * eased));
      if (p < 1) requestAnimationFrame(step);
    };
    el.innerHTML = moneyHTML(0);
    requestAnimationFrame(step);
  }

  function render(key, animate) {
    const S = STYLES[key];
    if (!S || !cardsWrap) return;
    current = key;
    paintStyleMeta(key);

    if (animate && !reduce) {
      cardsWrap.classList.add('is-swapping');
      setTimeout(() => {
        cardsWrap.innerHTML = S.cards.map((c, i) => cardHTML(key, c, i)).join('');
        cardsWrap.classList.remove('is-swapping');
        $$('[data-price]', cardsWrap).forEach(countUp);
      }, 220);
    } else {
      cardsWrap.innerHTML = S.cards.map((c, i) => cardHTML(key, c, i)).join('');
    }

    if (stylebar && animate && !reduce) {
      stylebar.classList.remove('is-fresh');
      void stylebar.offsetWidth;
      stylebar.classList.add('is-fresh');
    }
  }

  /* ---------- dropdown ---------- */
  const select = $('#styleSelect');
  if (select) {
    select.addEventListener('change', () => render(select.value, true));
    render(select.value || 'katori', false);
  } else {
    render('katori', false);
  }

  /* ---------- language switch → redraw generated text ---------- */
  window.addEventListener('klt:language', () => {
    const keep = current;
    render(keep, false);
  });

  /* ---------- small page chrome ---------- */
  const header = $('#header');
  const progress = $('#progress');
  const onScroll = () => {
    const y = window.scrollY || 0;
    if (header) header.classList.toggle('is-stuck', y > 10);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- reveals (this page does not load main.js) ---------- */
  const revealEls = $$('[data-reveal]');
  if (reduce) {
    revealEls.forEach(el => el.classList.add('in'));
  } else {
    let queued = false;
    const check = () => {
      queued = false;
      const vh = window.innerHeight;
      revealEls.forEach((el, i) => {
        if (el.classList.contains('in')) return;
        const r = el.getBoundingClientRect();
        if (r.top < vh * 0.94 && r.bottom > 0) {
          el.style.transitionDelay = Math.min(i * 80, 400) + 'ms';
          el.classList.add('in');
        }
      });
    };
    const queue = () => { if (!queued) { queued = true; requestAnimationFrame(check); } };
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    window.addEventListener('load', queue);
    queue();
    setTimeout(check, 500);
  }
})();
