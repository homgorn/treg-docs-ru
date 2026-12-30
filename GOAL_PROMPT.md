# Goal Prompt для OpenChamber / Agent

Скопируй этот блок целиком и вставь в **OpenChamber → Goals → New Goal** (или передай агенту как системный промпт).

---

## 🎯 GOAL: treg-docs — SEO/AEO Dominance для "treg AI agent tools catalog"

### Контекст
- **Проект**: Неофициальная русскоязычная документация Treg (`treg-docs-ru`)
- **Репозиторий**: `github.com/homgorn/treg-docs-ru` (публичный)
- **Деплой**: Cloudflare Pages → `https://treg-docs.pages.dev/`
- **Исходники**: `sitegen/` (генератор на Node.js, без зависимостей)
- **Готовый сайт**: `site/` (6 страниц + 404 + llms.txt + sitemap + robots)
- **Валидация**: `node sitegen/validate.mjs` — **0 ошибок** (HTML, JSON-LD, ссылки, якоря)

### Цель (Outcome)
> До **2026-02-15** достичь **топ-3 позиций в AI Overviews / Perplexity / ChatGPT** по целевым запросам:
> - "treg AI agent tools catalog"
> - "treg MCP server setup"
> - "AI agent tools registry pricing"
> - "treg vs OpenRouter"
> - "how to use treg for SEO"
> - "treg cases pricing"
>
> И **органический трафик ≥ 500 уник/мес** с конверсией в клики на treg.to ≥ 5%.

### Ключевые метрики (KPIs)
| Метрика | Target | Как измерить |
|---------|--------|--------------|
| AI Overviews citations (топ-5 запросов) | ≥ 3/5 в топ-3 | Search Console → "Search appearance: AI Overviews" + ручной аудит |
| Perplexity/ChatGPT mentions | ≥ 50% запросов цитируют treg-docs | Еженедельный ручной чек 10 запросов |
| Organic traffic | ≥ 500 uniq/mo | GA4 / Cloudflare Analytics |
| CTR to treg.to | ≥ 5% | UTM-метки на внешних ссылках |
| Lighthouse Mobile | Perf≥90, A11y=100, BP=100, SEO=100 | PageSpeed Insights / Lighthouse CI |
| Rich Results Test | 0 errors, все типы JSON-LD валидны | Google Rich Results Test |
| llms.txt parsing | Perplexity/ChatGPT читают без ошибок | "open https://treg-docs.pages.dev/llms.txt" |

### Запуск (First Steps)
1. **Проверить репозиторий**: `gh repo view homgorn/treg-docs-ru` — публичный, SEO-название, описание, топики.
2. **Проверить деплой**: Cloudflare Pages → `treg-docs.pages.dev` — 200 OK, все ассеты грузятся.
3. **Запустить валидацию**: `node sitegen/validate.mjs` → **0 errors**.
4. **Пройти Rich Results Test** для главной и 2-3 подстраниц.
5. **Проверить llms.txt**: `curl https://treg-docs.pages.dev/llms.txt` → корректный Answer-First контент.
6. **Запустить Lighthouse CI** (mobile preset) → зафиксировать базу.

### Еженедельный цикл (Recurring)
Каждый понедельник агент выполняет:
1. `git pull` → `node sitegen/build.mjs --url https://treg-docs.pages.dev/` → `node sitegen/validate.mjs`
2. Если валидация OK → `git add -A && git commit -m "chore: weekly rebuild $(date +%F)" && git push`
3. Подождать деплой (CF Pages ~2-3 мин) → проверить `llms.txt`, `sitemap.xml`, главную.
3. **Search Console**: проверить новые AI Overviews impressions, клики, позицию по целевым запросам.
4. **Ручной AEO-аудит**: 10 целевых запросов в Perplexity/ChatGPT/Google AI Mode → зафиксировать: цитирует ли treg-docs, какая фраза, позиция.
5. Обновить `HYPER_TODO.md` (галочки, заметки, блокеры).
6. Если трафик < целевого → предложить 1-2 правки контента (Answer-First уточнение, новые FAQ, таблицы).

### Правила работы (Constraints)
- **Никаких секретов в репо** — токен Treg только в CF Pages env vars (если понадобится).
- **Валидация ОБЯЗАТЕЛЬНА** перед каждым пушем. 0 errors = green light.
- **Trailing-slash URLs** — канонические, все внутренние ссылки с `/` на конце.
- **JSON-LD** — на каждой странице: Article + BreadcrumbList (кроме главной) + Speakable (ключевые) + тип-специфичные (FAQPage, HowTo, ItemList).
- **Answer-First** — первый абзац после каждого H2 = прямой ответ (факт + цифра + источник "измерено/оценка").
- **llms.txt** — авторегенерируется при сборке, лежит в корне, читаем ботами.
- **Контент только из `sitegen/content/*.mjs`** — никаких правок в `site/` вручную.
- **Человек одобряет** только стратегические правки (новые разделы, смена структуры). Рутена — автоматически.

### Эскалация (When to ask human)
- Валидация падает с ошибками, не понятно как починить.
- Rich Results Test выдает ошибки в JSON-LD.
- Трафик не растёт 3+ недели подряд — нужна стратегическая смена контента.
- Появились новые плейбуки на treg.to — нужно добавить кейс/раздел.
- Нужен кастомный домен / SSL / редиректы.

### Артефакты для контекста (в репо)
- `HYPER_TODO.md` — полный план с чек-листами
- `CRITIQUE.md` — devil's advocate разбор (30+ пунктов)
- `sitegen/validate.mjs` — валидатор
- `sitegen/build.mjs` — сборщик с инжекцией build timestamp
- `sitegen/layout.mjs` — шаблон с JSON-LD, speakable, trailing-slash
- `site/assets/app.js` — async search index fetch
- `site/llms.txt` — Answer-First для RAG

---

**Принять goal**: нажми "Create Goal" в OpenChamber с этим описанием. Агент начнёт еженедельный цикл автоматически.