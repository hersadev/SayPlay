import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u11.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u11: Unit = {
  id: 'u11',
  line: 'Waterloo & City',
  title: 'Charlar y trabajar',
  titleEn: 'Work and small talk',
  description: 'Pide con would like y could you, habla de tu trabajo y charla con los compañeros.',
  color: '#95CDBA',
  level: 'A2',
  can: ['Pedir con educación con I’d like y could you', 'Usar el -ing o el to detrás de un verbo', 'Hablar de mi trabajo y de lo que se me da bien', 'Charlar con los compañeros de la oficina'],
  phrases: [],
  lessons: [
    { id: 'u11-l1', title: 'I’d like', kind: 'learn', phrases: ['u11-idlike', 'u11-book', 'u11-anythingelse', 'u11-thatsall'] },
    { id: 'u11-l2', title: '¿Podría…?', kind: 'learn', phrases: ['u11-couldyou', 'u11-sayagain', 'u11-slowly', 'u11-mind'], ear: ['they-day'] },
    { id: 'u11-v1', title: 'En el trabajo', kind: 'vocab', phrases: ['u11-w-meeting', 'u11-w-colleague', 'u11-w-boss', 'u11-w-customer', 'u11-w-salary', 'u11-w-job', 'u11-w-manager', 'u11-w-email', 'u11-w-deadline', 'u11-w-interview'] },
    { id: 'u11-l3', title: '-ing o to', kind: 'learn', phrases: ['u11-enjoy', 'u11-changejobs', 'u11-goodat', 'u11-lookforward'] },
    { id: 'u11-l4', title: 'Charla de oficina', kind: 'learn', phrases: ['u11-howsitgoing', 'u11-busy', 'u11-tea', 'u11-goodweekend'] },
    { id: 'u11-v2', title: 'Verbos del trabajo', kind: 'vocab', phrases: ['u11-w-answer', 'u11-w-arrive', 'u11-w-organise', 'u11-w-explain', 'u11-w-send', 'u11-w-earn', 'u11-w-apply', 'u11-w-employ', 'u11-w-retire', 'u11-w-print'] },
    {
      id: 'u11-c',
      title: 'Primer día en la oficina',
      kind: 'conversation',
      conversation: {
        scene: 'Primer día en tu nuevo trabajo, en una oficina junto a la estación de Bank, al final de la Waterloo & City. Tu compañera Sophie te enseña todo.',
        partner: { name: 'Sophie', avatar: '👩🏻‍💼', voice: 'f' },
        turns: [],
      },
    },
  ],
};
