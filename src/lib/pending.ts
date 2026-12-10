// Modos de la web:
// - Publicada (npm run build): solo contenido real, sin marcas.
// - Revisión (npm run build:revision y npm run dev): marca cada hueco como [POR COMPLETAR].
// - Demo (npm run build:demo / dev:demo): rellena los huecos con datos y fotos FICTICIOS para enseñar
//   cómo quedará la web terminada. Nunca se publica: lleva una franja de aviso en todas las páginas.
export const DEMO: boolean = import.meta.env.PUBLIC_DEMO === 'true';
export const SHOW_PENDING: boolean = !DEMO && (import.meta.env.DEV || import.meta.env.PUBLIC_REVISION === 'true');

/** Devuelve solo los elementos con contenido real (o todos, con marcas, en revisión). */
export const filled = <T>(v: T | undefined | null | '' | T[]): boolean =>
  Array.isArray(v) ? v.length > 0 : v !== undefined && v !== null && v !== '';
