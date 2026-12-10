// Acceso a publicaciones y casos: en la web publicada solo aparecen las entradas listas
// (sin `draft` y, en los casos, con `authorized: true`). En revisión se ven también los borradores.
import { getCollection, type CollectionEntry } from 'astro:content';
import { SHOW_PENDING, DEMO } from './pending';

export type Post = CollectionEntry<'publicaciones'>;
export type Case = CollectionEntry<'experiencia'>;

export async function getPosts(): Promise<Post[]> {
  const all = await getCollection('publicaciones', (e) => (DEMO ? e.data.demo : !e.data.demo && (SHOW_PENDING || !e.data.draft)));
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}
export async function getCases(): Promise<Case[]> {
  const all = await getCollection('experiencia', (e) => (DEMO ? e.data.demo : !e.data.demo && (SHOW_PENDING || (!e.data.draft && e.data.authorized))));
  return all.sort((a, b) => (b.data.year ?? '').localeCompare(a.data.year ?? ''));
}
export const fmtDate = (d: Date) => d.toLocaleDateString('es-EC', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
