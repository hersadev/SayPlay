import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u6.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u6: Unit = {
  id: 'u6',
  line: 'District',
  title: 'El fin de semana pasado',
  titleEn: 'Last weekend',
  description: 'Cuenta lo que hiciste con el past simple, regular e irregular, y pregunta por el fin de semana.',
  color: '#00782A',
  level: 'A2',
  can: ['Contar lo que hice el fin de semana', 'Usar was y were', 'Formar el pasado regular con -ed y aprender los irregulares más comunes', 'Preguntar y negar en pasado con did'],
  phrases: [],
  lessons: [
    { id: 'u6-l1', title: '¿Qué tal el finde?', kind: 'learn', phrases: ['u6-howwas', 'u6-itwasgreat', 'u6-sisters', 'u6-notgood'] },
    { id: 'u6-l2', title: 'El pasado con -ed', kind: 'learn', phrases: ['u6-watched', 'u6-stayed', 'u6-played', 'u6-twodays'], ear: ['work-worked'] },
    { id: 'u6-v1', title: 'El tiempo libre', kind: 'vocab', phrases: ['u6-w-cinema', 'u6-w-concert', 'u6-w-match', 'u6-w-party', 'u6-w-holiday', 'u6-w-shopping', 'u6-w-theatre', 'u6-w-gym', 'u6-w-beach', 'u6-w-exhibition'] },
    { id: 'u6-l3', title: 'Los irregulares', kind: 'learn', phrases: ['u6-went', 'u6-saw', 'u6-had', 'u6-bought'] },
    { id: 'u6-l4', title: 'Preguntar y negar con did', kind: 'learn', phrases: ['u6-didyougo', 'u6-didntgo', 'u6-whatdid', 'u6-wherewere'] },
    { id: 'u6-v2', title: 'Cuándo pasó', kind: 'vocab', phrases: ['u6-w-yesterday', 'u6-w-ago', 'u6-w-last', 'u6-w-week', 'u6-w-month', 'u6-w-year', 'u6-w-summer', 'u6-w-winter', 'u6-w-spring', 'u6-w-autumn'] },
    {
      id: 'u6-c',
      title: 'Lunes en la oficina',
      kind: 'conversation',
      conversation: {
        scene: 'Lunes por la mañana. Junto a la máquina de café, tu compañero James te pregunta por el fin de semana.',
        partner: { name: 'James', avatar: '👨🏾‍💼', voice: 'm' },
        turns: [],
      },
    },
  ],
};
