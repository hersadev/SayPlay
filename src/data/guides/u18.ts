import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'La pasiva: be + participio',
    body: 'Se usa cuando importa lo que se hace y no quién lo hace, o no se sabe. Be va en el tiempo que toque (is, was, has been) y el participio no cambia. En español solemos decir «se hace» o «lo hicieron».',
    examples: [
      { en: 'It’s made in Scotland.', es: 'Se fabrica en Escocia' },
      { en: 'English is spoken all over the world.', es: 'El inglés se habla en todo el mundo' },
      { en: 'My bike was stolen last night.', es: 'Anoche me robaron la bici' },
    ],
  },
  {
    title: 'By: quién lo hizo',
    body: 'Si se quiere decir quién lo hizo, va detrás con by. Es lo típico al hablar de monumentos, cuadros e inventos.',
    examples: [
      { en: 'It was painted by Turner.', es: 'Lo pintó Turner' },
      { en: 'It was designed by a woman.', es: 'Lo diseñó una mujer' },
    ],
  },
  {
    title: 'Pasivas de todos los días',
    body: 'Algunas no parecen pasivas: be born, nacer (I was born, nunca «I born»); be called, llamarse; be included, estar incluido; be allowed, estar permitido.',
    examples: [
      { en: 'I was born in Valencia.', es: 'Nací en Valencia' },
      { en: 'Is breakfast included?', es: '¿Está incluido el desayuno?' },
      { en: 'Women weren’t allowed to vote.', es: 'Las mujeres no podían votar' },
    ],
  },
  {
    title: 'Estilo indirecto: say y tell',
    body: 'Al contar lo que dijo alguien, el verbo da un paso atrás: am o is pasa a was; will, a would. Tell lleva detrás a quién (he told me); say, no (he said). Nunca «he said me».',
    examples: [
      { en: 'She said she was tired.', es: 'Dijo que estaba cansada' },
      { en: 'He told me he was busy.', es: 'Me dijo que estaba ocupado' },
      { en: 'She said she would call later.', es: 'Dijo que llamaría más tarde' },
    ],
  },
  {
    title: 'Preguntas y peticiones indirectas',
    body: 'En una pregunta indirecta no hay do ni se cambia el orden: he asked me where I lived. Para pedir algo, ask o tell + persona + to + verbo; en negativa, not to.',
    examples: [
      { en: 'He asked me where I lived.', es: 'Me preguntó dónde vivía' },
      { en: 'She asked you to call her back.', es: 'Te ha pedido que la llames' },
      { en: 'They told us not to worry.', es: 'Nos dijeron que no nos preocupáramos' },
    ],
  },
];

export default guide;
