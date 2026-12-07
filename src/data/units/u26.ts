import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u26.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u26: Unit = {
  id: 'u26',
  line: 'Cardiff',
  title: 'El futuro',
  titleEn: 'This time next year',
  description: 'Te vas a vivir a Gales: cuenta qué estarás haciendo, qué habrás conseguido para entonces y lo seguro que estás de cada predicción.',
  color: '#7A8B1F',
  level: 'B2',
  can: ['Decir lo que estaré haciendo en un momento del futuro', 'Decir lo que habré hecho para una fecha', 'Hablar de lo que está a punto de pasar', 'Hacer predicciones con distintos grados de seguridad', 'Hablar de plazos y puntualidad'],
  phrases: [],
  lessons: [
    { id: 'u26-l1', title: 'Estaré haciendo', kind: 'learn', phrases: ['u26-flying', 'u26-friday', 'u26-usingcar', 'u26-dinner'] },
    { id: 'u26-l2', title: 'Habré terminado', kind: 'learn', phrases: ['u26-degree', 'u26-arrived', 'u26-bythen', 'u26-married'] },
    { id: 'u26-v1', title: 'Planes de vida', kind: 'vocab', phrases: ['u26-w-career', 'u26-w-promotion', 'u26-w-mortgage', 'u26-w-pension', 'u26-w-ambition', 'u26-w-goal', 'u26-w-settledown', 'u26-w-achieve', 'u26-w-succeed', 'u26-w-future'] },
    { id: 'u26-l3', title: 'A punto de', kind: 'learn', phrases: ['u26-about', 'u26-due', 'u26-likely', 'u26-thinking'], ear: ['thirteen-thirty'] },
    { id: 'u26-l4', title: 'Predicciones', kind: 'learn', phrases: ['u26-definitely', 'u26-probably', 'u26-tenyears', 'u26-chance'] },
    { id: 'u26-v2', title: 'Tecnología', kind: 'vocab', phrases: ['u26-w-device', 'u26-w-software', 'u26-w-download', 'u26-w-update', 'u26-w-battery', 'u26-w-charger', 'u26-w-screen', 'u26-w-password', 'u26-w-wireless', 'u26-w-invention'] },
    { id: 'u26-l5', title: 'Plazos', kind: 'learn', phrases: ['u26-intime', 'u26-ontime', 'u26-sooner', 'u26-later'] },
    { id: 'u26-v3', title: 'Gales', kind: 'vocab', phrases: ['u26-w-welsh', 'u26-w-dragon', 'u26-w-rugby', 'u26-w-valley', 'u26-w-mine', 'u26-w-coal', 'u26-w-harbour', 'u26-w-daffodil', 'u26-w-leek', 'u26-w-bay'] },
    {
      id: 'u26-c',
      title: 'Una llamada desde Cardiff',
      kind: 'conversation',
      conversation: {
        scene: 'Te han ofrecido un trabajo en Cardiff. Te llama Rhys, tu futuro compañero, para conocerte y hablar de los planes.',
        partner: { name: 'Rhys', avatar: '👨🏻‍🦱', voice: 'm' },
        turns: [],
      },
    },
  ],
};
