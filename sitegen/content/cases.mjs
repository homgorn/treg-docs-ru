import { c0 } from './cases_0.mjs';
import { c1 } from './cases_1.mjs';
import { c2 } from './cases_2.mjs';
import { c3 } from './cases_3.mjs';

export const html = [c0, c1, c2, c3].join('\n');

export const ld = [{
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Кейсы treg',
  itemListElement: [
    'AI SEO: 12 шагов за $0.42',
    'GTM-инженерия: 502 вызова за $5.03',
    'Рекрутинг: вакансия за $0.72',
    'Инфлюенсеры: 1 467 → 12 за $9.16',
    'AI-реклама: $2.37 на цикл',
    'Анализ отзывов: 16 платформ',
    'Медиа-генерация: цены от $0.03',
  ].map((name, i) => ({ '@type': 'ListItem', position: i + 1, name })),
}];
