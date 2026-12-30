export const p5 = `
<h2 id="trends">11. Новости, тренды и контент</h2>
<p><code>treg.web.search.news</code> (~$0.00099), <code>google.serp.news</code> (~$0.00026), <code>google.keywords.trends</code> (~$0.0012), <code>tiktok.trends.searches</code> ($0.001), Weibo hot search, <code>spotify.search</code>, подкасты (<code>web.search.podcasts</code>), транскрипты видео и постов.</p>

<h2 id="extra">12. Прочее и служебное</h2>
<ul>
<li><code>openrouter.ai-judge.decide</code> — судья Jev (<code>typesafe/jev-1.14</code>), оценка до ~$0.00004 за отзыв.</li>
<li>Телефония: <code>telephony.calls.get</code> (статус, длительность, транскрипт).</li>
<li>Перевод комментариев Instagram (<code>instagram.comments.translate</code>).</li>
<li>Скриншоты с опциями браузера: <code>web.screenshot.advanced</code>.</li>
</ul>

<h2 id="routing">Как устроен роутинг</h2>
<ul>
<li><strong>Роутинговые <code>treg.&lt;capability&gt;</code></strong> — сами выбирают провайдера и переключаются при сбое; платите только за успешный ответ.</li>
<li><strong>Маршруты людей:</strong> <code>:pro</code> (по умолчанию, лучший ответ с проверкой) и <code>:flash</code> (дешевле, без проверки). <code>X-Treg-Route: flash</code> / <code>X-Treg-Route-Variant</code>.</li>
<li><strong>Лимит цены:</strong> <code>X-Treg-Route-Max-Cost</code> ограничивает стоимость вызова.</li>
<li><strong>Строгие фильтры:</strong> <code>X-Treg-Route-Strict-Filters: 1</code> — отбрасывает строки, нарушающие фильтр.</li>
<li><strong>Свои инструменты:</strong> <code>my_tools</code>, <code>treg scan</code> → <code>treg upload --select</code>; ключ команды всегда в приоритете и не тарифицируется.</li>
</ul>
<p>Примеры цен — из каталога на 30.12.2026; фактическая цена видна в ответе (<code>cost_usd</code>) и может отличаться от листинговой. См. <a href="how-to-use.html">Как пользоваться</a> и <a href="cases.html">Кейсы</a>.</p>
`;
