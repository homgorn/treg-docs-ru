import { head } from './howto_0.mjs';
import { mcp } from './howto_1.mjs';
import { cli } from './howto_2.mjs';
import { routes } from './howto_3.mjs';
import { errors } from './howto_4.mjs';

export const html = [head, mcp, cli, routes, errors].join('\n');

export const ld = [{
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: 'Как подключить и использовать treg',
  description: 'Подключение treg через MCP, CLI или HTTP: поиск инструмента, проверка цены и вызов.',
  totalTime: 'PT5M',
  step: [
    { '@type': 'HowToStep', position: 1, name: 'Получите токен команды', text: 'JWT-токен команды даёт доступ к балансу и инструментам.' },
    { '@type': 'HowToStep', position: 2, name: 'Подключите MCP или CLI', text: 'MCP: https://treg.to/mcp/ с Authorization: Bearer <токен>. CLI: curl -fsSL https://treg.to/install.sh | sh' },
    { '@type': 'HowToStep', position: 3, name: 'Проверьте баланс', text: 'Вызов balance покажет команду, пользователя и остаток; invalid token означает неверный токен.' },
    { '@type': 'HowToStep', position: 4, name: 'Найдите инструмент', text: 'catalog_search по описанию задачи покажет цены и надёжность.' },
    { '@type': 'HowToStep', position: 5, name: 'Вызовите инструмент', text: 'call с параметрами из call_template; перед вызовом дороже $0.01 согласуйте бюджет.' },
  ],
}];
