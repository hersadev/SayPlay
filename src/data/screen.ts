/**
 * En pantalla: frases célebres del cine y la televisión británicos. Cada ficha cita una frase
 * corta (nunca una escena entera: es una cita con fines docentes, con su obra y su año), cuenta
 * en español quién la dice y por qué se dice así, y trae cuatro palabras para practicar.
 *
 * Como en las curiosidades, los significados y las palabras no se repiten entre fichas (se usan
 * como opciones incorrectas unas de otras) ni coinciden con el vocabulario de la ruta ni con el
 * de las curiosidades (verify lo comprueba). Se desbloquean al terminar la lección en la que se
 * ve su gramática, y van en ese orden.
 */
import { P } from './line';
import type { Phrase } from '../types';
import type { CuriosityWord } from './curiosities';

export interface ScreenQuote {
  id: string;
  emoji: string;
  /** Título original de la obra. */
  work: string;
  medium: 'película' | 'serie';
  /** Año de estreno de la película o de la serie. */
  year: number;
  /** Lección que hay que completar para desbloquearla. */
  unlockAfter: string;
  /** La cita, en la notación de las frases, con su traducción (puede llevar un hueco). */
  quote: Phrase;
  /** Quién la dice y en qué momento, en una frase. */
  who: string;
  /** Por qué se dice así: la gramática, el registro y la cultura que hay detrás. */
  body: string[];
  words: CuriosityWord[];
}

/** Más larga ya no sería una cita breve. */
export const QUOTE_MAX_WORDS = 20;

const words = (src: string): CuriosityWord[] =>
  src.split(',').map((w) => {
    const [en, es] = w.trim().split('|');
    return { en, es };
  });

const Q = (id: string, src: string, es: string) => P(`${id}-q`, src, es);

export const SCREEN: ScreenQuote[] = [
  {
    id: 'p1',
    emoji: '🍸',
    work: 'Dr. No',
    medium: 'película',
    year: 1962,
    unlockAfter: 'u1-l3',
    quote: Q('p1', 'Bond . James Bond .', 'Bond. James Bond.'),
    who: 'Así se presenta el agente 007 en su primera película, sentado a una mesa de juego de un casino de Londres.',
    body: [
      'Primero el apellido y luego el nombre completo: es la forma seca y segura de presentarse de alguien que sabe que lo van a recordar. En una presentación normal se dice «I’m James» o «My name is James Bond».',
      'En inglés no hay dos apellidos: se lleva uno, el surname o last name, que suele ser el del padre. El nombre de pila es el first name, y en un formulario te pedirán los dos por separado.',
      'Fíjate en el punto entre «Bond» y «James»: al decirlo hay una pausa corta, como si el apellido bastara.',
    ],
    words: words('surname|apellido, first name|nombre de pila, introduce yourself|presentarse, spy|espía'),
  },
  {
    id: 'p2',
    emoji: '🪄',
    work: 'Harry Potter and the Philosopher’s Stone',
    medium: 'película',
    year: 2001,
    unlockAfter: 'u1-l4',
    quote: Q('p2', '{You’re|Your|You} a wizard , Harry .', 'Eres un mago, Harry.'),
    who: 'Hagrid, el guardabosques de Hogwarts, le da la noticia a Harry el día que cumple once años.',
    body: [
      'You’re es la contracción de you are. No hay que confundirla con your («tu»), que suena casi igual: you’re a wizard, «eres un mago»; your wand, «tu varita».',
      'Hagrid habla con acento del oeste de Inglaterra y se come sonidos: en el libro, la frase está escrita «Yer a wizard, Harry». Yer es como suena you’re (y también your) en muchos acentos británicos.',
      'Los libros se publicaron en Estados Unidos con otro título, Sorcerer’s Stone: el editor creyó que philosopher sonaría demasiado serio.',
    ],
    words: words('wizard|mago, witch|bruja, spell|hechizo, owl|búho'),
  },
  {
    id: 'p3',
    emoji: '⛪',
    work: 'Monty Python’s Flying Circus',
    medium: 'serie',
    year: 1969,
    unlockAfter: 'u3-l1',
    quote: Q('p3', 'Nobody {expects|expect|expecting} the Spanish Inquisition !', '¡Nadie espera a la Inquisición española!'),
    who: 'En un sketch, alguien comenta que no esperaba algo así… y entran tres cardenales vestidos de rojo gritando la frase.',
    body: [
      'Nobody («nadie») va con el verbo en tercera persona del singular, como he o she: nobody expects, con -s. Y en inglés no hay doble negación: nobody expects, nunca «nobody doesn’t expect».',
      'El español tiene un solo «esperar» para tres verbos ingleses: expect (contar con que algo pase), wait for (esperar a alguien o algo, con el tiempo pasando) y hope (desear que pase). «I hope you come» no es lo mismo que «I expect you to come».',
      'El sketch se repite durante toda la serie: los cardenales aparecen cuando nadie los llama, y la frase se usa hoy para cualquier sorpresa absurda.',
    ],
    words: words('expect|esperar (contar con algo), wait for|esperar (a alguien), hope|esperar (desear), nobody|nadie'),
  },
  {
    id: 'p4',
    emoji: '🚐',
    work: 'Only Fools and Horses',
    medium: 'serie',
    year: 1981,
    unlockAfter: 'u4-l1',
    quote: Q('p4', 'Lovely jubbly !', '¡Estupendo!'),
    who: 'Del Boy, un vendedor ambulante de Peckham, en el sur de Londres, lo dice cada vez que huele un buen negocio.',
    body: [
      'Lovely es de las palabras más británicas que hay: no es solo «precioso». Un camarero te dice «Lovely!» cuando le pagas, y tú contestas «Lovely, thanks» cuando te traen el café. Equivale a «estupendo» o «perfecto».',
      'Jubbly no significa nada: viene de Jubbly, un refresco de naranja de los años cincuenta. La serie recuperó el eslogan, y hoy cualquiera lo dice medio en broma cuando algo sale bien.',
      'Del Boy habla como un cockney del mercado: llama mate a todo el mundo y cuenta el dinero en quid, que es como se dice «libra» en la calle (ten quid, no ten quids).',
    ],
    words: words('lovely|estupendo (muy británico), bargain|ganga, mate|colega, quid|libra (informal)'),
  },
  {
    id: 'p5',
    emoji: '🏨',
    work: 'Fawlty Towers',
    medium: 'serie',
    year: 1975,
    unlockAfter: 'u5-l2',
    quote: Q('p5', '{Don’t|Not|No} mention the war !', '¡No mencionéis la guerra!'),
    who: 'Basil Fawlty, el dueño de un hotel de Torquay, pide a todos que no saquen el tema delante de unos huéspedes alemanes… y es él quien no deja de hacerlo.',
    body: [
      'El imperativo negativo se forma siempre con don’t delante del verbo: don’t mention, don’t touch, don’t go. Decir «Not mention» o «No mention» es uno de los errores más típicos del hispanohablante.',
      'Fawlty Towers solo tiene doce episodios y sigue siendo de las comedias británicas más votadas. En el hotel trabaja Manuel, un camarero de Barcelona que no entiende nada y responde a todo con un «¿Qué?».',
      'La frase se usa hoy para cualquier tema delicado que todos intentan evitar, justo antes de que alguien lo saque.',
    ],
    words: words('bring up|sacar (un tema), war|guerra, guest|huésped, rude|maleducado'),
  },
  {
    id: 'p6',
    emoji: '📚',
    work: 'Notting Hill',
    medium: 'película',
    year: 1999,
    unlockAfter: 'u5-l3',
    quote: Q('p6', 'I’m also just a girl , standing in_front_of a boy , asking him to love {her|she|his} .', 'También soy solo una chica, delante de un chico, pidiéndole que la quiera.'),
    who: 'Anna Scott, una estrella de Hollywood, se lo dice a William, que tiene una pequeña librería de viajes en Notting Hill.',
    body: [
      'In front of es «delante de», no «enfrente de»: un falso amigo muy traicionero. «Enfrente», al otro lado de la calle, es opposite: the bank is opposite the station.',
      'Después de un verbo, el pronombre cambia de forma: love her, not love she. Lo mismo con him, me, us y them.',
      'Notting Hill es un barrio del oeste de Londres famoso por sus casas de colores, el mercado de Portobello Road y su carnaval caribeño de agosto.',
    ],
    words: words('bookseller|librero, film star|estrella de cine, ordinary|normal y corriente, fall in love|enamorarse'),
  },
  {
    id: 'p7',
    emoji: '💥',
    work: 'The Italian Job',
    medium: 'película',
    year: 1969,
    unlockAfter: 'u6-l1',
    quote: Q('p7', 'You {were|was|are} only supposed to blow the bloody doors off !', '¡Solo teníais que volar las malditas puertas!'),
    who: 'Charlie Croker, un ladrón londinense, prueba los explosivos para un gran golpe en Turín: su compañero hace saltar por los aires la furgoneta entera.',
    body: [
      'Con you, el pasado de be es siempre were, también en singular: you were, nunca «you was» (aunque se oiga en algunos barrios de Londres).',
      'Be supposed to es «tener que, según lo previsto»: lo que debía pasar y no pasó. «You were supposed to call me» es «tenías que haberme llamado».',
      'Bloody es el intensificador británico de toda la vida: suena malsonante, pero poco. Blow off es arrancar algo de una explosión, y blow up, volar algo entero, que es lo que pasó.',
    ],
    words: words('be supposed to|tener que (según lo previsto), bloody|maldito (intensificador), blow up|volar (hacer explotar), heist|golpe (robo)'),
  },
  {
    id: 'p8',
    emoji: '🏴',
    work: 'Gavin & Stacey',
    medium: 'serie',
    year: 2007,
    unlockAfter: 'u7-l1',
    quote: Q('p8', 'What’s {occurring|occur|occurs} ?', '¿Qué se cuece?'),
    who: 'Nessa, de Barry, un pueblo de la costa de Gales, saluda así a todo el que entra por la puerta.',
    body: [
      'Es el present continuous de occur («ocurrir»): what is occurring, lo que está pasando ahora mismo. Al añadir -ing se dobla la r porque la sílaba fuerte es la última: oc-CUR, occurring.',
      'En Gales es un saludo de toda la vida, como «What’s up?» o «What’s going on?». Gracias a la serie, hoy lo dicen en todo el Reino Unido.',
      'Gales tiene su propio idioma, el galés (Welsh), que es oficial junto al inglés: las señales de tráfico van en los dos.',
    ],
    words: words('occur|ocurrir, what’s up|¿qué hay? (saludo), Wales|Gales, cwtch|achuchón (en Gales)'),
  },
  {
    id: 'p9',
    emoji: '🛡️',
    work: 'Monty Python and the Holy Grail',
    medium: 'película',
    year: 1975,
    unlockAfter: 'u9-l1',
    quote: Q('p9', '{It’s|Its|It} just a flesh wound .', 'Solo es una herida superficial.'),
    who: 'El Caballero Negro pierde un brazo en un combate contra el rey Arturo y le quita importancia. Después pierde el otro, y tampoco es para tanto.',
    body: [
      'It’s (it is) lleva apóstrofo; its, sin él, es «su»: its colour, «su color». Hasta los nativos los confunden por escrito.',
      'Es el understatement británico llevado al absurdo: quitarle importancia a algo grave. Un británico con la pierna rota dirá «It’s a bit sore», «me molesta un poco».',
      'Antes, el caballero dice «’Tis but a scratch», «no es más que un arañazo», en un inglés antiguo de broma: ’tis es it is.',
    ],
    words: words('flesh wound|herida superficial, scratch|arañazo, bleed|sangrar, armour|armadura'),
  },
  {
    id: 'p10',
    emoji: '🟦',
    work: 'Doctor Who',
    medium: 'serie',
    year: 1963,
    unlockAfter: 'u10-l2',
    quote: Q('p10', 'It’s {bigger|more_big|biggest} on the inside !', '¡Es más grande por dentro!'),
    who: 'Lo exclama quien entra por primera vez en la TARDIS, la nave del Doctor, que por fuera parece una vieja cabina azul de policía.',
    body: [
      'Big es corto, así que el comparativo se forma con -er y doblando la g: bigger, nunca «more big». Lo mismo con hot (hotter) y thin (thinner).',
      'Doctor Who es la serie de ciencia ficción más larga de la historia, con un parón entre 1989 y 2005. Cuando el actor protagonista se va, el Doctor se «regenera» y cambia de cara.',
      'Las cabinas de policía azules estaban por todas las calles británicas antes de que hubiera teléfonos móviles. Hoy casi no queda ninguna, pero todo el mundo las reconoce por la serie.',
    ],
    words: words('police box|cabina de policía, time travel|viajar en el tiempo, alien|extraterrestre, spaceship|nave espacial'),
  },
  {
    id: 'p11',
    emoji: '🫖',
    work: 'Downton Abbey',
    medium: 'serie',
    year: 2010,
    unlockAfter: 'u11-l4',
    quote: Q('p11', 'What {is|are|does} a weekend ?', '¿Qué es un fin de semana?'),
    who: 'Violet Crawley, la condesa viuda, cuando un pariente lejano que trabaja de abogado habla de su fin de semana libre.',
    body: [
      'La pregunta tiene gracia porque una aristócrata de 1912 nunca ha trabajado: para ella todos los días son iguales, y la idea de descansar dos días a la semana le resulta exótica.',
      'Ojo con la preposición: en británico se dice at the weekend, y en americano, on the weekend.',
      'La serie retrata una casa de campo con dos mundos: los señores arriba (upstairs) y el servicio abajo (downstairs), con el mayordomo al frente.',
    ],
    words: words('at the weekend|el fin de semana (británico), butler|mayordomo, countess|condesa, upstairs|arriba (en la casa)'),
  },
  {
    id: 'p12',
    emoji: '🔍',
    work: 'Sherlock',
    medium: 'serie',
    year: 2010,
    unlockAfter: 'u13-l3',
    quote: Q('p12', 'I’m not a psychopath , Anderson , I’m a high-functioning sociopath . {Do|Make|Does} your research .', 'No soy un psicópata, Anderson, soy un sociópata altamente funcional. Infórmate.'),
    who: 'Sherlock Holmes, en el Londres de hoy, contesta así a un forense de la policía que lo llama psicópata.',
    body: [
      'Research es investigar estudiando un tema: leer, buscar datos. La policía, en cambio, investigate un crimen. Y se dice do research, no «make research».',
      'Research es incontable: no lleva plural ni a. «A research» está mal; se dice «a piece of research» o «a study».',
      'Esta versión moderna de Sherlock Holmes vive, como en las novelas de Arthur Conan Doyle, en el 221B de Baker Street, una calle que existe de verdad.',
    ],
    words: words('sleuth|detective (informal), hunch|corazonada, whodunnit|novela de misterio, solve|resolver (un caso)'),
  },
  {
    id: 'p13',
    emoji: '☔',
    work: 'Four Weddings and a Funeral',
    medium: 'película',
    year: 1994,
    unlockAfter: 'u14-l3',
    quote: Q('p13', 'Is it still raining ? I {hadn’t|hasn’t|don’t} noticed .', '¿Sigue lloviendo? No me había dado cuenta.'),
    who: 'Carrie se lo dice a Charles al final de la película, los dos empapados bajo un aguacero de Londres.',
    body: [
      'Hadn’t noticed es past perfect: algo que no había pasado antes de otro momento del pasado. Tan ocupada estaba que no se había fijado en la lluvia.',
      'Notice es «darse cuenta, fijarse», no «noticia» (que es news). Y still, delante del verbo, es «todavía»: is it still raining?, ¿sigue lloviendo?',
      'Que el amor se declare bajo la lluvia ya es un cliché, pero en una película británica era casi obligatorio.',
    ],
    words: words('drenched|calado hasta los huesos, downpour|aguacero, puddle|charco, brolly|paraguas (informal)'),
  },
  {
    id: 'p14',
    emoji: '🐻',
    work: 'Paddington 2',
    medium: 'película',
    year: 2017,
    unlockAfter: 'u15-l1',
    quote: Q('p14', 'If we’re kind and polite , the world {will|would|is} be right .', 'Si somos amables y educados, el mundo irá bien.'),
    who: 'Paddington, un oso de Perú que vive en Londres, repite el consejo de su tía Lucy cuando las cosas se tuercen.',
    body: [
      'Es un primer condicional: if con presente (we’re kind) y will en la otra parte (the world will be right). Nunca will detrás de if: «If we will be kind» está mal.',
      'Kind es «amable», pero también «tipo»: what kind of music? Polite es «educado» en el trato, no en los estudios (eso es well-educated).',
      'Paddington come sándwiches de mermelada de naranja (marmalade) y siempre lleva uno de reserva bajo el sombrero.',
    ],
    words: words('kind|amable, manners|modales, marmalade|mermelada de naranja, bear|oso'),
  },
  {
    id: 'p15',
    emoji: '🏷️',
    work: 'Paddington',
    medium: 'película',
    year: 2014,
    unlockAfter: 'u16-l1',
    quote: Q('p15', 'Please look {after|for|at} this bear . Thank you .', 'Por favor, cuiden de este oso. Gracias.'),
    who: 'Es lo que dice la etiqueta que lleva colgada el oso cuando llega solo a la estación de Paddington.',
    body: [
      'Look after es «cuidar de»; look for, «buscar», y look at, «mirar». La partícula cambia el significado por completo: es un phrasal verb.',
      'Michael Bond, el autor de los libros, se inspiró en los niños evacuados de Londres en la Segunda Guerra Mundial, que viajaban en tren con una etiqueta con su nombre.',
      'Paddington es también una estación de verdad, la de los trenes hacia el oeste, y tiene una estatua del oso en el andén.',
    ],
    words: words('look after|cuidar de, look for|buscar, label|etiqueta, evacuee|evacuado (en una guerra)'),
  },
  {
    id: 'p16',
    emoji: '✈️',
    work: 'Love Actually',
    medium: 'película',
    year: 2003,
    unlockAfter: 'u19-v3',
    quote: Q('p16', 'Love {actually|currently|nowadays} is all around .', 'En realidad, el amor está por todas partes.'),
    who: 'Al principio de la película, el primer ministro, con imágenes de las llegadas del aeropuerto de Heathrow, cuenta por qué no hay que perder la fe en la gente.',
    body: [
      'Actually es «en realidad», nunca «actualmente»: el título no habla del amor de hoy, sino de que el amor está, de verdad, en todas partes. «Actualmente» es currently o nowadays.',
      'Va justo delante del verbo, donde suele ir en inglés: love actually is all around, I actually like it.',
      'All around es «por todas partes». La película juega con Love Is All Around, un éxito de los sesenta que un viejo rockero convierte en villancico.',
    ],
    words: words('currently|actualmente, arrivals|llegadas (aeropuerto), hug|abrazo, heartwarming|enternecedor'),
  },
];

export const screenById = (id: string) => SCREEN.find((q) => q.id === id);

/** Color de En pantalla (como si fuera una línea más). */
export const SCREEN_COLOR = '#7d3c98';
