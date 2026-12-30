export const p2 = `
<h2 id="people">3. Люди и контакты</h2>
<table><thead><tr><th>Endpoint</th><th>Что делает</th><th>Цена</th></tr></thead><tbody>
<tr><td><code>treg.people.search</code></td><td>Поиск людей по должности/описанию (из 27)</td><td>~$0.00041/успех</td></tr>
<tr><td><code>treg.people.enrich</code></td><td>Обогащение профиля (из 38)</td><td>~$0.00632</td></tr>
<tr><td><code>treg.people.email.find</code></td><td>Рабочий email (из 35); маршруты <code>:pro</code> / <code>:flash</code></td><td>~$0.00749</td></tr>
<tr><td><code>treg.people.email.find.personal</code></td><td>Личный email (из 11)</td><td>~$0.005</td></tr>
<tr><td><code>treg.people.email.verify</code></td><td>Проверка email (из 20), catch-all/disposable</td><td>~$0.00072</td></tr>
<tr><td><code>treg.people.contact.get</code></td><td>Телефон + email одним вызовом</td><td>от $0.075</td></tr>
<tr><td><code>treg.linkedin.user.profile</code></td><td>Публичный профиль LinkedIn (из 9)</td><td>~$0.00157</td></tr>
<tr><td><code>treg.linkedin.search.people</code></td><td>Поиск людей LinkedIn (из 2)</td><td>~$0.00612</td></tr>
</tbody></table>

<h2 id="companies">4. Компании</h2>
<table><thead><tr><th>Endpoint</th><th>Что делает</th><th>Цена</th></tr></thead><tbody>
<tr><td><code>treg.companies.search</code></td><td>Поиск компаний (из 26)</td><td>~$0.00455</td></tr>
<tr><td><code>treg.companies.enrich</code></td><td>Обогащение по домену (из 36)</td><td>~$0.00456</td></tr>
<tr><td><code>treg.companies.similar</code></td><td>Похожие/конкурирующие компании</td><td>от $0.00198/результат</td></tr>
<tr><td><code>treg.companies.jobs.search</code></td><td>Поиск вакансий (из 8)</td><td>~$0.0182</td></tr>
<tr><td><code>treg.jobs.salary.benchmark</code></td><td>Зарплатный бенчмарк (из 2)</td><td>от $0.00588</td></tr>
<tr><td><code>crawl4ai.domains.whois.lookup</code></td><td>Whois/RDAP по домену</td><td>$0.00064</td></tr>
</tbody></table>
`;
