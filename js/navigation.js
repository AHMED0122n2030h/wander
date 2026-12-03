// WANDER: navigation, overlay, custom cursor, magnetic buttons.
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let lenisRef = null;
export function setLenis(l) { lenisRef = l; }

export function scrollToTarget(target, opts = {}) {
  const el = typeof target === 'string' ? $(target) : target; if (!el) return;
  if (lenisRef && !reduced()) lenisRef.scrollTo(el, { offset: opts.offset ?? 0, duration: 1.6, easing: (t) => 1 - Math.pow(1 - t, 4) });
  else el.scrollIntoView({ behavior: 'auto', block: 'start' });
}

/* ---------- Menu ---------- */
export function initNavigation() {
  const burger = $('#burger'), menu = $('#menu'), header = $('#site-header');
  let open = false, lastFocus = null;
  const items = $$('.menu__nav a');
  function setMenu(v) {
    if (v === open) return; open = v;
    burger.setAttribute('aria-expanded', v); burger.setAttribute('aria-label', v ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', !v); document.body.classList.toggle('menu-open', v);
    if (v) { lastFocus = document.activeElement; lenisRef && lenisRef.stop(); menu.classList.add('is-open'); items[0].focus({ preventScroll: true });
      window.gsap && !reduced() && gsap.fromTo(items, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .8, stagger: .06, ease: 'power3.out', delay: .15 });
    } else { lenisRef && lenisRef.start(); menu.classList.remove('is-open'); lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true }); }
  }
  burger.addEventListener('click', () => setMenu(!open));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) setMenu(false);
    if (e.key === 'Tab' && open) {
      const f = [burger, ...items]; const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
    }
  });
  // anchors
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]'); if (!a) return;
    const h = a.getAttribute('href');
    if (a.hasAttribute('data-noop') || h === '#') { e.preventDefault(); return; }
    const t = $(h); if (!t) return;
    e.preventDefault();
    if (open) { setMenu(false); setTimeout(() => scrollToTarget(t), 350); } else scrollToTarget(t);
    history.replaceState(null, '', h);
  });
  // header state
  let lastY = 0;
  const onScroll = () => {
    const y = window.scrollY; header.classList.toggle('is-solid', y > 60);
    header.classList.toggle('is-hidden', y > lastY && y > 500 && !open); lastY = y;
  };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  // active link
  const links = $$('.nav a[data-nav]');
  const map = links.map((a) => [a, $(a.getAttribute('href'))]).filter((x) => x[1]);
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((en) => {
      const m = map.find((x) => x[1] === en.target); if (m) m[0].classList.toggle('is-current', en.isIntersecting);
    }), { rootMargin: '-45% 0px -50% 0px' });
    map.forEach((x) => io.observe(x[1]));
  }
  return { closeMenu: () => setMenu(false) };
}

/* ---------- Overlay ---------- */
const ov = () => $('#overlay');
let ovOpen = false, ovFocus = null;
export function openOverlay(html, { onOpen } = {}) {
  const o = ov(), body = $('#ov-body'), panel = $('#ov-panel');
  ovFocus = document.activeElement;
  body.innerHTML = html; panel.scrollTop = 0;
  o.classList.add('is-open'); o.setAttribute('aria-hidden', 'false'); ovOpen = true;
  document.body.classList.add('overlay-open'); lenisRef && lenisRef.stop();
  if (window.gsap && !reduced()) {
    gsap.fromTo(panel, { clipPath: 'inset(8% 8% 8% 8% round 24px)', opacity: 0, y: 30 }, { clipPath: 'inset(0% 0% 0% 0% round 0px)', opacity: 1, y: 0, duration: .8, ease: 'power3.out' });
    gsap.from(body.querySelectorAll('.ov-dest__head > *, .ov-art__body > *'), { y: 30, opacity: 0, stagger: .07, duration: .8, delay: .25, ease: 'power3.out' });
  }
  setTimeout(() => (panel.querySelector('.overlay__close') || panel).focus({ preventScroll: true }), 50);
  onOpen && onOpen(body);
}
export function closeOverlay() {
  if (!ovOpen) return; ovOpen = false;
  const o = ov(); o.classList.remove('is-open'); o.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('overlay-open'); lenisRef && lenisRef.start();
  ovFocus && ovFocus.focus && ovFocus.focus({ preventScroll: true });
}
export function initOverlay() {
  const o = ov();
  o.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeOverlay(); });
  document.addEventListener('keydown', (e) => {
    if (!ovOpen) return;
    if (e.key === 'Escape') closeOverlay();
    if (e.key === 'Tab') {
      const f = $$('button, a[href], [tabindex="0"]', $('#ov-panel')).filter((x) => !x.disabled && x.offsetParent !== null);
      if (!f.length) return; const i = f.indexOf(document.activeElement);
      if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && (i === f.length - 1 || i === -1)) { e.preventDefault(); f[0].focus(); }
    }
  });
}
export const isOverlayOpen = () => ovOpen;

/* ---------- Cursor + magnetic ---------- */
export function initCursor() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || reduced() || !window.gsap) return;
  const c = $('.cursor'); document.body.classList.add('has-cursor');
  const dot = $('.cursor__dot'), ring = $('.cursor__ring'), label = $('.cursor__label');
  const xd = gsap.quickTo(dot, 'x', { duration: .1 }), yd = gsap.quickTo(dot, 'y', { duration: .1 });
  const xr = gsap.quickTo(ring, 'x', { duration: .45, ease: 'power3' }), yr = gsap.quickTo(ring, 'y', { duration: .45, ease: 'power3' });
  window.addEventListener('pointermove', (e) => { c.classList.add('is-on'); xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY); });
  document.addEventListener('pointerleave', () => c.classList.remove('is-on'));
  const hoverSel = 'a, button, .dest__btn, .jr__btn, label.chip, select, input, [data-magnetic]';
  document.addEventListener('pointerover', (e) => {
    const t = e.target.closest(hoverSel + ', canvas#atlas-canvas'); if (!t) return;
    c.classList.add('is-hover');
    if (t.matches('.dest__btn')) { label.textContent = 'Explore'; c.classList.add('is-label'); }
    else if (t.matches('.jr__btn')) { label.textContent = 'Read'; c.classList.add('is-label'); }
    else if (t.matches('canvas')) { label.textContent = 'Drag'; c.classList.add('is-label'); }
  });
  document.addEventListener('pointerout', (e) => { const t = e.target.closest(hoverSel + ', canvas#atlas-canvas'); if (t) c.classList.remove('is-hover', 'is-label'); });
}
export function initMagnetic() {
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches || reduced() || !window.gsap) return;
  $$('[data-magnetic]').forEach((el) => {
    el.addEventListener('pointermove', (e) => {
      const r = el.getBoundingClientRect(); const x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2);
      gsap.to(el, { x: x * .28, y: y * .38, duration: .4, ease: 'power3.out' });
    });
    el.addEventListener('pointerleave', () => gsap.to(el, { x: 0, y: 0, duration: .8, ease: 'elastic.out(1,.45)' }));
  });
}
