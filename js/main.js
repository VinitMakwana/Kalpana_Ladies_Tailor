/* ============================================================
   KALPANA LADIES TAILOR — interactions & animations
   ============================================================ */
(() => {
  'use strict';
  const $  = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- year ---------- */
  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- seamless marquees ---------- */
  ['#topTrack', '#ribbonTrack', '#ribbonTrack2'].forEach(sel => {
    const track = $(sel);
    if (!track) return;
    const kids = Array.from(track.children).map(n => n.cloneNode(true));
    kids.forEach(n => n.setAttribute('aria-hidden', 'true'));
    kids.forEach(n => track.appendChild(n));
  });

  /* ---------- header stuck + scroll progress + back to top ---------- */
  const header = $('#header');
  const progress = $('#progress');
  const toTop = $('#toTop');
  let lastY = -1;

  const onScroll = () => {
    const y = window.scrollY || 0;
    if (y === lastY) return;
    lastY = y;
    if (header) header.classList.toggle('is-stuck', y > 24);
    if (progress) {
      const h = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.width = (h > 0 ? (y / h) * 100 : 0) + '%';
    }
    if (toTop) toTop.classList.toggle('show', y > 700);
    spyNav(y);
  };
  window.addEventListener('scroll', onScroll, { passive: true });

  if (toTop) toTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- active nav link ---------- */
  const navLinks = $$('.nav a');
  const sections = navLinks.map(a => $(a.getAttribute('href'))).filter(Boolean);
  function spyNav(y) {
    let idx = 0;
    sections.forEach((sec, i) => {
      if (sec.getBoundingClientRect().top <= 140) idx = i;
    });
    navLinks.forEach((a, i) => a.classList.toggle('is-active', i === idx));
  }

  /* ---------- mobile drawer ---------- */
  const drawer = $('#drawer');
  const burger = $('#burger');
  const setDrawer = open => {
    if (!drawer) return;
    drawer.classList.toggle('open', open);
    drawer.setAttribute('aria-hidden', String(!open));
    if (burger) burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  };
  if (burger) burger.addEventListener('click', () => setDrawer(!drawer.classList.contains('open')));
  $$('[data-close]').forEach(el => el.addEventListener('click', () => setDrawer(false)));
  $$('#drawer a').forEach(a => a.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setDrawer(false); });

  /* ---------- gold particles in hero ---------- */
  const pWrap = $('#particles');
  if (pWrap && !reduce) {
    const n = window.innerWidth < 700 ? 12 : 26;
    let html = '';
    for (let i = 0; i < n; i++) {
      const left = Math.random() * 100;
      const dur = 12 + Math.random() * 16;
      const delay = -Math.random() * 26;
      const size = 2 + Math.random() * 4;
      const op = 0.25 + Math.random() * 0.5;
      html += `<i style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s;opacity:${op}"></i>`;
    }
    pWrap.innerHTML = html;
  }

  /* ---------- reveal on scroll (scroll-driven: never skips an element) ---------- */
  const revealEls = $$('[data-reveal]');
  if (!reduce) {
    let queued = false;
    const staggerGroups = new Map();

    const showOne = el => {
      if (el.classList.contains('in')) return;
      const parent = el.parentElement;
      let idx = 0;
      if (parent) {
        const sibs = Array.from(parent.children).filter(c => c.hasAttribute('data-reveal'));
        if (sibs.length > 1) {
          const n = staggerGroups.get(parent) || 0;
          staggerGroups.set(parent, n + 1);
          idx = n;
        }
      }
      el.style.transitionDelay = Math.min(idx * 90, 540) + 'ms';
      el.classList.add('in');
    };

    const checkReveals = () => {
      queued = false;
      const vh = window.innerHeight;
      for (let i = 0; i < revealEls.length; i++) {
        const el = revealEls[i];
        if (el.classList.contains('in')) continue;
        const r = el.getBoundingClientRect();
        // reveal when any part of it is inside the trigger band,
        // or when it has already been scrolled past (guards fast scrolling)
        if (r.top < vh * 0.92 && r.bottom > 0) showOne(el);
        else if (r.bottom <= 0) { el.style.transitionDelay = '0ms'; el.classList.add('in'); }
      }
    };

    const queueCheck = () => { if (!queued) { queued = true; requestAnimationFrame(checkReveals); } };
    window.addEventListener('scroll', queueCheck, { passive: true });
    window.addEventListener('resize', queueCheck);
    window.addEventListener('load', queueCheck);
    document.addEventListener('DOMContentLoaded', queueCheck);
    queueCheck();
    // safety net for slow-loading images / late layout shifts
    setTimeout(checkReveals, 600);
    setTimeout(checkReveals, 1600);
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------- animated counters ---------- */
  const counters = $$('.count');
  const runCount = el => {
    const target = parseFloat(el.dataset.to || '0');
    const dur = 1500;
    const t0 = performance.now();
    const tick = now => {
      const p = Math.min(1, (now - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = Math.round(target * eased);
      el.textContent = target >= 1000 ? val.toLocaleString('en-IN') : val;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  if (!reduce && counters.length) {
    let done = false;
    const checkCounters = () => {
      if (done) return;
      const vh = window.innerHeight;
      const anyVisible = counters.some(c => {
        const r = c.getBoundingClientRect();
        return r.top < vh * 0.9 && r.bottom > 0;
      });
      if (anyVisible) { done = true; counters.forEach(runCount); window.removeEventListener('scroll', onC); }
    };
    const onC = () => checkCounters();
    window.addEventListener('scroll', onC, { passive: true });
    setTimeout(checkCounters, 800);
  } else {
    counters.forEach(c => c.textContent = c.dataset.to);
  }

  /* ---------- subtle tilt on service cards ---------- */
  if (!reduce && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    $$('[data-tilt]').forEach(card => {
      card.addEventListener('pointermove', e => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `translateY(-10px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 4).toFixed(2)}deg)`;
      });
      card.addEventListener('pointerleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- testimonials carousel ---------- */
  const track = $('#testiTrack');
  const dotsWrap = $('#testiDots');
  if (track) {
    const slides = $$('.testi__slide', track);
    let index = 0;
    let perView = window.innerWidth >= 900 ? 3 : 1;
    let timer = null;

    const maxIndex = () => Math.max(0, slides.length - perView);

    const buildDots = () => {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = '';
      for (let i = 0; i <= maxIndex(); i++) {
        const b = document.createElement('button');
        b.className = 'testi__dot';
        b.setAttribute('aria-label', `Go to testimonial group ${i + 1}`);
        b.addEventListener('click', () => { go(i); restart(); });
        dotsWrap.appendChild(b);
      }
    };

    const paint = () => {
      // each slide is 1/perView of the viewport width, so moving one slide
      // means translating the track by exactly one slide width
      track.style.transform = `translate3d(-${index * (100 / perView)}%,0,0)`;
      $$('.testi__dot', dotsWrap || document).forEach((d, i) => d.classList.toggle('on', i === index));
    };

    const go = i => {
      index = (i + maxIndex() + 1) % (maxIndex() + 1);
      paint();
    };

    const next = () => go(index + 1);
    const prev = () => go(index - 1);
    const restart = () => {
      if (reduce) return;
      clearInterval(timer);
      timer = setInterval(next, 6000);
    };

    $('#tNext')?.addEventListener('click', () => { next(); restart(); });
    $('#tPrev')?.addEventListener('click', () => { prev(); restart(); });

    /* swipe */
    let sx = 0, dragging = false;
    track.addEventListener('pointerdown', e => { dragging = true; sx = e.clientX; });
    track.addEventListener('pointerup', e => {
      if (!dragging) return;
      dragging = false;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 45) { dx < 0 ? next() : prev(); restart(); }
    });
    track.addEventListener('pointercancel', () => { dragging = false; });

    const layout = () => {
      const np = window.innerWidth >= 900 ? 3 : 1;
      if (np !== perView) { perView = np; index = Math.min(index, maxIndex()); buildDots(); paint(); }
    };

    buildDots(); paint(); restart();
    window.addEventListener('resize', layout);
    track.parentElement.addEventListener('mouseenter', () => clearInterval(timer));
    track.parentElement.addEventListener('mouseleave', restart);
  }

  /* ---------- lightbox for Our Work ---------- */
  const lbox = $('#lbox');
  const lboxImg = $('#lboxImg');
  $$('.work-item').forEach(fig => {
    fig.addEventListener('click', () => {
      const img = fig.querySelector('img');
      if (!img || !lbox || !lboxImg) return;
      lboxImg.src = img.currentSrc || img.src;
      lboxImg.alt = img.alt || '';
      lbox.classList.add('open');
      lbox.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  });
  const closeLbox = () => {
    if (!lbox) return;
    lbox.classList.remove('open');
    lbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };
  $('#lboxClose')?.addEventListener('click', closeLbox);
  lbox?.addEventListener('click', e => { if (e.target === lbox) closeLbox(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLbox(); });

  /* ---------- enquiry form > WhatsApp (fallback: email) ----------
     Free, no backend and no API keys: the form composes a tidy
     message and opens WhatsApp with it pre-filled. If WhatsApp is
     unavailable, the visitor can send the same details by email. */
  const form = $('#enquiryForm');
  if (form) {
    const CFG = window.KLT_CONTACT || {};
    const digits = v => String(v || '').replace(/\D/g, '');
    const langOf = () => document.documentElement.getAttribute('lang') || 'en';

    const buildMessage = () => {
      const val = id => (form.querySelector(id)?.value || '').trim();
      const sel = form.querySelector('#fservice');
      const service = sel ? sel.options[sel.selectedIndex].textContent.trim() : '';
      const dateRaw = val('#fdate');

      const S = {
        en: { title: 'New enquiry', name: 'Name', phone: 'Phone', email: 'Email', service: 'Wanted', date: 'Preferred date', budget: 'Budget', notes: 'Notes', sent: 'Sent from the Kalpana website' },
        hi: { title: 'नई पूछताछ', name: 'नाम', phone: 'फ़ोन', email: 'ईमेल', service: 'आवश्यकता', date: 'पसंदीदा तारीख', budget: 'बजट', notes: 'विवरण', sent: 'कल्पना वेबसाइट से भेजा गया' },
        mr: { title: 'नवीन चौकशी', name: 'नाव', phone: 'फोन', email: 'ईमेल', service: 'आवश्यकता', date: 'पसंतीची तारीख', budget: 'बजेट', notes: 'तपशील', sent: 'कल्पना वेबसाइटवरून पाठवले' },
        gu: { title: 'નવી પૂછપરછ', name: 'નામ', phone: 'ફોન', email: 'ઈમેલ', service: 'જરૂરિયાત', date: 'પસંદગીની તારીખ', budget: 'બજેટ', notes: 'વિગત', sent: 'કલ્પના વેબસાઇટ પરથી મોકલેલું' }
      };
      const t = S[langOf()] || S.en;

      let date = dateRaw;
      if (dateRaw) {
        const d = new Date(dateRaw + 'T00:00:00');
        if (!isNaN(d)) date = d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
      }

      const lines = [
        '*' + t.title + ' — ' + (CFG.business || 'Kalpana Ladies Tailor') + '*',
        '',
        '*' + t.name + ':* ' + val('#fname'),
        '*' + t.phone + ':* ' + val('#fphone')
      ];
      if (val('#femail')) lines.push('*' + t.email + ':* ' + val('#femail'));
      lines.push('*' + t.service + ':* ' + service);
      if (date) lines.push('*' + t.date + ':* ' + date);
      if (val('#fbudget')) lines.push('*' + t.budget + ':* ' + val('#fbudget'));
      if (val('#fmsg')) lines.push('', '*' + t.notes + ':*', val('#fmsg'));
      lines.push('', '_' + t.sent + '_');
      return lines.join('\n');
    };

    const validate = () => {
      let ok = true;
      ['#fname', '#fphone'].forEach(id => {
        const f = form.querySelector(id);
        if (!f) return;
        const bad = !f.value.trim() || (id === '#fphone' && digits(f.value).length < 8);
        f.classList.toggle('is-invalid', bad);
        if (bad) ok = false;
      });
      const first = form.querySelector('.is-invalid');
      if (first) first.focus();
      return ok;
    };

    form.querySelectorAll('input,textarea').forEach(f => {
      f.addEventListener('input', () => f.classList.remove('is-invalid'));
    });

    const showStatus = (html, kind) => {
      const box = $('#formOk');
      if (!box) return;
      box.innerHTML = html;
      box.className = 'form__ok show' + (kind ? ' form__ok--' + kind : '');
      clearTimeout(box._t);
      box._t = setTimeout(() => box.classList.remove('show'), 15000);
    };

    const sendEmail = () => {
      const sel = form.querySelector('#fservice');
      const subject = encodeURIComponent((CFG.business || 'Kalpana') + ' — ' + (sel ? sel.selectedOptions[0].textContent.trim() : 'Enquiry'));
      const body = encodeURIComponent(buildMessage().replace(/[*_]/g, ''));
      window.location.href = 'mailto:' + CFG.email + '?subject=' + subject + '&body=' + body;
    };

    form.addEventListener('submit', e => {
      e.preventDefault();
      if (!validate()) return;

      const number = digits(CFG.whatsapp);
      if (number.length < 10) {
        showStatus('WhatsApp number is not set yet — add it in <code>js/config.js</code>. Meanwhile you can email ' +
          '<a href="mailto:' + CFG.email + '">' + CFG.email + '</a>', 'warn');
        return;
      }

      const text = encodeURIComponent(buildMessage());
      const url = 'https://wa.me/' + number + '?text=' + text;
      const win = window.open(url, '_blank', 'noopener');
      if (!win) window.location.href = url;

      showStatus('<b>Opening WhatsApp…</b> your message is written and ready — just press send in WhatsApp. ' +
        'No WhatsApp? <a href="#" id="useEmail">Send the same details by email</a>.', 'ok');

      const mail = $('#useEmail');
      if (mail) mail.addEventListener('click', ev => { ev.preventDefault(); sendEmail(); });

      const msg = form.querySelector('#fmsg');
      if (msg) msg.value = '';
    });

    /* keep the WhatsApp shortcut in the contact panel in sync with the config */
    const waNumber = digits(CFG.whatsapp);
    $$('[data-wa]').forEach(a => {
      if (waNumber.length >= 10) a.setAttribute('href', 'https://wa.me/' + waNumber);
    });
  }

  /* ---------- smooth anchor offset for sticky header ---------- */
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (!id || id === '#') return;
      const target = $(id);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 74;
      window.scrollTo({ top, behavior: reduce ? 'auto' : 'smooth' });
    });
  });

  onScroll();
})();
