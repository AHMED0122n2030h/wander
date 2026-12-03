// WANDER: GSAP + ScrollTrigger motion.
import { STORY, IMG } from './destinations.js';
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((n) => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach((tok) => {
          if (!tok) return;
          if (/^\s+$/.test(tok)) { frag.appendChild(document.createTextNode(' ')); return; }
          const w = document.createElement('span'); w.className = 'w'; const i = document.createElement('span'); i.className = 'wi'; i.textContent = tok; w.appendChild(i); frag.appendChild(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
  };
  walk(el);
  return $$('.wi', el);
}

export function initAnimations() {
  gsap.registerPlugin(ScrollTrigger);
  if (reduced()) { initStory(true); initCounts(true); return; }
  const mm = gsap.matchMedia();

  // split headings
  $$('.split-lines').forEach((el) => {
    const words = splitWords(el);
    gsap.from(words, { yPercent: 115, duration: 1.1, ease: 'power4.out', stagger: .04, scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });
  $$('.reveal').forEach((el) => gsap.from(el, { y: 36, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));

  // destinations: masked reveal + stagger
  $$('.dest').forEach((el, i) => {
    gsap.from(el.querySelector('.dest__frame'), { clipPath: 'inset(0 0 100% 0)', duration: 1.3, ease: 'power4.inOut', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
    gsap.from(el.querySelector('.dest__info'), { y: 40, opacity: 0, duration: 1, delay: .25, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%', once: true } });
  });

  // hero
  const heroTl = gsap.timeline({ paused: true, delay: .1 });
  heroTl.from('.hero__layer--img img', { scale: 1.25, duration: 2.6, ease: 'power3.out' }, 0)
    .from('.hero__eyebrow', { y: 20, opacity: 0, duration: 1 }, .3)
    .from('.hero__title .line__in', { yPercent: 110, duration: 1.4, ease: 'power4.out', stagger: .15 }, .4)
    .from('.hero__copy, .hero__cta > *', { y: 24, opacity: 0, duration: 1, stagger: .12, ease: 'power3.out', clearProps: 'transform,opacity' }, 1)
    .from('.hero__meta, .scroll-ind', { opacity: 0, y: 20, duration: 1.2 }, 1.3)
    .from('.site-header .logo, .site-header .nav, .site-header .burger', { y: -24, opacity: 0, duration: 1, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity' }, 1.1);
  window.__heroIn = () => heroTl.play();
  gsap.to('.hero__layer--img', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__content', { yPercent: -18, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom 20%', scrub: true } });
  gsap.to('.hero__layer--haze', { xPercent: -8, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  if (matchMedia('(hover:hover) and (pointer:fine)').matches) {
    const qx = gsap.quickTo('.hero__layer--img', 'x', { duration: 1.2, ease: 'power3' }), qy = gsap.quickTo('.hero__layer--img img', 'y', { duration: 1.2, ease: 'power3' });
    const hx = gsap.quickTo('.hero__layer--haze', 'x', { duration: 1.6, ease: 'power3' });
    $('.hero').addEventListener('pointermove', (e) => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; qx(x * -24); qy(y * -16); hx(x * 40); });
  }

  // experiences: unique scroll compositions
  $$('[data-exp]').forEach((art) => {
    const img = $('.exp__img', art), text = $('.exp__text', art);
    ScrollTrigger.create({ trigger: art, start: 'top 70%', once: true, onEnter: () => art.classList.add('in') });
    gsap.fromTo(img, { yPercent: -8, scale: 1.15 }, { yPercent: 8, scale: 1.05, ease: 'none', scrollTrigger: { trigger: art, start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.from(text.children, { y: 50, opacity: 0, stagger: .12, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: art, start: 'top 60%', once: true } });
  });
  mm.add('(min-width: 801px)', () => {
    gsap.fromTo('.exp--island .exp__frame', { clipPath: 'inset(18% 14% 18% 14%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.exp--island', start: 'top 85%', end: 'top 15%', scrub: true } });
    gsap.fromTo('.exp--culture .exp__frame--small', { yPercent: 25 }, { yPercent: -25, ease: 'none', scrollTrigger: { trigger: '.exp--culture', start: 'top bottom', end: 'bottom top', scrub: true } });
    gsap.fromTo('.exp--wellness .exp__ring', { clipPath: 'circle(18% at 50% 50%)' }, { clipPath: 'circle(70% at 50% 50%)', ease: 'none', scrollTrigger: { trigger: '.exp--wellness', start: 'top 80%', end: 'center 40%', scrub: true } });
    gsap.fromTo('.exp--stay .exp__frame', { clipPath: 'inset(30% 0% 30% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: { trigger: '.exp--stay', start: 'top 85%', end: 'top 20%', scrub: true } });
  });
  mm.add('(max-width: 800px)', () => {
    $$('.exp__frame, .exp__ring').forEach((f) => gsap.from(f, { clipPath: 'inset(12% 8% 12% 8%)', duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 85%', once: true } }));
  });

  // why
  gsap.from('.why__item', { y: 40, opacity: 0, stagger: .12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.why__list', start: 'top 80%', once: true } });
  const route = $('.why__route'); if (route) { const L = route.getTotalLength(); gsap.set(route, { strokeDasharray: L, strokeDashoffset: L }); gsap.to(route, { strokeDashoffset: 0, duration: 3, ease: 'power2.inOut', scrollTrigger: { trigger: '.why__art', start: 'top 80%', once: true } }); }
  gsap.to('.why__needle', { rotation: 360, transformOrigin: '50% 50%', duration: 40, repeat: -1, ease: 'none' });

  // packages, journal
  gsap.from('.pk', { y: 60, opacity: 0, stagger: .15, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.pk-grid', start: 'top 80%', once: true } });
  $$('.jr').forEach((el) => gsap.from(el, { y: 60, opacity: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));

  // finale
  gsap.fromTo('.finale__media img', { yPercent: -12, scale: 1.12 }, { yPercent: 12, scale: 1.02, ease: 'none', scrollTrigger: { trigger: '.finale', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.footer__word', { yPercent: 40, opacity: 0, duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: '.footer__word', start: 'top 100%', once: true } });

  initStory(false); initCounts(false);
}

function initCounts(isReduced) {
  $$('[data-count]').forEach((el) => {
    const end = +el.dataset.count; if (isReduced) { el.textContent = end; return; }
    const o = { v: 0 }; gsap.to(o, { v: end, duration: 2, ease: 'power2.out', onUpdate: () => (el.textContent = Math.round(o.v)), scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
}

function initStory(isReduced) {
  const wrap = $('#story-layers'), pin = $('#story-pin'); if (!wrap) return;
  wrap.innerHTML = STORY.map((s, i) => `<div class="story__layer" data-i="${i}"><img src="${IMG(s.img)}" alt="" ${i ? 'loading="lazy"' : ''} width="1920" height="1080"></div>`).join('');
  const layers = $$('.story__layer', wrap), tint = $('#story-tint');
  const els = { coords: $('#story-coords'), title: $('#story-title'), text: $('#story-text'), no: $('#story-no'), bar: $('#story-bar'), ch: $('#story-chapter') };
  const N = STORY.length; let cur = -1;
  function show(i) {
    if (i === cur) return; const first = cur === -1; cur = i; const s = STORY[i];
    const swap = () => { els.coords.textContent = s.coords; els.title.textContent = s.title; els.text.textContent = s.text; els.no.textContent = String(i + 1).padStart(2, '0'); };
    if (first || isReduced) { swap(); } else {
      gsap.to(els.ch, { opacity: 0, y: -16, duration: .3, onComplete: () => { swap(); gsap.fromTo(els.ch, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .8, ease: 'power3.out' }); } });
    }
    layers.forEach((l, k) => {
      const on = k === i;
      gsap.to(l, { opacity: on ? 1 : 0, scale: on ? 1 : 1.08, duration: isReduced ? 0 : 1.2, ease: 'power2.inOut', overwrite: 'auto' });
      l.style.zIndex = on ? 2 : 1;
    });
    gsap.to(tint, { backgroundColor: s.tint, duration: isReduced ? 0 : 1.2, ease: 'power2.inOut' });
  }
  gsap.set(layers, { opacity: 0 }); show(0);
  ScrollTrigger.create({
    trigger: '#story', start: 'top top', end: () => '+=' + (innerHeight * (N - 1) * 0.9), pin: pin, scrub: true, anticipatePin: 1,
    onUpdate: (self) => { const p = self.progress; show(Math.min(N - 1, Math.round(p * (N - 1)))); els.bar.style.transform = `scaleX(${p})`; },
  });
}
