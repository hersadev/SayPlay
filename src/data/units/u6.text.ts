import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u6: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u6-howwas', 'How was your weekend ?', '¿Qué tal el fin de semana?', 'La pregunta de todos los lunes en la oficina. Was es el pasado de is; con plurales, were: How were your holidays?'),
    P('u6-itwasgreat', 'It {was|were|been} great , thanks .', 'Estuvo genial, gracias', 'Was con I, he, she e it; were con you, we y they. Great, genial, se oye a todas horas.'),
    P('u6-sisters', 'We were at my sister’s .', 'Estuvimos en casa de mi hermana', 'At my sister’s, en casa de mi hermana: house se sobrentiende. Igual que at Tom’s o at the doctor’s.'),
    P('u6-notgood', 'It wasn’t very good .', 'No estuvo muy bien', 'La negativa de was es wasn’t (was not); la de were, weren’t. Not very good suaviza: es más educado que bad.'),
    P('u6-watched', 'I watched a film on Saturday .', 'El sábado vi una peli', 'Los regulares hacen el pasado con -ed, igual para todas las personas. Film es británico; en Estados Unidos, movie.'),
    P('u6-stayed', 'We stayed at home .', 'Nos quedamos en casa', 'Stay, quedarse. At home, en casa, sin the.'),
    P('u6-played', 'She {played|plays|playing} tennis yesterday .', 'Ayer jugó al tenis (ella)', 'Con yesterday, last week o ago, el verbo va en pasado. Los deportes van sin the: play tennis, play football.'),
    P('u6-twodays', 'I called her two days ago .', 'La llamé hace dos días', 'Ago va detrás del tiempo: two days ago, hace dos días; a week ago, hace una semana.'),
    P('u6-went', 'We {went|goed|go} to the beach last summer .', 'El verano pasado fuimos a la playa', 'Went es el pasado de go: irregular, hay que aprenderlo. Last summer, last week, last night: sin the.'),
    P('u6-saw', 'I saw Tom at the party .', 'Vi a Tom en la fiesta', 'Saw es el pasado de see. En inglés no hay «a» delante de las personas: I saw Tom.'),
    P('u6-had', 'We had dinner in Soho .', 'Cenamos en Soho', 'Have breakfast, have lunch, have dinner: desayunar, comer, cenar. El pasado de have es had.'),
    P('u6-bought', 'She bought a new coat .', 'Se compró un abrigo nuevo (ella)', 'Buy – bought – bought. No lo confundas con brought, de bring (traer).'),
    P('u6-didyougo', 'Did you go out last night ?', '¿Saliste anoche?', 'Las preguntas en pasado llevan did y el verbo en su forma base: Did you go?, nunca «Did you went?».'),
    P('u6-didntgo', 'No , I {didn’t|wasn’t|not} go out .', 'No, no salí', 'La negativa en pasado es didn’t más la forma base: I didn’t go, nunca «I didn’t went».'),
    P('u6-whatdid', 'What did you do ?', '¿Qué hiciste?', 'Did es el auxiliar y do, el verbo hacer: van los dos. Respuesta: «I stayed at home».'),
    P('u6-wherewere', 'Where were you ?', '¿Dónde estabas?', 'Con be no hace falta did: Where were you?, Was it good?'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u6-w-cinema', '[ci]nema', 'cine', 'n.', 'Go to the cinema, ir al cine. En Estados Unidos, the movies.'),
    W('u6-w-concert', '[con]cert', 'concierto', 'n.', 'Un concierto de rock es más bien a gig, informal.'),
    W('u6-w-match', 'match', 'partido', 'n.', 'A football match, un partido de fútbol. También es una cerilla.'),
    W('u6-w-party', '[par]ty', 'fiesta', 'n.', 'Have a party, hacer una fiesta. En británico la t suena: [ˈpɑːti].'),
    W('u6-w-holiday', '[ho]liday', 'vacaciones; día festivo', 'n.', 'On holiday, de vacaciones. En Estados Unidos, vacation.'),
    W('u6-w-shopping', '[shop]ping', 'compras', 'n.', 'Go shopping, ir de compras; do the shopping, hacer la compra.'),
    W('u6-w-theatre', '[thea]tre', 'teatro', 'n.', 'Se escribe -re en británico y -er en americano (theater). El West End es el barrio de los teatros.'),
    W('u6-w-gym', 'gym', 'gimnasio', 'n.', 'La g suena [dʒ], como en jam: [dʒɪm]. Go to the gym, ir al gimnasio.'),
    W('u6-w-beach', 'beach', 'playa', 'n.', 'Con ea larga: [biːtʃ]. Si la acortas, dices una palabrota.'),
    W('u6-w-exhibition', 'exhi[bi]tion', 'exposición', 'n.', 'La h no suena: [ˌeksɪˈbɪʃn]. Una exposición de arte es an art exhibition.'),
    W('u6-w-yesterday', '[yes]terday', 'ayer', 'adv.', 'Yesterday morning, ayer por la mañana; the day before yesterday, anteayer.'),
    W('u6-w-ago', 'a[go]', 'hace (un tiempo)', 'adv.', 'Va detrás: ten minutes ago, hace diez minutos. Nunca delante, como en español.'),
    W('u6-w-last', 'last', 'pasado; último', 'adj.', 'Last week, la semana pasada, sin the. The last day, el último día.'),
    W('u6-w-week', 'week', 'semana', 'n.', 'Con ee larga: [wiːk]. Con i corta sería weak, débil.'),
    W('u6-w-month', 'month', 'mes', 'n.', 'La o suena como una a corta y la th va entre los dientes: [mʌnθ].'),
    W('u6-w-year', 'year', 'año', 'n.', 'Empieza con el sonido de y: [jɪə]. Last year, el año pasado.'),
    W('u6-w-summer', '[sum]mer', 'verano', 'n.', 'In summer, en verano; last summer, el verano pasado.'),
    W('u6-w-winter', '[win]ter', 'invierno', 'n.', 'Las estaciones van en minúscula, como en español.'),
    W('u6-w-spring', 'spring', 'primavera', 'n.', 'Sin e delante: [sprɪŋ], no «esprin». También es un muelle.'),
    W('u6-w-autumn', '[au]tumn', 'otoño', 'n.', 'La n final no suena: [ˈɔːtəm]. En Estados Unidos, fall.'),
  ],
  oral: {
    'u6-whatdid': { en: 'Whadja do ?', note: 'Did you se funde en «didja» y what did you, en «whadja»: la d y la y forman el sonido de la j inglesa.' },
  },
  respond: {
    'u6-l1': [
      { npc: 'u6-howwas', answer: 'u6-itwasgreat', wrong: ['u3-getup', 'u4-howmuch'] },
      { context: 'El domingo estuviste en casa de tu hermana.', npc: L('Where were you on Sunday ?', '¿Dónde estuviste el domingo?'), answer: 'u6-sisters', wrong: ['u6-itwasgreat', 'u6-notgood'] },
      { context: 'La peli que viste no te gustó mucho.', npc: L('How was the film ?', '¿Qué tal la peli?'), answer: 'u6-notgood', wrong: ['u6-sisters', 'u6-howwas'] },
    ],
    'u6-l2': [
      { context: 'El sábado viste una peli en casa.', npc: L('What did you do on Saturday ?', '¿Qué hiciste el sábado?'), answer: 'u6-watched', wrong: ['u6-twodays', 'u6-howwas'] },
      { context: 'Llamaste a tu madre hace dos días.', npc: L('Did you call your mum ?', '¿Llamaste a tu madre?'), answer: L('Yes , I called her two days ago .', 'Sí, la llamé hace dos días.'), phrase: 'u6-twodays', wrong: ['u6-stayed', 'u6-watched'] },
    ],
    'u6-l3': [
      { context: 'Tom estaba en la fiesta del sábado.', npc: L('Was Tom at the party ?', '¿Estaba Tom en la fiesta?'), answer: 'u6-saw', wrong: ['u6-had', 'u6-bought'] },
      { context: 'Anoche cenaste en un restaurante de Soho.', npc: L('What did you do last night ?', '¿Qué hiciste anoche?'), answer: 'u6-had', wrong: ['u6-bought', 'u6-went'] },
    ],
    'u6-l4': [
      { context: 'Anoche te quedaste en casa.', npc: 'u6-didyougo', answer: 'u6-didntgo', wrong: ['u6-whatdid', 'u6-wherewere'] },
      { context: 'Tu amiga no contestaba ayer al teléfono.', npc: L('Sorry , I didn’t answer the phone yesterday .', 'Perdona, ayer no cogí el teléfono.'), answer: 'u6-wherewere', wrong: ['u6-notgood', 'u6-itwasgreat'] },
    ],
  },
  turns: {
    'u6-c': [
      { npc: L('Morning ! How was your weekend ?', '¡Buenos días! ¿Qué tal el fin de semana?') },
      { me: { answer: 'u6-itwasgreat', wrong: ['u6-wherewere', 'u6-didntgo'], hint: 'Lo pasaste genial.' } },
      { npc: 'u6-whatdid' },
      { me: { answer: L('I went to a concert on Saturday .', 'El sábado fui a un concierto.'), wrong: ['u6-howwas', 'u6-whatdid'], phrase: 'u6-went', hint: 'El sábado fuiste a un concierto.' } },
      { npc: L('Lucky you ! Was it good ?', '¡Qué suerte! ¿Estuvo bien?') },
      { me: { answer: L('Yes , it was amazing !', '¡Sí, fue increíble!'), wrong: ['u6-twodays', 'u6-stayed'], phrase: null, hint: 'Te encantó.' } },
      { npc: L('I didn’t do much . I stayed at home and watched TV .', 'Yo no hice gran cosa. Me quedé en casa y vi la tele.') },
      { me: { answer: L('Did you go out on Sunday ?', '¿Saliste el domingo?'), wrong: ['u6-sisters', 'u6-bought'], phrase: 'u6-didyougo', hint: 'Pregúntale si salió el domingo.' } },
      { npc: L('No , I didn’t . It rained all day !', 'No. ¡Llovió todo el día!') },
    ],
  },
};

export default text;
