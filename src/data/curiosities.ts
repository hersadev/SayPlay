/**
 * Curiosidades del Reino Unido y del mundo anglohablante: un texto corto en español y cuatro
 * palabras para practicar. Los significados no se repiten entre curiosidades, porque se usan
 * como opciones incorrectas unas de otras, y tampoco las palabras en inglés coinciden con las
 * del vocabulario de la ruta (verify lo comprueba).
 */

export interface CuriosityWord {
  en: string;
  es: string;
}

export interface Curiosity {
  id: string;
  emoji: string;
  title: string;
  titleEn: string;
  /** Una línea para la lista. */
  summary: string;
  body: string[];
  words: CuriosityWord[];
}

const words = (src: string): CuriosityWord[] =>
  src.split(',').map((w) => {
    const [en, es] = w.trim().split('|');
    return { en, es };
  });

export const CURIOSITIES: Curiosity[] = [
  {
    id: 'c1',
    emoji: '🧍',
    title: 'La cola es sagrada',
    titleEn: 'the queue',
    summary: 'Por qué colarse es casi lo peor que puedes hacer en el Reino Unido.',
    body: [
      'En el Reino Unido se hace cola para todo: en la parada del autobús, en la barra, en el cajero y hasta para subir a un tren medio vacío. La cola se forma sola, en fila y sin empujones, y cada cual sabe quién va delante.',
      'Colarse (jump the queue) está muy mal visto, pero casi nadie protesta en voz alta: la desaprobación llega con un chasquido de lengua, el famoso tut, o con una mirada larga. Si no sabes dónde acaba, pregunta: «Is this the queue?».',
      'Queue se pronuncia igual que la letra Q, [kjuː]: las cuatro últimas letras no suenan. En Estados Unidos no se dice queue, sino line.',
    ],
    words: words('queue|cola (de gente), jump the queue|colarse, turn|turno, tut|chasquear la lengua (de fastidio)'),
  },
  {
    id: 'c2',
    emoji: '☕',
    title: 'Para todo, una taza de té',
    titleEn: 'a cuppa',
    summary: 'El té con leche como remedio para cualquier situación.',
    body: [
      'Se calcula que en el Reino Unido se toman unos cien millones de tazas de té al día, casi siempre de bolsita y con leche. El más típico es el builder’s tea, «té de albañil»: fuerte, con bastante leche y a menudo con azúcar.',
      'Ante una mala noticia, una visita o un día de lluvia, la reacción es la misma: «I’ll put the kettle on», pongo agua a hervir. Todas las casas y oficinas tienen un hervidor eléctrico, y en el descanso de los grandes partidos tantos se encienden a la vez que la red eléctrica tiene que prepararse.',
      'Y hay un debate que no se cierra: ¿la leche va antes o después del té? Quien lo prepara con bolsita en la taza casi siempre la echa después.',
    ],
    words: words('kettle|hervidor (de agua), cuppa|taza de té (informal), teabag|bolsita de té, builder’s tea|té fuerte con leche'),
  },
  {
    id: 'c3',
    emoji: '🙇',
    title: 'Sorry, la palabra comodín',
    titleEn: 'sorry',
    summary: 'Los británicos piden perdón incluso cuando la culpa es del otro.',
    body: [
      'Sorry no es solo «lo siento». Sirve para pedir paso (sorry, can I just…), para que te repitan algo (Sorry?, con tono de pregunta), para llamar la atención de un desconocido y para suavizar una crítica: «Sorry, but I think you’re in my seat».',
      'Es tan automático que muchos británicos dicen sorry cuando alguien choca con ellos, aunque el despiste sea del otro. No es una disculpa de verdad: es una forma de rebajar la tensión y de que nadie quede mal.',
      'Por eso, para pedir perdón en serio hace falta algo más: «I’m really sorry» o «I do apologise», que suena formal.',
    ],
    words: words('apologise|pedir perdón, bump into|chocar con (alguien), polite|educado, awkward|incómodo (una situación)'),
  },
  {
    id: 'c4',
    emoji: '🍺',
    title: 'En el pub, se paga por rondas',
    titleEn: 'my round',
    summary: 'Cómo se pide, quién paga y por qué no hay propina en la barra.',
    body: [
      'En un pub tradicional no hay servicio de mesa: se pide y se paga en la barra, bebida a bebida. Si vas en grupo, cada uno paga una ronda para todos por turnos: «It’s my round», esta la pago yo. Irse antes de pagar la tuya es de lo peor que se puede hacer.',
      'La cerveza se sirve en pintas imperiales, de 568 mililitros, o en medias pintas: «A pint of bitter, please» o «Just a half». En la barra no se deja propina; si el camarero te ha caído bien, puedes decirle «and one for yourself», y te cobra una bebida más para él.',
      'Antes de cerrar suena una campana y alguien grita «Last orders!»: es la última ocasión de pedir.',
    ],
    words: words('round|ronda (de bebidas), pint|pinta (568 ml), half|media pinta, last orders|últimos pedidos antes de cerrar'),
  },
];

export const curiosityById = (id: string) => CURIOSITIES.find((c) => c.id === id);

/** Color de las curiosidades (como si fueran una línea más). */
export const CURIOSITY_COLOR = '#e4002b';
