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
  {
    id: 'walk-work',
    emoji: '🚶',
    title: 'walk / work',
    sub: 'la o larga y la ir de girl',
    tip: 'La o larga de walk [ɔː] se dice con los labios redondeados, como una o alargada; la l no suena. La de work [ɜː] es la de girl o bird: una vocal neutra, con la boca relajada y sin redondear. Si las confundes, dirás que vas andando cuando vas a trabajar.',
    sets: [
      [o('walk', 'andar', '[wɔːk]'), o('work', 'trabajar', '[wɜːk]')],
      [o('born', 'nacido', '[bɔːn]'), o('burn', 'quemar', '[bɜːn]')],
      [o('ward', 'sala (de hospital)', '[wɔːd]'), o('word', 'palabra', '[wɜːd]')],
      [o('short', 'corto', '[ʃɔːt]'), o('shirt', 'camisa', '[ʃɜːt]')],
      [o('four', 'cuatro', '[fɔː]'), o('fur', 'pelaje', '[fɜː]')],
    ],
  },
  {
    id: 'work-worked',
    emoji: '⏪',
    title: 'work / worked',
    sub: 'la -ed del pasado',
    tip: 'La -ed del pasado casi nunca suena como una sílaba: después de p, k, s, sh o ch es una [t] pegada (worked [wɜːkt]); después de un sonido con voz, una [d] (played [pleɪd]). Solo detrás de t o d se dice [ɪd]: wanted. Al oírla se distingue el presente del pasado.',
    sets: [
      [o('work', 'trabajar', '[wɜːk]'), o('worked', 'trabajó', '[wɜːkt]')],
      [o('play', 'jugar', '[pleɪ]'), o('played', 'jugó', '[pleɪd]')],
      [o('stop', 'parar', '[stɒp]'), o('stopped', 'paró', '[stɒpt]')],
      [o('call', 'llamar', '[kɔːl]'), o('called', 'llamó', '[kɔːld]')],
      [o('miss', 'echar de menos', '[mɪs]'), o('missed', 'echó de menos', '[mɪst]')],
    ],
  },
  {
    id: 'bed-bad',
    emoji: '🛏️',
    title: 'bed / bad',
    sub: 'la e y la a de cat',
    tip: 'La e de bed [e] es como la nuestra. La a de bad [æ] es más abierta: abre mucho la boca, como para una a, pero estirando los labios hacia una e. Men (hombres) y man (hombre) solo se distinguen por eso.',
    sets: [
      [o('bed', 'cama', '[bed]'), o('bad', 'malo', '[bæd]')],
      [o('men', 'hombres', '[men]'), o('man', 'hombre', '[mæn]')],
      [o('pen', 'bolígrafo', '[pen]'), o('pan', 'sartén', '[pæn]')],
      [o('said', 'dijo', '[sed]'), o('sad', 'triste', '[sæd]')],
      [o('then', 'entonces', '[ðen]'), o('than', 'que (al comparar)', '[ðæn]')],
    ],
  },
  {
    id: 'yes-jess',
    emoji: '👍',
    title: 'yes / Jess',
    sub: 'la y no es una j',
    tip: 'La y inglesa [j] es suave, casi una i: los labios no se tocan y la lengua no toca el paladar. La j [dʒ] es como una ch con voz, con la lengua pegada al paladar. Muchos hispanohablantes dicen «jes» por yes; en inglés, yet (todavía) y jet (avión) son palabras distintas.',
    sets: [
      [o('yes', 'sí', '[jes]'), o('Jess', 'Jess (nombre)', '[dʒes]')],
      [o('yet', 'todavía', '[jet]'), o('jet', 'avión a reacción', '[dʒet]')],
      [o('use', 'usar', '[juːz]'), o('juice', 'zumo', '[dʒuːs]')],
      [o('year', 'año', '[jɪə]'), o('jeer', 'abuchear', '[dʒɪə]')],
      [o('yolk', 'yema', '[jəʊk]'), o('joke', 'chiste', '[dʒəʊk]')],
    ],
  },
  {
    id: 'pot-port',
    emoji: '🍯',
    title: 'pot / port',
    sub: 'la o corta y la o larga',
    tip: 'La o corta [ɒ] es breve y con la boca muy abierta, casi una a. La larga [ɔː] se alarga con los labios redondeados; la r de port no suena. Shot (disparo) y short (corto) solo se distinguen por la duración.',
    sets: [
      [o('pot', 'olla, bote', '[pɒt]'), o('port', 'puerto', '[pɔːt]')],
      [o('shot', 'disparo', '[ʃɒt]'), o('short', 'corto', '[ʃɔːt]')],
      [o('cod', 'bacalao', '[kɒd]'), o('cord', 'cordón', '[kɔːd]')],
      [o('spot', 'grano; sitio', '[spɒt]'), o('sport', 'deporte', '[spɔːt]')],
      [o('fox', 'zorro', '[fɒks]'), o('forks', 'tenedores', '[fɔːks]')],
    ],
  },
  {
    id: 'ship-chip',
    emoji: '🍟',
    title: 'ship / chip',
    sub: 'la sh y la ch',
    tip: 'La sh [ʃ] es un sonido continuo, el que hacemos para pedir silencio: shhh. La ch [tʃ] empieza con la lengua pegada al paladar y sale de golpe, como en chico. Wash (lavar) y watch (mirar) solo se distinguen por eso.',
    sets: [
      [o('ship', 'barco', '[ʃɪp]'), o('chip', 'astilla, chip', '[tʃɪp]')],
      [o('share', 'compartir', '[ʃeə]'), o('chair', 'silla', '[tʃeə]')],
      [o('wash', 'lavar', '[wɒʃ]'), o('watch', 'mirar; reloj', '[wɒtʃ]')],
      [o('shoes', 'zapatos', '[ʃuːz]'), o('choose', 'elegir', '[tʃuːz]')],
      [o('cash', 'efectivo', '[kæʃ]'), o('catch', 'coger, atrapar', '[kætʃ]')],
    ],
  },
  {
    id: 'they-day',
    emoji: '☀️',
    title: 'they / day',
    sub: 'la th suave y la d',
    tip: 'La th de they [ð] se dice con la punta de la lengua entre los dientes, dejando salir el aire con voz, como la d de «nada» pero más marcada. La d [d] de day es explosiva, con la lengua detrás de los dientes. Al principio de palabra hay que exagerar la diferencia.',
    sets: [
      [o('they', 'ellos', '[ðeɪ]'), o('day', 'día', '[deɪ]')],
      [o('then', 'entonces', '[ðen]'), o('den', 'guarida', '[den]')],
      [o('though', 'aunque', '[ðəʊ]'), o('dough', 'masa', '[dəʊ]')],
      [o('those', 'esos', '[ðəʊz]'), o('doze', 'dormitar', '[dəʊz]')],
      [o('breathe', 'respirar', '[briːð]'), o('breed', 'raza; criar', '[briːd]')],
    ],
  },
];

export const pairGroupById = (id: string) => PAIR_GROUPS.find((g) => g.id === id);
