import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u13: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u13-howlong', 'How long have you lived here ?', '¿Cuánto tiempo llevas viviendo aquí?', 'How long…? + present perfect pregunta por algo que empezó antes y sigue. Nunca «How long do you live here?».'),
    P('u13-since', 'I’ve lived here {since|for|from} March .', 'Vivo aquí desde marzo', 'Since + el momento en que empezó: since March, since Monday. En español va en presente; en inglés, en present perfect.'),
    P('u13-for', 'We’ve known each other {for|since|during} ten years .', 'Nos conocemos desde hace diez años', 'For + lo que dura: for ten years, for a week. En español, «desde hace» o «hace… que».'),
    P('u13-ages', 'I haven’t seen you for ages !', '¡Hace siglos que no te veo!', 'For ages, desde hace siglos: muy informal. Lo primero que se dice al encontrarse con alguien.'),
    P('u13-waiting', 'I’ve been waiting for twenty minutes .', 'Llevo veinte minutos esperando', 'Have been + -ing: algo que empezó antes y sigue ahora. Es nuestro «llevar + gerundio».'),
    P('u13-learning', 'How long have you been learning English ?', '¿Cuánto tiempo llevas estudiando inglés?', 'Con verbos de actividad (learn, work, wait), el continuous subraya cuánto dura.'),
    P('u13-raining', 'It’s been {raining|rain|rained} all day .', 'Lleva lloviendo todo el día', 'It’s been es aquí it has been, no it is. All day, todo el día, sin the.'),
    P('u13-tired', 'You look tired . What have you been doing ?', 'Pareces cansado. ¿Qué has estado haciendo?', 'Con el continuous se pregunta por la actividad que explica lo que se ve ahora.'),
    P('u13-workhere', 'I’ve been working here for six months .', 'Llevo seis meses trabajando aquí', 'Llevar + tiempo + gerundio se dice con have been + -ing y for.'),
    P('u13-sincechild', 'I’ve played the piano since I was a child .', 'Toco el piano desde niño', 'Since también va con una frase en pasado: since I was a child, since I moved here.'),
    P('u13-firsttime', 'It’s the first time I’ve done this .', 'Es la primera vez que hago esto', 'Detrás de it’s the first time va el present perfect, no el presente como en español.'),
    P('u13-stillbank', 'Are you still working at the bank ?', '¿Sigues trabajando en el banco?', 'Still, todavía, seguir: va detrás de be y delante del verbo principal.'),
    P('u13-upto', 'What have you been up to ?', '¿Qué has hecho últimamente?', 'Be up to, estar haciendo: la pregunta informal para ponerse al día. Se contesta «Not much!» o con una novedad.'),
    P('u13-notmuch', 'Not much , really .', 'Poca cosa, la verdad', 'La respuesta típica, y modesta. Really al final suaviza: «la verdad».'),
    P('u13-busylately', 'I’ve been really busy lately .', 'Últimamente he estado muy liado', 'Lately y recently, últimamente: van con el present perfect.'),
    P('u13-touch', 'Let’s keep in touch !', '¡No perdamos el contacto!', 'Keep in touch, seguir en contacto. Para despedirte de alguien a quien no ves a menudo.'),
    P('u13-takenup', 'I’ve {taken|took|take} up running .', 'Me he aficionado a correr', 'Take up, empezar una afición. Detrás, el verbo en -ing: take up running. Take – took – taken.'),
    P('u13-howoften', 'How often do you train ?', '¿Cada cuánto entrenas?', 'How often…?, ¿con qué frecuencia? Se contesta con once a week, twice a month, every day…'),
    P('u13-joined', 'I’ve joined a book club .', 'Me he apuntado a un club de lectura', 'Join, apuntarse a un club o un grupo. Sin preposición: join a club, nunca «join to a club».'),
    P('u13-painting', 'I’ve been painting all morning .', 'Llevo toda la mañana pintando', 'All morning, toda la mañana, sin the. El continuous subraya el tiempo que llevas con ello.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u13-w-decade', '[de]cade', 'década', 'n.', 'Diez años. Ojo, la tónica va al principio: [ˈdekeɪd].'),
    W('u13-w-nowadays', '[now]adays', 'hoy en día', 'adv.', 'Para comparar con el pasado: nowadays everyone has a phone.'),
    W('u13-w-recently', '[re]cently', 'recientemente, hace poco', 'adv.', 'Con el present perfect (I’ve recently moved) o con el past simple (I moved recently).'),
    W('u13-w-lately', '[late]ly', 'últimamente', 'adv.', 'Va con el present perfect: I’ve been busy lately. No es «tarde», que es late.'),
    W('u13-w-still', 'still', 'todavía, aún', 'adv.', 'Algo que sigue: I’m still here, sigo aquí. Delante del verbo principal y detrás de be.'),
    W('u13-w-yet', 'yet', 'ya (en preguntas); todavía (con not)', 'adv.', 'Siempre al final: Have you finished yet? I haven’t finished yet.'),
    W('u13-w-already', 'al[rea]dy', 'ya', 'adv.', 'En afirmativa y antes de lo esperado: I’ve already finished!'),
    W('u13-w-ever', 'ever', 'alguna vez', 'adv.', 'Tónica en la e: [ˈevə]. En preguntas sobre experiencias: Have you ever…? En afirmativa, con superlativos: the best I’ve ever seen.'),
    W('u13-w-once', 'once', 'una vez', 'adv.', 'Suena [wʌns], como one con una s. Once a week, una vez por semana.'),
    W('u13-w-twice', 'twice', 'dos veces', 'adv.', 'A partir de tres, times: three times, four times.'),
    W('u13-w-hobby', '[hob]by', 'afición, hobby', 'n.', 'En plural, hobbies. What are your hobbies?, ¿qué te gusta hacer?'),
    W('u13-w-choir', 'choir', 'coro', 'n.', 'Se escribe raro y suena [ˈkwaɪə]: la ch es una k. Sing in a choir, cantar en un coro.'),
    W('u13-w-painting', '[paint]ing', 'pintura (afición); cuadro', 'n.', 'Painting es pintar como afición y también un cuadro. La pintura de las paredes es paint.'),
    W('u13-w-gardening', '[gar]dening', 'jardinería', 'n.', 'Una pasión británica: los programas de jardinería tienen millones de espectadores.'),
    W('u13-w-cycling', '[cyc]ling', 'ciclismo; ir en bici', 'n.', 'Go cycling, salir en bici. La y suena [aɪ].'),
    W('u13-w-running', '[run]ning', 'correr (como deporte)', 'n.', 'Go running, salir a correr. Se dobla la n: run, running.'),
    W('u13-w-chess', 'chess', 'ajedrez', 'n.', 'Play chess, jugar al ajedrez, sin the.'),
    W('u13-w-knitting', '[knit]ting', 'punto, calceta', 'n.', 'La k no suena: [ˈnɪtɪŋ]. Knit, hacer punto.'),
    W('u13-w-photography', 'pho[to]graphy', 'fotografía', 'n.', 'La tónica cambia: PHOtograph, phoTOgraphy, photoGRAPHic.'),
    W('u13-w-volunteer', 'volun[teer]', 'voluntario, voluntaria', 'n.', 'También es el verbo: volunteer at a charity shop, hacer voluntariado en una tienda solidaria.'),
  ],
  respond: {
    'u13-l1': [
      { context: 'Conoces a una vecina nueva y quieres saber cuánto lleva en el barrio.', npc: L('Hi ! I live at number twelve .', '¡Hola! Vivo en el número doce.'), answer: 'u13-howlong', wrong: ['u13-ages', 'u13-for'] },
      { context: 'Te mudaste en marzo.', npc: 'u13-howlong', answer: 'u13-since', wrong: ['u13-for', 'u13-ages'] },
      { context: 'Os conocisteis hace diez años.', npc: L('How do you know Tom ?', '¿De qué conoces a Tom?'), answer: 'u13-for', wrong: ['u13-since', 'u13-howlong'] },
    ],
    'u13-l2': [
      { context: 'Tu amigo llega tarde y tú llevas veinte minutos en la puerta del cine.', npc: L('Sorry ! Have you been here long ?', '¡Perdona! ¿Llevas mucho rato aquí?'), answer: 'u13-waiting', wrong: ['u13-raining', 'u13-learning'] },
      { context: 'Una profesora quiere saber desde cuándo estudias inglés.', npc: L('Your English is very good !', '¡Hablas muy bien inglés!'), answer: L('Thanks ! I’ve been learning it for two years .', '¡Gracias! Llevo dos años estudiándolo.'), phrase: 'u13-learning', wrong: ['u13-tired', 'u13-waiting'] },
      { context: 'Hoy no ha parado de llover y tu amigo quiere salir.', npc: L('Shall we go for a walk ?', '¿Vamos a dar un paseo?'), answer: 'u13-raining', wrong: ['u13-waiting', 'u13-learning'] },
      { context: 'Tu compañero de piso tiene una cara de cansancio terrible.', npc: L('Hi …', 'Hola…'), answer: 'u13-tired', wrong: ['u13-raining', 'u13-learning'] },
    ],
    'u13-l3': [
      { context: 'Un cliente te pregunta si eres nuevo. Empezaste hace seis meses.', npc: L('Are you new here ?', '¿Eres nuevo aquí?'), answer: 'u13-workhere', wrong: ['u13-firsttime', 'u13-stillbank'] },
      { context: 'Tocas el piano desde que eras pequeño.', npc: L('You play the piano really well !', '¡Tocas muy bien el piano!'), answer: 'u13-sincechild', wrong: ['u13-workhere', 'u13-stillbank'] },
      { context: 'Estás haciendo surf por primera vez.', npc: L('You look nervous !', '¡Se te ve nervioso!'), answer: 'u13-firsttime', wrong: ['u13-sincechild', 'u13-workhere'] },
      { context: 'Hace un año tu amiga trabajaba en un banco. ¿Seguirá allí?', npc: L('Work is going well , thanks .', 'El trabajo va bien, gracias.'), answer: 'u13-stillbank', wrong: ['u13-firsttime', 'u13-sincechild'] },
    ],
    'u13-l4': [
      { context: 'Hace meses que no ves a tu amiga y quieres saber qué tal le va.', npc: L('Hi ! It’s been a long time !', '¡Hola! ¡Cuánto tiempo!'), answer: 'u13-upto', wrong: ['u13-notmuch', 'u13-touch'] },
      { context: 'No has hecho gran cosa estos meses.', npc: 'u13-upto', answer: 'u13-notmuch', wrong: ['u13-ages', 'u13-touch'] },
      { context: 'Un amigo se queja de que no le escribes. Has tenido mucho lío.', npc: L('You never answer my messages !', '¡Nunca contestas a mis mensajes!'), answer: 'u13-busylately', wrong: ['u13-notmuch', 'u13-upto'] },
      { context: 'Te despides de un compañero que se va a vivir a otra ciudad.', npc: L('Well , goodbye , then !', 'Bueno, pues adiós.'), answer: 'u13-touch', wrong: ['u13-busylately', 'u13-notmuch'] },
    ],
    'u13-l5': [
      { context: 'Ahora sales a correr todas las semanas.', npc: L('You look really fit !', '¡Se te ve en forma!'), answer: 'u13-takenup', wrong: ['u13-joined', 'u13-painting'] },
      { context: 'Tu amiga juega al fútbol y quieres saber cada cuánto entrena.', npc: L('I play football with a local team .', 'Juego al fútbol en un equipo del barrio.'), answer: 'u13-howoften', wrong: ['u13-joined', 'u13-takenup'] },
      { context: 'Desde este mes vas a un club de lectura.', npc: L('What do you do on Thursday evenings ?', '¿Qué haces los jueves por la tarde?'), answer: 'u13-joined', wrong: ['u13-howoften', 'u13-painting'] },
      { context: 'Tienes las manos manchadas de pintura: llevas desde las nueve con un cuadro.', npc: L('Why are your hands blue ?', '¿Por qué tienes las manos azules?'), answer: 'u13-painting', wrong: ['u13-takenup', 'u13-howoften'] },
    ],
  },
  turns: {
    'u13-c': [
      { npc: L('No way ! Is that you ? I haven’t seen you for ages !', '¡No puede ser! ¿Eres tú? ¡Hace siglos que no te veo!') },
      { me: { answer: L('Jamie ! What have you been up to ?', '¡Jamie! ¿Qué has hecho últimamente?'), wrong: ['u13-notmuch', 'u13-since'], phrase: 'u13-upto', hint: 'Pregúntale qué ha hecho últimamente.' } },
      { npc: L('Not much . I’ve been working in Canary Wharf . And you ?', 'Poca cosa. He estado trabajando en Canary Wharf. ¿Y tú?') },
      { me: { answer: 'u13-busylately', wrong: ['u13-touch', 'u13-ages'], hint: 'Has estado muy liado.' } },
      { npc: L('Are you still living in Camden ?', '¿Sigues viviendo en Camden?') },
      { me: { answer: L('No , I’ve lived in Greenwich since March .', 'No, vivo en Greenwich desde marzo.'), wrong: ['u13-firsttime', 'u13-tired'], phrase: 'u13-since', hint: 'Vives en Greenwich desde marzo.' } },
      { npc: L('Great ! Well , I have to go . It was lovely to see you !', '¡Genial! Bueno, me tengo que ir. ¡Me ha encantado verte!') },
      { me: { answer: 'u13-touch', wrong: ['u13-howlong', 'u13-notmuch'], hint: 'Despídete: seguid en contacto.' } },
    ],
  },
};

export default text;
