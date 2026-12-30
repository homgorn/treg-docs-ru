export const routes = `
<h2 id="routes">Маршруты, цены и оплата</h2>
<ul>
<li><strong>Роутинговые инструменты</strong> <code>treg.&lt;capability&gt;</code> — для типовых задач (скрейпинг, веб-поиск, Google, email, соцпрофиль): treg сам выбирает провайдера, делает fallback при сбое и берёт оплату только за возвращённый ответ.</li>
<li><strong><code>:pro</code> и <code>:flash</code></strong> — у инструментов людей два маршрута: <code>:pro</code> (по умолчанию — лучший ответ с проверкой найденного) и <code>:flash</code> (то же, но дешевле и без проверки). <code>X-Treg-Route-Variant</code> скажет, какой сработал.</li>
<li><strong>Цена ≤ $0.01</strong> — можно звать сразу по листинговой цене и отчитаться о стоимости. Дороже или пакетный цикл — сначала сообщить человеку цену/лимит и согласовать бюджет.</li>
<li><strong>Лимит на вызов:</strong> <code>X-Treg-Route-Max-Cost</code> (или <code>max_cost_usd</code> в MCP). Генерации резервируют стартовую сумму до расчёта.</li>
<li><strong>Строгие фильтры:</strong> <code>X-Treg-Route-Strict-Filters: 1</code> — убирает строки, где провайдер проигнорировал фильтр; счётчик <code>_treg.strict_filtered</code>, сырые строки — в <code>raw</code>.</li>
<li><strong>Свой ключ команды всегда выигрывает</strong> у ключа treg и не тарифицируется. Если свой ключ упал — fallback на ключ treg один раз (пометка <code>X-Treg-Served-Via: own-key-fallback</code>).</li>
<li><strong>Свои инструменты:</strong> <code>my_tools</code>; начислить свои ключи можно через <code>treg scan</code> → <code>treg upload --select</code>; никогда не вставляйте ключи провайдеров в код — регистрируйте в treg один раз.</li>
<li><strong>Managed Auth:</strong> для продукта на treg — <code>POST https://treg.to/end-users/&lt;user-id&gt;/connect</code> и заголовок <code>X-Treg-End-User: &lt;user-id&gt;</code> (вызовы от имени конечного пользователя).</li>
</ul>
`;
