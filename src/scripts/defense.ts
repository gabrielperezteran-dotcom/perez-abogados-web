// THE DEFENSE: los hechos dispersos se ordenan, se investigan y se convierten en un camino.
import { gsap, ScrollTrigger, SplitText, $, $$, motionOk } from './lib';
import { defenseSteps } from '../data/content';

const NS = 'http://www.w3.org/2000/svg';
type Kind = 'you' | 'fact' | 'group' | 'norm' | 'risk' | 'dec' | 'act';
type UV = [number, number];
const FACTS = ['f1', 'f2', 'f3', 'f4', 'f5', 'f6', 'f7'];
const NODES: { id: string; kind: Kind; label?: string }[] = [
  { id: 'you', kind: 'you', label: 'Usted' },
  ...FACTS.map((id) => ({ id, kind: 'fact' as Kind })),
  { id: 'g1', kind: 'group', label: 'Qué pasó' }, { id: 'g2', kind: 'group', label: 'Qué existe' }, { id: 'g3', kind: 'group', label: 'Qué se busca' },
  { id: 'n1', kind: 'norm', label: 'Norma' }, { id: 'n2', kind: 'norm', label: 'Jurisprudencia' }, { id: 'n3', kind: 'norm', label: 'Plazos' },
  { id: 'r1', kind: 'risk', label: 'Riesgo' }, { id: 'r2', kind: 'risk', label: 'Riesgo' },
  { id: 'd1', kind: 'dec', label: 'Opción A' }, { id: 'd2', kind: 'dec', label: 'Opción B' },
  { id: 'act', kind: 'act', label: 'Actuación' },
];
// u = avance (izquierda→derecha o arriba→abajo), v = posición transversal
const S0: Record<string, UV> = { you: [.05, .5], f1: [.22, .2], f2: [.3, .42], f3: [.2, .66], f4: [.35, .82], f5: [.3, .1], f6: [.4, .58], f7: [.25, .9] };
const S1: Record<string, UV> = { you: [.05, .5], g1: [.36, .05], g2: [.36, .35], g3: [.36, .69], f1: [.31, .15], f5: [.41, .19], f2: [.3, .46], f6: [.41, .49], f3: [.35, .58], f4: [.31, .8], f7: [.41, .84] };
const S2: Record<string, UV> = { ...S1, n1: [.62, .16], n2: [.64, .5], n3: [.62, .84], r1: [.52, .32], r2: [.53, .68] };
const S3: Record<string, UV> = { ...S2, d1: [.82, .3], d2: [.82, .72] };
const S4: Record<string, UV> = { ...S3, act: [.96, .3] };
const STEPS = [S0, S1, S2, S3, S4, S4];

type Edge = { a: string; b: string; from: number; to?: number; kind: 'listen' | 'link' | 'research' };
const EDGES: Edge[] = [
  ...FACTS.map((b) => ({ a: 'you', b, from: 0, to: 0, kind: 'listen' as const })),
  ...[['f1', 'f5'], ['f2', 'f6'], ['f6', 'f3'], ['f2', 'f3'], ['f4', 'f7']].map(([a, b]) => ({ a, b, from: 1, kind: 'link' as const })),
  ...[['f1', 'n1'], ['f5', 'n1'], ['f6', 'n2'], ['f3', 'n2'], ['f7', 'n3'], ['f2', 'r1'], ['f4', 'r2']].map(([a, b]) => ({ a, b, from: 2, kind: 'research' as const })),
];
const edgeOpacity = (e: Edge, s: number) => (s < e.from || (e.to !== undefined && s > e.to) ? 0 : s >= 3 ? .22 : .55);
const ROUTE = ['you', 'f6', 'n2', 'd1'];
const ALT = ['you', 'f7', 'n3', 'd2'];
const ROUTE2 = ['d1', 'act'];
const TICKS = [.2, .4, .6, .8];

const el = <K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number> = {}, parent?: Element) => {
  const n = document.createElementNS(NS, tag);
  for (const k in attrs) n.setAttribute(k, String(attrs[k]));
  parent?.appendChild(n);
  return n;
};

export function initDefense() {
  const root = document.querySelector<HTMLElement>('[data-df]');
  if (!root) return;
  const svg = $<SVGSVGElement>('[data-df-svg]', root);
  const buttons = $$<HTMLButtonElement>('[data-step]', root);
  const prevBtn = $<HTMLButtonElement>('[data-df-prev]', root);
  const nextBtn = $<HTMLButtonElement>('[data-df-next]', root);
  const count = $('[data-df-count]', root), title = $('[data-df-title]', root), text = $('[data-df-text]', root);
  const tag = $('[data-df-tag]');
  const D = motionOk ? 1 : 0;

  let portrait = false, W = 1200, H = 620;
  const map = (u: number, v: number): [number, number] => (portrait ? [40 + v * (W - 80) * .8, 50 + u * (H - 100)] : [50 + u * (W - 100), 36 + v * (H - 72) * .8]);

  // Estado actual animable
  const cur: Record<string, { u: number; v: number; o: number }> = {};
  NODES.forEach((n) => {
    const first = STEPS.find((s) => s[n.id])![n.id];
    const start = n.kind === 'fact' ? S0.you : first;
    cur[n.id] = { u: start[0], v: start[1], o: 0 };
  });
  const ec = EDGES.map(() => ({ o: 0 }));
  const dr = { route: 0, alt: 0, route2: 0, follow: 0, ticks: 0, mk: 0, mo: 0 };

  // Escena SVG
  const gEdges = el('g', {}, svg);
  const altEl = el('path', { class: 'alt' }, svg);
  const followEl = el('path', { class: 'follow', pathLength: 1 }, svg);
  const routeEl = el('path', { class: 'route', pathLength: 1 }, svg);
  const route2El = el('path', { class: 'route', pathLength: 1 }, svg);
  const edgeEls = EDGES.map((e) => el('line', { class: `e ${e.kind}` }, gEdges));
  const tickEls = TICKS.map(() => el('circle', { class: 'tick', r: 4 }, svg));
  const nodeEls = NODES.map((n) => {
    const g = el('g', { class: `node k-${n.kind}${n.kind === 'group' ? ' group' : ''}` }, svg);
    if (n.kind === 'you') { el('circle', { class: 'ring', r: 20 }, g); el('circle', { r: 9 }, g); }
    if (n.kind === 'fact') el('circle', { r: 6 }, g);
    if (n.kind === 'norm') el('rect', { x: -7, y: -7, width: 14, height: 14 }, g);
    if (n.kind === 'risk') el('rect', { x: -6, y: -6, width: 12, height: 12, transform: 'rotate(45)' }, g);
    if (n.kind === 'dec') el('circle', { r: 10 }, g);
    if (n.kind === 'act') el('circle', { r: 13 }, g);
    if (n.label) { const t = el('text', { y: n.kind === 'group' ? 0 : n.kind === 'you' ? 42 : 32 }, g); t.textContent = n.label; }
    return g;
  });
  const marker = el('circle', { class: 'marker', r: 7 }, svg);

  const P = (id: string) => map(cur[id].u, cur[id].v);
  const poly = (ids: string[]) => ids.map((id, i) => `${i ? 'L' : 'M'}${P(id).join(' ')}`).join('');
  const bez = (t: number, a: UV, b: UV, c: UV, d: UV): UV => {
    const m = 1 - t;
    return [0, 1].map((k) => m * m * m * a[k] + 3 * m * m * t * b[k] + 3 * m * t * t * c[k] + t * t * t * d[k]) as UV;
  };
  const followPts = (): [UV, UV, UV, UV] => {
    const a: UV = [cur.act.u, cur.act.v], d: UV = [cur.you.u, cur.you.v];
    return [a, [a[0], 1.2], [d[0], 1.2], d];
  };
  const along = (ids: string[], f: number): [number, number] => {
    const pts = ids.map(P);
    const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
    let d = seg.reduce((s, x) => s + x, 0) * f;
    for (let i = 0; i < seg.length; i++) {
      if (d <= seg[i] || i === seg.length - 1) {
        const t = seg[i] ? Math.min(1, d / seg[i]) : 0;
        return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * t, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * t];
      }
      d -= seg[i];
    }
    return pts[0];
  };

  const render = () => {
    NODES.forEach((n, i) => {
      // En vertical, las etiquetas de grupo se colocan antes de su grupo para no pisar los hechos
      const [x, y] = n.kind === 'group' && portrait ? map(cur[n.id].u - .1, cur[n.id].v) : P(n.id);
      nodeEls[i].setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`);
      nodeEls[i].style.opacity = String(cur[n.id].o);
    });
    EDGES.forEach((e, i) => {
      const [x1, y1] = P(e.a), [x2, y2] = P(e.b);
      const l = edgeEls[i];
      l.setAttribute('x1', String(x1)); l.setAttribute('y1', String(y1)); l.setAttribute('x2', String(x2)); l.setAttribute('y2', String(y2));
      l.style.opacity = String(ec[i].o * Math.min(cur[e.a].o, cur[e.b].o));
    });
    routeEl.setAttribute('d', poly(ROUTE)); routeEl.style.strokeDashoffset = String(1 - dr.route);
    route2El.setAttribute('d', poly(ROUTE2)); route2El.style.strokeDashoffset = String(1 - dr.route2);
    altEl.setAttribute('d', poly(ALT)); altEl.style.opacity = String(dr.alt * .8);
    const [a, b, c, d] = followPts();
    const m = (p: UV) => map(p[0], p[1]).join(' ');
    followEl.setAttribute('d', `M${m(a)}C${m(b)} ${m(c)} ${m(d)}`);
    followEl.style.strokeDashoffset = String(1 - dr.follow);
    TICKS.forEach((t, i) => {
      const [x, y] = map(...bez(t, a, b, c, d));
      tickEls[i].setAttribute('cx', String(x)); tickEls[i].setAttribute('cy', String(y));
      tickEls[i].style.opacity = String(Math.max(0, Math.min(1, (dr.ticks - i * .2) * 4)));
    });
    const [mx, my] = along([...ROUTE, 'act'], dr.mk);
    marker.setAttribute('cx', String(mx)); marker.setAttribute('cy', String(my));
    marker.style.opacity = String(dr.mo);
  };

  const layout = () => {
    portrait = innerWidth < 700;
    [W, H] = portrait ? [600, 900] : [1200, 620];
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.classList.toggle('is-portrait', portrait);
    render();
  };

  const tagSplit = motionOk ? SplitText.create(tag, { type: 'words' }) : null;
  if (tagSplit) gsap.set(tagSplit.words, { opacity: .18 });

  let step = -1;
  let tl: gsap.core.Timeline | null = null;
  const go = (s: number) => {
    s = Math.max(0, Math.min(5, s));
    if (s === step) return;
    const prev = step;
    step = s;
    tl?.kill();
    tl = gsap.timeline({ onUpdate: render, defaults: { duration: 1.1 * D, ease: 'power3.inOut' } });
    const target = STEPS[s];
    NODES.forEach((n) => {
      const t = target[n.id];
      if (t) tl!.to(cur[n.id], { u: t[0], v: t[1], o: 1 }, 0);
      else tl!.to(cur[n.id], { o: 0, duration: .4 * D }, 0);
    });
    EDGES.forEach((e, i) => tl!.to(ec[i], { o: edgeOpacity(e, s) }, prev < 0 ? .3 * D : 0));
    tl.to(dr, { route: s >= 3 ? 1 : 0, alt: s >= 3 ? 1 : 0, duration: .9 * D }, s >= 3 && prev < 3 ? .6 * D : 0)
      .to(dr, { route2: s >= 4 ? 1 : 0, duration: .6 * D }, s >= 4 && prev < 4 ? .4 * D : 0)
      .to(dr, { mo: s >= 4 ? 1 : 0, duration: .3 * D }, 0)
      .to(dr, { mk: s >= 4 ? 1 : 0, duration: 1.6 * D, ease: 'power2.inOut' }, s >= 4 && prev < 4 ? .5 * D : 0)
      .to(dr, { follow: s >= 5 ? 1 : 0, duration: 1.2 * D }, 0)
      .to(dr, { ticks: s >= 5 ? 1 : 0, duration: 1.2 * D, ease: 'none' }, s >= 5 ? .5 * D : 0);

    buttons.forEach((b, i) => b.setAttribute('aria-pressed', String(i === s)));
    prevBtn.disabled = s === 0;
    nextBtn.disabled = s === 5;
    count.textContent = `${String(s + 1).padStart(2, '0')} / 06`;
    title.textContent = defenseSteps[s].title;
    text.textContent = defenseSteps[s].text;
    if (motionOk && prev >= 0) gsap.fromTo([title, text], { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: .6, stagger: .06, ease: 'expo.out' });
    if (tagSplit) gsap.to(tagSplit.words, { opacity: s === 5 ? 1 : .18, duration: .8, stagger: s === 5 ? .07 : 0, delay: s === 5 ? .6 : 0 });
  };

  buttons.forEach((b, i) => b.addEventListener('click', () => go(i)));
  prevBtn.addEventListener('click', () => go(step - 1));
  nextBtn.addEventListener('click', () => go(step + 1));

  layout();
  let raf = 0;
  addEventListener('resize', () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(layout); });
  if (!motionOk) { go(0); return; }
  prevBtn.disabled = true;
  ScrollTrigger.create({ trigger: root, start: 'top 70%', once: true, onEnter: () => go(0) });
}
