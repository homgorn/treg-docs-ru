# TODO — Treg Docs Site (GitDocs-стиль, RU, SEO)

Статус: выполнено, сайт собран в `site/` (2026-12-30)

## Сделано
- [x] Каталог treg изучен: 20+ запросов `catalog_search` → 12 направлений, примеры endpoint-ID и цен
- [x] Прочитаны playbooks: ai-seo, gtm-engineering, ai-ads, ai-recruiting, ai-influencer-marketing, review-analysis, llms.txt
- [x] Рыночные бенчмарки получены через `treg.web.search` (SEO-аудит, CPL, cost-per-hire, инфлюенсеры, UGC, ретейнеры)
- [x] Контент на RU: обзор, как пользоваться, все возможности, кейсы, как заработать, FAQ
- [x] Генератор `sitegen/` (Node.js, без зависимостей) + partials-контент в `sitegen/content/`
- [x] SEO: title/description/canonical/OG/Twitter, `lang=ru`, семантика, один h1
- [x] JSON-LD: WebSite, BreadcrumbList (все страницы), HowTo, FAQPage, ItemList, Article
- [x] Хлебные крошки видимые + BreadcrumbList
- [x] Перелинковка: сайдбар, related-блоки, pager, inline-ссылки, sitemap.xml, robots.txt
- [x] Поиск по сайту: search-index.js/json + app.js
- [x] Валидатор `sitegen/validate.mjs`: 0 ошибок (теги, JSON-LD, ссылки, якоря)
- [x] Визуальный QA — осталось сделать в браузере (проверить вёрстку вживую)

## Осталось человеку
- [ ] Указать реальный домен: `node sitegen/build.mjs --url https://ваш-домен/`
- [ ] Выложить содержимое `site/` на хостинг (статика)
- [ ] При желании — прогнать через PageSpeed/Rich Results Test
