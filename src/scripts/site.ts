// Comportamiento común a todas las páginas: cabecera, menú, titulares, entradas y botones.
import { gsap, SplitText, $, $$, motionOk, finePointer } from './lib';

export function initHeader() {
  const head = $('[data-head]');
  const menu = $<HTMLButtonElement>('.menu', head);
  const setMenu = (open: boolean) => {
    head.classList.toggle('is-open', open);
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Cerrar' : 'Menú';
    document.body.style.overflow = open ? 'hidden' : '';
  };
  menu.addEventListener('click', () => setMenu(!head.classList.contains('is-open')));
  $$('a', head).forEach((a) => a.addEventListener('click', () => setMenu(false)));
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && head.classList.contains('is-open')) { setMenu(false); menu.focus(); } });
  const progress = $('[data-progress]', head);
  const onScroll = () => {
    head.classList.toggle('is-solid', scrollY > 24);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  initQuick();
}

/* Botón fijo de consulta: aparece tras la portada y se esconde donde ya hay otra llamada a la acción */
function initQuick() {
  const qc = document.querySelector<HTMLElement>('[data-quick]');
  if (!qc) return;
  const hiders = new Set<Element>();
  const update = () => qc.classList.toggle('is-on', scrollY > innerHeight * .7 && hiders.size === 0);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? hiders.add(e.target) : hiders.delete(e.target)));
    update();
  });
  document.querySelectorAll('[data-quick-hide]').forEach((el) => io.observe(el));
  addEventListener('scroll', update, { passive: true });
  update();
}

/* Titulares que suben tras una máscara, reglas que se trazan y bloques que entran */
export function initCommon() {
  if (!motionOk) return;
  $$('[data-split]').forEach((el) => {
    SplitText.create(el, {
      type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: .08, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }),
    });
  });
  $$('.sh-line').forEach((l) => gsap.from(l, { scaleX: 0, duration: 1.3, ease: 'expo.out', scrollTrigger: { trigger: l, start: 'top 94%', once: true } }));
  $$('[data-reveal]').forEach((el) => {
    gsap.from(el, { opacity: 0, y: 24, duration: 1, ease: 'expo.out', clearProps: 'opacity,transform', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
  // Listas que entran elemento a elemento
  $$('[data-stagger]').forEach((list) => {
    gsap.from(list.children, { opacity: 0, y: 18, duration: .9, ease: 'expo.out', stagger: .06, clearProps: 'opacity,transform', scrollTrigger: { trigger: list, start: 'top 90%', once: true } });
  });
  if (finePointer) {
    $$('.btn').forEach((b) => {
      const qx = gsap.quickTo(b, 'x', { duration: .5, ease: 'power3.out' });
      const qy = gsap.quickTo(b, 'y', { duration: .5, ease: 'power3.out' });
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        qx((e.clientX - r.left - r.width / 2) * .2);
        qy((e.clientY - r.top - r.height / 2) * .3);
      });
      b.addEventListener('pointerleave', () => { qx(0); qy(0); });
    });
  }
}
