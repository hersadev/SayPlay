import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Dar tu opinión',
    body: 'I think + frase, o in my opinion, algo más formal. Para opinar en contra se niega think: I don’t think it’s a good idea, nunca «I think it isn’t». Creo que sí, I think so; creo que no, I don’t think so.',
    examples: [
      { en: 'I think it’s a good idea.', es: 'Creo que es buena idea' },
      { en: 'In my opinion, it’s too expensive.', es: 'En mi opinión, es demasiado caro' },
      { en: 'What do you think of the film?', es: '¿Qué te parece la peli?' },
    ],
  },
  {
    title: 'Estar o no de acuerdo',
    body: 'Agree es un verbo: I agree, nunca «I am agree». Para no estar de acuerdo con educación, se suaviza: I’m afraid I disagree, You may be right, but… Y tener razón es be right, no «have reason».',
    examples: [
      { en: 'I agree with you.', es: 'Estoy de acuerdo contigo' },
      { en: 'I’m afraid I disagree.', es: 'Me temo que no estoy de acuerdo' },
      { en: 'That’s a good point.', es: 'Eso es verdad' },
    ],
  },
  {
    title: 'Who, which, that y where',
    body: 'Who para personas, which para cosas, that para las dos, where para lugares. Si el relativo es el complemento del verbo que sigue, se puede quitar: the film (that) we saw.',
    examples: [
      { en: 'She’s the woman who lives next door.', es: 'Es la mujer que vive en la casa de al lado' },
      { en: 'This is the book which changed my life.', es: 'Este es el libro que me cambió la vida' },
      { en: 'That’s the café where we met.', es: 'Esa es la cafetería donde nos conocimos' },
    ],
  },
  {
    title: 'Ventajas e inconvenientes',
    body: 'El esquema de cualquier artículo de opinión: one advantage is that…, on the other hand…, the main problem is…, besides… (además).',
    examples: [
      { en: 'One advantage is that it’s cheaper.', es: 'Una ventaja es que es más barato' },
      { en: 'On the other hand, it’s very noisy.', es: 'Por otro lado, hay mucho ruido' },
      { en: 'Besides, it’s too far.', es: 'Además, está demasiado lejos' },
    ],
  },
  {
    title: 'Falsos amigos',
    body: 'Palabras que se parecen a las nuestras y significan otra cosa: actually es «en realidad» (actualmente, currently); sensible, «sensato» (sensible, sensitive); embarrassed, «avergonzado» (embarazada, pregnant); library, «biblioteca» (librería, bookshop). Tienen su propia estación en esta línea.',
    examples: [
      { en: 'Actually, I’ve changed my mind.', es: 'En realidad, he cambiado de opinión' },
      { en: 'That’s very sensible.', es: 'Eso es muy sensato' },
    ],
  },
];

export default guide;
