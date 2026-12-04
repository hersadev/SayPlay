import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u3: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u3-getup', 'I get up at seven .', 'Me levanto a las siete', 'Get up es levantarse de la cama; wake up, despertarse. Con las horas, at: at seven.'),
    P('u3-workin', 'I work in an office .', 'Trabajo en una oficina', 'An delante de sonido de vocal (an office, an hour); a delante de consonante (a shop).'),
    P('u3-shestudies', 'She {studies|study|studys} English .', 'Estudia inglés (ella)', 'Con he, she e it el verbo lleva -s. Si acaba en consonante + y, la y pasa a -ies: study → studies.'),
    P('u3-whattime', 'What time is it ?', '¿Qué hora es?', 'También «What’s the time?». Para la hora de algo: «What time does it start?».'),
    P('u3-halfpast', 'It’s half past {eight|eighth|eights} .', 'Son las ocho y media', 'Half past eight: «media pasada de las ocho». Los británicos cuentan desde la hora que ha pasado, no desde la que viene.'),
    P('u3-quarterto', 'It’s quarter to ten .', 'Son las diez menos cuarto', 'Quarter to: un cuarto para. Y cuarto es quarter past: «quarter past ten».', ['It’s a quarter to ten']),
    P('u3-oclock', 'It’s three o’clock .', 'Son las tres en punto', 'O’clock solo con las horas en punto: at three o’clock. Al hablar se usa el reloj de 12 horas; las 15:00 son three o’clock.'),
    P('u3-always', 'I {always|ever|every} have tea for breakfast .', 'Siempre desayuno té', 'Los adverbios de frecuencia van delante del verbo: I always have, she never drinks. Con be van detrás: I’m always late.'),
    P('u3-never', 'He never drinks coffee .', 'Nunca bebe café (él)', 'Never ya es negativo: no lleva don’t ni doesn’t. «He doesn’t never drink» está mal.'),
    P('u3-often', 'Do you often go out ?', '¿Sales a menudo?', 'Las preguntas del present simple llevan do (does con he, she e it) y el verbo en su forma base.'),
    P('u3-sometimes', 'Sometimes I walk to work .', 'A veces voy andando al trabajo', 'Sometimes puede ir al principio de la frase. Walk to work es ir a pie; en autobús, go to work by bus.'),
    P('u3-dontlike', 'I {don’t|doesn’t|not} like Mondays .', 'No me gustan los lunes', 'Negativa con don’t + verbo. Los días de la semana van con mayúscula; en plural, para hablar en general.'),
    P('u3-doesntwork', 'She doesn’t work on Sundays .', 'No trabaja los domingos (ella)', 'Con he, she e it la negativa es doesn’t, y la -s se va: she doesn’t work, nunca «doesn’t works».'),
    P('u3-whatdoyoudo', 'What do you do ?', '¿A qué te dedicas?', 'Pregunta por el trabajo, aunque literalmente sea «¿qué haces?». Para lo que haces ahora mismo: «What are you doing?».'),
    P('u3-teacher', 'I’m a teacher .', 'Soy profesor', 'La profesión lleva a o an: «I’m teacher» es un error típico del hispanohablante.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u3-w-breakfast', '[break]fast', 'desayuno', 'n.', 'Have breakfast, desayunar. Se pronuncia [ˈbrekfəst]: break suena «brek».'),
    W('u3-w-lunch', 'lunch', 'comida (de mediodía)', 'n.', 'Have lunch, comer. Suele ser ligera: un sándwich hacia la una.'),
    W('u3-w-dinner', '[din]ner', 'cena', 'n.', 'Have dinner, cenar. En el norte de Inglaterra, dinner es la comida y la cena se llama tea.'),
    W('u3-w-shower', '[show]er', 'ducha', 'n.', 'Have a shower, ducharse. La ow suena como en how: [ˈʃaʊə].'),
    W('u3-w-homework', '[home]work', 'deberes', 'n.', 'Es incontable: some homework, nunca «homeworks». Se dice do your homework.'),
    W('u3-w-wakeup', 'wake [up]', 'despertarse', 'phr. v.', 'Wake up es abrir los ojos; get up, salir de la cama.'),
    W('u3-w-start', 'start', 'empezar', 'v.'),
    W('u3-w-finish', '[fin]ish', 'terminar', 'v.', 'Con he, she e it lleva -es: she finishes at five.'),
    W('u3-w-early', '[ear]ly', 'temprano', 'adv.', 'La ear suena como la ir de girl: [ˈɜːli].'),
    W('u3-w-late', 'late', 'tarde (con retraso)', 'adv.', 'I’m late, llego tarde. Ojo: lately no es «tarde», sino «últimamente».'),
    W('u3-w-monday', '[Mon]day', 'lunes', 'n.', 'Los días van con mayúscula. On Monday, el lunes; on Mondays, los lunes.'),
    W('u3-w-tuesday', '[Tues]day', 'martes', 'n.', 'Suena [ˈtʃuːzdeɪ], con un sonido de ch al principio.'),
    W('u3-w-wednesday', '[Wednes]day', 'miércoles', 'n.', 'La primera d no suena: [ˈwenzdeɪ]. Dos sílabas, no tres.'),
    W('u3-w-thursday', '[Thurs]day', 'jueves', 'n.', 'Con la th entre los dientes y la ur de girl: [ˈθɜːzdeɪ].'),
    W('u3-w-friday', '[Fri]day', 'viernes', 'n.'),
    W('u3-w-saturday', '[Sa]turday', 'sábado', 'n.'),
    W('u3-w-sunday', '[Sun]day', 'domingo', 'n.'),
    W('u3-w-weekend', 'week[end]', 'fin de semana', 'n.', 'En británico, at the weekend; en americano, on the weekend.'),
    W('u3-w-today', 'to[day]', 'hoy', 'adv.'),
    W('u3-w-tomorrow', 'to[mor]row', 'mañana (el día siguiente)', 'adv.', 'Tomorrow morning, mañana por la mañana.'),
  ],
  respond: {
    'u3-l1': [
      { npc: L('What time do you get up ?', '¿A qué hora te levantas?'), answer: 'u3-getup', wrong: ['u3-workin', 'u3-shestudies'] },
      { npc: L('Where do you work ?', '¿Dónde trabajas?'), answer: 'u3-workin', wrong: ['u3-getup', 'u2-son'] },
    ],
    'u3-l2': [
      { context: 'Miras el reloj: son las 8:30.', npc: 'u3-whattime', answer: 'u3-halfpast', wrong: ['u3-quarterto', 'u3-oclock'] },
      { context: 'Miras el reloj: son las 9:45.', npc: 'u3-whattime', answer: 'u3-quarterto', wrong: ['u3-halfpast', 'u3-oclock'] },
      { context: 'Miras el reloj: son las 15:00.', npc: 'u3-whattime', answer: 'u3-oclock', wrong: ['u3-halfpast', 'u3-quarterto'] },
    ],
    'u3-l3': [
      { context: 'Casi nunca sales por la noche.', npc: 'u3-often', answer: L('No , not very often .', 'No, no mucho.'), wrong: ['u3-never', 'u3-whattime'], phrase: null },
      { context: 'Unos días vas andando y otros no.', npc: L('How do you get to work ?', '¿Cómo vas al trabajo?'), answer: 'u3-sometimes', wrong: ['u3-always', 'u3-getup'] },
    ],
    'u3-l4': [
      { npc: 'u3-whatdoyoudo', answer: 'u3-teacher', wrong: ['u3-dontlike', 'u3-whattime'] },
      { context: 'Una amiga propone quedar el lunes, y los lunes te parecen el peor día.', npc: L('Let’s meet on Monday !', '¡Quedemos el lunes!'), answer: 'u3-dontlike', wrong: ['u3-teacher', 'u3-oclock'] },
    ],
  },
  turns: {
    'u3-c': [
      { npc: L('Hi , I’m Oliver . So , what do you do ?', 'Hola, soy Oliver. Y tú, ¿a qué te dedicas?') },
      { me: { answer: 'u3-teacher', wrong: ['u3-whattime', 'u3-never'], hint: 'Eres profesor.' } },
      { npc: L('Nice ! What time do you start work ?', '¡Qué bien! ¿A qué hora empiezas a trabajar?') },
      { me: { answer: L('At half past eight .', 'A las ocho y media.'), wrong: ['u3-doesntwork', 'u3-dontlike'], phrase: 'u3-halfpast', hint: 'Empiezas a las 8:30.' } },
      { npc: L('Do you often go out after work ?', '¿Sales a menudo después del trabajo?') },
      { me: { answer: L('Not often . I always go home early .', 'No mucho. Siempre me voy pronto a casa.'), wrong: ['u3-oclock', 'u3-whatdoyoudo'], phrase: 'u3-always', hint: 'Casi nunca: después del trabajo vuelves a casa.' } },
      { npc: L('Me too . And I don’t work on Fridays !', 'Yo igual. ¡Y los viernes no trabajo!') },
      { me: { answer: L('Lucky you !', '¡Qué suerte!'), wrong: ['u3-shestudies', 'u3-getup'], phrase: null, hint: 'Te da un poco de envidia.' } },
    ],
  },
};

export default text;
