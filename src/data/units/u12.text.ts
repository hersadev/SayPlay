import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u12: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u12-ever', 'Have you ever been to Scotland ?', '¿Has estado alguna vez en Escocia?', 'Have you ever…? pregunta por lo que has vivido, sin decir cuándo. Been to, haber estado en un sitio (y haber vuelto).'),
    P('u12-never', 'I’ve {never|ever|no} been to Scotland .', 'Nunca he estado en Escocia', 'Never ya es negativo: I’ve never been, nunca «I haven’t never been». Va entre have y el participio.'),
    P('u12-twice', 'I’ve been there twice .', 'He estado allí dos veces', 'Once, una vez; twice, dos veces; three times, tres veces. Van al final de la frase.'),
    P('u12-tried', 'Have you ever tried haggis ?', '¿Has probado alguna vez el haggis?', 'Try es intentar y también probar una comida. El haggis, de cordero y avena, es el plato nacional escocés.'),
    P('u12-justarrived', 'I’ve {just|yet|ever} arrived .', 'Acabo de llegar', 'Just + present perfect es «acabar de»: I’ve just arrived. Just va entre have y el participio.'),
    P('u12-already', 'We’ve already eaten .', 'Ya hemos comido', 'Already, ya, en afirmativa: va entre have y el participio. Eat – ate – eaten.'),
    P('u12-notyet', 'She hasn’t called me {yet|already|just} .', 'Todavía no me ha llamado (ella)', 'Yet va al final. En negativa es «todavía no»; en pregunta, «ya»: Has she called yet?'),
    P('u12-haveyou', 'Have you booked the hotel yet ?', '¿Ya has reservado el hotel?', 'En una pregunta, yet al final significa «ya». Book, reservar.'),
    P('u12-lostkeys', 'I’ve lost my keys !', '¡He perdido las llaves!', 'El present perfect da una noticia que importa ahora: sigo sin llaves. Lose – lost – lost.'),
    P('u12-whenlost', 'When did you lose them ?', '¿Cuándo las perdiste?', 'Con when, o con un momento ya terminado (yesterday, in May), siempre past simple. Nunca «When have you lost them?».'),
    P('u12-wentlast', 'I {went|gone|go} to Paris last year .', 'El año pasado fui a París', 'Con last year el momento está terminado: past simple. I’ve been to Paris solo dice que la experiencia existe.'),
    P('u12-seen', 'Have you seen my phone ?', '¿Has visto mi móvil?', 'Present perfect para algo que importa ahora mismo: lo estoy buscando.'),
    P('u12-news', 'Have you heard the news ?', '¿Te has enterado de la noticia?', 'Hear the news, enterarse. News es incontable y va en singular: the news is good.'),
    P('u12-found', 'Emma has found a new job .', 'Emma ha encontrado trabajo nuevo', 'Find – found – found. Al hablar, has se contrae: Emma’s found a new job.'),
    P('u12-moved', 'They’ve {moved|move|moving} to Leeds .', 'Se han mudado a Leeds', 'They’ve es they have. Leeds es una ciudad grande del norte de Inglaterra.'),
    P('u12-great', 'That’s great news !', '¡Qué buena noticia!', 'La reacción a una buena noticia. A una mala: «Oh no, I’m sorry to hear that».'),
    P('u12-flight', 'My flight has been delayed .', 'Mi vuelo se ha retrasado', 'Has been delayed es una pasiva: lo han retrasado. Delay, retraso.'),
    P('u12-besttrip', 'It’s the best trip I’ve ever had .', 'Es el mejor viaje que he hecho nunca', 'Superlativo + I’ve ever: the best film I’ve ever seen, la mejor peli que he visto nunca.'),
    P('u12-passport', 'I’ve forgotten my passport !', '¡Se me ha olvidado el pasaporte!', 'En inglés no hay «se me»: el sujeto es la persona. Forget – forgot – forgotten.'),
    P('u12-gone', 'She’s gone to Spain .', 'Se ha ido a España (ella)', 'Gone to: se ha ido y sigue allí. Been to: ha estado y ya ha vuelto.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u12-w-airport', '[air]port', 'aeropuerto', 'n.', 'La a suena como en hair, y la r no se pronuncia: [ˈeəpɔːt].'),
    W('u12-w-flight', 'flight', 'vuelo', 'n.', 'La gh no suena: [flaɪt]. Book a flight, reservar un vuelo.'),
    W('u12-w-luggage', '[lug]gage', 'equipaje', 'n.', 'Incontable: some luggage, nunca «a luggage» ni «luggages». Una maleta es a bag o a suitcase.'),
    W('u12-w-passport', '[pass]port', 'pasaporte', 'n.', 'Con la a larga del británico: [ˈpɑːspɔːt].'),
    W('u12-w-abroad', 'a[broad]', 'en el extranjero', 'adv.', 'Sin preposición: live abroad, go abroad. Nunca «go to abroad».'),
    W('u12-w-delay', 'de[lay]', 'retraso', 'n.', 'También es el verbo retrasar: the train is delayed, el tren va con retraso.'),
    W('u12-w-departure', 'de[par]ture', 'salida (de un vuelo o un tren)', 'n.', 'En el aeropuerto, Departures es la zona de salidas; Arrivals, la de llegadas.'),
    W('u12-w-arrival', 'ar[ri]val', 'llegada', 'n.', 'De arrive, llegar. On arrival, al llegar.'),
    W('u12-w-suitcase', '[suit]case', 'maleta', 'n.', 'Pack your suitcase, hacer la maleta.'),
    W('u12-w-tourist', '[tou]rist', 'turista', 'n.', 'En inglés cambia en plural y con artículo: a tourist, two tourists.'),
    W('u12-w-fly', 'fly', 'volar; ir en avión', 'v.', 'Irregular: fly – flew – flown. I’ve never flown, nunca he ido en avión.'),
    W('u12-w-ride', 'ride', 'montar (en bici, a caballo)', 'v.', 'Irregular: ride – rode – ridden. Ride a bike, montar en bici.'),
    W('u12-w-swim', 'swim', 'nadar', 'v.', 'Irregular: swim – swam – swum. Go swimming, ir a nadar.'),
    W('u12-w-drive', 'drive', 'conducir', 'v.', 'Irregular: drive – drove – driven. En el Reino Unido se conduce por la izquierda.'),
    W('u12-w-win', 'win', 'ganar (un partido, un premio)', 'v.', 'Irregular: win – won – won. Won suena como one: [wʌn].'),
    W('u12-w-lose', 'lose', 'perder', 'v.', 'Irregular: lose – lost – lost. Suena [luːz]; loose, con dos o, es suelto.'),
    W('u12-w-break', 'break', 'romper', 'v.', 'Irregular: break – broke – broken. La ea suena como en great: [breɪk].'),
    W('u12-w-forget', 'for[get]', 'olvidar', 'v.', 'Irregular: forget – forgot – forgotten. Don’t forget!, ¡no te olvides!'),
    W('u12-w-steal', 'steal', 'robar (algo)', 'v.', 'Irregular: steal – stole – stolen. Se roba una cosa; a una persona o un banco, rob.'),
    W('u12-w-fall', 'fall', 'caerse', 'v.', 'Irregular: fall – fell – fallen. Fall asleep, quedarse dormido.'),
  ],
  respond: {
    'u12-l1': [
      { context: 'Tu compañera dice que le encanta viajar y quieres saber si conoce Escocia.', npc: L('I love travelling .', 'Me encanta viajar.'), answer: 'u12-ever', wrong: ['u12-twice', 'u12-tried'] },
      { context: 'Nunca has ido a Escocia.', npc: 'u12-ever', answer: 'u12-never', wrong: ['u12-twice', 'u12-tried'] },
      { context: 'Has ido a Escocia dos veces.', npc: L('Do you know Scotland ?', '¿Conoces Escocia?'), answer: 'u12-twice', wrong: ['u12-never', 'u12-ever'] },
    ],
    'u12-l2': [
      { context: 'Tu amiga te espera en el restaurante. Tú estás ya en la puerta.', npc: L('Where are you ?', '¿Dónde estás?'), answer: 'u12-justarrived', wrong: ['u12-already', 'u12-haveyou'] },
      { context: 'Te invitan a comer, pero tu pareja y tú ya habéis comido.', npc: L('Would you like some lunch ?', '¿Queréis comer algo?'), answer: 'u12-already', wrong: ['u12-justarrived', 'u12-notyet'] },
      { context: 'Te vas de viaje con un amigo y él tenía que reservar el hotel.', npc: L('The trip is next week !', '¡El viaje es la semana que viene!'), answer: 'u12-haveyou', wrong: ['u12-notyet', 'u12-already'] },
    ],
    'u12-l3': [
      { context: 'Llevas un rato buscando las llaves por todo el piso.', npc: L('What’s wrong ?', '¿Qué pasa?'), answer: 'u12-lostkeys', wrong: ['u12-whenlost', 'u12-wentlast'] },
      { context: 'Tu amigo ha perdido la cartera y quieres saber cuándo.', npc: L('I’ve lost my wallet !', '¡He perdido la cartera!'), answer: L('Oh no ! When did you lose it ?', '¡Oh, no! ¿Cuándo la perdiste?'), phrase: 'u12-whenlost', wrong: ['u12-seen', 'u12-lostkeys'] },
      { context: 'Estuviste en París el año pasado.', npc: L('Have you ever been to Paris ?', '¿Has estado alguna vez en París?'), answer: L('Yes , I went there last year .', 'Sí, fui el año pasado.'), phrase: 'u12-wentlast', wrong: ['u12-lostkeys', 'u12-never'] },
      { context: 'No encuentras el móvil y tu compañera de piso te ve nervioso.', npc: L('Are you looking for something ?', '¿Buscas algo?'), answer: 'u12-seen', wrong: ['u12-wentlast', 'u12-whenlost'] },
    ],
    'u12-l4': [
      { context: 'Emma ha encontrado trabajo y tu amigo aún no lo sabe.', npc: L('Anything new ?', '¿Alguna novedad?'), answer: 'u12-news', wrong: ['u12-great', 'u12-moved'] },
      { context: 'Te preguntan por Emma, que tiene trabajo nuevo.', npc: L('How’s Emma ?', '¿Qué tal Emma?'), answer: 'u12-found', wrong: ['u12-great', 'u12-news'] },
      { context: 'Tus vecinos se han ido a vivir a Leeds.', npc: L('Where are the Smiths ? Their house is empty .', '¿Dónde están los Smith? Su casa está vacía.'), answer: 'u12-moved', wrong: ['u12-found', 'u12-great'] },
      { context: 'Tu amigo te cuenta que va a ser padre.', npc: L('We’re having a baby !', '¡Vamos a tener un bebé!'), answer: 'u12-great', wrong: ['u12-news', 'u12-moved'] },
    ],
    'u12-l5': [
      { context: 'Tu amiga no entiende por qué sigues en el aeropuerto.', npc: L('Why are you still at the airport ?', '¿Por qué sigues en el aeropuerto?'), answer: 'u12-flight', wrong: ['u12-gone', 'u12-besttrip'] },
      { context: 'Vuelves de un viaje increíble por Escocia.', npc: L('How was Scotland ?', '¿Qué tal Escocia?'), answer: 'u12-besttrip', wrong: ['u12-passport', 'u12-flight'] },
      { context: 'Ya en la estación, buscas el pasaporte en la mochila y no está.', npc: L('Have you got everything ?', '¿Lo llevas todo?'), answer: 'u12-passport', wrong: ['u12-gone', 'u12-besttrip'] },
      { context: 'Preguntan por tu compañera de piso, que se ha ido de vacaciones a España.', npc: L('Is Maria there ?', '¿Está Maria?'), answer: 'u12-gone', wrong: ['u12-flight', 'u12-passport'] },
    ],
  },
  turns: {
    'u12-c': [
      { npc: L('Hi ! Have you just arrived in London ?', '¡Hola! ¿Acabas de llegar a Londres?') },
      { me: { answer: 'u12-justarrived', wrong: ['u12-gone', 'u12-notyet'], hint: 'Acabas de llegar.' } },
      { npc: L('Welcome ! Is it your first time here ?', '¡Bienvenido! ¿Es tu primera vez aquí?') },
      { me: { answer: L('No , I’ve been here twice .', 'No, he estado aquí dos veces.'), wrong: ['u12-lostkeys', 'u12-already'], phrase: 'u12-twice', hint: 'Ya has estado dos veces.' } },
      { npc: L('Have you ever been to Scotland ? It’s beautiful .', '¿Has estado alguna vez en Escocia? Es preciosa.') },
      { me: { answer: 'u12-never', wrong: ['u12-seen', 'u12-flight'], hint: 'Nunca has ido.' } },
      { npc: L('Oh , you should go ! Have you booked a hotel in London ?', '¡Pues deberías ir! ¿Has reservado hotel en Londres?') },
      { me: { answer: L('Yes , I’ve already booked it .', 'Sí, ya lo he reservado.'), wrong: ['u12-whenlost', 'u12-ever'], phrase: 'u12-already', hint: 'Ya lo has reservado.' } },
      { npc: L('Perfect . This is Paddington . Enjoy your trip !', 'Perfecto. Esto es Paddington. ¡Disfruta del viaje!') },
    ],
  },
};

export default text;
