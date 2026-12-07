import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u12.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u12: Unit = {
  id: 'u12',
  line: 'Elizabeth',
  title: 'Experiencias',
  titleEn: 'Have you ever…?',
  description: 'Cuenta lo que has hecho en la vida y da noticias con el present perfect: ever, never, already, yet y just.',
  color: '#6950A1',
  level: 'B1',
  can: ['Hablar de mis experiencias con have you ever…?', 'Decir lo que ya he hecho y lo que aún no, con already, yet y just', 'Elegir entre el present perfect y el past simple', 'Dar una noticia y reaccionar a ella', 'Resolver un contratiempo en el aeropuerto'],
  phrases: [],
  lessons: [
    { id: 'u12-l1', title: 'Have you ever…?', kind: 'learn', phrases: ['u12-ever', 'u12-never', 'u12-twice', 'u12-tried'] },
    { id: 'u12-l2', title: 'Already, yet, just', kind: 'learn', phrases: ['u12-justarrived', 'u12-already', 'u12-notyet', 'u12-haveyou'], ear: ['think-sink'] },
    { id: 'u12-v1', title: 'De viaje', kind: 'vocab', phrases: ['u12-w-airport', 'u12-w-flight', 'u12-w-luggage', 'u12-w-passport', 'u12-w-abroad', 'u12-w-delay', 'u12-w-departure', 'u12-w-arrival', 'u12-w-suitcase', 'u12-w-tourist'] },
    { id: 'u12-l3', title: '¿Perfect o past?', kind: 'learn', phrases: ['u12-lostkeys', 'u12-whenlost', 'u12-wentlast', 'u12-seen'] },
    { id: 'u12-l4', title: 'Noticias', kind: 'learn', phrases: ['u12-news', 'u12-found', 'u12-moved', 'u12-great'] },
    { id: 'u12-v2', title: 'Verbos irregulares', kind: 'vocab', phrases: ['u12-w-fly', 'u12-w-ride', 'u12-w-swim', 'u12-w-drive', 'u12-w-win', 'u12-w-lose', 'u12-w-break', 'u12-w-forget', 'u12-w-steal', 'u12-w-fall'] },
    { id: 'u12-l5', title: 'En el aeropuerto', kind: 'learn', phrases: ['u12-flight', 'u12-besttrip', 'u12-passport', 'u12-gone'] },
    {
      id: 'u12-c',
      title: 'Rumbo al centro',
      kind: 'conversation',
      conversation: {
        scene: 'Acabas de aterrizar en Heathrow y coges la Elizabeth line hacia el centro. A tu lado va Grace, una londinense muy habladora.',
        partner: { name: 'Grace', avatar: '👩🏾', voice: 'f' },
        turns: [],
      },
    },
  ],
};
