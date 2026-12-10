// Sitemap con todas las páginas públicas (solo el contenido publicado).
import type { APIRoute } from 'astro';
import { areas, team } from '../data/content';
import { getPosts, getCases } from '../lib/collections';
export const GET: APIRoute = async ({ site }) => {
  const posts = await getPosts();
  const cases = await getCases();
  const paths = [
    '/', ...areas.map((a) => `/areas/${a.id}/`), ...team.map((l) => `/abogados/${l.slug}/`),
    ...(posts.length ? ['/publicaciones/', ...posts.map((p) => `/publicaciones/${p.id}/`)] : []),
    ...(cases.length ? ['/experiencia/', ...cases.map((c) => `/experiencia/${c.id}/`)] : []),
    '/consulta/', '/privacidad/',
  ];
  const urls = paths.map((p) => `  <url><loc>${new URL(p, site)}</loc></url>`).join('\n');
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
