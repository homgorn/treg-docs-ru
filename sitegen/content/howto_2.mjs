export const cli = `
<h2 id="cli">Способ 2. CLI</h2>
<pre><code>curl -fsSL https://treg.to/install.sh | sh
# или сразу с токеном:
curl -fsSL https://treg.to/install.sh | sh -s -- --token &lt;ТОКЕН&gt;
treg login      # вход через браузер (или: treg login --email you@company.com, --github)
treg            # проверка: аккаунт, команда, баланс, свои инструменты, следующие шаги</code></pre>
<p>Основные команды:</p>
<pre><code>treg catalog search "backlinks for a domain"
treg catalog get &lt;id&gt;
treg call &lt;id&gt; --query key=value
treg call &lt;id&gt; --data '{"q":"...","key":"value"}'
treg balance
treg skill bootstrap --skills &lt;name&gt;[,&lt;name&gt;]   # или --skills all
treg scan                                         # что можно зарегистрировать (без отправки)
treg upload --select &lt;names&gt;                      # зарегистрировать выбранное</code></pre>

<h2 id="http">Способ 3. Прямой HTTP API</h2>
<pre><code>GET  https://treg.to/call/&lt;id&gt;?key=value          # заголовок X-Treg-Token: &lt;токен&gt;
POST https://treg.to/call/&lt;id&gt;  (-d '{...}')     # JSON-тело задачи
https://treg.to/call/&lt;tool-name&gt;/&lt;path&gt;          # свой инструмент команды
https://treg.to/call/&lt;provider&gt;/&lt;path&gt;           # путь провайдера как есть (catalog tools)</code></pre>
<p>Полезные заголовки: <code>X-Treg-Route-Max-Cost</code> (лимит цены вызова), <code>X-Treg-Cost-Micro</code> (фактическая стоимость в ответе), <code>X-Treg-Result-State: empty</code> (совпадений нет — оплата всё равно может быть), <code>X-Treg-Upstream-Failed</code> (сбой провайдера в 2xx-ответе).</p>
<p>Пример ответа HTTP: тело провайдера приходит без изменений, служебные поля — в <code>_treg</code> (call_id, cost, paging). Для пагинации передавайте <code>output.next_cursor</code> обратно в <code>cursor</code> с тем же телом; для длинных ответов — <code>fields</code>/<code>max_items</code>/<code>page.next_offset</code> через <code>call_result</code>.</p>
`;
