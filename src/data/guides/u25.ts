import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Verbos que piden -ing',
    body: 'Para contar lo que alguien dijo sin repetir sus palabras, cada verbo lleva su estructura. Con -ing: deny (negar), admit (reconocer), suggest y recommend (proponer, recomendar). Suggest nunca lleva a la persona con to: «he suggested me to go» es un error; se dice he suggested going o he suggested that I went.',
    examples: [
      { en: 'He denied breaking the vase.', es: 'Negó haber roto el jarrón' },
      { en: 'Tom suggested going for a walk.', es: 'Tom propuso dar un paseo' },
    ],
  },
  {
    title: 'Verbos que piden to',
    body: 'Con to + verbo: promise, refuse, offer, agree y threaten. Y con una persona delante: ask, tell, warn, remind someone to do something. En español va en subjuntivo («me pidió que esperara»); en inglés, to. La negativa, not to.',
    examples: [
      { en: 'She promised to call me.', es: 'Prometió llamarme' },
      { en: 'He refused to pay.', es: 'Se negó a pagar' },
      { en: 'She warned me not to go.', es: 'Me advirtió que no fuera' },
    ],
  },
  {
    title: 'Verbos con preposición',
    body: 'Accuse someone of + -ing, apologise for + -ing, insist on + -ing. Detrás de cualquier preposición, el verbo va en -ing.',
    examples: [
      { en: 'They accused him of lying.', es: 'Lo acusaron de mentir' },
      { en: 'She apologised for being late.', es: 'Se disculpó por llegar tarde' },
    ],
  },
  {
    title: 'Estilo indirecto',
    body: 'Al contarlo después, el verbo da un paso atrás: is → was, saw → had seen, will → would. Tell lleva a quién (told me) y say no (said that). En las preguntas indirectas no hay do ni inversión: she asked where I lived; si es de sí o no, if o whether.',
    examples: [
      { en: 'She said she was leaving.', es: 'Dijo que se iba' },
      { en: 'He told me he had seen it.', es: 'Me dijo que lo había visto' },
      { en: 'They asked if I was okay.', es: 'Me preguntaron si estaba bien' },
    ],
  },
  {
    title: 'Por lo visto',
    body: 'Para lo que se dice sin estar seguro: apparently, according to, be supposed to, I heard that.',
    examples: [
      { en: 'Apparently, they’re getting married.', es: 'Por lo visto, se casan' },
      { en: 'It’s supposed to be very good.', es: 'Dicen que está muy bien' },
    ],
  },
];

export default guide;
