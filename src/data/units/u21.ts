import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u21.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u21: Unit = {
  id: 'u21',
  line: 'Brighton',
  title: 'Arrepentimientos',
  titleEn: 'If only…',
  description: 'Un día en la playa que sale torcido: imagina cómo habría sido, lamenta lo que hiciste (o no) y quédate con lo bueno.',
  color: '#0077B6',
  level: 'B2',
  can: ['Imaginar un pasado distinto con el tercer condicional', 'Decir lo que me gustaría que fuera distinto con wish', 'Lamentar algo con if only y should have', 'Hablar de lo que pudo pasar y no pasó', 'Pasar página después de un error'],
  phrases: [],
  lessons: [
    { id: 'u21-l1', title: 'Si lo hubiera sabido', kind: 'learn', phrases: ['u21-known', 'u21-lost', 'u21-whatwould', 'u21-rained'] },
    { id: 'u21-l2', title: 'Ojalá', kind: 'learn', phrases: ['u21-wishtime', 'u21-wishwere', 'u21-wishcould', 'u21-wishwould'], ear: ['west-vest'] },
    { id: 'u21-v1', title: 'En la playa', kind: 'vocab', phrases: ['u21-w-pier', 'u21-w-seagull', 'u21-w-pebble', 'u21-w-deckchair', 'u21-w-sunburn', 'u21-w-tide', 'u21-w-wave', 'u21-w-shell', 'u21-w-seafront', 'u21-w-sunscreen'] },
    { id: 'u21-l3', title: 'Ojalá no…', kind: 'learn', phrases: ['u21-wishsaid', 'u21-ifonly', 'u21-should', 'u21-shouldnt'] },
    { id: 'u21-l4', title: 'Menos mal', kind: 'learn', phrases: ['u21-luckily', 'u21-worse', 'u21-nearly', 'u21-goodness'] },
    { id: 'u21-v2', title: 'Sentimientos', kind: 'vocab', phrases: ['u21-w-regret', 'u21-w-disappointed', 'u21-w-relieved', 'u21-w-guilty', 'u21-w-ashamed', 'u21-w-upset', 'u21-w-frustrated', 'u21-w-grateful', 'u21-w-jealous', 'u21-w-proud'] },
    { id: 'u21-l5', title: 'Pasar página', kind: 'learn', phrases: ['u21-nopoint', 'u21-milk', 'u21-lesson', 'u21-nexttime'] },
    { id: 'u21-v3', title: 'Contratiempos', kind: 'vocab', phrases: ['u21-w-puncture', 'u21-w-breakdown', 'u21-w-detour', 'u21-w-mishap', 'u21-w-sunstroke', 'u21-w-sting', 'u21-w-jellyfish', 'u21-w-blister', 'u21-w-soaked', 'u21-w-forecast'] },
    {
      id: 'u21-c',
      title: 'Vuelta de Brighton',
      kind: 'conversation',
      conversation: {
        scene: 'Volvéis en tren de Brighton empapados, quemados y sin un duro. Tu amiga Maya hace balance del día.',
        partner: { name: 'Maya', avatar: '👩🏻', voice: 'f' },
        turns: [],
      },
    },
  ],
};
