import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u16.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u16: Unit = {
  id: 'u16',
  line: 'Windrush',
  title: 'Phrasal verbs',
  titleEn: 'Get on with it',
  description: 'Los phrasal verbs del día a día: en casa, con la gente, con los planes y cuando algo sale mal.',
  color: '#DC241F',
  level: 'B1',
  can: ['Usar los phrasal verbs más frecuentes de casa y de la vida diaria', 'Saber dónde va el pronombre: throw it away', 'Hablar de mi familia con grow up, get on with y look after', 'Cambiar o cancelar un plan', 'Contar un contratiempo: break down, run out of'],
  phrases: [],
  lessons: [
    { id: 'u16-l1', title: 'En casa', kind: 'learn', phrases: ['u16-turnoff', 'u16-tidyup', 'u16-putaway', 'u16-throwaway'] },
    { id: 'u16-l2', title: 'La familia', kind: 'learn', phrases: ['u16-geton', 'u16-lookafter', 'u16-grewup', 'u16-takeafter'] },
    { id: 'u16-v1', title: 'Tareas de casa', kind: 'vocab', phrases: ['u16-w-washup', 'u16-w-hoover', 'u16-w-iron', 'u16-w-dust', 'u16-w-laundry', 'u16-w-bin', 'u16-w-rubbish', 'u16-w-washingmachine', 'u16-w-dishwasher', 'u16-w-chores'] },
    { id: 'u16-l3', title: 'Cambio de planes', kind: 'learn', phrases: ['u16-callback', 'u16-putoff', 'u16-calledoff', 'u16-turnup'], ear: ['cheap-jeep'] },
    { id: 'u16-l4', title: 'Contratiempos', kind: 'learn', phrases: ['u16-brokedown', 'u16-runout', 'u16-workout', 'u16-giveup'] },
    { id: 'u16-v2', title: 'Más phrasal verbs', kind: 'vocab', phrases: ['u16-w-setoff', 'u16-w-comeback', 'u16-w-findout', 'u16-w-fillin', 'u16-w-lookup', 'u16-w-sitdown', 'u16-w-tryon', 'u16-w-hangout', 'u16-w-slowdown', 'u16-w-cheerup'] },
    { id: 'u16-l5', title: 'Salir', kind: 'learn', phrases: ['u16-pickup', 'u16-goingout', 'u16-dropoff', 'u16-checkin'] },
    {
      id: 'u16-c',
      title: 'Zafarrancho en Peckham',
      kind: 'conversation',
      conversation: {
        scene: 'Ayudas a tu amigo Marcus a recoger su piso de Peckham, en la Windrush, antes de que lleguen sus padres.',
        partner: { name: 'Marcus', avatar: '👨🏿', voice: 'm' },
        turns: [],
      },
    },
  ],
};
