# Devil's Advocate Critique — treg-docs (as of 2026-12-30)

## 🔴 Critical Failures (must fix before deploy)

### 1. No real domain — canonical/sitemap point to `treg-docs.example/`
- **Impact**: Google will index placeholder, SEO value = 0. Cloudflare Pages needs custom domain or `*.pages.dev` subdomain.
- **Fix**: Create repo → connect to Cloudflare Pages → get `*.pages.dev` URL → rebuild with `--url https://treg-docs.pages.dev/` (or custom domain).

### 2. JSON-LD on every page uses same `dateModified: 2026-12-30`
- **Impact**: Search engines see stale content signal. Should be per-page or at least build timestamp.
- **Fix**: Inject build timestamp in `build.mjs` → pass to `renderPage` → each JSON-LD gets fresh `dateModified`.

### 3. `FAQPage` JSON-LD has stripped HTML but no `mainEntity` nesting validation
- **Impact**: Rich Results Test may fail if `acceptedAnswer.text` contains double-escaped entities.
- **Fix**: Validate with `google-rich-results-test` CLI or Schema.org validator after deploy.

### 4. No `speakable` markup for AI voice answers
- **Impact**: Missed opportunity for Google Assistant / Perplexity voice citations.
- **Fix**: Add `SpeakableSpecification` to key Answer-First paragraphs (first 2-3 sentences under each H2).

### 5. `search-index.js` is 15 KB inline — blocks main thread on mobile
- **Impact**: Core Web Vitals (TBT/CLS) hit. Lighthouse will flag.
- **Fix**: Split: tiny `search-index.json` (fetch async) + `app.js` loads it via `fetch()` with `cache: 'force-cache'`.

### 6. No `robots.txt` crawl-delay / `Host` / `Sitemap` on separate lines per spec
- **Impact**: Minor but Yandex/Bing prefer strict format.
- **Fix**: Regenerate with proper line endings and `Crawl-delay: 10`.

### 7. `BreadcrumbList` position starts at 1 on every page — but `WebSite` home also position 1
- **Impact**: Duplicate position values in graph.
- **Fix**: Home page: `WebSite` only. Other pages: `BreadcrumbList` position 1 = Home, 2 = current.

### 8. No `Article` `author` with `@type: Person` + `sameAs` (LinkedIn/GitHub)
- **Impact**: E-E-A-T signal missing. AI citation engines weight authored content higher.
- **Fix**: Add minimal author object to `Article` JSON-LD.

### 9. `HowTo` step `totalTime: PT5M` is fabricated — no real measurement
- **Impact**: Structured data spam signal if audited.
- **Fix**: Either measure real time or remove `totalTime` (optional field).

### 10. Internal links use relative paths without trailing slash (`capabilities.html` not `capabilities/`)
- **Impact**: Cloudflare Pages / Astro may redirect (301) adding latency.
- **Fix**: Use directory-style URLs (`/capabilities/`) and configure `_redirects` or Astro `trailingSlash: 'always'`.

---

## 🟠 Major Gaps (hurt LLM citation & AEO)

### 11. No `llms.txt` at repo root
- **Impact**: Perplexity, ChatGPT, Claude can't discover structured summary for RAG.
- **Fix**: Generate `llms.txt` from `INDEX.md` + key pages (Answer-First summaries).

### 12. No `sitemap.xml` `lastmod` per page — all same date
- **Impact**: Re-crawl frequency not optimized.
- **Fix**: `build.mjs` writes per-file mtime or build timestamp per page.

### 13. Content density too low for LLM chunking (200-500 tokens)
- **Impact**: RAG retrievers chunk at ~300 tokens. Long tables + prose = diluted signal.
- **Fix**: Add `data-llm-chunk` anchors or `<section id="...">` around each Answer-First block; ensure each H2 section ≤ 400 tokens.

### 14. No FAQ `Q&A` pairs in visible HTML near top (only at bottom)
- **Impact**: AI Overviews cite first 150-300 chars. FAQ at bottom never seen.
- **Fix**: Move top 3 FAQ to hero section or add "Quick Answers" accordion under H1.

### 15. Missing `WebPage` `potentialAction: ReadAction` + `target` for each page
- **Impact**: Google's "Read page" action in SERP not triggered.
- **Fix**: Add to `Article` JSON-LD.

### 16. Tables have no `<caption>` + `thead`/`tbody` semantics
- **Impact**: Screen readers + LLM table extraction fail.
- **Fix**: Wrap each `<table>` in `<figure>` with `<figcaption>` + proper `<thead>`.

### 17. No `VideoObject` / `ImageObject` markup for media-gen prices
- **Impact**: Rich snippets for "AI video cost" queries lost.
- **Fix**: Add `Product`/`Service` schema for each media model with price.

---

## 🟡 Medium Issues (polish & trust)

### 18. Hardcoded token in `opencode.jsonc` (Bearer JWT inline)
- **Impact**: If repo public → token leak. Even private, bad practice.
- **Fix**: Use `{env:TREG_TOKEN}` and ensure OpenCode process picks it up (restart after env set).

### 19. `disabled: true` on treg MCP — site docs say "connected" but it's off
- **Impact**: Contradiction between docs and reality.
- **Fix**: Enable in config or add disclaimer banner.

### 20. No `404.html` / custom error page
- **Impact**: Dead links = bounce.
- **Fix**: Minimal 404 with search link.

### 21. CSS uses `system-ui` stack — renders differently Win/Mac/Linux
- **Impact**: Visual QA inconsistency.
- **Fix**: Add Inter as WOFF2 self-hosted (or Google Fonts with `preconnect`).

### 22. `search-index.json` duplicates full text (15 KB) — could be trimmed to headings + first 200 chars
- **Impact**: Bandwidth waste.
- **Fix**: Index only `h1`, `h2`, `h3`, first paragraph per section.

### 23. No `hreflang` (even `x-default`) — if multilingual later
- **Impact**: Pre-emptive.
- **Fix**: Add `<link rel="alternate" hreflang="x-default" href="...">`.

### 24. Footer date "Актуально на 2026-12-30" static
- **Impact**: Looks abandoned after 2 weeks.
- **Fix**: Inject build date in `build.mjs`.

---

## 🟢 Quick Wins (low effort, high signal)

| # | Fix | Est. time |
|---|-----|-----------|
| 25 | Add `theme-color` + `manifest.json` for PWA installability | 5 min |
| 26 | `preconnect` to `treg.to` (MCP origin) in `<head>` | 2 min |
| 27 | `Content-Security-Policy` meta (strict) | 10 min |
| 28 | `robots.txt` `Disallow: /assets/` (no need to index JS/CSS) | 1 min |
| 29 | `sitemap.xml` `<changefreq>weekly</changefreq>` per page | 2 min |
| 30 | Add `Edit on GitHub` link per page (auto from file path) | 5 min |

---

## 📋 Validation Checklist (run after every change)

```bash
# 1. HTML validity
npx html-validate site/**/*.html

# 2. JSON-LD syntax
node -e "require('fs').readdirSync('site').filter(f=>f.endsWith('.html')).forEach(f=>{const h=require('fs').readFileSync('site/'+f,'utf8');[...h.matchAll(/<script type=\"application\/ld\+json\">([\s\S]*?)<\/script>/g)].forEach(m=>JSON.parse(m[1]));console.log(f,'OK')})"

# 3. Internal links + anchors
node sitegen/validate.mjs

# 4. Lighthouse CI (mobile)
npx lighthouse http://localhost:8765 --preset=mobile --output=json --output-path=lh.json

# 5. Rich Results Test (Google) — after deploy
# 6. Schema.org validator — after deploy
# 7. llms.txt reachable at root
```

---

## 🎯 Priority Order for Fixes

1. **Deploy blocker**: real domain (Pages), `llms.txt`, build timestamp injection
2. **LLM/AEO**: Answer-First chunking, `speakable`, `llms.txt`, FAQ at top
3. **Technical SEO**: trailing slashes, `sitemap` `lastmod`, `robots.txt` strict, 404
4. **Structured data**: `Article` author, `WebPage` actions, `VideoObject`/`Product` for media, table semantics
5. **Performance**: async search index, self-hosted font, CSP
6. **Hygiene**: token via env, MCP enabled, footer date dynamic, edit links