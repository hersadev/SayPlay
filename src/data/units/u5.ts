import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u5.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u5: Unit = {
  id: 'u5',
  line: 'Northern',
  title: 'Por la ciudad',
  titleEn: 'Around town',
  description: 'Pregunta por una calle, entiende las indicaciones y muévete en metro y en autobús.',
  color: '#000000',
  level: 'A2',
  can: ['Preguntar dónde está un sitio', 'Dar y entender indicaciones con el imperativo', 'Situar las cosas con next to, opposite y between', 'Comprar un billete y saber dónde bajarme'],
  phrases: [],
  lessons: [
    { id: 'u5-l1', title: 'Perdone, ¿dónde está…?', kind: 'learn', phrases: ['u5-whereis', 'u5-chemist', 'u5-notfar', 'u5-fiveminutes'] },
    { id: 'u5-l2', title: 'Indicaciones', kind: 'learn', phrases: ['u5-turnleft', 'u5-straighton', 'u5-secondright', 'u5-dontcross'] },
    { id: 'u5-v1', title: 'La ciudad', kind: 'vocab', phrases: ['u5-w-street', 'u5-w-square', 'u5-w-bridge', 'u5-w-corner', 'u5-w-roundabout', 'u5-w-pavement', 'u5-w-museum', 'u5-w-church', 'u5-w-postoffice', 'u5-w-supermarket'] },
    { id: 'u5-l3', title: 'Al lado, enfrente, entre', kind: 'learn', phrases: ['u5-nextto', 'u5-opposite', 'u5-between', 'u5-corner'], ear: ['walk-work'] },
    { id: 'u5-l4', title: 'En metro y en autobús', kind: 'learn', phrases: ['u5-whichline', 'u5-return', 'u5-getoff', 'u5-howlong'] },
    { id: 'u5-v2', title: 'El transporte', kind: 'vocab', phrases: ['u5-w-bus', 'u5-w-train', 'u5-w-ticket', 'u5-w-platform', 'u5-w-stop', 'u5-w-underground', 'u5-w-lift', 'u5-w-map', 'u5-w-journey', 'u5-w-traffic'] },
    {
      id: 'u5-c',
      title: 'Perdido en Camden',
      kind: 'conversation',
      conversation: {
        scene: 'Sales del metro en Camden Town y no encuentras el mercado. Le preguntas a Margaret, una señora que pasea a su perro.',
        partner: { name: 'Margaret', avatar: '👵', voice: 'f' },
        turns: [],
      },
    },
  ],
};
