/* ============================================================
   LANGUAGE TOGGLE — English · हिन्दी · मराठी · ગુજરાતી
   Swaps every element carrying [data-i18n], updates <html lang>,
   remembers the choice and keeps the toggle in sync.
   ============================================================ */
(() => {
  'use strict';

  const DICT = window.KLT_I18N || {};
  const LANGS = {
    en: { label: 'English',  short: 'EN' },
    hi: { label: 'हिन्दी',    short: 'हि' },
    mr: { label: 'मराठी',    short: 'म'  },
    gu: { label: 'ગુજરાતી', short: 'ગુ'  }
  };
  const STORE = 'klt-lang';
  const DEFAULT = 'en';

  /* ---- keep the English source strings as the fallback ---- */
  const nodes = Array.from(document.querySelectorAll('[data-i18n]'));
  const EN = new Map();
  const placeholders = new Map();
  nodes.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (!EN.has(key)) EN.set(key, el.innerHTML);
  });

  /* form fields that need translated placeholders + accessible labels */
  const fieldLabels = [
    ['#fname', 'f_name'], ['#fphone', 'f_phone'], ['#femail', 'f_email'],
    ['#fdate', 'f_date'], ['#fbudget', 'f_budget'], ['#fmsg', 'f_msg']
  ];

  const apply = (lang) => {
    const active = LANGS[lang] ? lang : DEFAULT;
    const dict = DICT[active] || {};

    /* text nodes */
    nodes.forEach(el => {
      const key = el.getAttribute('data-i18n');
      const value = dict[key] !== undefined ? dict[key] : EN.get(key);
      if (value !== undefined) el.innerHTML = value;
    });

    /* <html lang> drives the font stack + typography tweaks in the CSS */
    document.documentElement.setAttribute('lang', active);

    /* form field labels (also used as placeholders) */
    fieldLabels.forEach(([sel, key]) => {
      const input = document.querySelector(sel);
      const label = document.querySelector(`label[for="${sel.slice(1)}"]`);
      const text = dict[key] !== undefined ? dict[key] : (label ? label.textContent : '');
      if (input) input.setAttribute('aria-label', text);
    });

    /* refresh the short code shown on the toggle button */
    const cur = document.getElementById('langCur');
    if (cur) cur.textContent = LANGS[active].short;

    /* menu + drawer selection state */
    document.querySelectorAll('[data-lang]').forEach(el => {
      const isSel = el.getAttribute('data-lang') === active;
      if (el.getAttribute('role') === 'option') el.setAttribute('aria-selected', String(isSel));
      if (el.classList.contains('lang__chip')) el.classList.toggle('is-active', isSel);
    });

    /* let other scripts (counters, reveals) know the layout changed */
    window.dispatchEvent(new CustomEvent('klt:language', { detail: { lang: active } }));

    try { localStorage.setItem(STORE, active); } catch (e) { /* private mode */ }
    document.documentElement.removeAttribute('data-lang-loading');
    return active;
  };

  /* ---------- the dropdown in the header ---------- */
  const wrap = document.getElementById('lang');
  const btn = document.getElementById('langBtn');
  const menu = document.getElementById('langMenu');

  const setOpen = (open) => {
    if (!wrap) return;
    wrap.setAttribute('data-open', String(open));
    if (btn) btn.setAttribute('aria-expanded', String(open));
  };

  if (btn) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      setOpen(wrap.getAttribute('data-open') !== 'true');
    });
  }

  const choose = (lang) => {
    apply(lang);
    setOpen(false);
  };

  if (menu) {
    menu.querySelectorAll('[data-lang]').forEach(item => {
      item.addEventListener('click', () => choose(item.getAttribute('data-lang')));
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(item.getAttribute('data-lang')); }
        if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
          e.preventDefault();
          const items = Array.from(menu.querySelectorAll('[data-lang]'));
          const i = items.indexOf(item);
          const next = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length;
          items[next].focus();
        }
        if (e.key === 'Escape') { setOpen(false); btn && btn.focus(); }
      });
    });
  }

  /* drawer chips */
  document.querySelectorAll('.lang__chip[data-lang]').forEach(chip => {
    chip.addEventListener('click', () => choose(chip.getAttribute('data-lang')));
  });

  /* close on outside click / Escape */
  document.addEventListener('click', (e) => {
    if (wrap && !wrap.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });

  /* ---------- initial language ---------- */
  let saved = null;
  try { saved = localStorage.getItem(STORE); } catch (e) {}
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  const initial = saved || (LANGS[browser] ? browser : DEFAULT);
  apply(initial);
})();
