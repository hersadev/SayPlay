import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Recomendar',
    body: 'Je te conseille (te recomiendo) es lo más directo; il faut que tu voies (tienes que verla), lo más entusiasta. Para contar de qué va: ça parle de… (trata de…) o c’est l’histoire de… (es la historia de…).',
    examples: [
      { en: 'Je te conseille ce livre.', es: 'Te recomiendo este libro.' },
      { en: 'Ça parle d’une famille qui part vivre au Canada.', es: 'Va de una familia que se va a vivir a Canadá.' },
    ],
  },
  {
    title: 'Ce qui y ce que',
    body: 'Los dos son «lo que». Ce qui es el sujeto del verbo que sigue; ce que, el complemento (detrás viene otro sujeto). Con …, c’est… sirven para destacar algo. También son las preguntas indirectas de qu’est-ce qui y qu’est-ce que.',
    examples: [
      { en: 'Ce qui me plaît, c’est la musique.', es: 'Lo que me gusta es la música.' },
      { en: 'Ce que j’ai préféré, c’est la fin.', es: 'Lo que más me gustó fue el final.' },
      { en: 'Qu’est-ce que tu veux ? → Je ne sais pas ce que tu veux.', es: '¿Qué quieres? → No sé qué quieres.' },
    ],
  },
  {
    title: 'Lequel, laquelle…',
    body: '«Cuál» se dice lequel, laquelle, lesquels o lesquelles, según el género y el número de lo que se elige. Con à y de se contraen como el artículo: auquel, auxquels, duquel, desquels; à laquelle y de laquelle van separados.',
    examples: [
      { en: 'Lequel tu préfères, le livre ou le film ?', es: '¿Cuál prefieres, el libro o la película?' },
      { en: 'Il y a deux séances. Tu veux aller à laquelle ?', es: 'Hay dos sesiones. ¿A cuál quieres ir?' },
    ],
  },
  {
    title: 'Preposición + relativo',
    body: 'Detrás de una preposición, para personas se usa qui (avec qui, pour qui); para cosas, lequel y sus formas (avec lequel, sur laquelle). Si la preposición es à, se contrae: le festival auquel il a participé.',
    examples: [
      { en: 'L’amie avec qui je vais au cinéma.', es: 'La amiga con la que voy al cine.' },
      { en: 'Le stylo avec lequel j’écris.', es: 'El bolígrafo con el que escribo.' },
      { en: 'Le festival auquel il a participé.', es: 'El festival en el que participó.' },
    ],
  },
];

export default guide;
