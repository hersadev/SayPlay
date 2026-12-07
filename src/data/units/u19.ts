import type { Unit } from '../../types';

/*
 * Esqueleto de la línea: lo que se ve en la ruta. Las frases, las respuestas y los diálogos
 * están en u19.text.ts, que se carga aparte (loadLines, en data/index.ts).
 */
export const u19: Unit = {
  id: 'u19',
  line: 'Liberty',
  title: 'Opinar',
  titleEn: 'In my opinion',
  description: 'Da tu opinión, ponte de acuerdo (o no) con educación, compara ventajas e inconvenientes y no caigas en los falsos amigos.',
  color: '#61686B',
  level: 'B1',
  can: ['Dar mi opinión y pedir la de otros', 'Estar de acuerdo o no, con educación', 'Describir con who, which, that y where', 'Comparar ventajas e inconvenientes', 'Evitar los falsos amigos más traicioneros'],
  phrases: [],
  lessons: [
    { id: 'u19-l1', title: 'Creo que…', kind: 'learn', phrases: ['u19-ithink', 'u19-opinion', 'u19-dontthink', 'u19-thinkof'] },
    { id: 'u19-l2', title: 'De acuerdo', kind: 'learn', phrases: ['u19-agree', 'u19-disagree', 'u19-point', 'u19-right'], ear: ['cap-cab'] },
    { id: 'u19-v1', title: 'Para opinar', kind: 'vocab', phrases: ['u19-w-fair', 'u19-w-unfair', 'u19-w-boring', 'u19-w-useful', 'u19-w-useless', 'u19-w-dangerous', 'u19-w-safe', 'u19-w-crowded', 'u19-w-polluted', 'u19-w-worth'] },
    { id: 'u19-l3', title: 'Who, which, where', kind: 'learn', phrases: ['u19-who', 'u19-which', 'u19-that', 'u19-where'] },
    { id: 'u19-l4', title: 'Pros y contras', kind: 'learn', phrases: ['u19-advantage', 'u19-otherhand', 'u19-problem', 'u19-besides'] },
    { id: 'u19-v2', title: 'El debate', kind: 'vocab', phrases: ['u19-w-argument', 'u19-w-opinion', 'u19-w-advantage', 'u19-w-disadvantage', 'u19-w-solution', 'u19-w-issue', 'u19-w-debate', 'u19-w-reason', 'u19-w-convince', 'u19-w-suggest'] },
    { id: 'u19-l5', title: 'Con tacto', kind: 'learn', phrases: ['u19-honest', 'u19-actually', 'u19-sensible', 'u19-isntit'] },
    { id: 'u19-v3', title: 'Falsos amigos', kind: 'vocab', phrases: ['u19-w-actually', 'u19-w-embarrassed', 'u19-w-sensible', 'u19-w-carpet', 'u19-w-library', 'u19-w-eventually', 'u19-w-sympathetic', 'u19-w-pretend', 'u19-w-lecture', 'u19-w-constipated'] },
    {
      id: 'u19-c',
      title: 'A la salida del cine',
      kind: 'conversation',
      conversation: {
        scene: 'Salís del cine en Romford, al final de la Liberty. A tu amiga Zara le ha encantado la peli; a ti, no tanto.',
        partner: { name: 'Zara', avatar: '👩🏽', voice: 'f' },
        turns: [],
      },
    },
  ],
};
