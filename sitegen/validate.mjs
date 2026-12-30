// Валидация собранного сайта: SEO-теги, JSON-LD, внутренние ссылки и якоря
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..', 'site');
const files = readdirSync(site).filter((f) => f.endsWith('.html') && f !== '404.html');
let errors = 0, warnings = 0;
const ok = (cond, msg) => { if (!cond) { console.log('  ✗ ' + msg); errors++; } };
const ids = {};
const html = {};

for (const f of files) {
  html[f] = readFileSync(join(site, f), 'utf8');
  ids[f] = new Set([...html[f].matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
}

// Also load 404.html for link checking
html['404.html'] = readFileSync(join(site, '404.html'), 'utf8');

for (const f of files) {
  const h = html[f];
  const isHome = f === 'index.html';
  console.log('- ' + f);
  ok(/<html lang="ru">/.test(h), 'lang=ru');
  ok(/<title>[^<]{20,70}<\/title>/.test(h), 'title 20-70 chars');
  ok(/<meta name="description" content="[^"]{50,200}"/.test(h), 'meta description');
  ok(/rel="canonical" href="https:\/\/[^"]+"/.test(h), 'canonical');
  ok(/property="og:title"/.test(h) && /property="og:url"/.test(h) && /property="og:locale" content="ru_RU"/.test(h), 'og tags');
  ok((h.match(/<h1[\s>]/g) || []).length === 1, 'single h1');
  const lds = [...h.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  ok(lds.length >= (isHome ? 1 : 2), 'jsonld >= ' + (isHome ? 1 : 2) + ' (' + lds.length + ')');
  for (const raw of lds) { try { JSON.parse(raw); } catch (e) { ok(false, 'jsonld parse: ' + e.message); } }
  if (!isHome) ok(lds.some((x) => x.includes('BreadcrumbList')), 'BreadcrumbList in jsonld');
  const links = [...h.matchAll(/(?:href|src)="([^"#][^"]*)"/g)].map((m) => m[1]).filter((u) => !/^https?:|^data:|^mailto:/.test(u));
  for (const l of new Set(links)) if (!existsSync(join(site, l.split('#')[0]))) ok(false, 'broken link: ' + l);
}

for (const f of [...files, '404.html']) {
  const h = html[f];
  for (const m of h.matchAll(/href="([^"#]*)#([^"]+)"/g)) {
    const target = m[1] || f;
    if (html[target] !== undefined && !ids[target]?.has(m[2])) { console.log('  ✗ ' + f + ' -> ' + target + '#' + m[2] + ' (нет якоря)'); errors++; }
  }
}
ok(html['faq.html'].includes('"FAQPage"'), 'FAQPage JSON-LD on faq');
ok(html['how-to-use.html'].includes('"HowTo"'), 'HowTo JSON-LD on howto');
ok(html['index.html'].includes('"WebSite"'), 'WebSite JSON-LD on index');
ok(existsSync(join(site, 'sitemap.xml')) && existsSync(join(site, 'robots.txt')), 'sitemap+robots exist');
ok(existsSync(join(site, 'llms.txt')), 'llms.txt exists');
ok(html['index.html'].includes('speakable'), 'speakable markup on index');
ok(html['how-to-use.html'].includes('speakable'), 'speakable markup on howto');

console.log(errors === 0 ? '\nOK: errors=' + errors : '\nFAIL: errors=' + errors);
process.exit(errors ? 1 : 0);