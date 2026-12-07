import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u15.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u15: Unit = {
  id: 'u15',
  line: 'Mildmay',
  title: 'Si…',
  titleEn: 'What if…?',
  description: 'Habla de lo que pasará si…, de lo que harías si pudieras y de tus sueños, con el primer y el segundo condicional y unless.',
  color: '#006FE6',
  level: 'B1',
  can: ['Decir lo que pasará si se cumple algo, con el primer condicional', 'Poner condiciones con unless, when y as soon as', 'Imaginar con el segundo condicional', 'Dar un consejo con if I were you', 'Hablar de mis sueños y de lo que haría con dinero'],
  phrases: [],
  lessons: [
    { id: 'u15-l1', title: 'Si llueve…', kind: 'learn', phrases: ['u15-ifrains', 'u15-hurry', 'u15-late', 'u15-job'] },
    { id: 'u15-l2', title: 'Unless y as soon as', kind: 'learn', phrases: ['u15-unless', 'u15-urgent', 'u15-assoon', 'u15-when'], ear: ['sing-sin'] },
    { id: 'u15-v1', title: 'Dinero', kind: 'vocab', phrases: ['u15-w-lottery', 'u15-w-rich', 'u15-w-poor', 'u15-w-save', 'u15-w-spend', 'u15-w-afford', 'u15-w-borrow', 'u15-w-lend', 'u15-w-owe', 'u15-w-debt'] },
    { id: 'u15-l3', title: 'Si me tocara…', kind: 'learn', phrases: ['u15-lottery', 'u15-wouldyou', 'u15-ifiwere', 'u15-time'] },
    { id: 'u15-l4', title: 'Sueños', kind: 'learn', phrases: ['u15-sea', 'u15-anywhere', 'u15-wouldnt', 'u15-amazing'] },
    { id: 'u15-v2', title: 'La naturaleza', kind: 'vocab', phrases: ['u15-w-countryside', 'u15-w-hill', 'u15-w-lake', 'u15-w-river', 'u15-w-forest', 'u15-w-field', 'u15-w-coast', 'u15-w-island', 'u15-w-mountain', 'u15-w-path'] },
    { id: 'u15-l5', title: 'Por si acaso', kind: 'learn', phrases: ['u15-depends', 'u15-incase', 'u15-letmeknow', 'u15-otherwise'] },
    {
      id: 'u15-c',
      title: 'Pícnic en Hampstead Heath',
      kind: 'conversation',
      conversation: {
        scene: 'Vas en la Mildmay hacia Hampstead Heath con tu amigo Ollie. Queréis hacer un pícnic, pero el cielo está gris.',
        partner: { name: 'Ollie', avatar: '👨🏼', voice: 'm' },
        turns: [],
      },
    },
  ],
};
