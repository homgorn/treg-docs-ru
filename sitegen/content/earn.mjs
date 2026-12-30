import { e0 } from './earn_0.mjs';
import { e0b } from './earn_0b.mjs';
import { e1 } from './earn_1.mjs';
import { e2 } from './earn_2.mjs';
import { e3 } from './earn_3.mjs';

export const html = [e0, e0b, e1, e2, e3].join('\n');

export const ld = [{
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: 'Как заработать на treg',
  inLanguage: 'ru',
  about: 'Монетизация AI-агентов на каталоге инструментов treg',
}];
