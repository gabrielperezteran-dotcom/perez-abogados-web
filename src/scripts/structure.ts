// THE STRUCTURE: la cámara viaja al volumen de cada área; el panel muestra su contenido.
import { gsap, ScrollTrigger, $, $$, motionOk } from './lib';
import { CAMS, OVER } from './structure-poses';

const factor = () => (innerWidth < 761 ? .5 : innerWidth < 1101 ? .7 : .8);

export function initStructure() {
  const root = document.querySelector<HTMLElement>('[data-st]');
  if (!root) return;
  const tilt = $('[data-st-tilt]', root);
  const spin = $('[data-st-spin]', root);
  const tabs = $$<HTMLButtonElement>('[role="tab"]', root);
  const views = $$('[data-view]', root);
  const vols = $$('.vol', root);
  const lines = $$('[data-st-line]', root);
  const D = motionOk ? 1.4 : 0;
  let current = 'overview';

  const place = (id: string, dur: number) => {
    const c = CAMS[id] ?? OVER;
    const s = c.s * factor();
    const th = (c.rot * Math.PI) / 180;
    const dx = c.p[0] - 300, dy = c.p[1] - 300;
    const x = -s * (dx * Math.cos(th) - dy * Math.sin(th));
    const y = -s * (dx * Math.sin(th) + dy * Math.cos(th));
    const lift = c.zc * s * Math.sin((c.tilt * Math.PI) / 180);
    gsap.to(tilt, { rotationX: c.tilt, y: lift, duration: dur, ease: 'power3.inOut', overwrite: true });
    gsap.to(spin, { rotation: c.rot, scale: s, x, y, duration: dur, ease: 'power3.inOut', overwrite: true });
  };

  const select = (id: string, focusTab = false) => {
    if (id === current) return;
    const prev = views.find((v) => v.dataset.view === current)!;
    const next = views.find((v) => v.dataset.view === id)!;
    current = id;
    tabs.forEach((t) => {
      const on = t.dataset.tab === id;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focusTab) t.focus();
    });
    vols.forEach((v) => v.classList.toggle('on', v.dataset.area === id));
    if (id === 'overview') delete root.dataset.active; else root.dataset.active = id;
    place(id, D);
    gsap.to(prev, {
      opacity: 0, y: -12, duration: .22 * D, onComplete: () => {
        prev.classList.remove('is-on');
        gsap.set(prev, { clearProps: 'opacity,transform' });
        next.classList.add('is-on');
        if (!motionOk) return;
        gsap.fromTo(next.children, { opacity: 0, y: 18 }, { opacity: 1, y: 0, stagger: .06, duration: .7, ease: 'expo.out' });
      },
    });
  };

  tabs.forEach((t, i) => {
    t.addEventListener('click', () => select(t.dataset.tab!));
    t.addEventListener('keydown', (e) => {
      const k = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!k) return;
      e.preventDefault();
      select(tabs[(i + k + tabs.length) % tabs.length].dataset.tab!, true);
    });
  });
  vols.forEach((v) => {
    const tab = tabs.find((t) => t.dataset.tab === v.dataset.area);
    v.addEventListener('click', () => select(v.dataset.area!));
    v.addEventListener('pointerenter', () => { v.classList.add('is-hover'); tab?.classList.add('is-hover'); });
    v.addEventListener('pointerleave', () => { v.classList.remove('is-hover'); tab?.classList.remove('is-hover'); });
  });

  place('overview', 0);
  let raf = 0;
  addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => place(current, 0)); });

  if (!motionOk) return;
  // Entrada: la cámara orbita y los volúmenes emergen de la base
  gsap.set(lines, { strokeDashoffset: 1 });
  const rising = vols.filter((v) => v.dataset.area !== 'constitucional');
  gsap.set(rising, { z: -320 });
  gsap.set(spin, { rotation: -100 });
  ScrollTrigger.create({
    trigger: root, start: 'top 70%', once: true,
    onEnter: () => {
      gsap.timeline()
        .to(spin, { rotation: OVER.rot, duration: 2.2, ease: 'expo.out' }, 0)
        .to(rising, { z: 0, duration: 1.4, stagger: .12, ease: 'expo.out' }, .3)
        .to(lines, { strokeDashoffset: 0, duration: 1, stagger: .1, ease: 'power2.inOut' }, 1);
    },
  });
}
