/* ============================================================
   SCISSORS & PIN-CUSHION CURSOR — shared by every page
   ============================================================ */
/* ---------- scissors & pin-cushion cursor ----------
   Default: a pair of scissors whose blade tip is the hotspot.
   Hover:   the scissors are replaced by a pin cushion (springy pop).
   Touch devices keep the normal CSS image cursor. */
(() => {
  const fine = window.matchMedia('(hover:hover) and (pointer:fine)');
  if (!fine.matches) return;

  const el = document.createElement('div');
  el.className = 'cursor-art';
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML =
    '<img class="sc" src="assets/cursor-scissors.png" alt="" draggable="false">' +
    '<img class="pc" src="assets/cursor-pins.png" alt="" draggable="false">';
  document.body.appendChild(el);
  document.documentElement.classList.add('has-art-cursor');

  const HOVER_SEL = 'a,button,[role="button"],label,select,summary,input[type="submit"],' +
    '.work-item,.testi__arrow,.testi__dot,.totop,.burger,.drawer__close,#lboxClose,' +
    '.lang__btn,.lang__chip,.lang__menu li,.svc,.price-card,.tcard';

  let mx = -100, my = -100;
  let cx = mx, cy = my;
  let visible = false;
  let spin = 0;

  window.addEventListener('pointermove', e => {
    if (e.pointerType === 'touch') return;
    if (!visible) {
      visible = true;
      cx = e.clientX; cy = e.clientY;
      el.classList.add('is-on');
    }
    mx = e.clientX; my = e.clientY;
    const t = e.target;
    el.classList.toggle('is-over', !!(t && t.closest && t.closest(HOVER_SEL)));
  }, { passive: true });

  document.addEventListener('pointerdown', () => el.classList.add('is-down'));
  document.addEventListener('pointerup', () => el.classList.remove('is-down'));
  document.addEventListener('pointerleave', () => { visible = false; el.classList.remove('is-on'); });
  window.addEventListener('blur', () => { visible = false; el.classList.remove('is-on'); });

  const tick = () => {
    const dx = mx - cx, dy = my - cy;
    cx += dx * 0.42;
    cy += dy * 0.42;
    // lean into the direction of travel, like a tool being swung
    const lean = Math.max(-9, Math.min(9, dx * 0.5));
    spin += (lean - spin) * 0.14;
    el.style.transform = `translate3d(${cx}px, ${cy}px, 0) rotate(${spin.toFixed(2)}deg)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
})();
