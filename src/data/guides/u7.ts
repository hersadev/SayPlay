import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'El present continuous',
    body: 'Am, is o are + el verbo en -ing, para lo que está pasando ahora mismo o estos días. Al hablar se contrae: I’m cooking, she’s working. Para preguntar, be va delante: Are you listening? Y la negativa: I’m not, she isn’t, they aren’t.',
    examples: [
      { en: 'What are you doing?', es: '¿Qué estás haciendo?' },
      { en: 'I’m cooking dinner.', es: 'Estoy haciendo la cena' },
      { en: 'She’s working from home today.', es: 'Hoy trabaja desde casa' },
    ],
  },
  {
    title: 'La -ing',
    body: 'Casi siempre basta con añadir -ing: work → working. Si el verbo acaba en e muda, se va la e: make → making. Si acaba en ie, cambia a y: lie → lying. Y si es corto y acaba en vocal + consonante, se dobla la consonante: sit → sitting, get → getting.',
    examples: [
      { en: 'She’s sitting in the park.', es: 'Está sentada en el parque' },
      { en: 'I’m taking the bus.', es: 'Cojo el autobús' },
    ],
  },
  {
    title: '¿Simple o continuous?',
    body: 'El present simple es para lo habitual y lo que siempre es así (usually, every day); el continuous, para lo de ahora y lo temporal (now, today, this week). Algunos verbos casi nunca van en continuous porque no son acciones: like, love, want, know, understand, need.',
    examples: [
      { en: 'I usually walk, but today I’m taking the bus.', es: 'Normalmente voy andando, pero hoy cojo el autobús' },
      { en: 'It rains a lot in Manchester.', es: 'Llueve mucho en Mánchester' },
      { en: 'I don’t understand.', es: 'No lo entiendo' },
    ],
  },
  {
    title: 'La ropa: wear y put on',
    body: 'Wear es llevar puesto; put on, ponerse; take off, quitarse. El adjetivo va siempre delante del nombre: a red jumper. Algunas prendas van siempre en plural, como trousers o jeans: my trousers are new.',
    examples: [
      { en: 'I’m wearing a red jumper.', es: 'Llevo un jersey rojo' },
      { en: 'Put your coat on.', es: 'Ponte el abrigo' },
    ],
  },
  {
    title: 'Hablar del tiempo',
    body: 'El tiempo siempre lleva it como sujeto: it’s raining, it’s cold, it’s sunny. Para preguntar: What’s the weather like? En el Reino Unido es la forma más fácil de empezar una conversación: Lovely day, isn’t it?',
    examples: [
      { en: 'What’s the weather like?', es: '¿Qué tiempo hace?' },
      { en: 'It’s cold and windy today.', es: 'Hoy hace frío y viento' },
      { en: 'What a lovely day!', es: '¡Qué día tan bonito!' },
    ],
  },
];

export default guide;
