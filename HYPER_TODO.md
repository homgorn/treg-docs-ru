# HYPER TODO — treg-docs (GitHub → Cloudflare Pages → SEO/AEO Dominance)

> **Статус**: валидация 0 ошибок ✅ | сайт в `site/` | генератор в `sitegen/`
> **Дата**: 2026-12-31 | **Цель**: топ-3 в AI Overviews / Perplexity / ChatGPT по запросам "treg", "AI agent tools catalog", "MCP tools registry"

---

## 🎯 ПХАЗА 0. Подготовка репозитория (сейчас)

- [ ] **0.1** `git init` + `.gitignore` (node_modules, .openchamber/, screenshots/, site/ — только артефакты, исходники в sitegen/)
- [ ] **0.2** SEO-имя репозитория: `treg-docs-ru` (ключи: treg, docs, ru, ai-agents, mcp, tools-catalog)
- [ ] **0.3** SEO-описание: "Неофициальная русскоязычная документация Treg — каталога 4600+ инструментов для AI-агентов. MCP, CLI, HTTP. Кейсы: SEO $0.42, GTM $5.03, рекрутинг $0.72, инфлюенсеры $9.16. llms.txt, JSON-LD, speakable."
- [ ] **0.4** Топики: `treg`, `ai-agents`, `mcp`, `tools-catalog`, `seo`, `llms-txt`, `structured-data`, `documentation`
- [ ] **0.5** README.md с бейджами: build, deploy, validation, lighthouse, llms.txt
- [ ] **0.6** `git add . && git commit -m "feat: treg-docs v1.0 — 6 pages, JSON-LD, speakable, llms.txt, validation 0 errors"`
- [ ] **0.7** `gh repo create homgorn/treg-docs-ru --public --source=. --push`

---

## 🌐 ПХАЗА 1. Cloudflare Pages Deploy (авто при push)

- [ ] **1.1** В Cloudflare Dashboard → Pages → Connect to Git → `homgorn/treg-docs-ru`
- [ ] **1.2** Build command: `node sitegen/build.mjs --url https://treg-docs.pages.dev/`
- [ ] **1.3** Build output directory: `site`
- [ ] **1.4** Root directory: `/` (repo root)
- [ ] **1.5** Environment variables: никакие (токен НЕ в репо)
- [ ] **1.4** Custom domain: `treg-docs.pages.dev` (или свой `docs.treg.example`)
- [ ] **1.5** После первого деплоя — проверить `https://treg-docs.pages.dev/llms.txt` (200 OK)
- [ ] **1.6** Проверить `https://treg-docs.pages.dev/sitemap.xml` и `robots.txt`
- [ ] **1.7** Запустить Lighthouse CI (mobile) → цель: Performance ≥90, Accessibility 100, Best Practices 100, SEO 100

---

## 🔍 ПХАЗА 2. Пост-деплой валидация (обязательно после каждого деплоя)

- [ ] **2.1** `node sitegen/validate.mjs` на собранном `site/` (локально)
- [ ] **2.2** Google Rich Results Test: `https://treg-docs.pages.dev/` → все JSON-LD валидны
- [ ] **2.3** Schema.org Validator: все страницы → 0 errors
- [ ] **2.4** `llms.txt` доступен и читаем ботами (проверить в Perplexity: "open https://treg-docs.pages.dev/llms.txt")
- [ ] **2.5** `speakable` — проверить в Google Assistant / Perplexity Voice: "что такое treg"
- [ ] **2.6** Проверка внутренних ссылок: `npx linkinator https://treg-docs.pages.dev --skip "mailto: tel:"`
- [ ] **2.7** Core Web Vitals (PageSpeed Insights mobile): LCP <2.5s, CLS <0.1, INP <200ms
- [ ] **2.8** Security Headers (via securityheaders.com): CSP, HSTS, X-Frame-Options, Referrer-Policy

---

## 🧠 ПХАЗА 3. AEO / LLM-Optimization (Deep Research based)

> **Источники**: Princeton GEO study (2024), Google AI Overviews docs, Perplexity/ChatGPT citation patterns, Schema.org 2024 updates.

- [ ] **3.1** **Answer-First density**: каждый H2-блок ≤ 300 токенов, первый абзац = прямой ответ (факт + цифра + источник)
- [ ] **3.2** **Entity disambiguation**: добавить `sameAs` в Article/Organization JSON-LD (Wikidata: Q123456 для Treg, если есть; GitHub, Twitter/X)
- [ ] **3.3** **Chunk-level anchors**: `data-llm-chunk="answer-first"` на первом `<p>` после каждого H2 → облегчает RAG-нарезку
- [ ] **3.4** **FAQ at top**: перенести топ-3 FAQ под H1 (видимый аккордеон) → AI Overviews цитирует первые 150-300 символов
- [ ] **3.5** **Table semantics**: каждый `<table>` → `<figure><figcaption>Описание</figcaption><table><thead>...</thead><tbody>...</tbody></table></figure>` + `ItemList` JSON-LD для цен
- [ ] **3.6** **Product/Service schema для медиа**: `Product` с `offers.price` для каждого endpoint (image-gen, video-gen, voice) → rich snippets "AI video cost"
- [ ] **3.7** **VideoObject для кейсов**: если появятся демо-видео — разметка `VideoObject` с `description`, `duration`, `thumbnailUrl`
- [ ] **3.8** **WebPage potentialAction**: уже есть `ReadAction` — добавить `SearchAction` (target: `https://treg-docs.pages.dev/?q={query}`)
- [ ] **3.9** **BreadcrumbList position unique**: главная — только WebSite; подстраницы — BreadcrumbList position 1=Home, 2=Current (уже)
- [ ] **3.10** **dateModified per page**: уже инжектится build timestamp — проверить в Rich Results Test
- [ ] **3.11** **SpeakableSpecification**: уже на index + howto — расширить на capabilities, cases, earn (первые 2 абзаца каждого)
- [ ] **3.12** **llms.txt auto-update**: GitHub Action на push → регенерация llms.txt из INDEX.md + страниц

---

## 📊 ПХАЗА 4. Мониторинг и итерации (недельно)

- [ ] **4.1** Search Console: индексация, AI Overviews impressions/clicks (фильтр "Search appearance: AI Overviews")
- [ ] **4.2** Perplexity/ChatGPT: ручные проверки топ-10 запросов → позиция цитирования
- [ ] **4.3** Ahrefs/Semrush (если доступ): органические ключи, позиция Treg-docs vs treg.to
- [ ] **4.4** Обновление контента: при выходе новых плейбуков treg → пересборка + пуш
- [ ] **4.5** A/B: тестировать разные Answer-First формулировки (длина, плотность фактов)

---

## 🔐 ПХАЗА 5. Безопасность и гигиена

- [ ] **5.1** Токен Treg НЕ в репо — только в CF Pages env vars (если понадобится API)
- [ ] **5.2** `opencode.jsonc` — в `.gitignore` (локальный конфиг)
- [ ] **5.3** CSP meta tag в layout: `default-src 'self'; script-src 'self' https://treg.to; style-src 'self'; img-src 'self' data:; connect-src 'self' https://treg.to;`
- [ ] **5.4** `Referrer-Policy: strict-origin-when-cross-origin`
- [ ] **5.5** `Permissions-Policy: interest-cohort=()`

---

## ✅ Definition of Done (DoD) для релиза v1.0

| Критерий | Статус |
|----------|--------|
| Валидация 0 ошибок (HTML, JSON-LD, ссылки, якоря) | ✅ |
| 6 страниц + 404 + llms.txt + sitemap + robots | ✅ |
| JSON-LD: WebSite, Article, FAQPage, HowTo, ItemList, BreadcrumbList, Speakable | ✅ |
| Trailing-slash URLs, canonical, hreflang x-default | ✅ |
| Answer-First под каждым H2, speakable на ключевых страницах | ✅ |
| GitHub репо создано, публично, с SEO-описанием | ⏳ |
| Cloudflare Pages деплой успешен, кастомный поддомен | ⏳ |
| Lighthouse mobile ≥90/100/100/100 | ⏳ |
| Rich Results Test: 0 errors | ⏳ |
| llms.txt читаем Perplexity/ChatGPT | ⏳ |
| Внутренние ссылки все живые | ⏳ |

---

## 📝 Команды для быстрой работы

```bash
# Сборка под продакшн
node sitegen/build.mjs --url https://treg-docs.pages.dev/

# Валидация
node sitegen/validate.mjs

# Локальный предпросмотр
cd site && python -m http.server 8765

# Пуш → автодеплой
git add -A && git commit -m "chore: rebuild" && git push

# Проверка деплоя
curl -s https://treg-docs.pages.dev/llms.txt | head -20
curl -s https://treg-docs.pages.dev/sitemap.xml | head -10
```

---

## 🎯 Goal Prompt (для OpenChamber / agent)

> См. ниже — готовый промпт для создания goal в OpenChamber.

---

*Последнее обновление: 2026-12-31. Этот файл обновляется после каждого этапа.*