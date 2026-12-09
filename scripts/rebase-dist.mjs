// Reescribe las rutas absolutas del build (/assets/..., /marca/...) para que el sitio
// funcione bajo el subdirectorio del repositorio en GitHub Pages.
import { readdir, readFile, writeFile, stat } from 'node:fs/promises';
import { join, extname } from 'node:path';

const BASE = '/sumar-andalucia-portal';
const ORIGEN = 'https://avelrom.github.io';
const DIST = new URL('../dist/', import.meta.url).pathname;
const EXT = new Set(['.html', '.css', '.js', '.xml', '.webmanifest', '.json']);

// Rutas raíz entre comillas o dentro de url(): "/x", '/x', url(/x), url('/x'), url("/x")
const RAIZ = /(["']|url\(\s*["']?)\/(?=[A-Za-z#?_.~-])(?!sumar-andalucia-portal\/)/g;
// La raíz sola: href="/"
const RAIZ_SOLA = /(["'])\/(["'])/g;
const ABSOLUTA = new RegExp(`${ORIGEN.replace(/\./g, '\\.')}/(?!sumar-andalucia-portal)`, 'g');

async function recorre(dir) {
  for (const nombre of await readdir(dir)) {
    const ruta = join(dir, nombre);
    if ((await stat(ruta)).isDirectory()) { await recorre(ruta); continue; }
    if (!EXT.has(extname(ruta))) continue;
    const original = await readFile(ruta, 'utf8');
    const nuevo = original
      .replace(RAIZ_SOLA, (_, a, b) => `${a}${BASE}/${b}`)
      .replace(RAIZ, (_, pre) => `${pre}${BASE}/`)
      .replace(ABSOLUTA, `${ORIGEN}${BASE}/`);
    if (nuevo !== original) await writeFile(ruta, nuevo);
  }
}

await recorre(DIST);
console.log(`Rutas reescritas bajo ${BASE}`);
