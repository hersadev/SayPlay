import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Comparativos cortos: -er than',
    body: 'Los adjetivos de una sílaba (y los de dos que acaban en -y) añaden -er: cheap → cheaper, quiet → quieter, busy → busier. Si acaban en una vocal y una consonante, la doblan: big → bigger. Detrás va than: más barato que, cheaper than.',
    examples: [
      { en: 'It’s cheaper than my flat.', es: 'Es más barato que mi piso' },
      { en: 'This flat is bigger than the other one.', es: 'Este piso es más grande que el otro' },
    ],
  },
  {
    title: 'Comparativos largos: more',
    body: 'Los adjetivos de dos sílabas o más llevan more delante: more expensive, more comfortable. Nunca las dos cosas a la vez: «more cheaper» está mal. Para decir menos, less: less expensive.',
    examples: [
      { en: 'The centre is more expensive.', es: 'El centro es más caro' },
    ],
  },
  {
    title: 'Superlativos: the -est, the most',
    body: 'Para «el más», the + -est con los adjetivos cortos (the biggest, the cheapest) y the most con los largos (the most expensive). El lugar va con in, no con of: the best flat in London.',
    examples: [
      { en: 'It’s the biggest room.', es: 'Es la habitación más grande' },
      { en: 'It’s the most expensive area in London.', es: 'Es la zona más cara de Londres' },
    ],
  },
  {
    title: 'Los irregulares',
    body: 'Good → better → the best; bad → worse → the worst; far → further → the furthest. «Gooder» y «baddest» no existen (salvo en las canciones).',
    examples: [
      { en: 'This street is better.', es: 'Esta calle es mejor' },
      { en: 'It’s the worst flat in London.', es: 'Es el peor piso de Londres' },
    ],
  },
  {
    title: 'Too y enough',
    body: 'Too + adjetivo es demasiado: too expensive, too small. Enough va detrás del adjetivo y significa suficiente: big enough, bastante grande. Y no confundas too con to y two, que suenan igual.',
    examples: [
      { en: 'It’s too expensive for me.', es: 'Es demasiado caro para mí' },
    ],
  },
];

export default guide;
