import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Pedir con educación',
    body: 'En una cafetería o una tienda se pide con una pregunta: Can I have…?, o más formal, Could I have…? Y casi siempre con please. «I want a coffee» es correcto, pero suena exigente. Para ofrecer algo se usa Would you like…?',
    examples: [
      { en: 'Can I have a coffee, please?', es: '¿Me pones un café, por favor?' },
      { en: 'Could I have the bill, please?', es: '¿Me trae la cuenta, por favor?' },
      { en: 'Would you like some cake?', es: '¿Quieres un poco de tarta?' },
    ],
  },
  {
    title: 'Contables e incontables',
    body: 'Lo que se cuenta tiene plural y lleva a o an en singular: a sandwich, two sandwiches. Lo que no se cuenta (bread, milk, water, money, homework) no tiene plural ni lleva a. Muchas palabras son incontables en inglés aunque en español no lo sean: bread, advice, information, furniture.',
    examples: [
      { en: 'a sandwich, two sandwiches', es: 'un sándwich, dos sándwiches' },
      { en: 'some bread', es: 'pan (nunca «a bread»)' },
    ],
  },
  {
    title: 'Some y any',
    body: 'Con incontables y plurales, some en las frases afirmativas y any en las negativas y las preguntas. A menudo no se traducen: «Have you got any sugar?» es «¿Tienes azúcar?». Excepción: al ofrecer o pedir algo se usa some aunque sea pregunta, porque se espera un sí.',
    examples: [
      { en: 'We need some bread.', es: 'Necesitamos pan' },
      { en: 'There isn’t any sugar.', es: 'No hay azúcar' },
      { en: 'Can I have some water?', es: '¿Me das agua?' },
    ],
  },
  {
    title: 'There is, there are: hay',
    body: 'Para decir «hay» se usa there is con una cosa o con incontables (there’s, en corto) y there are con plurales. Nunca «it has» ni «have». Para preguntar se da la vuelta: Is there…?, Are there…?',
    examples: [
      { en: 'There’s a table by the window.', es: 'Hay una mesa junto a la ventana' },
      { en: 'There are two free tables.', es: 'Hay dos mesas libres' },
      { en: 'Is there a toilet here?', es: '¿Hay un baño aquí?' },
    ],
  },
  {
    title: 'Libras y peniques',
    body: 'Una libra (pound, £) son cien peniques (pence, p). Los precios se dicen con las libras y luego los peniques, sin and: £4.50 es «four pounds fifty» o, en corto, «four fifty». Informalmente, a quid es una libra.',
    examples: [
      { en: 'That’s four pounds fifty.', es: 'Son cuatro libras con cincuenta' },
      { en: 'It’s fifty pee.', es: 'Son cincuenta peniques' },
    ],
  },
];

export default guide;
