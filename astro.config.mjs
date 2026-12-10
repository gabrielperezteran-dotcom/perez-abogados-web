import { defineConfig } from 'astro/config';
// Dirección pública de la web: cambiarla aquí cuando se publique (o al conectar el dominio).
// Se usa para el enlace canónico, la imagen al compartir y el sitemap.
const site = process.env.SITE_URL ?? 'https://perez-abogados.netlify.app';
export default defineConfig({ site, server: { port: 4321 }, devToolbar: { enabled: false } });
