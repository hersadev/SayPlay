/**
 * Guía de pronunciación para quien empieza: lo que más despista a un hispanohablante.
 * Cada ejemplo se puede oír con la voz inglesa del dispositivo.
 */

export interface SoundSection {
  id: string;
  emoji: string;
  title: string;
  body: string;
  examples: { en: string; es: string }[];
  /** Lleva al ejercicio «¿Cuál has oído?». */
  drill?: boolean;
}

export const SOUNDS: SoundSection[] = [
  {
    id: 'no-se-lee',
    emoji: '🔤',
    title: 'No se lee como se escribe',
    body: 'En español cada letra suena casi siempre igual; en inglés, no. La a suena distinta en name, cat, car y about, y hay letras que no suenan. No intentes leer letra a letra: escucha cada palabra nueva y repítela. Por eso en SayPlay todo se puede oír.',
    examples: [
      { en: 'name, cat, car', es: 'tres sonidos distintos para la misma a' },
      { en: 'knife', es: '[naɪf]: la k no suena' },
      { en: 'listen', es: '[ˈlɪsn]: la t no suena' },
      { en: 'Wednesday', es: '[ˈwenzdeɪ]: dos sílabas, sin la primera d' },
    ],
  },
  {
    id: 'schwa',
    emoji: '🫥',
    title: 'La schwa: la vocal más común',
    body: 'En las sílabas sin acento, casi todas las vocales se convierten en una vocal floja y oscura, la schwa [ə], que suena como una e muy breve sin abrir la boca. Pasa en las palabras largas y en las pequeñas (a, the, to, of, for), que en la frase casi desaparecen. Si pronuncias todas las vocales enteras, como en español, suenas a robot.',
    examples: [
      { en: 'banana', es: '[bəˈnɑːnə]: solo la a del medio es una a de verdad' },
      { en: 'teacher', es: '[ˈtiːtʃə]: la -er final es una schwa, sin r' },
      { en: 'a cup of tea', es: '[ə ˈkʌp əv ˈtiː]: a y of se quedan en schwa' },
      { en: 'I want to go.', es: 'to suena [tə], casi «tu» sin la u' },
    ],
  },
  {
    id: 'sin-e',
    emoji: '🐍',
    title: 'Sin e delante de s + consonante',
    body: 'Ninguna palabra española empieza por s + consonante, así que tendemos a poner una e delante: «espain», «estudent», «espeak». En inglés esa e no existe y se nota muchísimo. Truco: alarga la s como un silbido, «sssspain», y pasa directamente a la consonante.',
    examples: [
      { en: 'Spain', es: '[speɪn], no «espéin»' },
      { en: 'student', es: '[ˈstjuːdnt], no «estiúdent»' },
      { en: 'school', es: '[skuːl], no «escul»' },
      { en: 'I speak Spanish.', es: 'sin e: «ai spik spanish»' },
    ],
  },
  {
    id: 'h',
    emoji: '🌬️',
    title: 'La h que suena',
    body: 'En inglés la h casi siempre suena, pero no como nuestra j: es solo un soplo de aire suave, como cuando empañas un cristal. Si la dices como una j, suena áspera; si no la dices, cambias la palabra (hate es odiar; eight, ocho). Unas pocas palabras la tienen muda: hour, honest.',
    examples: [
      { en: 'hello', es: '[həˈləʊ]: un soplo, no «jelou»' },
      { en: 'house', es: '[haʊs]' },
      { en: 'hate, eight', es: 'con h, odiar; sin ella, ocho' },
      { en: 'hour', es: '[aʊə]: la h no suena' },
    ],
  },
  {
    id: 'r',
    emoji: '🇬🇧',
    title: 'La r británica',
    body: 'La r inglesa no vibra: la lengua no toca el paladar. Y en el inglés británico solo suena delante de una vocal: en car, water o park no se pronuncia, y la vocal de antes se alarga. Al final de una palabra vuelve a sonar si la siguiente empieza por vocal: far away.',
    examples: [
      { en: 'red', es: '[red]: la lengua no toca nada' },
      { en: 'car', es: '[kɑː]: sin r' },
      { en: 'water', es: '[ˈwɔːtə]: sin r al final' },
      { en: 'far away', es: '[fɑːr əˈweɪ]: aquí la r sí suena' },
    ],
  },
  {
    id: 'vocales',
    emoji: '👄',
    title: 'Vocales largas y cortas',
    body: 'El inglés tiene unas doce vocales y el español cinco. Las más importantes al principio son las parejas de larga y corta: la i larga de sheep y la corta de ship, la u larga de fool y la corta de full. Y tres sonidos para nuestra a: cat, cut y cart.',
    examples: [
      { en: 'ship, sheep', es: 'barco, oveja' },
      { en: 'full, fool', es: 'lleno, tonto' },
      { en: 'cat, cut, cart', es: 'gato, cortar, carro' },
    ],
    drill: true,
  },
  {
    id: 'v-b',
    emoji: '🦷',
    title: 'La v no es una b',
    body: 'En inglés la v se dice con los dientes de arriba sobre el labio de abajo, como una f que vibra. La b, con los dos labios. Very y berry, vote y boat son palabras distintas. La th también es nueva: con la lengua entre los dientes, como la z de Castilla (think) o como una d suave (this).',
    examples: [
      { en: 'very, berry', es: 'muy, baya' },
      { en: 'vote, boat', es: 'votar, barca' },
      { en: 'think', es: '[θɪŋk]: como la z de «zapato»' },
      { en: 'this', es: '[ðɪs]: como la d de «cada»' },
    ],
    drill: true,
  },
  {
    id: 'final-s',
    emoji: '➕',
    title: 'La -s final: [s], [z] o [ɪz]',
    body: 'La -s de los plurales y de he, she, it (works, lives) tiene tres sonidos. Tras p, t, k, f suena [s]: cats, works. Tras sonidos de s, sh, ch, j se añade una sílaba [ɪz]: buses, watches. En el resto suena [z], como una s que zumba: dogs, lives. Lo importante es que se oiga.',
    examples: [
      { en: 'cats, works', es: '[s]' },
      { en: 'dogs, lives', es: '[z]: una s con voz' },
      { en: 'buses, watches', es: '[ɪz]: una sílaba más' },
    ],
  },
  {
    id: 'final-ed',
    emoji: '⏪',
    title: 'La -ed del pasado: [t], [d] o [ɪd]',
    body: 'La -ed casi nunca es una sílaba. Tras p, k, s, sh, ch, f suena [t]: worked es «workt». Tras t o d sí añade una sílaba [ɪd]: wanted, needed. En el resto suena [d]: lived, played. Decir «work-ed» con dos sílabas es un error muy típico.',
    examples: [
      { en: 'worked, stopped', es: '[t]: una sílaba' },
      { en: 'lived, played', es: '[d]: una sílaba' },
      { en: 'wanted, needed', es: '[ɪd]: una sílaba más' },
    ],
  },
];
