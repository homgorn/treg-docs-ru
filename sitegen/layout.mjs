// Шаблон GitDocs-страницы + JSON-LD хелперы (trailing-slash, speakable, Article author, potentialAction)
import { SITE, PAGES } from './config.mjs';

export const esc = (s = '') => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;');

export const abs = (file) => {
  if (file === 'index.html') return SITE.siteUrl;
  const base = file.replace('.html', '');
  return new URL(base + '/', SITE.siteUrl).href;
};

export function tocFrom(html) {
  const out = [];
  const re = /<h2[^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g;
  let m;
  while ((m = re.exec(html))) out.push({ id: m[1], text: m[2].replace(/<[^>]+>/g, '').trim() });
  return out;
}

export function breadcrumbLd(page) {
  // Home page: no BreadcrumbList (WebSite covers it). Subpages: Home=1, Current=2
  if (page.id === 'home') return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Главная', item: SITE.siteUrl },
      ...page.crumbs.slice(1).map((c, i) => ({
        '@type': 'ListItem',
        position: i + 2,
        name: c.name,
        item: abs(c.file),
      })),
    ],
  };
}

export function sidebar(current) {
  const groups = {};
  for (const p of PAGES) (groups[p.group] ??= []).push(p);
  let nav = '';
  for (const [g, list] of Object.entries(groups)) {
    nav += `<div class="nav-group"><div class="nav-title">${esc(g)}</div>`;
    for (const p of list) {
      const cur = p.id === current.id ? ' aria-current="page" class="active"' : '';
      nav += `<a href="${abs(p.file)}"${cur}>${esc(p.nav)}</a>`;
    }
    nav += '</div>';
  }
  return nav;
}

export function renderPage(page, content, extraLd = []) {
  const canonical = abs(page.file);
  const toc = tocFrom(content);
  const idx = PAGES.findIndex((p) => p.id === page.id);
  const prev = idx > 0 ? PAGES[idx - 1] : null;
  const next = idx < PAGES.length - 1 ? PAGES[idx + 1] : null;

  const breadcrumb = breadcrumbLd(page);
  const lds = [...(breadcrumb ? [breadcrumb] : []), ...extraLd];

  // Extract first paragraph after H1 for speakable (Answer-First)
  const firstParaMatch = content.match(/<p[^>]*>([\s\S]*?)<\/p>/);
  const speakableText = firstParaMatch ? firstParaMatch[1].replace(/<[^>]+>/g, '').trim().slice(0, 300) : '';

  const crumbHtml = page.crumbs.length > 1
    ? `<nav class="breadcrumbs" aria-label="Хлебные крошки">${page.crumbs.map((c, i) =>
        i === page.crumbs.length - 1
          ? `<span aria-current="page">${esc(c.name)}</span>`
          : `<a href="${abs(c.file)}">${esc(c.name)}</a><span class="sep" aria-hidden="true">/</span>`).join('')}</nav>`
    : '';

  const tocHtml = toc.length
    ? `<aside class="toc" aria-label="На этой странице"><div class="toc-title">На этой странице</div>${
        toc.map((t) => `<a href="#${t.id}">${esc(t.text)}</a>`).join('')}</aside>` : '';

  const pager = `<nav class="pager" aria-label="Соседние страницы">
    ${prev ? `<a class="prev" href="${abs(prev.file)}"><span>← Назад</span><strong>${esc(prev.nav)}</strong></a>` : '<span></span>'}
    ${next ? `<a class="next" href="${abs(next.file)}"><span>Далее →</span><strong>${esc(next.nav)}</strong></a>` : ''}
  </nav>`;

  const related = (page.related || []).length
    ? `<div class="related"><div class="related-title">Связанные разделы</div><div class="related-links">${
        page.related.map((id) => {
          const p = PAGES.find((x) => x.id === id);
          return p ? `<a href="${abs(p.file)}">${esc(p.nav)}</a>` : '';
        }).join('')}</div></div>` : '';

  // Article author (minimal E-E-A-T)
  const authorLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: page.title,
    description: page.description,
    url: canonical,
    dateModified: SITE.dateModified,
    inLanguage: 'ru',
    author: {
      '@type': 'Organization',
      name: 'treg-docs contributors',
      url: 'https://github.com/superdesigndev/treg',
    },
    publisher: {
      '@type': 'Organization',
      name: SITE.siteName,
      logo: { '@type': 'ImageObject', url: new URL('data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 32 32%27%3E%3Crect width=%2732%27 height=%2732%27 rx=%277%27 fill=%27%230f766e%27/%3E%3Ctext x=%2716%27 y=%2722%27 font-family=%27Arial%27 font-size=%2716%27 font-weight=%27700%27 text-anchor=%27middle%27 fill=%27%23fff%27%3ET%3C/text%3E%3C/svg%27', SITE.siteUrl).href },
    },
    potentialAction: {
      '@type': 'ReadAction',
      target: { '@type': 'EntryPoint', urlTemplate: canonical, actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'] },
    },
    speakable: speakableText ? {
      '@type': 'SpeakableSpecification',
      cssSelector: ['article > p:first-of-type', '.lead'],
    } : undefined,
  };

  // Merge authorLd into extraLd if not already an Article there
  const hasArticle = extraLd.some((ld) => ld['@type'] === 'Article');
  const finalLds = hasArticle ? [breadcrumb, ...extraLd].filter(Boolean) : [breadcrumb, authorLd, ...extraLd].filter(Boolean);

  return `<!DOCTYPE html>
<html lang="${SITE.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="author" content="${esc(SITE.author)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="${esc(SITE.siteName)}">
<meta property="og:locale" content="${SITE.locale}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="article:modified_time" content="${SITE.dateModified}">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='7' fill='%230f766e'/%3E%3Ctext x='16' y='22' font-family='Arial' font-size='16' font-weight='700' text-anchor='middle' fill='%23fff'%3ET%3C/text%3E%3C/svg%3E">
<link rel="preconnect" href="https://treg.to" crossorigin>
<link rel="stylesheet" href="assets/style.css">
<script src="assets/search-index.js" defer></script>
<script src="assets/app.js" defer></script>
${finalLds.map((ld) => `<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>`).join('\n')}
</head>
<body>
<a class="skip-link" href="#main">Перейти к содержимому</a>
<header class="topbar">
  <button class="nav-toggle" aria-label="Открыть меню" aria-expanded="false">☰</button>
  <a class="brand" href="${SITE.siteUrl}"><span class="brand-mark">T</span> <span>${esc(SITE.brand)}</span></a>
  <div class="search-wrap"><input id="search" type="search" placeholder="Поиск по документации…" aria-label="Поиск" autocomplete="off"><div id="search-results" class="search-results" hidden></div></div>
</header>
<div class="layout">
  <aside class="sidebar" id="sidebar">
    <nav aria-label="Основная навигация">${sidebar(page)}</nav>
    <div class="nav-group ext">
      <div class="nav-title">Первоисточники</div>
      <a href="https://treg.to/llms.txt" rel="noopener" target="_blank">treg.to/llms.txt</a>
      <a href="https://treg.to/skill.md" rel="noopener" target="_blank">treg.to/skill.md</a>
      <a href="https://treg.to/mcp/" rel="noopener" target="_blank">MCP: treg.to/mcp/</a>
      <a href="https://github.com/superdesigndev/treg" rel="noopener" target="_blank">GitHub: superdesigndev/treg</a>
    </div>
  </aside>
  <main id="main" class="content">
    ${crumbHtml}
    <article>
      <h1>${esc(page.h1)}</h1>
      ${content}
    </article>
    ${related}
    ${pager}
    <footer class="site-footer">
      <p>${esc(SITE.author)}. Собрано ${esc(SITE.dateModified)} из открытых источников treg.to; цифры — «измерено» (плейбуки) или «оценка» (рыночные обзоры). <a href="https://github.com/superdesigndev/treg/edit/main/sitegen/content/${page.id}.mjs" target="_blank" rel="noopener">Править на GitHub</a></p>
    </footer>
  </main>
  ${tocHtml}
</div>
</body>
</html>`;
}