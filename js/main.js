// WANDER: orchestration.
import { DESTS, byId, PACKAGES, JOURNAL, IMG, renderDestinations, destDetailHTML, renderPackages, renderCompare, packageDetailHTML, renderJournal, articleHTML, renderVoices, VOICES } from './destinations.js';
import { initNavigation, initOverlay, openOverlay, closeOverlay, initCursor, initMagnetic, setLenis, scrollToTarget } from './navigation.js';
import { initPlanner } from './journey-planner.js';
import { initAnimations } from './animations.js';
import { CREDITS } from './credits.js';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

let lenis = null;
if (window.Lenis && !reduced) {
  lenis = new Lenis({ duration: 1.15, smoothWheel: true, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
  gsap.ticker.add((t) => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
  lenis.on('scroll', () => window.ScrollTrigger && ScrollTrigger.update());
  setLenis(lenis);
}

/* ---------- content ---------- */
const planner = initPlanner();
initOverlay();
initNavigation();

function openDest(id) {
  const d = byId[id]; if (!d) return;
  openOverlay(destDetailHTML(d));
}
renderDestinations(openDest);
renderPackages((id) => openOverlay(packageDetailHTML(PACKAGES.find((p) => p.id === id))), () => {
  const ids = $$('[data-compare]:checked').map((c) => c.dataset.compare); renderCompare(ids);
});
renderCompare([]);
renderJournal((id) => openOverlay(articleHTML(JOURNAL.find((a) => a.id === id))));
renderVoices();

/* overlay content actions (delegated) */
document.addEventListener('click', (e) => {
  const plan = e.target.closest('[data-plan]'), atl = e.target.closest('[data-atlas]'), go = e.target.closest('[data-goto-dest]'), od = e.target.closest('[data-open-dest]'), lg = e.target.closest('[data-open-legal]');
  if (plan) { closeOverlay(); planner.preselect(byId[plan.dataset.plan].id); setTimeout(() => scrollToTarget('#plan'), 200); }
  else if (atl) { closeOverlay(); setTimeout(() => { scrollToTarget('#atlas'); setTimeout(() => selectDest(atl.dataset.atlas), 900); }, 200); }
  else if (go) { const d = byId[go.dataset.gotoDest]; $('#ov-body').innerHTML = destDetailHTML(d); $('#ov-panel').scrollTop = 0; }
  else if (od) { e.preventDefault(); openDest(od.dataset.openDest); }
  else if (lg) { e.preventDefault(); openLegal(lg.dataset.openLegal); }
});

function openLegal(kind) {
  const T = {
    privacy: ['Privacy', '<p>Wander is a fictional brand and this site is a design demonstration. The newsletter and planner forms run entirely in your browser. Nothing you enter is sent anywhere or stored.</p>'],
    terms: ['Terms', '<p>This website is a demonstration. Journeys, prices, itineraries and testimonials are illustrative and fictional. Nothing on this site is an offer, a quote or a booking, and no flight prices or hotel availability are shown.</p>'],
    credits: ['Photo credits', '<p>Photographs are from Wikimedia Commons under their respective licences. Earth textures are from the three.js examples (MIT).</p><ul class="credits">' + CREDITS.map((c) => `<li>${esc(c.title)}: ${esc(c.artist || 'Unknown')} (${esc(c.license || 'see source')})</li>`).join('') + '</ul>'],
  }[kind];
  openOverlay(`<div class="ov-art ov-legal"><div class="ov-art__body"><p class="eyebrow">Wander</p><h2 id="ov-title" class="display">${T[0]}</h2>${T[1]}</div></div>`);
}

/* ---------- atlas ---------- */
let atlas = null, route = [], current = null;
const chips = $('#atlas-chips');
chips.innerHTML = DESTS.map((d) => `<li><button type="button" class="chip-btn" data-chip="${d.id}"><i>${d.no}</i>${esc(d.name)}</button></li>`).join('');
chips.addEventListener('click', (e) => { const b = e.target.closest('[data-chip]'); if (b) selectDest(b.dataset.chip); });

function selectDest(id, fromGlobe) {
  const d = byId[id]; if (!d) return; current = id;
  $('#atlas-empty').hidden = true; $('#atlas-body').hidden = false;
  const img = $('#atlas-photo'); img.src = IMG(d.img); img.alt = d.alt;
  $('#atlas-country').textContent = d.country + ' · ' + d.coords;
  $('#atlas-name').textContent = d.name; $('#atlas-desc').textContent = d.desc;
  $('#atlas-exp').innerHTML = d.exps.map((x) => `<li>${esc(x)}</li>`).join('');
  $$('.chip-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.chip === id));
  updRouteBtn();
  if (atlas && !fromGlobe) atlas.select(id, true);
  if (window.gsap && !reduced) gsap.fromTo('#atlas-body', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .6, ease: 'power3.out' });
}
function updRouteBtn() { $('#atlas-route').textContent = route.includes(current) ? 'Remove from route' : 'Add to route'; }
function updRoute() {
  $('#atlas-route-text').textContent = route.length ? route.map((id) => byId[id].name).join('  →  ') : 'No stops yet';
  atlas && atlas.setRoute(route); updRouteBtn();
}
$('#atlas-explore').addEventListener('click', () => current && openDest(current));
$('#atlas-route').addEventListener('click', () => { if (!current) return; route = route.includes(current) ? route.filter((x) => x !== current) : [...route, current]; updRoute(); });
$('#atlas-clear').addEventListener('click', () => { route = []; updRoute(); });
$('#atlas-reset').addEventListener('click', () => { atlas && atlas.reset(); });

let atlasTried = false;
async function bootAtlas() {
  if (atlasTried) return; atlasTried = true;
  try {
    const g = await import('./globe.js');
    if (!g.webglOK()) throw new Error('no webgl');
    atlas = g.createAtlas({ canvas: $('#atlas-canvas'), labelsEl: $('#atlas-labels'), onSelect: (id) => selectDest(id, true) });
    if (current) atlas.select(current, true); if (route.length) atlas.setRoute(route);
  } catch (e) {
    $('#atlas-fallback').hidden = false; $('#atlas-canvas').hidden = true; $('#atlas-reset').hidden = true;
  }
}
new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { bootAtlas(); io.disconnect(); } }, { rootMargin: '800px 0px' }).observe($('#atlas'));

/* ---------- voices ---------- */
(function voices() {
  const slides = $$('.voice'), dots = $$('#v-dots button'); let i = 0, timer = null, hover = false;
  slides.forEach((s, k) => { s.setAttribute('aria-hidden', k !== 0); });
  function go(n, dir = 1) {
    const prev = slides[i]; i = (n + slides.length) % slides.length; const next = slides[i];
    dots.forEach((d, k) => { d.classList.toggle('is-on', k === i); d.setAttribute('aria-current', k === i); });
    slides.forEach((s) => s.setAttribute('aria-hidden', s !== next));
    if (reduced || !window.gsap) { prev.classList.remove('is-on'); next.classList.add('is-on'); return; }
    if (prev !== next) { gsap.to(prev, { opacity: 0, x: -40 * dir, duration: .6, ease: 'power2.in', onComplete: () => prev.classList.remove('is-on') }); }
    next.classList.add('is-on'); gsap.fromTo(next, { opacity: 0, x: 60 * dir }, { opacity: 1, x: 0, duration: 1, delay: .35, ease: 'power3.out' });
  }
  slides[0].classList.add('is-on'); dots[0].classList.add('is-on');
  $('#v-prev').addEventListener('click', () => { go(i - 1, -1); restart(); }); $('#v-next').addEventListener('click', () => { go(i + 1); restart(); });
  dots.forEach((d, k) => d.addEventListener('click', () => { go(k, k > i ? 1 : -1); restart(); }));
  const sl = $('#voices-slider'); sl.addEventListener('mouseenter', () => (hover = true)); sl.addEventListener('mouseleave', () => (hover = false));
  sl.setAttribute('tabindex', '0'); sl.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { go(i + 1); restart(); } if (e.key === 'ArrowLeft') { go(i - 1, -1); restart(); } });
  function restart() { clearInterval(timer); if (!reduced) timer = setInterval(() => { if (!hover && !document.hidden) go(i + 1); }, 7500); }
  restart();
})();

/* ---------- newsletter ---------- */
$('#newsletter').addEventListener('submit', (e) => {
  e.preventDefault(); const inp = $('#nl-email'), msg = $('#nl-msg'), v = inp.value.trim();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
  msg.className = 'newsletter__msg ' + (ok ? 'ok' : 'bad'); inp.setAttribute('aria-invalid', !ok);
  msg.textContent = ok ? 'Thank you. This is a demonstration, so nothing was saved or sent.' : (v ? 'That email address does not look right. Please check it.' : 'Please enter your email address.');
  if (ok) inp.value = '';
});

/* ---------- intro ---------- */
const intro = $('#intro');
let introGlobe = null, introDone = false;
function finishIntro(fast) {
  if (introDone) return; introDone = true;
  const end = () => {
    intro.classList.add('is-gone'); intro.setAttribute('aria-hidden', 'true'); document.body.classList.remove('is-intro');
    lenis && lenis.start(); introGlobe && setTimeout(() => introGlobe.dispose(), 300);
    if (window.__heroIn) window.__heroIn(); ScrollTrigger.refresh();
  };
  if (fast || reduced || !window.gsap) { end(); return; }
  const tl = gsap.timeline({ onComplete: end });
  tl.to('.intro__ui', { opacity: 0, duration: .6, ease: 'power2.in' }, 0);
  if (introGlobe) tl.to(introGlobe.camera.position, { z: 2.35, duration: 2.2, ease: 'power3.inOut' }, 0);
  tl.to('.intro__flash', { opacity: 1, duration: 1.1, ease: 'power2.in' }, 1.1);
  tl.to(intro, { opacity: 0, duration: 1, ease: 'power2.out' }, 2.3);
}
async function bootIntro() {
  lenis && lenis.stop();
  const count = $('#intro-count');
  const prog = { v: 0 };
  const ui = gsap.timeline();
  ui.from('.intro__kicker', { opacity: 0, y: 14, duration: 1.2, ease: 'power3.out' }, 0.6)
    .from('.intro__logo span', { yPercent: 120, opacity: 0, duration: 1.4, ease: 'power4.out', stagger: .09 }, 0.9)
    .from('.intro__meta', { opacity: 0, duration: 1.2 }, 1.2)
    .from('.intro__enter', { opacity: 0, y: 16, duration: 1 }, 3.2);
  gsap.to(prog, { v: 100, duration: 3.2, ease: 'power1.inOut', onUpdate: () => (count.textContent = String(Math.round(prog.v)).padStart(3, '0')) });
  gsap.from('#intro-canvas', { opacity: 0, duration: 3, ease: 'power2.out' });
  try {
    const g = await import('./globe.js');
    if (g.webglOK()) introGlobe = g.createIntroGlobe($('#intro-canvas'));
    else intro.classList.add('no-webgl');
    if (introGlobe) gsap.fromTo(introGlobe.camera.position, { z: 7.4 }, { z: 3.9, duration: 7, ease: 'power2.out' });
  } catch (e) { intro.classList.add('no-webgl'); console.warn('Intro globe unavailable', e); }
  setTimeout(() => finishIntro(), 14000);
}
$('#intro-enter').addEventListener('click', () => finishIntro());
$('#intro-skip').addEventListener('click', () => finishIntro(true));
document.addEventListener('keydown', (e) => { if (!introDone && (e.key === 'Escape' || e.key === 'Enter')) finishIntro(e.key === 'Escape'); });

initAnimations();
initCursor(); initMagnetic();
if (reduced || !window.gsap) { finishIntro(true); } else bootIntro();
window.addEventListener('load', () => window.ScrollTrigger && ScrollTrigger.refresh());
document.querySelectorAll('.menu__nav a').forEach(() => {});
