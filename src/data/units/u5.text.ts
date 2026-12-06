import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u5: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u5-whereis', 'Excuse me , where’s the station ?', 'Perdone, ¿dónde está la estación?', 'Excuse me, para dirigirte a un desconocido; sorry, para pedir perdón. Where’s es la forma corta de where is.'),
    P('u5-chemist', 'Is there a chemist near here ?', '¿Hay una farmacia cerca de aquí?', 'Chemist es británico; en Estados Unidos, pharmacy o drugstore. Near here, cerca de aquí.'),
    P('u5-notfar', 'It’s not {far|near_of|a_far} .', 'No está lejos', 'Far se usa sobre todo en preguntas y negativas. En afirmativa suena mejor «It’s a long way».'),
    P('u5-fiveminutes', 'It’s five minutes on foot .', 'Está a cinco minutos andando', 'On foot, a pie; by car, en coche. También se dice «It’s a five-minute walk».'),
    P('u5-turnleft', 'Turn {left|leave|lift} at the lights .', 'Gira a la izquierda en el semáforo', 'Las indicaciones van en imperativo: el verbo solo, sin sujeto. El semáforo es the lights, en plural.'),
    P('u5-straighton', 'Go straight on .', 'Sigue todo recto', 'Straight on es británico; en Estados Unidos, «go straight ahead». Straight suena [streɪt], sin la gh.'),
    P('u5-secondright', 'Take the second street on the right .', 'Coge la segunda calle a la derecha', 'On the right, a la derecha; on the left, a la izquierda. Con calles se usa take: take the first left.'),
    P('u5-dontcross', 'Don’t cross here .', 'No cruces aquí', 'El imperativo negativo lleva don’t delante. En los pasos de Londres pone «look right»: los coches van por la izquierda.'),
    P('u5-nextto', 'The bank is {next_to|next|near_of} the café .', 'El banco está al lado del café', 'Next to, al lado de: siempre los dos juntos. Near, cerca de, va sin of: near the café.'),
    P('u5-opposite', 'It’s opposite the park .', 'Está enfrente del parque', 'Opposite, enfrente de, sin of ni to. In front of es delante de, que no es lo mismo.'),
    P('u5-between', 'It’s between the bank and the post_office .', 'Está entre el banco y correos', 'Between, entre dos cosas: between A and B. Entre muchas, among.'),
    P('u5-corner', 'The pub is on the corner .', 'El pub está en la esquina', 'On the corner, en la esquina de la calle; in the corner, en el rincón de una habitación.'),
    P('u5-whichline', 'Which line goes to Camden ?', '¿Qué línea va a Camden?', 'Which, para elegir entre unas pocas opciones; what, para preguntas abiertas. A Camden se va en la Northern.'),
    P('u5-return', 'A return to Oxford , please .', 'Un billete de ida y vuelta a Oxford, por favor', 'A return, ida y vuelta; a single, solo ida. En el metro no hace falta billete: basta con pasar la tarjeta.'),
    P('u5-getoff', 'Get {off|of|from} at the next stop .', 'Bájate en la próxima parada', 'Get off, bajarse del autobús o del tren; get on, subirse. Del coche o de un taxi: get out of.'),
    P('u5-howlong', 'How long does it take ?', '¿Cuánto se tarda?', 'How long, cuánto tiempo. La respuesta lleva take: «It takes twenty minutes».'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u5-w-street', 'street', 'calle', 'n.', 'En las direcciones se abrevia St: 10 Baker St. Una calle principal es the high street.'),
    W('u5-w-square', 'square', 'plaza', 'n.', 'Trafalgar Square, Leicester Square. También es cuadrado, la forma.'),
    W('u5-w-bridge', 'bridge', 'puente', 'n.', 'La dge suena como una ch con voz: [brɪdʒ].'),
    W('u5-w-corner', '[cor]ner', 'esquina', 'n.', 'La r final no suena en británico: [ˈkɔːnə].'),
    W('u5-w-roundabout', '[round]about', 'rotonda', 'n.', 'En el Reino Unido se entra en las rotondas girando hacia la izquierda.'),
    W('u5-w-pavement', '[pave]ment', 'acera', 'n.', 'Británico; en Estados Unidos, sidewalk. Ojo: no es el pavimento de la calzada.'),
    W('u5-w-museum', 'mu[se]um', 'museo', 'n.', 'La tónica va en la segunda sílaba: [mjuˈziːəm]. Casi todos los museos nacionales de Londres son gratis.'),
    W('u5-w-church', 'church', 'iglesia', 'n.', 'Las dos ch suenan igual, como en chico: [tʃɜːtʃ].'),
    W('u5-w-postoffice', '[post] office', 'oficina de correos', 'n.', 'Post es el correo en británico (en Estados Unidos, mail). Un buzón es a postbox.'),
    W('u5-w-supermarket', '[su]permarket', 'supermercado', 'n.', 'Para la compra pequeña, a corner shop: la tienda de la esquina.'),
    W('u5-w-bus', 'bus', 'autobús', 'n.', 'Los de dos pisos son double-deckers. Se paga solo con tarjeta, nunca en efectivo.'),
    W('u5-w-train', 'train', 'tren', 'n.', 'By train, en tren. La estación de tren es a railway station.'),
    W('u5-w-ticket', '[tic]ket', 'billete; entrada', 'n.', 'Vale para el tren y para el cine o el teatro. La máquina es a ticket machine.'),
    W('u5-w-platform', '[plat]form', 'andén', 'n.', 'From platform four, desde el andén cuatro.'),
    W('u5-w-stop', 'stop', 'parada', 'n.', 'A bus stop, una parada de autobús. Como verbo, parar.'),
    W('u5-w-underground', '[un]derground', 'metro', 'n.', 'El de Londres es the Underground o, más a menudo, the Tube. En otras ciudades, the metro.'),
    W('u5-w-lift', 'lift', 'ascensor', 'n.', 'Británico; en Estados Unidos, elevator. Give someone a lift es llevar a alguien en coche.'),
    W('u5-w-map', 'map', 'mapa, plano', 'n.', 'Un mapa del metro es a Tube map.'),
    W('u5-w-journey', '[jour]ney', 'trayecto, viaje', 'n.', 'El viaje de ida a algún sitio, sobre todo en transporte. Las vacaciones son a trip o a holiday.'),
    W('u5-w-traffic', '[traf]fic', 'tráfico', 'n.', 'Incontable: a lot of traffic. Un atasco es a traffic jam.'),
  ],
  respond: {
    'u5-l1': [
      { context: 'Un turista te para por la calle. La estación está muy cerca.', npc: 'u5-whereis', answer: 'u5-notfar', wrong: ['u4-howmuch', 'u3-whattime'] },
      { context: 'Te duele la cabeza y buscas dónde comprar algo.', npc: L('Can I help you ?', '¿Te puedo ayudar?'), answer: 'u5-chemist', wrong: ['u5-notfar', 'u4-keepchange'] },
      { context: 'La estación está a cinco minutos a pie.', npc: L('Is it far ?', '¿Está lejos?'), answer: 'u5-fiveminutes', wrong: ['u5-whereis', 'u3-oclock'] },
    ],
    'u5-l2': [
      { context: 'Te preguntan por el museo: hay que seguir recto.', npc: L('Excuse me , how do I get to the museum ?', 'Perdone, ¿cómo llego al museo?'), answer: 'u5-straighton', wrong: ['u5-dontcross', 'u4-takeaway'] },
      { context: 'Tu amigo quiere cruzar por un sitio peligroso.', npc: L('Let’s cross here !', '¡Crucemos aquí!'), answer: 'u5-dontcross', wrong: ['u5-turnleft', 'u5-fiveminutes'] },
    ],
    'u5-l3': [
      { context: 'Tu amiga busca el banco. Está al lado del café.', npc: L('Where’s the bank ?', '¿Dónde está el banco?'), answer: 'u5-nextto', wrong: ['u5-corner', 'u5-dontcross'] },
      { context: 'Has quedado con un amigo en el pub de la esquina.', npc: L('Where’s the pub ?', '¿Dónde está el pub?'), answer: 'u5-corner', wrong: ['u5-nextto', 'u5-straighton'] },
    ],
    'u5-l4': [
      { context: 'En la taquilla del metro. Quieres ir a Camden.', npc: L('Hello . Can I help ?', 'Hola. ¿Le ayudo?'), answer: 'u5-whichline', wrong: ['u5-getoff', 'u4-bycard'] },
      { context: 'En la estación de tren. Quieres ir a Oxford y volver hoy.', npc: L('Where to ?', '¿Adónde?'), answer: 'u5-return', wrong: ['u5-howlong', 'u5-whichline'] },
      { context: 'Un turista en el autobús quiere ir al museo, que está en la próxima parada.', npc: L('Where do I get off for the museum ?', '¿Dónde me bajo para el museo?'), answer: 'u5-getoff', wrong: ['u5-return', 'u4-eatin'] },
    ],
  },
  turns: {
    'u5-c': [
      { npc: L('Hello ! Are you lost ?', '¡Hola! ¿Te has perdido?') },
      { me: { answer: L('Yes ! Excuse me , where’s the market ?', '¡Sí! Perdone, ¿dónde está el mercado?'), wrong: ['u5-getoff', 'u5-howlong'], phrase: 'u5-whereis', hint: 'Pregunta por el mercado.' } },
      { npc: L('Go straight on and turn left at the lights .', 'Sigue recto y gira a la izquierda en el semáforo.') },
      { me: { answer: 'u5-howlong', wrong: ['u5-dontcross', 'u5-corner'], hint: 'Pregunta cuánto se tarda.' } },
      { npc: 'u5-fiveminutes' },
      { me: { answer: 'u5-chemist', wrong: ['u5-turnleft', 'u5-return'], hint: 'También necesitas una farmacia.' } },
      { npc: L('Yes , there’s one opposite the park .', 'Sí, hay una enfrente del parque.') },
      { me: { answer: L('Thank you so much !', '¡Muchísimas gracias!'), wrong: ['u5-straighton', 'u5-whichline'], phrase: 'u1-thankyou', hint: 'Dale las gracias.' } },
      { npc: L('You’re welcome . Have a nice day !', 'De nada. ¡Que pases un buen día!') },
    ],
  },
};

export default text;
