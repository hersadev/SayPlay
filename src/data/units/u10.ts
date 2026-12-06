import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u10.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u10: Unit = {
  id: 'u10',
  line: 'Hammersmith & City',
  title: 'Buscar piso',
  titleEn: 'Flat hunting',
  description: 'Busca piso en Londres: pregunta por el alquiler, compara y elige el mejor.',
  color: '#F3A9BB',
  level: 'A2',
  can: ['Preguntar por un piso y por el alquiler', 'Comparar con -er, more y than', 'Decir cuál es el mejor con -est y the most', 'Describir una casa y sus habitaciones'],
  phrases: [],
  lessons: [
    { id: 'u10-l1', title: 'Se alquila', kind: 'learn', phrases: ['u10-lookingfor', 'u10-bedrooms', 'u10-rent', 'u10-bills'] },
    { id: 'u10-l2', title: 'Más grande, más caro', kind: 'learn', phrases: ['u10-bigger', 'u10-cheaper', 'u10-centre', 'u10-better'] },
    { id: 'u10-v1', title: 'La casa', kind: 'vocab', phrases: ['u10-w-kitchen', 'u10-w-bathroom', 'u10-w-bedroom', 'u10-w-livingroom', 'u10-w-garden', 'u10-w-stairs', 'u10-w-floor', 'u10-w-wall', 'u10-w-door', 'u10-w-flat'] },
    { id: 'u10-l3', title: 'El más…', kind: 'learn', phrases: ['u10-biggest', 'u10-area', 'u10-worst', 'u10-quieter'] },
    { id: 'u10-l4', title: 'La visita', kind: 'learn', phrases: ['u10-cansee', 'u10-close', 'u10-furnished', 'u10-tooexpensive'], ear: ['ship-chip'] },
    { id: 'u10-v2', title: 'Cómo es', kind: 'vocab', phrases: ['u10-w-small', 'u10-w-new', 'u10-w-modern', 'u10-w-noisy', 'u10-w-bright', 'u10-w-dark', 'u10-w-comfortable', 'u10-w-clean', 'u10-w-cosy', 'u10-w-huge'] },
    {
      id: 'u10-c',
      title: 'Un piso en Shepherd’s Bush',
      kind: 'conversation',
      conversation: {
        scene: 'Vas a ver un piso en Shepherd’s Bush, en la línea Hammersmith & City. Te lo enseña Mr Clarke, el casero.',
        partner: { name: 'Mr Clarke', avatar: '👨🏼‍🦳', voice: 'm' },
        turns: [],
      },
    },
  ],
};
