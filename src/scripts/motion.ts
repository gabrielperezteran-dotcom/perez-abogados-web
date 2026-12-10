// Lenguaje de movimiento "registro": primero la estructura (líneas), después los planos y por último el texto.
import { gsap, ScrollTrigger, SplitText, $, $$, motionOk, finePointer, clamp01 } from './lib';
import { initCase } from './case';
import { initStructure } from './structure';
import { initDefense } from './defense';
import { initHeader, initCommon } from './site';

function initNavSpy() {
  $$('[data-nav]').forEach((link) => {
    const section = document.getElementById(link.dataset.nav!);
    if (!section) return;
    ScrollTrigger.create({
      trigger: section, start: 'top 45%', end: 'bottom 45%',
      onToggle: (s) => (s.isActive ? link.setAttribute('aria-current', 'true') : link.removeAttribute('aria-current')),
    });
  });
}

/* Portada: intro de registro + vuelo de cámara a través del archivo */
function initHero() {
  if (!motionOk) return;
  const hero = $('[data-hero]');
  const world = $('[data-world]');
  const planes = $$('[data-plane]');
  const sheets = $$('[data-plane] .sheet');

  // La información aparece primero (en menos de un segundo); el archivo se construye detrás
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('[data-up]', { yPercent: 110, duration: 1.1, stagger: .08 }, .1)
    .from('[data-in]', { opacity: 0, y: 12, duration: .9, stagger: .06 }, .35)
    .fromTo('[data-stroke]', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: .9, ease: 'power2.inOut' }, .9)
    .fromTo('[data-reg]', { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: .9, ease: 'power3.inOut' }, 0)
    .to('[data-reg]', { opacity: 0, duration: .8 }, .9)
    .from('[data-floor]', { opacity: 0, duration: 2 }, .5)
    .from(sheets, { z: -1500, opacity: 0, duration: 2.2, stagger: { each: .06, from: 'random' } }, .3)
    .from('.rise', { attr: { y: 1072 }, duration: 1.4, ease: 'power3.inOut' }, .6)
    .from('.sweep', { attr: { width: 0 }, duration: .9, ease: 'power2.inOut' }, 1.6)
    .fromTo('.arc', { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.8, ease: 'power2.inOut' }, 1)
    .from('[data-hero-areas] li', { opacity: 0, y: 10, duration: .8, stagger: .05 }, .8);

  if (finePointer) {
    const rx = gsap.quickTo('[data-cam]', 'rotationX', { duration: 1.4, ease: 'power3.out' });
    const ry = gsap.quickTo('[data-cam]', 'rotationY', { duration: 1.4, ease: 'power3.out' });
    const lx = gsap.quickTo('[data-light]', 'x', { duration: 1.8, ease: 'power3.out' });
    hero.addEventListener('pointermove', (e) => {
      const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
      ry(nx * 7); rx(-ny * 5); lx(nx * 90);
    });
  }

  gsap.matchMedia().add({ desk: '(min-width: 861px)', mob: '(max-width: 860px)' }, (ctx) => {
    const depth = ctx.conditions?.desk ? 1150 : 800;
    const tl = gsap.timeline({ defaults: { ease: 'none' } });
    tl.to(world, { z: depth, duration: 1 }, 0)
      .to('[data-hero-copy]', { opacity: 0, y: -70, duration: .45 }, 0)
      .to('[data-floor]', { opacity: .25, duration: 1 }, 0)
      .to('[data-hero-areas]', { opacity: 0, duration: .2 }, 0);
    // Cada plano se desvanece justo antes de atravesar la cámara
    [...planes, $('[data-core]')].forEach((p) => {
      const z = Number(p.dataset.z);
      const t1 = clamp01((420 - z) / depth), t2 = clamp01((780 - z) / depth);
      if (t1 < 1) tl.to(p, { opacity: 0, duration: Math.max(.04, t2 - t1) }, t1);
    });
    ScrollTrigger.create({ trigger: hero, start: 'top top', end: () => '+=' + innerHeight * (ctx.conditions?.desk ? .75 : .5), pin: true, scrub: .6, animation: tl });
  });
}

/* El despacho: las palabras del titular llegan desde la profundidad y se enfocan */
function initDepth() {
  if (!motionOk) return;
  const depth = document.querySelector<HTMLElement>('[data-depth]');
  if (!depth) return;
  const split = SplitText.create(depth, { type: 'words' });
  gsap.from(split.words, { opacity: .06, filter: 'blur(10px)', z: -220, yPercent: 30, stagger: .1, ease: 'none', scrollTrigger: { trigger: depth, start: 'top 90%', end: 'top 50%', scrub: .6 } });
}

function initSections() {
  if (!motionOk) return;
  // Conocimiento / Compromiso: una línea separa las dos mitades del lema
  const pair = document.querySelector<HTMLElement>('[data-pair]');
  if (pair) {
    const tl = gsap.timeline({ scrollTrigger: { trigger: pair, start: 'top 80%', once: true } });
    tl.from(pair.querySelector('.pair-line'), { scaleY: 0, duration: 1.2, ease: 'expo.inOut' })
      .from(pair.querySelectorAll('article'), { x: (i) => (i ? 60 : -60), opacity: 0, duration: 1.3, ease: 'expo.out', stagger: .08 }, .5);
  }
  // Equipo: el retrato se abre como un plano y la imagen se asienta
  $$('[data-portrait]').forEach((el, i) => {
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 85%', once: true }, delay: i * .12 })
      .from(el, { clipPath: 'inset(100% 0 0 0)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath' })
      .from(el.querySelector('[data-portrait-in]'), { scale: 1.3, duration: 2, ease: 'expo.out' }, .2);
  });
  // Business Desk: las filas se imprimen como un registro
  $$('[data-rows] tr').forEach((row, i) => {
    gsap.from(row, { clipPath: 'inset(0 100% 0 0)', duration: 1, ease: 'expo.inOut', delay: i * .09, clearProps: 'clipPath', scrollTrigger: { trigger: '[data-rows]', start: 'top 85%', once: true } });
  });
  // Observatorio: las categorías giran como fichas de un índice
  const flip = document.querySelector('[data-flip]');
  if (flip) gsap.from(flip.children, { rotationX: -88, opacity: 0, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: flip, start: 'top 82%', once: true } });
}

initHeader();
initHero();
document.fonts.ready.then(() => {
  initCase();
  initStructure();
  initDefense();
  initDepth();
  initCommon();
  initSections();
  initNavSpy();
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
});
