export const mcp = `
<h2 id="mcp">Способ 1. MCP-сервер (главный)</h2>
<p>MCP-эндпоинт: <code>https://treg.to/mcp/</code>. Авторизация — <code>Authorization: Bearer &lt;токен команды&gt;</code> (или OAuth). Для OpenChamber/OpenCode сервер добавляется в <code>opencode.jsonc</code> в секцию <code>mcp.servers</code>:</p>
<pre><code>"treg": {
  "type": "remote",
  "url": "https://treg.to/mcp/",
  "oauth": false,
  "headers": { "Authorization": "Bearer &lt;ТОКЕН_КОМАНДЫ&gt;" }
}</code></pre>
<p class="note">Важно: если положиться на <code>{env:TREG_TOKEN}</code>, уже запущенный процесс OpenCode может не увидеть новую переменную окружения (проверено: интерполяция не сработала) — надёжнее подставить токен напрямую, а переменную окружения задать дополнительно. Конфиг подхватывается горячо, без перезапуска. Проверить авторизацию лучше вызовом <code>balance</code>: <code>initialize</code> у treg отвечает 200 даже с неверным токеном.</p>

<h3>13 MCP-методов</h3>
<table><thead><tr><th>Метод</th><th>Назначение</th></tr></thead><tbody>
<tr><td><code>catalog_search</code></td><td>Поиск инструментов по описанию задачи, цены, надёжность</td></tr>
<tr><td><code>catalog_get</code></td><td>Параметры, цена, ранжирование провайдеров, готовая строка вызова</td></tr>
<tr><td><code>call</code></td><td>Вызов инструмента (JSON-тело или параметры)</td></tr>
<tr><td><code>call_media</code></td><td>Аудио-вызовы</td></tr>
<tr><td><code>task_status</code></td><td>Статус фоновой задачи (<code>wait_seconds</code> 1–30)</td></tr>
<tr><td><code>call_result</code></td><td>Дочитать сохранённый ответ, скачивания</td></tr>
<tr><td><code>balance</code></td><td>Команда, пользователь, баланс</td></tr>
<tr><td><code>my_tools</code></td><td>Свои зарегистрированные инструменты команды</td></tr>
<tr><td><code>resources_list</code></td><td>Список ресурсов</td></tr>
<tr><td><code>catalog_request</code></td><td>Заявка на инструмент, которого нет в каталоге</td></tr>
<tr><td><code>feedback</code>, <code>review</code>, <code>mark</code></td><td>Обратная связь, оценка вызова, пометка ошибочных/верных строк</td></tr>
</tbody></table>

<p>В OpenChamber инструменты видны через <code>execute</code>: <code>await tools["treg"].catalog_search({query: "..."})</code>, <code>await tools["treg"].call({...})</code>, <code>await tools["treg"].balance({})</code>.</p>
`;
