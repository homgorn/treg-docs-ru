export const head = `
<p class="lead"><strong>Подключить treg можно тремя способами:</strong> MCP-сервер <code>https://treg.to/mcp/</code> (для OpenChamber, Claude Code, Cursor), CLI (установка скриптом <code>curl -fsSL https://treg.to/install.sh | sh</code>) или прямой HTTP (<code>POST https://treg.to/call/&lt;id&gt;</code> с заголовком <code>X-Treg-Token</code>). Рабочий цикл всегда один: <code>catalog_search</code> → <code>catalog_get</code> → <code>call</code>.</p>

<nav class="toc-inline" aria-label="Разделы страницы">
<a href="#quick">Быстрый старт</a><a href="#mcp">MCP</a><a href="#cli">CLI</a><a href="#http">HTTP</a><a href="#routes">Маршруты и цены</a><a href="#errors">Ошибки</a><a href="#security">Безопасность</a>
</nav>

<h2 id="quick">Быстрый старт за 5 минут</h2>
<ol class="steps">
  <li>Получите токен команды (JWT) — он даёт доступ к балансу и инструментам команды.</li>
  <li>Подключите MCP-сервер (см. ниже) или установите CLI.</li>
  <li>Проверьте связь: <code>balance</code> — покажет команду, пользователя и остаток; если «invalid token» — токен не подошёл.</li>
  <li>Найдите инструмент: <code>catalog_search "&lt;ваша задача&gt;"</code> — посмотрите цены и надёжность (<code>works</code>).</li>
  <li>Вызовите: <code>call</code> с параметрами из <code>call_template</code>. Перед вызовом дороже $0.01 сообщите человеку цену/лимит.</li>
</ol>
`;
