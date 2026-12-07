import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u17.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u17: Unit = {
  id: 'u17',
  line: 'Weaver',
  title: 'Normas',
  titleEn: 'House rules',
  description: 'Lo obligatorio, lo prohibido y lo que no hace falta: must, mustn’t, have to y don’t have to, en casa, en el trabajo y de viaje.',
  color: '#9B0058',
  level: 'B1',
  can: ['Hablar de obligaciones con must y have to', 'Distinguir mustn’t (prohibido) de don’t have to (no hace falta)', 'Preguntar si algo está permitido', 'Contar lo que tuve que hacer con had to', 'Entender las normas de un piso compartido'],
  phrases: [],
  lessons: [
    { id: 'u17-l1', title: 'Must', kind: 'learn', phrases: ['u17-seatbelt', 'u17-mum', 'u17-mustbe', 'u17-mustsee'] },
    { id: 'u17-l2', title: 'Prohibido', kind: 'learn', phrases: ['u17-smoke', 'u17-forget', 'u17-park', 'u17-photos'], ear: ['coat-caught'] },
    { id: 'u17-v1', title: 'Normas y señales', kind: 'vocab', phrases: ['u17-w-rule', 'u17-w-sign', 'u17-w-law', 'u17-w-allowed', 'u17-w-forbidden', 'u17-w-uniform', 'u17-w-seatbelt', 'u17-w-helmet', 'u17-w-permission', 'u17-w-licence'] },
    { id: 'u17-l3', title: 'No hace falta', kind: 'learn', phrases: ['u17-come', 'u17-payfirst', 'u17-hadto', 'u17-gotto'] },
    { id: 'u17-l4', title: 'Normas de casa', kind: 'learn', phrases: ['u17-rules', 'u17-yourturn', 'u17-noise', 'u17-taketurns'] },
    { id: 'u17-v2', title: 'El piso compartido', kind: 'vocab', phrases: ['u17-w-flatmate', 'u17-w-landlord', 'u17-w-rent', 'u17-w-deposit', 'u17-w-noise', 'u17-w-neighbour', 'u17-w-key', 'u17-w-mess', 'u17-w-share', 'u17-w-fridge'] },
    { id: 'u17-l5', title: 'De viaje', kind: 'learn', phrases: ['u17-visa', 'u17-gate', 'u17-liquids', 'u17-needprint'] },
    {
      id: 'u17-c',
      title: 'Tu nuevo piso',
      kind: 'conversation',
      conversation: {
        scene: 'Te mudas a un piso compartido en Walthamstow, en la Weaver. Hannah, tu nueva compañera, te enseña la casa y las normas.',
        partner: { name: 'Hannah', avatar: '👩🏻‍🦰', voice: 'f' },
        turns: [],
      },
    },
  ],
};
