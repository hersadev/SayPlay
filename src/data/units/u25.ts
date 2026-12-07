import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u25.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u25: Unit = {
  id: 'u25',
  line: 'York',
  title: 'Lo que dijo',
  titleEn: 'He denied it',
  description: 'En la oficina de York todo el mundo habla de todo el mundo: cuenta lo que dijeron otros con el verbo justo y sin perder el hilo de los tiempos.',
  color: '#6D4C41',
  level: 'B2',
  can: ['Contar lo que alguien negó, admitió o propuso', 'Contar promesas, amenazas y ofrecimientos', 'Contar avisos, peticiones y acusaciones', 'Pasar una conversación al estilo indirecto', 'Contar rumores y lo que dicen las noticias'],
  phrases: [],
  lessons: [
    { id: 'u25-l1', title: 'Negar y admitir', kind: 'learn', phrases: ['u25-denied', 'u25-admitted', 'u25-suggested', 'u25-recommended'] },
    { id: 'u25-l2', title: 'Prometer y negarse', kind: 'learn', phrases: ['u25-promised', 'u25-refused', 'u25-offered', 'u25-threatened'], ear: ['wont-want'] },
    { id: 'u25-v1', title: 'Verbos para contar', kind: 'vocab', phrases: ['u25-w-deny', 'u25-w-admit', 'u25-w-refuse', 'u25-w-threaten', 'u25-w-insist', 'u25-w-warn', 'u25-w-accuse', 'u25-w-complain', 'u25-w-mention', 'u25-w-announce'] },
    { id: 'u25-l3', title: 'A alguien', kind: 'learn', phrases: ['u25-warned', 'u25-askedme', 'u25-accused', 'u25-apologised'] },
    { id: 'u25-l4', title: 'Dijo que…', kind: 'learn', phrases: ['u25-said', 'u25-told', 'u25-askedif', 'u25-wanted'] },
    { id: 'u25-v2', title: 'Noticias', kind: 'vocab', phrases: ['u25-w-headline', 'u25-w-journalist', 'u25-w-rumour', 'u25-w-gossip', 'u25-w-source', 'u25-w-reporter', 'u25-w-article', 'u25-w-statement', 'u25-w-scandal', 'u25-w-claim'] },
    { id: 'u25-l5', title: 'Por lo visto', kind: 'learn', phrases: ['u25-apparently', 'u25-according', 'u25-supposed', 'u25-heard'] },
    { id: 'u25-v3', title: 'La York medieval', kind: 'vocab', phrases: ['u25-w-gate', 'u25-w-minster', 'u25-w-medieval', 'u25-w-ghost', 'u25-w-haunted', 'u25-w-knight', 'u25-w-sword', 'u25-w-shield', 'u25-w-battle', 'u25-w-invader'] },
    {
      id: 'u25-c',
      title: 'Cotilleo en la oficina',
      kind: 'conversation',
      conversation: {
        scene: 'Lunes en la oficina de York. Tu compañera Hannah no estuvo el viernes y quiere saber qué pasó en la reunión.',
        partner: { name: 'Hannah', avatar: '👩🏼‍🦰', voice: 'f' },
        turns: [],
      },
    },
  ],
};
