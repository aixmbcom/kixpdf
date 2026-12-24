/**
 * Post-build: the root layout renders <html lang="en"> for every locale
 * (Next static export has a single root layout). Rewrite the exported HTML
 * so each locale's pages declare the correct lang, plus dir="rtl" for
 * Arabic and Hebrew. Runs from the `postbuild` npm script, so CI/Actions
 * builds get it too.
 */
import { readdirSync, readFileSync, writeFileSync, statSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const OUT = join(process.cwd(), 'out');
const LOCALES = ['en', 'ja', 'ko', 'es', 'fr', 'de', 'zh', 'zh-TW', 'pt', 'ar', 'he', 'it', 'id', 'vi', 'ro', 'pl', 'cs', 'hi'];
const RTL = new Set(['ar', 'he']);

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (name.endsWith('.html')) yield p;
  }
}

let changed = 0;
let total = 0;
for (const file of walk(OUT)) {
  total++;
  const first = relative(OUT, file).split(sep)[0];
  if (!LOCALES.includes(first)) continue; // root redirect page, 404, etc. stay en
  const dir = RTL.has(first) ? ' dir="rtl"' : '';
  const html = readFileSync(file, 'utf8');
  const next = html.replace(/<html lang="[^"]*"(?: dir="(?:ltr|rtl)")?>/, `<html lang="${first}"${dir}>`);
  if (next !== html) {
    writeFileSync(file, next);
    changed++;
  }
}
console.log(`fix-html-lang: rewrote ${changed}/${total} html files`);
