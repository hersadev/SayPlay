import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u22.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u22: Unit = {
  id: 'u22',
  line: 'Bath',
  title: 'Misterios',
  titleEn: 'It must have been…',
  description: 'En las termas romanas desaparece un anillo: deduce qué ha pasado, di lo seguro que estás y busca una explicación.',
  color: '#A67C3D',
  level: 'B2',
  can: ['Deducir algo del presente con must, might y can’t', 'Deducir lo que pasó con must have y can’t have', 'Hablar de pistas y sospechas', 'Decir lo seguro que estoy de algo', 'Buscar una explicación a lo que no entiendo'],
  phrases: [],
  lessons: [
    { id: 'u22-l1', title: 'Seguro que…', kind: 'learn', phrases: ['u22-tired', 'u22-right', 'u22-home', 'u22-joking'] },
    { id: 'u22-l2', title: 'Seguro que fue…', kind: 'learn', phrases: ['u22-taken', 'u22-far', 'u22-bus', 'u22-tom'], ear: ['hair-air'] },
    { id: 'u22-v1', title: 'Los romanos', kind: 'vocab', phrases: ['u22-w-ruins', 'u22-w-ancient', 'u22-w-empire', 'u22-w-temple', 'u22-w-coin', 'u22-w-steam', 'u22-w-soldier', 'u22-w-remains', 'u22-w-archaeologist', 'u22-w-dig'] },
    { id: 'u22-l3', title: 'Pistas', kind: 'learn', phrases: ['u22-clue', 'u22-footprints', 'u22-tenoclock', 'u22-key'] },
    { id: 'u22-l4', title: '¿Hasta qué punto?', kind: 'learn', phrases: ['u22-bound', 'u22-chances', 'u22-doubt', 'u22-maywell'] },
    { id: 'u22-v2', title: 'Detectives', kind: 'vocab', phrases: ['u22-w-suspect', 'u22-w-evidence', 'u22-w-clue', 'u22-w-motive', 'u22-w-fingerprint', 'u22-w-detective', 'u22-w-crime', 'u22-w-innocent', 'u22-w-mystery', 'u22-w-investigate'] },
    { id: 'u22-l5', title: 'Tiene que haber una explicación', kind: 'learn', phrases: ['u22-explanation', 'u22-wonder', 'u22-wind', 'u22-sense'] },
    { id: 'u22-v3', title: 'La Bath georgiana', kind: 'vocab', phrases: ['u22-w-crescent', 'u22-w-terrace', 'u22-w-spa', 'u22-w-architecture', 'u22-w-elegant', 'u22-w-novel', 'u22-w-author', 'u22-w-heritage', 'u22-w-abbey', 'u22-w-fountain'] },
    {
      id: 'u22-c',
      title: 'El anillo de las termas',
      kind: 'conversation',
      conversation: {
        scene: 'En las termas romanas de Bath, tu amiga Priya se da cuenta de que ya no lleva su anillo. Hace una hora lo tenía.',
        partner: { name: 'Priya', avatar: '👩🏾', voice: 'f' },
        turns: [],
      },
    },
  ],
};
