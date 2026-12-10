import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });
// Solo en desarrollo: acceso a GSAP para las revisiones automáticas con capturas
if (import.meta.env.DEV) Object.assign(window, { gsap, ScrollTrigger });

export { gsap, ScrollTrigger, SplitText };
export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!;
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => Array.from(r.querySelectorAll<T>(s));
export const motionOk = !matchMedia('(prefers-reduced-motion: reduce)').matches;
export const finePointer = matchMedia('(pointer: fine)').matches;
export const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
