import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u13.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u13: Unit = {
  id: 'u13',
  line: 'DLR',
  title: 'Desde cuándo',
  titleEn: 'How long…?',
  description: 'Di cuánto tiempo llevas haciendo algo con for, since y el present perfect continuous, y ponte al día con un viejo amigo.',
  color: '#00A4A7',
  level: 'B1',
  can: ['Preguntar y decir cuánto tiempo llevo haciendo algo', 'Elegir entre for y since', 'Usar el present perfect continuous para lo que dura hasta ahora', 'Ponerme al día con alguien a quien hace tiempo que no veo', 'Hablar de mis aficiones'],
  phrases: [],
  lessons: [
    { id: 'u13-l1', title: 'For y since', kind: 'learn', phrases: ['u13-howlong', 'u13-since', 'u13-for', 'u13-ages'] },
    { id: 'u13-l2', title: 'Llevo… -ing', kind: 'learn', phrases: ['u13-waiting', 'u13-learning', 'u13-raining', 'u13-tired'], ear: ['three-tree'] },
    { id: 'u13-v1', title: 'Cuándo y cuántas veces', kind: 'vocab', phrases: ['u13-w-decade', 'u13-w-nowadays', 'u13-w-recently', 'u13-w-lately', 'u13-w-still', 'u13-w-yet', 'u13-w-already', 'u13-w-ever', 'u13-w-once', 'u13-w-twice'] },
    { id: 'u13-l3', title: 'En el trabajo', kind: 'learn', phrases: ['u13-workhere', 'u13-sincechild', 'u13-firsttime', 'u13-stillbank'] },
    { id: 'u13-l4', title: 'Ponerse al día', kind: 'learn', phrases: ['u13-upto', 'u13-notmuch', 'u13-busylately', 'u13-touch'] },
    { id: 'u13-v2', title: 'Aficiones', kind: 'vocab', phrases: ['u13-w-hobby', 'u13-w-choir', 'u13-w-painting', 'u13-w-gardening', 'u13-w-cycling', 'u13-w-running', 'u13-w-chess', 'u13-w-knitting', 'u13-w-photography', 'u13-w-volunteer'] },
    { id: 'u13-l5', title: 'Aficiones nuevas', kind: 'learn', phrases: ['u13-takenup', 'u13-howoften', 'u13-joined', 'u13-painting'] },
    {
      id: 'u13-c',
      title: 'Reencuentro en Greenwich',
      kind: 'conversation',
      conversation: {
        scene: 'Sales del DLR en Cutty Sark, en Greenwich, y te encuentras con Jamie, un compañero de clase al que no ves desde hace años.',
        partner: { name: 'Jamie', avatar: '🧔🏻', voice: 'm' },
        turns: [],
      },
    },
  ],
};
