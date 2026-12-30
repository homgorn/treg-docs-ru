import { head } from './cap_head.mjs';
import { p1 } from './cap_1.mjs';
import { p2 } from './cap_2.mjs';
import { p3 } from './cap_3.mjs';
import { p4 } from './cap_4.mjs';
import { p5 } from './cap_5.mjs';
import { SITE } from '../config.mjs';

export const html = [head, p1, p2, p3, p4, p5].join('\n');

export const ld = [{
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: 'Направления treg',
  numberOfItems: 12,
  itemListElement: [
    'Веб-поиск и SERP', 'SEO и бэклинки', 'Люди и контакты', 'Компании',
    'Соцсети и креаторы', 'Рекламные библиотеки', 'Скрейпинг и веб-данные',
    'Генерация медиа', 'E-commerce', 'Отзывы и карты', 'Новости и тренды', 'Прочее',
  ].map((name, i) => ({ '@type': 'ListItem', position: i + 1, name })),
}];
