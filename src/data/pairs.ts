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
  {
    id: 'think-sink',
    emoji: '🤔',
    title: 'think / sink',
    sub: 'la th sorda y la s',
    tip: 'La th de think [θ] se dice con la punta de la lengua entre los dientes, como la z de «zapato» en el centro y el norte de España. La s [s] va con la lengua detrás de los dientes. Si dices sink en vez de think, has dicho hundirse.',
    sets: [
      [o('think', 'pensar', '[θɪŋk]'), o('sink', 'fregadero; hundirse', '[sɪŋk]')],
      [o('thick', 'grueso', '[θɪk]'), o('sick', 'mareado, enfermo', '[sɪk]')],
      [o('thing', 'cosa', '[θɪŋ]'), o('sing', 'cantar', '[sɪŋ]')],
      [o('mouth', 'boca', '[maʊθ]'), o('mouse', 'ratón', '[maʊs]')],
      [o('path', 'sendero', '[pɑːθ]'), o('pass', 'pasar; aprobar', '[pɑːs]')],
      [o('faith', 'fe', '[feɪθ]'), o('face', 'cara', '[feɪs]')],
    ],
  },
  {
    id: 'three-tree',
    emoji: '🌳',
    title: 'three / tree',
    sub: 'la th sorda y la t',
    tip: 'Si no te sale la th [θ], no la cambies por una t: three (tres) acabaría siendo tree (árbol). La t [t] es un golpe seco con la lengua detrás de los dientes; la th deja salir el aire entre la lengua y los dientes, sin cortarlo.',
    sets: [
      [o('three', 'tres', '[θriː]'), o('tree', 'árbol', '[triː]')],
      [o('thin', 'delgado', '[θɪn]'), o('tin', 'lata', '[tɪn]')],
      [o('thank', 'agradecer', '[θæŋk]'), o('tank', 'depósito; tanque', '[tæŋk]')],
      [o('both', 'ambos', '[bəʊθ]'), o('boat', 'barco', '[bəʊt]')],
      [o('thorn', 'espina', '[θɔːn]'), o('torn', 'roto, rasgado', '[tɔːn]')],
      [o('through', 'a través de', '[θruː]'), o('true', 'verdadero', '[truː]')],
    ],
  },
  {
    id: 'sue-zoo',
    emoji: '🦓',
    title: 'Sue / zoo',
    sub: 'la s y la z',
    tip: 'La z inglesa [z] es una s con voz: suena como una abeja, zzz, con la garganta vibrando. En español no existe, así que tendemos a decir s, y price (precio) y prize (premio) acaban sonando igual. Pon la mano en el cuello: con la z tiene que vibrar.',
    sets: [
      [o('Sue', 'Sue (nombre)', '[suː]'), o('zoo', 'zoo', '[zuː]')],
      [o('price', 'precio', '[praɪs]'), o('prize', 'premio', '[praɪz]')],
      [o('rice', 'arroz', '[raɪs]'), o('rise', 'subida; subir', '[raɪz]')],
      [o('bus', 'autobús', '[bʌs]'), o('buzz', 'zumbido', '[bʌz]')],
      [o('place', 'lugar', '[pleɪs]'), o('plays', 'obras de teatro; juega', '[pleɪz]')],
      [o('peace', 'paz', '[piːs]'), o('peas', 'guisantes', '[piːz]')],
    ],
  },
  {
    id: 'sing-sin',
    emoji: '🎤',
    title: 'sing / sin',
    sub: 'la ng y la n',
    tip: 'La ng final [ŋ] se dice con la parte de atrás de la lengua contra el paladar, como la n de «tengo», y sin añadir una g. La n [n] va con la punta de la lengua detrás de los dientes. Thing (cosa) y thin (delgado) solo se distinguen por eso.',
    sets: [
      [o('sing', 'cantar', '[sɪŋ]'), o('sin', 'pecado', '[sɪn]')],
      [o('thing', 'cosa', '[θɪŋ]'), o('thin', 'delgado', '[θɪn]')],
      [o('wing', 'ala', '[wɪŋ]'), o('win', 'ganar', '[wɪn]')],
      [o('bang', 'golpe, estallido', '[bæŋ]'), o('ban', 'prohibir', '[bæn]')],
      [o('rang', 'sonó (de ring)', '[ræŋ]'), o('ran', 'corrió (de run)', '[ræn]')],
      [o('sung', 'cantado (de sing)', '[sʌŋ]'), o('sun', 'sol', '[sʌn]')],
    ],
  },
  {
    id: 'cheap-jeep',
    emoji: '🚙',
    title: 'cheap / jeep',
    sub: 'la ch y la j',
    tip: 'La ch [tʃ] es sorda, como en chico. La j inglesa [dʒ] es la misma con voz, como la g italiana de «Giorgio» o la y de «cónyuge» dicha con fuerza. Si la dices como ch, joke (chiste) se vuelve choke (atragantarse).',
    sets: [
      [o('cheap', 'barato', '[tʃiːp]'), o('jeep', 'todoterreno', '[dʒiːp]')],
      [o('chin', 'barbilla', '[tʃɪn]'), o('gin', 'ginebra', '[dʒɪn]')],
      [o('choke', 'atragantarse', '[tʃəʊk]'), o('joke', 'chiste', '[dʒəʊk]')],
      [o('rich', 'rico', '[rɪtʃ]'), o('ridge', 'cresta, cordillera', '[rɪdʒ]')],
      [o('chain', 'cadena', '[tʃeɪn]'), o('Jane', 'Jane (nombre)', '[dʒeɪn]')],
      [o('batch', 'tanda, hornada', '[bætʃ]'), o('badge', 'chapa, insignia', '[bædʒ]')],
    ],
  },
  {
    id: 'coat-caught',
    emoji: '🧥',
    title: 'coat / caught',
    sub: 'la o doble y la o larga',
    tip: 'La o de coat [əʊ] son dos sonidos: empieza como una e neutra y acaba en u, «eu». La de caught [ɔː] es una sola o, larga y redonda. Low (bajo) y law (ley) solo se distinguen por eso.',
    sets: [
      [o('coat', 'abrigo', '[kəʊt]'), o('caught', 'cogió (de catch)', '[kɔːt]')],
      [o('boat', 'barco', '[bəʊt]'), o('bought', 'compró (de buy)', '[bɔːt]')],
      [o('low', 'bajo', '[ləʊ]'), o('law', 'ley', '[lɔː]')],
      [o('hole', 'agujero', '[həʊl]'), o('hall', 'vestíbulo; sala', '[hɔːl]')],
      [o('so', 'así que', '[səʊ]'), o('saw', 'vio (de see); sierra', '[sɔː]')],
      [o('woke', 'despertó (de wake)', '[wəʊk]'), o('walk', 'andar', '[wɔːk]')],
    ],
  },
  {
    id: 'hurt-heart',
    emoji: '💔',
    title: 'hurt / heart',
    sub: 'la er y la ar',
    tip: 'En británico, la r detrás de vocal no suena: lo que cambia es la vocal. La de hurt [ɜː] es larga y neutra, con la boca entreabierta y los labios relajados, entre la e y la o. La de heart [ɑː] es una a larga y abierta, del fondo de la boca.',
    sets: [
      [o('hurt', 'hacer daño', '[hɜːt]'), o('heart', 'corazón', '[hɑːt]')],
      [o('firm', 'empresa; firme', '[fɜːm]'), o('farm', 'granja', '[fɑːm]')],
      [o('fur', 'pelaje', '[fɜː]'), o('far', 'lejos', '[fɑː]')],
      [o('stir', 'remover', '[stɜː]'), o('star', 'estrella', '[stɑː]')],
      [o('burn', 'quemar', '[bɜːn]'), o('barn', 'granero', '[bɑːn]')],
      [o('purse', 'monedero', '[pɜːs]'), o('pass', 'pasar; aprobar', '[pɑːs]')],
    ],
  },
  {
    id: 'cap-cab',
    emoji: '🚕',
    title: 'cap / cab',
    sub: 'la consonante final, sorda o sonora',
    tip: 'En español casi ninguna palabra acaba en b, g, d o v, y tendemos a ensordecerlas: bag acaba sonando back. La pista está en la vocal, que se alarga delante de una consonante sonora: cab (taxi) tiene una a más larga que cap (gorra).',
    sets: [
      [o('cap', 'gorra', '[kæp]'), o('cab', 'taxi', '[kæb]')],
      [o('back', 'espalda; atrás', '[bæk]'), o('bag', 'bolsa', '[bæɡ]')],
      [o('write', 'escribir', '[raɪt]'), o('ride', 'montar', '[raɪd]')],
      [o('leaf', 'hoja (de árbol)', '[liːf]'), o('leave', 'irse', '[liːv]')],
      [o('safe', 'seguro', '[seɪf]'), o('save', 'ahorrar; salvar', '[seɪv]')],
      [o('white', 'blanco', '[waɪt]'), o('wide', 'ancho', '[waɪd]')],
    ],
  },
  {
    id: 'light-right',
    emoji: '💡',
    title: 'light / right',
    sub: 'la l y la r',
    tip: 'La r británica no vibra: la lengua se curva hacia atrás sin tocar nada, casi como una vocal. La l toca con la punta detrás de los dientes de arriba. Si haces vibrar la r, light (luz) y right (correcto) se te acaban pareciendo.',
    sets: [
      [o('light', 'luz', '[laɪt]'), o('right', 'correcto; derecha', '[raɪt]')],
      [o('long', 'largo', '[lɒŋ]'), o('wrong', 'equivocado', '[rɒŋ]')],
      [o('lock', 'cerradura', '[lɒk]'), o('rock', 'roca', '[rɒk]')],
      [o('glass', 'vaso; cristal', '[ɡlɑːs]'), o('grass', 'hierba', '[ɡrɑːs]')],
      [o('collect', 'recoger', '[kəˈlekt]'), o('correct', 'corregir', '[kəˈrekt]')],
      [o('fly', 'volar', '[flaɪ]'), o('fry', 'freír', '[fraɪ]')],
    ],
  },
  {
    id: 'west-vest',
    emoji: '🧭',
    title: 'west / vest',
    sub: 'la w y la v',
    tip: 'La w es una u rápida con los labios redondeados, sin tocar los dientes: [w]. La v se hace con los dientes de arriba sobre el labio de abajo, y vibra. Si las dos te salen como una b, west (oeste) y vest (camiseta interior) suenan igual.',
    sets: [
      [o('west', 'oeste', '[west]'), o('vest', 'camiseta interior', '[vest]')],
      [o('wet', 'mojado', '[wet]'), o('vet', 'veterinario', '[vet]')],
      [o('wine', 'vino', '[waɪn]'), o('vine', 'vid', '[vaɪn]')],
      [o('worse', 'peor', '[wɜːs]'), o('verse', 'verso', '[vɜːs]')],
      [o('wheel', 'rueda', '[wiːl]'), o('veal', 'ternera', '[viːl]')],
    ],
  },
  {
    id: 'hair-air',
    emoji: '💇',
    title: 'hair / air',
    sub: 'la h que suena y la que no',
    tip: 'La h inglesa es solo aire, como cuando empañas un cristal: ni muda como la nuestra ni rasposa como la j. Si te la comes, hair (pelo) se queda en air (aire), y si la exageras, suena a jota. Ojo: en hour, honest o heir no suena.',
    sets: [
      [o('hair', 'pelo', '[heə]'), o('air', 'aire', '[eə]')],
      [o('hear', 'oír', '[hɪə]'), o('ear', 'oreja', '[ɪə]')],
      [o('hate', 'odiar', '[heɪt]'), o('eight', 'ocho', '[eɪt]')],
      [o('hill', 'colina', '[hɪl]'), o('ill', 'enfermo', '[ɪl]')],
      [o('hold', 'sujetar', '[həʊld]'), o('old', 'viejo', '[əʊld]')],
      [o('harm', 'daño', '[hɑːm]'), o('arm', 'brazo', '[ɑːm]')],
    ],
  },
  {
    id: 'fan-van',
    emoji: '🚐',
    title: 'fan / van',
    sub: 'la f y la v',
    tip: 'Las dos se hacen igual, con los dientes de arriba sobre el labio de abajo; la diferencia es que la v vibra (pon la mano en la garganta y lo notarás) y la f es solo aire. Al final de palabra, la v alarga la vocal de delante: leave frente a leaf.',
    sets: [
      [o('fan', 'ventilador; aficionado', '[fæn]'), o('van', 'furgoneta', '[væn]')],
      [o('fast', 'rápido', '[fɑːst]'), o('vast', 'enorme', '[vɑːst]')],
      [o('fine', 'bien; multa', '[faɪn]'), o('vine', 'vid', '[vaɪn]')],
      [o('ferry', 'ferri', '[ˈferi]'), o('very', 'muy', '[ˈveri]')],
      [o('half', 'mitad', '[hɑːf]'), o('halve', 'partir por la mitad', '[hɑːv]')],
    ],
  },
  {
    id: 'bear-beer',
    emoji: '🍺',
    title: 'bear / beer',
    sub: 'eə frente a ɪə',
    tip: 'En británico, la r de detrás no suena y queda una vocal doble. En bear (oso) es [eə], una e abierta que se apaga; en beer (cerveza) es [ɪə], una i corta que se apaga. Pídela mal en el pub y te traerán un oso.',
    sets: [
      [o('bear', 'oso', '[beə]'), o('beer', 'cerveza', '[bɪə]')],
      [o('hair', 'pelo', '[heə]'), o('here', 'aquí', '[hɪə]')],
      [o('fair', 'justo', '[feə]'), o('fear', 'miedo', '[fɪə]')],
      [o('pair', 'par', '[peə]'), o('pier', 'muelle', '[pɪə]')],
      [o('stair', 'escalón', '[steə]'), o('steer', 'conducir, dirigir', '[stɪə]')],
    ],
  },
  {
    id: 'wont-want',
    emoji: '🙅',
    title: 'won’t / want',
    sub: 'əʊ frente a ɒ',
    tip: 'Won’t lleva el diptongo [əʊ], como en no; want, una o corta y abierta, [ɒ]. Si los confundes, I won’t go (no iré) suena a I want to go (quiero ir): justo lo contrario.',
    sets: [
      [o('won’t', 'no (en futuro)', '[wəʊnt]'), o('want', 'querer', '[wɒnt]')],
      [o('coat', 'abrigo', '[kəʊt]'), o('cot', 'cuna', '[kɒt]')],
      [o('note', 'nota', '[nəʊt]'), o('not', 'no', '[nɒt]')],
      [o('hope', 'esperanza', '[həʊp]'), o('hop', 'saltar a la pata coja', '[hɒp]')],
      [o('road', 'carretera', '[rəʊd]'), o('rod', 'vara', '[rɒd]')],
    ],
  },
  {
    id: 'thirteen-thirty',
    emoji: '🔢',
    title: 'thirteen / thirty',
    sub: 'dónde va el acento',
    tip: 'Los números en -teen llevan el acento al final y una t clara: thirTEEN. Los de -ty, al principio, y la t casi se pierde: THIRty. Es lo que hay que escuchar al oír un precio, un andén o una hora.',
    sets: [
      [o('thirteen', 'trece', '[ˌθɜːˈtiːn]'), o('thirty', 'treinta', '[ˈθɜːti]')],
      [o('fourteen', 'catorce', '[ˌfɔːˈtiːn]'), o('forty', 'cuarenta', '[ˈfɔːti]')],
      [o('fifteen', 'quince', '[ˌfɪfˈtiːn]'), o('fifty', 'cincuenta', '[ˈfɪfti]')],
      [o('sixteen', 'dieciséis', '[ˌsɪksˈtiːn]'), o('sixty', 'sesenta', '[ˈsɪksti]')],
      [o('eighteen', 'dieciocho', '[ˌeɪˈtiːn]'), o('eighty', 'ochenta', '[ˈeɪti]')],
    ],
  },
  {
    id: 'look-luck',
    emoji: '🍀',
    title: 'look / luck',
    sub: 'ʊ frente a ʌ',
    tip: 'La de look es una u corta y floja, con los labios algo redondeados: [ʊ]. La de luck es una a breve y central, con la boca relajada: [ʌ]. Ni una es nuestra u ni la otra nuestra a: están las dos a medio camino.',
    sets: [
      [o('look', 'mirar', '[lʊk]'), o('luck', 'suerte', '[lʌk]')],
      [o('book', 'libro', '[bʊk]'), o('buck', 'ciervo macho', '[bʌk]')],
      [o('took', 'cogió (de take)', '[tʊk]'), o('tuck', 'remeter', '[tʌk]')],
      [o('could', 'podía', '[kʊd]'), o('cud', 'bolo alimenticio (de un rumiante)', '[kʌd]')],
      [o('stood', 'estuvo de pie (de stand)', '[stʊd]'), o('stud', 'tachuela', '[stʌd]')],
    ],
  },
];

export const pairGroupById = (id: string) => PAIR_GROUPS.find((g) => g.id === id);
