export const p4 = `
<h2 id="scraping">7. Скрейпинг и веб-данные</h2>
<table><thead><tr><th>Endpoint</th><th>Что делает</th><th>Цена</th></tr></thead><tbody>
<tr><td><code>treg.web.extract</code></td><td>Извлечение контента страницы (из 15)</td><td>~$0.00051</td></tr>
<tr><td><code>treg.web.extract.batch</code></td><td>Пакетная обработка списка URL</td><td>от $0.00038/URL</td></tr>
<tr><td><code>treg.web.crawl</code></td><td>Обход сайта фоновой задачей (из 2)</td><td>варьируется</td></tr>
<tr><td><code>web.screenshot</code></td><td>Скриншот страницы (litescrape — $0.00015)</td><td>от $0.00015</td></tr>
<tr><td><code>web.scrape.structured</code></td><td>Структурированный скрейпинг по URL</td><td>от $0.0015</td></tr>
</tbody></table>

<h2 id="media">8. Генерация медиа</h2>
<p><strong>Изображения</strong> (77 инструментов): <code>image-gen.gemini-3-pro-image</code> ($0.03–0.034), <code>gpt-image-2-5</code> (от $0.004), <code>gemini-nano-banana-3</code> (от $0.07), <code>gpt-image-2</code> (от $0.012).<br>
<strong>Видео</strong> (112): <code>video-gen.seedance-2-5</code> (от $0.103/с), <code>veo-3.1-fast</code> ($0.1–0.15/с), <code>wan-3-0</code> (от $0.05), <code>hailuo</code> (image-to-video, от $0.1), <code>seedance-1-lite</code> (от $0.018/с).<br>
<strong>Голос</strong>: <code>voice-gen.gemini-3-8-flash-tts</code> ($0.05), <code>fishaudio.s2-1-pro</code>, <code>speech-2-8-hd</code>, <code>speech-2-8-turbo</code>.</p>

<h2 id="ecommerce">9. E-commerce и маркетплейсы</h2>
<p><code>amazon.search.products</code> (~$0.0138), <code>google.serp.shopping</code> (от $0.00015), <code>ebay.search.products</code> ($0.015), <code>amazon.product.reviews</code>, <code>walmart-reviews</code>, <code>tiktok-shop</code> отзывы, <code>taobao</code>/<code>xiaohongshu</code>.</p>

<h2 id="reviews">10. Отзывы и карты</h2>
<p><code>yelp.business.reviews</code>, <code>tripadvisor.business.reviews</code>, <code>apple-maps.reviews</code>, Google Maps reviews, <code>app-store.reviews</code>, Google Play, Trustpilot, Steam, IMDb, Reddit, YouTube-комментарии. Скилл <em>review-analysis</em> покрывает 16 платформ и 2,5+ млрд публичных отзывов; судья <code>openrouter.ai-judge.decide</code> (Jev) ~$0.00004 за отзыв.</p>
`;
