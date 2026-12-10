// Páginas de área: el volumen del área emerge de la base, la cámara sigue al puntero y las etapas se trazan con el scroll.
import { gsap, ScrollTrigger, $$, motionOk, finePointer } from './lib';
import { initHeader, initCommon } from './site';

function initPageHero() {
  if (!motionOk) return;
  gsap.timeline({ defaults: { ease: 'expo.out' } })
    .from('[data-ph-up]', { yPercent: 110, duration: 1.1 }, .05)
    .from('[data-ph-in]', { opacity: 0, y: 12, duration: .9, stagger: .07 }, .25);
  const vols = $$('[data-pose] .vol:not([data-area="constitucional"])');
  if (vols.length) {
    const on = vols.find((v) => v.classList.contains('on'));
    gsap.from(vols.filter((v) => v !== on), { z: -260, duration: 1.4, stagger: .08, ease: 'expo.out', delay: .2 });
    if (on) gsap.from(on, { z: -420, duration: 2, ease: 'expo.out', delay: .5 });
    gsap.from('[data-pose] [data-st-line]', { strokeDashoffset: 1, duration: 1.2, stagger: .1, ease: 'power2.inOut', delay: .6 });
  }
  // Retrato del perfil: se abre como un plano
  const hp = document.querySelector<HTMLElement>('[data-ph] [data-portrait]');
  if (hp) gsap.timeline({ delay: .15 })
    .from(hp, { clipPath: 'inset(100% 0 0 0)', duration: 1.5, ease: 'expo.inOut', clearProps: 'clipPath' })
    .from(hp.querySelector('[data-portrait-in]'), { scale: 1.25, duration: 2.2, ease: 'expo.out' }, .2);
  const cam = document.querySelector<HTMLElement>('[data-pose-cam]');
  if (cam && finePointer) {
    const rx = gsap.quickTo(cam, 'rotationX', { duration: 1.4, ease: 'power3.out' });
    const ry = gsap.quickTo(cam, 'rotationY', { duration: 1.4, ease: 'power3.out' });
    document.querySelector('[data-ph]')!.addEventListener('pointermove', (e) => {
      const ev = e as PointerEvent;
      ry((ev.clientX / innerWidth - .5) * 10);
      rx(-(ev.clientY / innerHeight - .5) * 6);
    });
  }
}

function initStages() {
  const line = document.querySelector('[data-stages-line]');
  if (!line || !motionOk) return;
  gsap.matchMedia().add({ h: '(min-width: 961px)', v: '(max-width: 960px)' }, (ctx) => {
    const from = ctx.conditions?.h ? { scaleX: 0 } : { scaleY: 0 };
    gsap.from(line, { ...from, ease: 'none', scrollTrigger: { trigger: '[data-stages]', start: 'top 80%', end: 'bottom 60%', scrub: .5 } });
    $$('[data-stage]').forEach((s) => gsap.from(s, { opacity: .15, ease: 'none', scrollTrigger: { trigger: s, start: 'top 88%', end: 'top 68%', scrub: .5 } }));
  });
}

/* Índice local: marca la sección visible */
function initLocalNav() {
  $$('[data-local-link]').forEach((a) => {
    const sec = document.getElementById(a.dataset.localLink!);
    if (!sec) return;
    ScrollTrigger.create({
      trigger: sec, start: 'top 40%', end: 'bottom 40%',
      onToggle: (s) => {
        if (!s.isActive) return a.removeAttribute('aria-current');
        a.setAttribute('aria-current', 'true');
        a.closest('ul')!.scrollTo({ left: a.offsetLeft - 24, behavior: 'smooth' });
      },
    });
  });
}

initHeader();
initPageHero();
document.fonts.ready.then(() => {
  initCommon();
  initStages();
  initLocalNav();
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
});
