/**
 * Significado de las palabras de las lecciones, para la lista de vocabulario. Completa lo que
 * no sale de una frase de una sola palabra ni del glosario de las historias (ver engine/vocab.ts).
 *
 * La clave es la ficha tal como aparece, en minúscula y con apóstrofo recto (con su -s o su
 * plural si lo lleva), así que el significado dice también la forma: «estudia (de study)».
 * `npm run verify` comprueba que ninguna palabra del curso se queda sin significado.
 */
export const GLOSSARY: Record<string, string> = {
  // Victoria · Hello!
  good: 'bueno',
  how: 'cómo',
  fine: 'bien',
  thanks: 'gracias (informal)',
  bad: 'malo; en «not bad», no está mal',
  laura: 'Laura (nombre)',
  tom: 'Tom (nombre)',
  nice: 'agradable; en «nice to meet you», encantado',
  meet: 'conocer (a alguien); quedar',
  where: 'dónde',
  spain: 'España',
  london: 'Londres',
  english: 'inglés',
  thank: 'dar las gracias; en «thank you», gracias',
  welcome: 'bienvenido; en «you’re welcome», de nada',
  see: 'ver; en «see you», hasta luego',

  // Central · My family
  mum: 'mamá, madre',
  brother: 'hermano',
  jack: 'Jack (nombre)',
  parents: 'padres (padre y madre)',
  got: 'en «have got», tener',
  two: 'dos',
  brothers: 'hermanos (varones)',
  sister: 'hermana',
  children: 'hijos; niños (plural de child)',
  old: 'viejo; en «how old», cuántos años',
  'twenty-five': 'veinticinco',
  ten: 'diez',
  phone: 'teléfono',
  number: 'número',
  house: 'casa',
  dog: 'perro',
  called: 'llamado; en «is called», se llama',
  max: 'Max (nombre)',
  bag: 'bolso, bolsa',
  "anna's": 'de Anna',

  // Circle · My day
  get: 'conseguir; en «get up», levantarse',
  up: 'arriba; en «get up», levantarse',
  work: 'trabajar; el trabajo',
  office: 'oficina',
  studies: 'estudia (de study)',
  what: 'qué',
  time: 'hora; tiempo',
  half: 'media, mitad',
  past: 'pasada; en la hora, y (half past eight)',
  quarter: 'cuarto',
  "o'clock": 'en punto',
  always: 'siempre',
  tea: 'té',
  never: 'nunca',
  drinks: 'bebe (de drink)',
  coffee: 'café',
  often: 'a menudo',
  go: 'ir',
  out: 'fuera; en «go out», salir',
  sometimes: 'a veces',
  walk: 'andar, ir a pie',
  like: 'gustar',
  mondays: 'los lunes',
  sundays: 'los domingos',
  teacher: 'profesor, profesora',

  // Piccadilly · At the café
  can: 'poder',
  milk: 'leche',
  eat: 'comer; en «eat in», tomar aquí',
  take: 'tomar, llevar; en «take away», para llevar',
  away: 'lejos; en «take away», para llevar',
  need: 'necesitar',
  bread: 'pan',
  sugar: 'azúcar',
  would: 'en «would you like», querrías',
  cake: 'tarta, pastel',
  toilet: 'baño, servicio',
  here: 'aquí',
  free: 'libre; gratis',
  tables: 'mesas',
  table: 'mesa',
  window: 'ventana',
  vegan: 'vegano',
  options: 'opciones',
  much: 'mucho; en «how much», cuánto',
  pounds: 'libras (de pound)',
  fifty: 'cincuenta',
  pay: 'pagar',
  card: 'tarjeta',
  keep: 'quedarse con, guardar',
  change: 'cambio (dinero)',
};

/**
 * Palabras gramaticales: pronombres, posesivos, artículos, preposiciones, los auxiliares y sus
 * formas cortas. No cuentan como vocabulario porque salen en casi todas las frases.
 */
export const FUNCTION_GLOSS: Record<string, string> = {
  i: 'yo', you: 'tú, usted, vosotros', he: 'él', she: 'ella', it: 'ello (cosa o animal)', we: 'nosotros', they: 'ellos, ellas',
  me: 'me, a mí', him: 'le, a él', her: 'su (de ella); la, a ella', us: 'nos, a nosotros', them: 'les, a ellos',
  my: 'mi, mis', your: 'tu, su (de usted), vuestro', his: 'su (de él)', its: 'su (de una cosa)', our: 'nuestro, nuestra', their: 'su (de ellos)',
  a: 'un, una', an: 'un, una (ante sonido de vocal)', the: 'el, la, los, las',
  and: 'y', or: 'o', but: 'pero', to: 'a; para', of: 'de', in: 'en, dentro de', on: 'en, sobre', at: 'en; a (la hora)', for: 'para, por',
  with: 'con', from: 'de, desde', by: 'en (medio de transporte); junto a', this: 'este, esta, esto', that: 'ese, esa, eso',
  am: 'soy, estoy (de be)', is: 'es, está (de be)', are: 'eres, son, están (de be)', be: 'ser, estar',
  do: 'auxiliar para preguntar y negar', does: 'auxiliar con he, she e it', not: 'no', some: 'algo de, unos', any: 'algo de, ningún',
  there: 'allí; en there is, hay', have: 'tener; auxiliar', has: 'tiene (de have)',
  "i'm": 'yo soy, yo estoy', "you're": 'tú eres, estás', "he's": 'él es, está; él ha', "she's": 'ella es, está; ella ha',
  "it's": 'es, está (una cosa)', "we're": 'nosotros somos, estamos', "they're": 'ellos son, están',
  "i've": 'yo he; con got, tengo', "that's": 'eso es', "there's": 'hay (una cosa)', "what's": 'qué es, cuál es',
  "isn't": 'no es, no está', "aren't": 'no son, no están', "don't": 'no (auxiliar)', "doesn't": 'no (con he, she, it)', "haven't": 'no he, no tengo',
};
