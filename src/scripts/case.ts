// THE CASE: el expediente se construye con el scroll (sección fija, el usuario controla el avance).
import { gsap, ScrollTrigger, $, $$, motionOk } from './lib';

type Pose = { x: number; y: number; z: number; rotation: number };
// Posiciones sobre la mesa (px desde el centro). D3 y D4 coinciden con las líneas de TheCase.astro.
const D2: Pose[] = [
  { x: -330, y: -170, z: 150, rotation: -9 }, { x: 300, y: -190, z: 230, rotation: 7 },
  { x: -360, y: 170, z: 90, rotation: 5 }, { x: 340, y: 180, z: 180, rotation: -6 }, { x: 0, y: -290, z: 260, rotation: 2 },
];
const D3: Pose[] = [
  { x: -330, y: -170, z: 60, rotation: -2 }, { x: 300, y: -190, z: 70, rotation: 2 },
  { x: -360, y: 170, z: 50, rotation: 1 }, { x: 340, y: 180, z: 60, rotation: -1 }, { x: 0, y: -290, z: 80, rotation: 0 },
];
const D4: Pose[] = [-440, -220, 0, 220, 440].map((x) => ({ x, y: 70, z: 40, rotation: 0 }));
const D5: Pose[] = [0, 1, 2, 3, 4].map((i) => ({ x: 0, y: 0, z: 30 + i * 5, rotation: (i - 2) * 1.5 }));
const CAM = [60, 56, 50, 36, 20];
const TBL = [{ r: -24, s: .9 }, { r: -18, s: .82 }, { r: -10, s: .8 }, { r: 0, s: .8 }, { r: 0, s: 1 }];

const factor = () => (innerWidth < 761 ? .4 : innerWidth < 1101 ? .62 : 1);
const shadowOf = (p: Pose) => ({ x: p.x, y: p.y, opacity: Math.max(0, .8 - p.z / 400), scale: 1 + p.z / 700 });

export function initCase() {
  const root = document.querySelector<HTMLElement>('[data-case]');
  if (!root) return;
  const cam = $('[data-case-cam]', root);
  const table = $('[data-table]', root);
  const folder = $('[data-folder]', root);
  const docs = $$('[data-doc]', root);
  const shadows = $$('[data-shadow]', root);
  const phases = $$('[data-phase]', root);
  const buttons = $$<HTMLButtonElement>('[data-goto]', root);
  const l3 = $$('[data-l3]', root);
  const l3t = $$('[data-l3t]', root);
  const l4 = $$('[data-l4]', root);
  const l4n = $$('[data-l4n]', root);
  const hls = $$('.hl', root);
  const seal = $('[data-seal]', root);
  const done = $('[data-done]', root);

  gsap.set([folder, ...docs, ...shadows], { xPercent: -50, yPercent: -50 });

  if (!motionOk) {
    // Sin movimiento: composición fija de la fase de análisis.
    gsap.set(cam, { rotationX: CAM[2] });
    gsap.set(table, { rotation: TBL[2].r, scale: TBL[2].s * factor() });
    gsap.set(folder, { x: 0, y: 0, z: 40 });
    docs.forEach((d, i) => { gsap.set(d, D3[i]); gsap.set(shadows[i], shadowOf(D3[i])); });
    gsap.set(l3, { strokeDashoffset: 0 });
    gsap.set([...l3t, ...hls], { opacity: 1 });
    return;
  }

  const moveDoc = (tl: gsap.core.Timeline, i: number, p: Pose, at: number, extra: gsap.TweenVars = {}) => {
    tl.to(docs[i], { ...p, opacity: 1, ...extra }, at);
    tl.to(shadows[i], shadowOf(p), at);
  };
  const camTo = (tl: gsap.core.Timeline, k: number, at: number) => {
    tl.to(cam, { rotationX: CAM[k] }, at);
    tl.to(table, { rotation: TBL[k].r, scale: () => TBL[k].s * factor() }, at);
  };

  gsap.set(cam, { rotationX: 64 });
  gsap.set(table, { rotation: -30, scale: () => .9 * factor() });
  gsap.set(folder, { x: 0, y: 0, z: -300, opacity: 0, rotation: -10 });
  docs.forEach((d, i) => gsap.set(d, { x: D2[i].x * 1.9, y: D2[i].y * 1.9, z: 900, opacity: 0, rotation: D2[i].rotation * 3 }));
  gsap.set(hls, { scaleX: 0 });

  const tl = gsap.timeline({ defaults: { duration: .6, ease: 'power2.inOut' } });
  // 01 El asunto: se abre el expediente
  camTo(tl, 0, 0);
  tl.to(folder, { z: 40, opacity: 1, rotation: 0 }, 0);
  // 02 La documentación: llegan los documentos y quedan suspendidos
  camTo(tl, 1, 1);
  for (let i = 0; i < 4; i++) moveDoc(tl, i, D2[i], 1 + i * .05, { duration: .7 });
  // 03 El análisis: se posan, se subrayan y se conectan
  camTo(tl, 2, 2);
  for (let i = 0; i < 5; i++) moveDoc(tl, i, D3[i], 2);
  tl.to(hls, { opacity: 1, scaleX: 1, stagger: .02, duration: .3 }, 2.3)
    .to(l3, { strokeDashoffset: 0, stagger: .04, duration: .45 }, 2.2)
    .to(l3t, { opacity: 1, stagger: .03, duration: .25 }, 2.45);
  // 04 La estrategia: el orden sustituye al caos
  camTo(tl, 3, 3);
  for (let i = 0; i < 5; i++) moveDoc(tl, i, D4[i], 3 + i * .03);
  tl.to(folder, { x: 0, y: -230, z: 20 }, 3)
    .to(l3, { opacity: .12, duration: .4 }, 3)
    .to(l3t, { opacity: 0, duration: .3 }, 3)
    .to(l4, { strokeDashoffset: 0, duration: .5 }, 3.3)
    .to(l4n, { opacity: 1, stagger: .05, duration: .25 }, 3.4);
  // 05 La actuación: el expediente se cierra, se sella y se eleva
  camTo(tl, 4, 4);
  for (let i = 0; i < 5; i++) moveDoc(tl, i, D5[i], 4, { duration: .45 });
  tl.to(folder, { x: 0, y: 0, z: 90, duration: .45 }, 4)
    .to([folder, ...docs], { z: '+=170', duration: .4 }, 4.5)
    .to(shadows, { opacity: .3, scale: 1.5, duration: .4 }, 4.5)
    .to([...l3, ...l4, ...l4n], { opacity: .08, duration: .4 }, 4.1)
    .to(hls, { opacity: 0, duration: .2 }, 4)
    .fromTo(seal, { opacity: 0, scale: 1.4 }, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(2)' }, 4.65)
    .to(done, { opacity: 1, duration: .3 }, 4.75)
    .to({}, { duration: .35 }, 5);
  // Texto de cada fase
  for (let i = 1; i < 5; i++) {
    tl.to(phases[i - 1], { opacity: 0, y: -24, duration: .22 }, i - .12)
      .fromTo(phases[i], { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: .35, ease: 'power3.out' }, i + .12);
  }

  const setActive = (k: number) => buttons.forEach((b, i) => (i === k ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
  setActive(0);
  const st = ScrollTrigger.create({
    trigger: root, start: 'top top', end: () => '+=' + innerHeight * 3.2,
    pin: true, scrub: .7, animation: tl, invalidateOnRefresh: true,
    // Al soltar el scroll, se asienta en la fase más cercana: nunca quedan dos textos a medias
    snap: { snapTo: [...[0, 1, 2, 3, 4].map((k) => (k + .75) / tl.duration()), 1], duration: { min: .25, max: .7 }, delay: .15, ease: 'power2.inOut' },
    onUpdate: (self) => setActive(Math.min(4, Math.floor(self.progress * tl.duration() + .15))),
  });
  buttons.forEach((b, i) => b.addEventListener('click', () => {
    const p = Math.min(1, (i + .75) / tl.duration());
    scrollTo({ top: st.start + (st.end - st.start) * p, behavior: 'smooth' });
  }));
}
