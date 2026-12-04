/**
 * Pares mínimos para «¿Cuál has oído?»: palabras que solo se distinguen por un sonido que el
 * español no tiene o no separa. Las vocales largas y cortas (ship / sheep), la a de cat, cut y
 * cart, o la v frente a la b cambian el significado por completo.
 *
 * Cada juego tiene 2 o 3 opciones con traducción y transcripción distintas: sin audio, el
 * ejercicio se convierte en «¿Cómo se dice?» con la traducción.
 */

export interface PairOption {
  en: string;
  es: string;
  /** Transcripción fonética, entre corchetes. */
  ipa: string;
}

export interface PairGroup {
  id: string;
  emoji: string;
  title: string;
  /** Lo que se oye en la lista de grupos. */
  sub: string;
  /** Qué hay que escuchar: se ve al corregir. */
  tip: string;
  sets: PairOption[][];
}

const o = (en: string, es: string, ipa: string): PairOption => ({ en, es, ipa });

export const PAIR_GROUPS: PairGroup[] = [
  {
    id: 'ship-sheep',
    emoji: '🐑',
    title: 'ship / sheep',
    sub: 'la i corta y la i larga',
    tip: 'La i larga [iː] es como nuestra i, pero estirada y con los labios en sonrisa. La corta [ɪ] es floja y breve, casi entre la i y la e. En español solo hay una i: si no las separas, dirás sheep (oveja) queriendo decir ship (barco).',
    sets: [
      [o('ship', 'barco', '[ʃɪp]'), o('sheep', 'oveja', '[ʃiːp]')],
      [o('live', 'vivir', '[lɪv]'), o('leave', 'irse', '[liːv]')],
      [o('sit', 'sentarse', '[sɪt]'), o('seat', 'asiento', '[siːt]')],
      [o('fill', 'llenar', '[fɪl]'), o('feel', 'sentir', '[fiːl]')],
      [o('chip', 'astilla, chip', '[tʃɪp]'), o('cheap', 'barato', '[tʃiːp]')],
      [o('it', 'ello', '[ɪt]'), o('eat', 'comer', '[iːt]')],
    ],
  },
  {
    id: 'full-fool',
    emoji: '🥛',
    title: 'full / fool',
    sub: 'la u corta y la u larga',
    tip: 'La u larga [uː] es nuestra u, alargada y con los labios adelantados. La corta [ʊ] es breve y relajada, con los labios casi sin redondear, a medio camino de una o. Full (lleno) y fool (tonto) solo se distinguen por eso.',
    sets: [
      [o('full', 'lleno', '[fʊl]'), o('fool', 'tonto', '[fuːl]')],
      [o('pull', 'tirar', '[pʊl]'), o('pool', 'piscina', '[puːl]')],
      [o('look', 'mirar', '[lʊk]'), o('Luke', 'Lucas', '[luːk]')],
      [o('soot', 'hollín', '[sʊt]'), o('suit', 'traje', '[suːt]')],
      [o('foot', 'pie', '[fʊt]'), o('food', 'comida', '[fuːd]')],
    ],
  },
  {
    id: 'cat-cut-cart',
    emoji: '🐈',
    title: 'cat / cut / cart',
    sub: 'tres sonidos para nuestra a',
    tip: 'La a de cat [æ] es una a abierta que tira hacia la e, con la boca muy abierta y estirada. La de cut [ʌ] es una a corta y relajada, la más parecida a la nuestra. La de cart [ɑː] es larga y sale del fondo de la boca; la r no suena.',
    sets: [
      [o('cat', 'gato', '[kæt]'), o('cut', 'cortar', '[kʌt]'), o('cart', 'carro', '[kɑːt]')],
      [o('hat', 'sombrero', '[hæt]'), o('hut', 'cabaña', '[hʌt]'), o('heart', 'corazón', '[hɑːt]')],
      [o('cap', 'gorra', '[kæp]'), o('cup', 'taza', '[kʌp]'), o('carp', 'carpa', '[kɑːp]')],
      [o('match', 'partido', '[mætʃ]'), o('much', 'mucho', '[mʌtʃ]'), o('March', 'marzo', '[mɑːtʃ]')],
      [o('bag', 'bolsa', '[bæɡ]'), o('bug', 'bicho', '[bʌɡ]')],
    ],
  },
  {
    id: 'very-berry',
    emoji: '🫐',
    title: 'very / berry',
    sub: 'la v no es una b',
    tip: 'En inglés la v se dice con los dientes de arriba apoyados en el labio de abajo, y vibra, como una f con voz. La b se dice con los dos labios. En español suenan igual, pero en inglés vote (votar) y boat (barco) son palabras distintas.',
    sets: [
      [o('very', 'muy', '[ˈveri]'), o('berry', 'baya', '[ˈberi]')],
      [o('vote', 'votar', '[vəʊt]'), o('boat', 'barca', '[bəʊt]')],
      [o('van', 'furgoneta', '[væn]'), o('ban', 'prohibir', '[bæn]')],
      [o('vest', 'camiseta interior', '[vest]'), o('best', 'el mejor', '[best]')],
      [o('vet', 'veterinario', '[vet]'), o('bet', 'apuesta', '[bet]')],
    ],
  },
];

export const pairGroupById = (id: string) => PAIR_GROUPS.find((g) => g.id === id);
