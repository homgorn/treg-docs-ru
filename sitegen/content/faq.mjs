import { qa0 } from './faq_0.mjs';
import { qa1 } from './faq_1.mjs';

const all = [...qa0, ...qa1];

export const html =
  '<p class="lead"><strong>Короткие ответы на частые вопросы о treg:</strong> что это такое, сколько стоит, как подключить к OpenChamber, какие инструменты есть, чем отличается от OpenRouter и как устроены безопасность и роутинг.</p>\n' +
  '<div class="faq">' +
  all.map((x, i) => `<h2 id="q${i + 1}">${i + 1}. ${x.q}</h2>\n<p>${x.a}</p>`).join('\n') +
  '</div>';

export const ld = [{
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: all.map((x) => ({
    '@type': 'Question',
    name: x.q,
    acceptedAnswer: { '@type': 'Answer', text: x.a.replace(/<[^>]+>/g, '') },
  })),
}];
