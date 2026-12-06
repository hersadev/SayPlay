import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u7.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u7: Unit = {
  id: 'u7',
  line: 'Jubilee',
  title: 'Ahora mismo',
  titleEn: 'Right now',
  description: 'Di lo que está pasando ahora, qué llevas puesto y qué tiempo hace.',
  color: '#A0A5A9',
  level: 'A2',
  can: ['Contar lo que estoy haciendo con el present continuous', 'Distinguir lo de siempre (simple) de lo de ahora (continuous)', 'Describir la ropa que llevo', 'Hablar del tiempo, el tema favorito de los británicos'],
  phrases: [],
  lessons: [
    { id: 'u7-l1', title: '¿Qué estás haciendo?', kind: 'learn', phrases: ['u7-whatareyoudoing', 'u7-cooking', 'u7-fromhome', 'u7-listening'] },
    { id: 'u7-l2', title: 'Siempre o ahora', kind: 'learn', phrases: ['u7-usually', 'u7-likerain', 'u7-understand', 'u7-manchester'] },
    { id: 'u7-v1', title: 'La ropa', kind: 'vocab', phrases: ['u7-w-coat', 'u7-w-jumper', 'u7-w-shirt', 'u7-w-trousers', 'u7-w-dress', 'u7-w-skirt', 'u7-w-shoes', 'u7-w-trainers', 'u7-w-scarf', 'u7-w-hat'] },
    { id: 'u7-l3', title: '¿Qué llevas puesto?', kind: 'learn', phrases: ['u7-wearing', 'u7-puton', 'u7-looksgreat', 'u7-size'], ear: ['bed-bad'] },
    { id: 'u7-l4', title: '¿Qué tiempo hace?', kind: 'learn', phrases: ['u7-weather', 'u7-raining', 'u7-cold', 'u7-lovelyday'] },
    { id: 'u7-v2', title: 'El tiempo que hace', kind: 'vocab', phrases: ['u7-w-sunny', 'u7-w-cloudy', 'u7-w-rain', 'u7-w-snow', 'u7-w-fog', 'u7-w-storm', 'u7-w-hot', 'u7-w-warm', 'u7-w-wet', 'u7-w-degree'] },
    {
      id: 'u7-c',
      title: 'Llamada desde Mánchester',
      kind: 'conversation',
      conversation: {
        scene: 'Tu amiga Chloe, que vive en Mánchester, te llama por teléfono un sábado por la tarde.',
        partner: { name: 'Chloe', avatar: '👩🏼', voice: 'f' },
        turns: [],
      },
    },
  ],
};
