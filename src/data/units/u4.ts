import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u4.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u4: Unit = {
  id: 'u4',
  line: 'Piccadilly',
  title: 'En el café',
  titleEn: 'At the café',
  description: 'Pide en una cafetería, pregunta qué hay y paga.',
  color: '#003688',
  level: 'A1',
  can: ['Pedir con «Can I have…?»', 'Usar some y any', 'Decir qué hay con there is y there are', 'Preguntar el precio y pagar'],
  phrases: [],
  lessons: [
    { id: 'u4-l1', title: 'Pedir', kind: 'learn', phrases: ['u4-canihave', 'u4-tea', 'u4-eatin', 'u4-takeaway'] },
    { id: 'u4-l2', title: 'Some y any', kind: 'learn', phrases: ['u4-bread', 'u4-anysugar', 'u4-nosugar', 'u4-cake'] },
    { id: 'u4-v1', title: 'En la carta', kind: 'vocab', phrases: ['u4-w-sandwich', 'u4-w-juice', 'u4-w-scone', 'u4-w-biscuit', 'u4-w-crisps', 'u4-w-chips', 'u4-w-toast', 'u4-w-soup', 'u4-w-cup', 'u4-w-glass'] },
    { id: 'u4-l3', title: 'There is, there are', kind: 'learn', phrases: ['u4-isthere', 'u4-twotables', 'u4-window', 'u4-vegan'], ear: ['cat-cut-cart'] },
    { id: 'u4-l4', title: 'Pagar', kind: 'learn', phrases: ['u4-howmuch', 'u4-fourfifty', 'u4-bycard', 'u4-keepchange'] },
    { id: 'u4-v2', title: 'El dinero', kind: 'vocab', phrases: ['u4-w-money', 'u4-w-pound', 'u4-w-pence', 'u4-w-cash', 'u4-w-receipt', 'u4-w-bill', 'u4-w-price', 'u4-w-cheap', 'u4-w-expensive', 'u4-w-tip'] },
    {
      id: 'u4-c',
      title: 'Un café para llevar',
      kind: 'conversation',
      conversation: {
        scene: 'Antes de clase entras en una cafetería cerca de la estación de Piccadilly Circus. Te atiende Sam, el camarero.',
        partner: { name: 'Sam', avatar: '🧑‍🍳', voice: 'm' },
        turns: [],
      },
    },
  ],
};
