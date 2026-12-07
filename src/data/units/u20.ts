import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u20.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u20: Unit = {
  id: 'u20',
  line: 'Oxford',
  title: 'Cosas que cambian',
  titleEn: 'I used to…',
  description: 'Vuelves a la ciudad donde estudiaste: cuenta lo que hacías antes y ya no, a qué te has acostumbrado y añade detalles entre comas.',
  color: '#002147',
  level: 'B2',
  can: ['Contar costumbres del pasado con used to y would', 'Decir a qué estoy acostumbrado o me cuesta acostumbrarme', 'Añadir información entre comas con which, who y whose', 'Comparar cómo eran las cosas y cómo son ahora', 'Reencontrarme con alguien y ponernos al día'],
  phrases: [],
  lessons: [
    { id: 'u20-l1', title: 'Antes sí, ahora no', kind: 'learn', phrases: ['u20-usedto', 'u20-didntuse', 'u20-didyou', 'u20-would'] },
    { id: 'u20-l2', title: 'Acostumbrarse', kind: 'learn', phrases: ['u20-beused', 'u20-getused', 'u20-notused', 'u20-soon'], ear: ['light-right'] },
    { id: 'u20-v1', title: 'La universidad', kind: 'vocab', phrases: ['u20-w-graduate', 'u20-w-lecturer', 'u20-w-assignment', 'u20-w-scholarship', 'u20-w-accommodation', 'u20-w-campus', 'u20-w-undergraduate', 'u20-w-dissertation', 'u20-w-term', 'u20-w-tutor'] },
    { id: 'u20-l3', title: 'Entre comas', kind: 'learn', phrases: ['u20-which', 'u20-whose', 'u20-where', 'u20-who'] },
    { id: 'u20-l4', title: 'Cómo hemos cambiado', kind: 'learn', phrases: ['u20-anymore', 'u20-nolonger', 'u20-atall', 'u20-usedtobe'] },
    { id: 'u20-v2', title: 'Antes y ahora', kind: 'vocab', phrases: ['u20-w-childhood', 'u20-w-memory', 'u20-w-remind', 'u20-w-habit', 'u20-w-generation', 'u20-w-nostalgic', 'u20-w-former', 'u20-w-routine', 'u20-w-adapt', 'u20-w-miss'] },
    { id: 'u20-l5', title: 'Ponerse al día', kind: 'learn', phrases: ['u20-longtime', 'u20-recognise', 'u20-touch', 'u20-catchup'] },
    { id: 'u20-v3', title: 'Ciudad universitaria', kind: 'vocab', phrases: ['u20-w-college', 'u20-w-bookshop', 'u20-w-punt', 'u20-w-cobbled', 'u20-w-spire', 'u20-w-graduation', 'u20-w-gown', 'u20-w-rowing', 'u20-w-chapel', 'u20-w-tradition'] },
    {
      id: 'u20-c',
      title: 'Reencuentro en Oxford',
      kind: 'conversation',
      conversation: {
        scene: 'Vuelves a Oxford diez años después de tu Erasmus. En una cafetería de Jericho te encuentras con Ollie, tu antiguo compañero de piso.',
        partner: { name: 'Ollie', avatar: '👨🏼', voice: 'm' },
        turns: [],
      },
    },
  ],
};
