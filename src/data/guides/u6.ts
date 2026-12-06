import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Was y were',
    body: 'El pasado de be tiene dos formas: was con I, he, she e it, y were con you, we y they. La negativa añade not (wasn’t, weren’t) y la pregunta pone el verbo delante: Was it good? Where were you? Con be no se usa did.',
    examples: [
      { en: 'How was your weekend?', es: '¿Qué tal el fin de semana?' },
      { en: 'We were at my sister’s.', es: 'Estuvimos en casa de mi hermana' },
      { en: 'It wasn’t very good.', es: 'No estuvo muy bien' },
    ],
  },
  {
    title: 'El pasado regular: -ed',
    body: 'Los verbos regulares añaden -ed, igual para todas las personas: I watched, she watched. Si acaban en e, solo -d (lived); en consonante + y, -ied (studied); y algunos doblan la consonante (stopped, travelled). La -ed casi nunca es una sílaba: suena [t] o [d]. Solo tras t o d se dice [ɪd]: wanted.',
    examples: [
      { en: 'I watched a film on Saturday.', es: 'El sábado vi una peli' },
      { en: 'We stayed at home.', es: 'Nos quedamos en casa' },
    ],
  },
  {
    title: 'Los irregulares',
    body: 'Los verbos más comunes son irregulares y hay que aprenderlos: go → went, see → saw, have → had, buy → bought, do → did, get → got, take → took. La buena noticia: también son iguales para todas las personas.',
    examples: [
      { en: 'We went to the beach last summer.', es: 'El verano pasado fuimos a la playa' },
      { en: 'I saw Tom at the party.', es: 'Vi a Tom en la fiesta' },
      { en: 'She bought a new coat.', es: 'Se compró un abrigo nuevo' },
    ],
  },
  {
    title: 'Preguntar y negar con did',
    body: 'En pasado, las preguntas y las negativas llevan did (didn’t) y el verbo vuelve a su forma base, porque el pasado ya lo lleva did. Did you go?, nunca «Did you went?»; I didn’t see, nunca «I didn’t saw».',
    examples: [
      { en: 'Did you go out last night?', es: '¿Saliste anoche?' },
      { en: 'No, I didn’t go out.', es: 'No, no salí' },
      { en: 'What did you do?', es: '¿Qué hiciste?' },
    ],
  },
  {
    title: 'Cuándo: yesterday, last, ago',
    body: 'Los marcadores del pasado: yesterday (ayer), last night, last week, last summer (sin the) y ago, que va detrás del tiempo: two days ago, hace dos días. Con ellos el verbo va en past simple.',
    examples: [
      { en: 'She played tennis yesterday.', es: 'Ayer jugó al tenis' },
      { en: 'I called her two days ago.', es: 'La llamé hace dos días' },
    ],
  },
];

export default guide;
