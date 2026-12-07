import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Although, even though y though',
    body: 'Los tres son «aunque» y van seguidos de una frase con sujeto y verbo. Even though es más fuerte (aun sabiendo que…). Though también va al final de una frase, al hablar, para matizar: it was worth it, though. Nunca se combina con but: «although it was raining, but…» es un error.',
    examples: [
      { en: 'Although it was raining, we went out.', es: 'Aunque llovía, salimos' },
      { en: 'I enjoyed it, even though I was exhausted.', es: 'Lo disfruté, a pesar de que estaba agotado' },
      { en: 'It was worth it, though.', es: 'Aunque mereció la pena' },
    ],
  },
  {
    title: 'Despite e in spite of',
    body: 'Significan lo mismo, «a pesar de», pero despite va sin of e in spite of, con él. Detrás va un nombre o un verbo en -ing, nunca una frase con verbo conjugado; para eso está despite the fact that…',
    examples: [
      { en: 'Despite the rain, the show went on.', es: 'A pesar de la lluvia, el espectáculo siguió' },
      { en: 'In spite of being tired, she kept dancing.', es: 'A pesar de estar cansada, siguió bailando' },
      { en: 'Despite the fact that it was cold, we swam.', es: 'A pesar de que hacía frío, nos bañamos' },
    ],
  },
  {
    title: 'Comparar: whereas, while y unlike',
    body: 'Whereas y while unen dos frases que se oponen: mientras que. Unlike va con un nombre: a diferencia de.',
    examples: [
      { en: 'I love cities, whereas my brother prefers the countryside.', es: 'Me encantan las ciudades, mientras que mi hermano prefiere el campo' },
      { en: 'Unlike London, it’s quite small.', es: 'A diferencia de Londres, es bastante pequeña' },
    ],
  },
  {
    title: 'Enlazar frases',
    body: 'However, nevertheless (más formal) e in contrast empiezan una frase nueva, con coma detrás: no unen dos frases como but. Para añadir: what’s more, moreover, furthermore. Son la columna vertebral de un ensayo del First.',
    examples: [
      { en: 'However, the tickets were sold out.', es: 'Sin embargo, las entradas estaban agotadas' },
      { en: 'Nevertheless, we had a great time.', es: 'No obstante, lo pasamos genial' },
      { en: 'What’s more, it’s free.', es: 'Es más, es gratis' },
    ],
  },
  {
    title: 'Opinar con matices',
    body: 'On the one hand… on the other hand para sopesar, to some extent para estar de acuerdo solo en parte, all in all para resumir. Y depend va con on, nunca con of.',
    examples: [
      { en: 'I agree to some extent.', es: 'Hasta cierto punto, estoy de acuerdo' },
      { en: 'It depends on the price.', es: 'Depende del precio' },
    ],
  },
];

export default guide;
