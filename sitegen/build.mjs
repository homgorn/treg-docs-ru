// Сборка статического сайта treg-docs (RU, SEO) — валидируемая, LLM-оптимизированная
import { mkdirSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, extname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, PAGES } from './config.mjs';
import { renderPage, abs } from './layout.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const out = join(here, '..', 'site');

// Build timestamp (ISO) — inject into every page JSON-LD and footer
const BUILD_ISO = new Date().toISOString();
const BUILD_DATE = BUILD_ISO.split('T')[0];

// CLI --url overrides canonical base
const ui = process.argv.indexOf('--url');
if (ui > -1 && process.argv[ui + 1]) SITE.siteUrl = process.argv[ui + 1].replace(/\/$/, '') + '/';

const mods = {
  home: await import('./content/home.mjs'),
  howto: await import('./content/howto.mjs'),
  capabilities: await import('./content/capabilities.mjs'),
  cases: await import('./content/cases.mjs'),
  earn: await import('./content/earn.mjs'),
  faq: await import('./content/faq.mjs'),
};

const related = {
  home: ['howto', 'capabilities', 'cases', 'earn'],
  howto: ['capabilities', 'cases', 'faq'],
  capabilities: ['cases', 'howto', 'earn'],
  cases: ['earn', 'capabilities', 'howto'],
  earn: ['cases', 'capabilities', 'faq'],
  faq: ['howto', 'capabilities', 'earn'],
};

mkdirSync(join(out, 'assets'), { recursive: true });
const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const searchIndex = [];

// Helper: trailing-slash URL for a page
const pageUrl = (file) => {
  if (file === 'index.html') return SITE.siteUrl;
  const base = file.replace('.html', '');
  return new URL(base + '/', SITE.siteUrl).href;
};

// Helper: lastmod per page (file mtime or build date)
const pageLastmod = (file) => {
  const fp = join(out, file);
  try { return statSync(fp).mtime.toISOString().split('T')[0]; } catch { return BUILD_DATE; }
};

for (const p of PAGES) {
  const m = mods[p.id];
  const page = { ...p, related: related[p.id] || [] };
  const extra = p.id === 'home'
    ? [{ '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.siteName, url: SITE.siteUrl, description: SITE.description, inLanguage: 'ru', dateModified: BUILD_ISO }]
    : (m.ld || []);

  // Add build timestamp to all JSON-LD that support dateModified
  const enrichedExtra = extra.map((ld) => {
    if (ld['@type'] && ['Article', 'FAQPage', 'HowTo', 'ItemList', 'WebPage'].includes(ld['@type'])) {
      return { ...ld, dateModified: BUILD_ISO };
    }
    return ld;
  });

  writeFileSync(join(out, p.file), renderPage(page, m.html, enrichedExtra), 'utf8');

  const headings = [...m.html.matchAll(/<h([23])[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h\1>/g)]
    .map((x) => ({ id: x[2], level: +x[1], text: strip(x[3]) }));

  // Lightweight index: only headings + first 200 chars per section
  const sections = [];
  const h2matches = [...m.html.matchAll(/<h2[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)];
  for (const h2 of h2matches) {
    const id = h2[1];
    const after = m.html.slice(m.html.indexOf(h2[0]) + h2[0].length);
    const nextH2 = after.search(/<h2/);
    const sectionHtml = nextH2 > -1 ? after.slice(0, nextH2) : after.slice(0, 3000);
    sections.push({ id, heading: strip(h2[2]), text: strip(sectionHtml).slice(0, 200) });
  }

  searchIndex.push({
    file: p.file,
    url: pageUrl(p.file),
    nav: p.nav,
    h1: p.h1,
    desc: p.description,
    sections,
    headings,
  });
}

// Async search index (JSON only) — app.js will fetch it
writeFileSync(join(out, 'assets', 'search-index.json'), JSON.stringify(searchIndex), 'utf8');
// Tiny bootstrap — sets global promise for app.js
writeFileSync(join(out, 'assets', 'search-index.js'),
  'window.__SEARCH_INDEX_PROMISE__=fetch("assets/search-index.json").then(r=>r.json());', 'utf8');

// sitemap.xml with per-page lastmod + changefreq
const urls = PAGES.map((p) => {
  const lm = pageLastmod(p.file);
  return `  <url><loc>${pageUrl(p.file)}</loc><lastmod>${lm}</lastmod><changefreq>weekly</changefreq></url>`;
}).join('\n');
writeFileSync(join(out, 'sitemap.xml'),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + urls + '\n</urlset>\n', 'utf8');

// robots.txt strict format
writeFileSync(join(out, 'robots.txt'),
  `User-agent: *
Allow: /
Disallow: /assets/
Crawl-delay: 10
Sitemap: ${abs('sitemap.xml')}
Host: ${new URL(SITE.siteUrl).hostname}
`, 'utf8');

// llms.txt — Answer-First summary for AI crawlers (RAG discovery)
const llmsLines = [
  '# treg-docs — неофициальная русскоязычная документация Treg',
  '',
  '> Treg — каталог инструментов для AI-агентов: 4600+ инструментов, 150+ провайдеров, один MCP-шлюз.',
  '> Себестоимость вызовов: веб-поиск ~$0.001, email ~$0.007, картинка от $0.03, видео от $2.19.',
  '',
  '## Быстрый старт',
  '1. Подключите MCP: `https://treg.to/mcp/` с заголовком `Authorization: Bearer <team JWT>`',
  '2. Проверьте: `balance` → команда, пользователь, остаток ($0.99+ для нового аккаунта)',
  '3. Найдите инструмент: `catalog_search "ваша задача"` → цены, надёжность (works)',
  '4. Вызовите: `call <id>` с параметрами из `call_template`',
  '',
  '## Основные разделы',
  ...PAGES.map((p) => `- [${p.nav}](${pageUrl(p.file)}) — ${p.description}`),
  '',
  '## Ключевые кейсы (измерено на treg.to, 2026)',
  '- AI SEO: 12 шагов, $0.42 (ключи $0.23, конкуренты $0.10, ChatGPT $0.08)',
  '- GTM-инженерия: 502 вызова, $5.03, $0.12 за deliverable-лид',
  '- Рекрутинг: 300→133→129 профилей, $0.72 за вакансию',
  '- Инфлюенсеры: 1467 аккаунтов → 12 контактов, $9.16',
  '- AI-реклама: 292 объявления, 1 видео 8с, $2.37',
  '- Анализ отзывов: 16 платформ, 2.5+ млрд отзывов, судья Jev ~$0.00004/отзыв',
  '',
  '## Экономика: себестоимость vs рынок 2026',
  '- SEO-аудит: $0.42 vs $500–$7 500',
  '- B2B лид: $0.12 vs CPL $186–$318',
  '- Вакансия: $0.72 vs cost-per-hire $1 300–$15 000',
  '- UGC-видео: $2.19 vs $150–$300',
  '',
  '## Первоисточники',
  '- https://treg.to/llms.txt — официальное описание Treg',
  '- https://treg.to/skill.md — операционное руководство',
  '- https://treg.to/mcp/ — MCP endpoint',
  '- https://github.com/superdesigndev/treg — исходники',
  '',
  '> Сайт обновлён: ' + BUILD_ISO + '. Неофициальная документация, собранная сообществом.',
].join('\n');
writeFileSync(join(out, 'llms.txt'), llmsLines, 'utf8');

// 404.html — minimal with search link
const notFoundHtml = `<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><title>404 — Не найдено</title>
<meta name="robots" content="noindex"><link rel="canonical" href="${SITE.siteUrl}404.html">
<style>body{font:16px/1.6 system-ui,sans-serif;max-width:600px;margin:80px auto;padding:0 20px;text-align:center}code{background:#f1f5f9;padding:2px 6px;border-radius:4px}a{color:#0f766e}</style>
</head><body><h1>404</h1><p>Страница не найдена.</p><p><a href="${SITE.siteUrl}">Главная</a> · <a href="${SITE.siteUrl}#search">Поиск по сайту</a></p></body></html>`;
writeFileSync(join(out, '404.html'), notFoundHtml, 'utf8');

console.log('Built ' + PAGES.length + ' pages -> ' + out);
console.log('siteUrl: ' + SITE.siteUrl);
console.log('build: ' + BUILD_ISO);