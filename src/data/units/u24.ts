import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u24.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u24: Unit = {
  id: 'u24',
  line: 'Edinburgh',
  title: 'Contrastes',
  titleEn: 'Although…',
  description: 'Agosto en Edimburgo, con su festival: contrasta ideas con although y despite, compara dos cosas y da una opinión con matices.',
  color: '#3F4E8C',
  level: 'B2',
  can: ['Contrastar dos ideas con although y even though', 'Usar despite e in spite of sin errores', 'Comparar con whereas, while y unlike', 'Enlazar frases con however y nevertheless', 'Dar una opinión con matices'],
  phrases: [],
  lessons: [
    { id: 'u24-l1', title: 'Aunque…', kind: 'learn', phrases: ['u24-although', 'u24-eventhough', 'u24-though', 'u24-evenso'] },
    { id: 'u24-l2', title: 'A pesar de', kind: 'learn', phrases: ['u24-despite', 'u24-inspite', 'u24-fact', 'u24-anyway'], ear: ['bear-beer'] },
    { id: 'u24-v1', title: 'El festival', kind: 'vocab', phrases: ['u24-w-performance', 'u24-w-audience', 'u24-w-comedian', 'u24-w-venue', 'u24-w-stage', 'u24-w-rehearsal', 'u24-w-busker', 'u24-w-review', 'u24-w-applause', 'u24-w-cast'] },
    { id: 'u24-l3', title: 'Mientras que', kind: 'learn', phrases: ['u24-whereas', 'u24-while', 'u24-unlike', 'u24-nothinglike'] },
    { id: 'u24-l4', title: 'Sin embargo', kind: 'learn', phrases: ['u24-however', 'u24-nevertheless', 'u24-contrast', 'u24-whatsmore'] },
    { id: 'u24-v2', title: 'Escocia', kind: 'vocab', phrases: ['u24-w-kilt', 'u24-w-bagpipes', 'u24-w-loch', 'u24-w-highlands', 'u24-w-thistle', 'u24-w-whisky', 'u24-w-haggis', 'u24-w-tartan', 'u24-w-cliff', 'u24-w-glen'] },
    { id: 'u24-l5', title: 'Con matices', kind: 'learn', phrases: ['u24-onehand', 'u24-extent', 'u24-depends', 'u24-allinall'] },
    { id: 'u24-v3', title: 'Conectores', kind: 'vocab', phrases: ['u24-w-although', 'u24-w-despite', 'u24-w-whereas', 'u24-w-however', 'u24-w-nevertheless', 'u24-w-moreover', 'u24-w-therefore', 'u24-w-furthermore', 'u24-w-otherwise', 'u24-w-instead'] },
    {
      id: 'u24-c',
      title: 'A la salida del Fringe',
      kind: 'conversation',
      conversation: {
        scene: 'Salís de un espectáculo de humor del Fringe de Edimburgo. Tu amigo Callum, que es de aquí, quiere saber qué te ha parecido.',
        partner: { name: 'Callum', avatar: '🧔🏻', voice: 'm' },
        turns: [],
      },
    },
  ],
};
