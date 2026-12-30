// Контент: Главная (Обзор)
export const html = `
<p class="lead"><strong>treg — единый шлюз к 4 600+ инструментам 150+ провайдеров:</strong> веб-поиск и SEO, люди и компании, соцсети, реклама, скрейпинг, генерация изображений, видео и голоса. Агент ищет инструмент по задаче, видит цену и вызывает его через один MCP-сервер или HTTP-запрос — без аккаунтов у провайдеров.</p>

<div class="cards">
  <a class="card" href="how-to-use.html"><strong>Как пользоваться →</strong><span>MCP, CLI, HTTP, токены, маршруты pro/flash</span></a>
  <a class="card" href="capabilities.html"><strong>Все возможности →</strong><span>12+ направлений и карта сервисов</span></a>
  <a class="card" href="cases.html"><strong>Кейсы и цифры →</strong><span>7 плейбуков с реальными суммами</span></a>
  <a class="card" href="earn.html"><strong>Как заработать →</strong><span>9 моделей монетизации</span></a>
</div>

<h2 id="what-is">Что такое treg</h2>
<p>treg — это <em>«OpenRouter для инструментов»</em>, а не для моделей. Один базовый URL и один токен позволяют агенту искать среди тысяч инструментов по описанию задачи, смотреть цену и вызывать нужный. Провайдерский ключ не нужен: учётные данные подставляются на сервере treg, поэтому на машине агента нет чужих ключей, а каждый вызов проходит аудит.</p>
<p>Каталог — это две половины под одним токеном:</p>
<ul>
  <li><strong>Каталог (catalog)</strong> — проверенные инструменты, вызываемые по ID. Если у команды нет ключа провайдера, treg выполняет вызов по бесплатному публичному маршруту либо со своего аккаунта — с оплатой за вызов из предоплаченного баланса команды (для большинства запросов это доли цента).</li>
  <li><strong>Свои инструменты (your own tools)</strong> — API-аккаунты, OAuth-подключения, CLI и скиллы, которые зарегистрировали участники команды. Ключ команды всегда приоритетнее ключа treg и никогда не тарифицируется (исключение — подключения X через приложение treg: X берёт плату за каждое использование).</li>
</ul>

<h2 id="numbers">Ключевые цифры</h2>
<table>
<thead><tr><th>Показатель</th><th>Значение</th></tr></thead>
<tbody>
<tr><td>Инструментов в каталоге</td><td>4 600+</td></tr>
<tr><td>Провайдеров</td><td>150+</td></tr>
<tr><td>Точек входа</td><td>MCP-сервер <code>https://treg.to/mcp/</code>, CLI <code>treg</code>, HTTP <code>https://treg.to/call/&lt;id&gt;</code></td></tr>
<tr><td>MCP-методов</td><td>13: <code>catalog_search</code>, <code>catalog_get</code>, <code>call</code>, <code>call_media</code>, <code>call_result</code>, <code>task_status</code>, <code>balance</code>, <code>my_tools</code>, <code>resources_list</code>, <code>catalog_request</code>, <code>feedback</code>, <code>review</code>, <code>mark</code></td></tr>
<tr><td>Стартовый кредит</td><td>$1.00 — один раз для нового верифицированного аккаунта (по данным llms.txt)</td></tr>
<tr><td>Подписки</td><td>Нет — оплата за вызов (pay-per-call)</td></tr>
<tr><td>Типичная цена поискового запроса</td><td>~$0.001 (роутинговый <code>treg.web.search</code>)</td></tr>
</tbody>
</table>
<p class="note">Цифры приведены по состоянию на 29–30.12.2026 по официальному описанию treg.to/llms.txt и данным каталога.</p>

<h2 id="how-it-works">Как это работает: цикл из трёх шагов</h2>
<ol class="steps">
  <li><strong>Найти.</strong> <code>treg catalog search "backlinks for a domain"</code> — инструменты под задачу, с ценами и надёжностью (поле <code>works</code> — доля успешных вызовов).</li>
  <li><strong>Изучить.</strong> <code>treg catalog get &lt;id&gt;</code> — параметры, цена, надёжность, готовая строка вызова; сравнение десяти самых надёжных и самых дешёвых провайдеров.</li>
  <li><strong>Вызвать.</strong> <code>treg call &lt;id&gt; --query key=value</code> или <code>--data '{...}'</code>. Ответ приходит от провайдера без изменений; стоимость видна в <code>X-Treg-Cost-Micro</code> / <code>cost_usd</code>.</li>
</ol>
<p>Для типовых задач (<em>скрейпинг страницы, веб-поиск, выдача Google, поиск и верификация email, соцпрофиль</em>) лучше вызывать роутинговый инструмент <code>treg.&lt;capability&gt;</code>: treg сам выбирает провайдера, переключается при сбое и берёт оплату только за тот ответ, который вернул.</p>

<h2 id="why">Зачем это нужно</h2>
<ul>
  <li>Инструменты для реальной работы стоят за подписками, которые никто не купит ради одного запуска.</li>
  <li>Часть данных закрыта за регистрацией или вообще не имеет публичного API (invite-only, partner-only, app review).</li>
  <li>treg держит эти аккаунты сам и списывает доли цента за вызов — платите только за фактические обращения.</li>
  <li>Экономика агента: один токен, единый формат ответа, цена и аудит каждого вызова.</li>
</ul>

<h2 id="start">С чего начать</h2>
<ol>
  <li>Подключите MCP-сервер <code>https://treg.to/mcp/</code> с заголовком <code>Authorization: Bearer &lt;токен команды&gt;</code> — в OpenChamber это секция <code>mcp.servers</code> в <code>opencode.jsonc</code> (подробно: <a href="how-to-use.html">Как пользоваться</a>).</li>
  <li>Проверьте баланс: <code>balance</code> покажет команду, пользователя и остаток.</li>
  <li>Сделайте первый поиск: <code>catalog_search</code> по вашей задаче — и посмотрите цены в результатах.</li>
  <li>Выберите сценарий из <a href="cases.html">Кейсов</a> или <a href="earn.html">Как заработать</a>.</li>
</ol>

<h2 id="not-official">Что это за сайт</h2>
<p>Это <strong>неофициальная русскоязычная документация</strong>, собранная сообществом по открытым материалам treg.to (llms.txt, skill.md, плейбуки, каталог) на 30.12.2026. Первоисточники — по ссылкам в сайдбаре. Цифры и утверждения о продукте помечены как «измерено» (из плейбуков/каталога) или «оценка».</p>
`;

export const ld = [];
