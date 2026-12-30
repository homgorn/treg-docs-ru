export const c3 = `
<h2 id="reviews-case">Кейс 6. Анализ отзывов: 16 платформ, 2.5+ млрд отзывов</h2>
<p><strong>Задача:</strong> вытащить публичные отзывы о продукте/конкурентах (App Store, Google Play, Trustpilot, Google Maps, Amazon, Tripadvisor, Yelp, Walmart, TikTok Shop, Steam, Reddit, YouTube и др.), очистить от PII, дедуплицировать, оценить темы судьёй Jev и посчитать.</p>
<ul>
<li>Скилл <code>review-analysis</code>: темы, тональность, версии приложения («какой релиз всё сломал»), запросы на фичи, сравнение 2–3 конкурентов.</li>
<li>Судья: <code>openrouter.ai-judge.decide</code> — ~<strong>$0.00004</strong> за отзыв; выгрузка отзывов — от $0.00015/страница.</li>
<li>Строгие правила: ноль PII, «N отзывов говорят…» вместо вердиктов, короткие цитаты со ссылкой.</li>
</ul>

<h2 id="media-case">Кейс 7. Медиа-генерация</h2>
<ul>
<li>Картинка: Gemini 3 Pro Image — от <strong>$0.03</strong>; GPT Image 2.5 — от $0.004; Nano Banana 3 — от $0.07.</li>
<li>Видео: Seedance 2.5 — от $0.103/с; Veo 3.1 Fast — $0.1–0.15/с; Wan 3.0 — от $0.05; Hailuo — от $0.1.</li>
<li>Голос: Gemini 3.8 Flash TTS — $0.05; Fish Audio / MiniMax Speech 2.8 — от $0.6/10k символов.</li>
</ul>

<h2 id="lessons">Что общего у всех кейсов</h2>
<ol>
<li>Всё дешёвое — раньше дорогого: сначала фильтры и подсчёты, потом платные lookup.</li>
<li>Перед платным шагом агент называет цену и ждёт подтверждения; лимит <code>X-Treg-Route-Max-Cost</code>.</li>
<li>Агент читает и пишет файлы; отправляет, публикует и платит — человек.</li>
<li>Итог каждого шага — файл (<code>.md</code>/<code>.csv</code>), который можно проверить и передать дальше.</li>
</ol>
<p class="note">Источники: treg.to/ai-seo.md, gtm-engineering.md, ai-recruiting.md, ai-influencer-marketing.md, ai-ads.md, skills/review-analysis/SKILL.md (прочитано 30.12.2026).</p>
`;
