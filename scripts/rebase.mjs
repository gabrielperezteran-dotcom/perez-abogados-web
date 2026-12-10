// Adapta una build para servirla dentro de una subcarpeta (p. ej. GitHub Pages: usuario.github.io/repo/).
// Uso: node scripts/rebase.mjs <carpeta-build> <base> [https://dominio]
// Reescribe los enlaces que empiezan por «/» (href, src, action, url()) para que apunten a /base/...
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const [dir, rawBase, rawOrigin] = process.argv.slice(2);
if (!dir || !rawBase) { console.error('Uso: node scripts/rebase.mjs <carpeta> <base> [https://dominio]'); process.exit(1); }
const origin = rawOrigin?.replace(/\/$/, '');
const base = '/' + rawBase.replace(/^\/|\/$/g, '');
const esc = base.slice(1).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const attr = new RegExp(`\\b(href|src|action|poster)=(["'])/(?!/|${esc}/)`, 'g');
const srcset = /\bsrcset=(["'])([^"']*)\1/g;
const cssUrl = new RegExp(`url\\((["']?)/(?!/|${esc}/)`, 'g');
const types = new Set(['.html', '.css', '.webmanifest', '.xml']);

let files = 0;
const walk = (d) => {
  for (const name of readdirSync(d)) {
    const p = join(d, name);
    if (statSync(p).isDirectory()) { walk(p); continue; }
    if (!types.has(extname(p))) continue;
    let s = readFileSync(p, 'utf8');
    const before = s;
    s = s.replace(attr, `$1=$2${base}/`)
      .replace(srcset, (m, q, v) => `srcset=${q}${v.replace(/(^|,\s*)\/(?!\/)/g, `$1${base}/`)}${q}`)
      .replace(cssUrl, `url($1${base}/`);
    // Direcciones absolutas de la propia web (canonical, og:image, sitemap, JSON-LD)
    if (origin) s = s.split(`${origin}/`).join(`${origin}${base}/`).split(`${origin}${base}${base}/`).join(`${origin}${base}/`);
    if (extname(p) === '.webmanifest') s = s.replace(/"(start_url|src|scope)":\s*"\/(?!\/)/g, `"$1": "${base}/`);
    if (s !== before) { writeFileSync(p, s); files++; }
  }
};
walk(dir);
console.log(`Enlaces adaptados a ${base}/ en ${files} archivos.`);
