import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u10: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u10-lookingfor', 'I’m looking for a flat .', 'Busco piso', 'Look for, buscar: siempre con for. Flat es británico; en Estados Unidos, apartment.'),
    P('u10-bedrooms', 'How many bedrooms has it got ?', '¿Cuántos dormitorios tiene?', 'How many, con plurales: how many bedrooms. Con lo incontable, how much: how much money.'),
    P('u10-rent', 'How much is the rent ?', '¿Cuánto es el alquiler?', 'Rent es el alquiler y también alquilar, como inquilino. Se paga por meses: a month.'),
    P('u10-bills', 'Are bills included ?', '¿Están incluidas las facturas?', 'Bills, las facturas de luz, agua y gas. Muchos anuncios de Londres dicen «bills included».'),
    P('u10-bigger', 'This flat is {bigger|more_big|biger} than the other one .', 'Este piso es más grande que el otro', 'Adjetivos cortos: -er + than. Si acaba en vocal + consonante, la dobla: big → bigger.'),
    P('u10-cheaper', 'It’s cheaper than my flat .', 'Es más barato que mi piso', 'Cheap → cheaper. Than va detrás del comparativo: más barato que, cheaper than.'),
    P('u10-centre', 'The centre is more expensive .', 'El centro es más caro', 'Adjetivos largos, de dos sílabas o más: more + adjetivo. Nunca «expensiver». Centre se escribe -re en británico.'),
    P('u10-better', 'This street is {better|gooder|more_good} .', 'Esta calle es mejor', 'Good → better: es irregular. «Gooder» no existe.'),
    P('u10-biggest', 'It’s the biggest room .', 'Es la habitación más grande', 'Superlativo: the + -est. Big → the biggest, con la g doblada.'),
    P('u10-area', 'It’s the most {expensive|expensivest|more_expensive} area in London .', 'Es la zona más cara de Londres', 'Adjetivos largos: the most + adjetivo. «De Londres» es in London, nunca «of London».'),
    P('u10-worst', 'It’s the worst flat in London .', 'Es el peor piso de Londres', 'Bad → worse → the worst. Good → better → the best. Son los dos irregulares más comunes.'),
    P('u10-quieter', 'I want somewhere quieter .', 'Quiero un sitio más tranquilo', 'Quiet, tranquilo, silencioso; no lo confundas con quite (bastante). Somewhere, algún sitio.'),
    P('u10-cansee', 'Can I see the flat ?', '¿Puedo ver el piso?', 'Para pedir una visita. La visita a un piso en alquiler se llama a viewing.'),
    P('u10-close', 'It’s close to the station .', 'Está cerca de la estación', 'Close to, cerca de, con to. Near no lo lleva: near the station.'),
    P('u10-furnished', 'Is it furnished ?', '¿Está amueblado?', 'Furnished, amueblado; unfurnished, sin amueblar. Los muebles son furniture, incontable.'),
    P('u10-tooexpensive', 'It’s {too|to|two} expensive for me .', 'Es demasiado caro para mí', 'Too + adjetivo, demasiado. Suena igual que to y two: solo se distinguen al escribir.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u10-w-kitchen', '[kit]chen', 'cocina', 'n.', 'La habitación. El aparato para cocinar es a cooker.'),
    W('u10-w-bathroom', '[bath]room', 'cuarto de baño', 'n.', 'El de casa. En un local se dice toilet.'),
    W('u10-w-bedroom', '[bed]room', 'dormitorio', 'n.', 'Un piso de dos dormitorios es a two-bedroom flat.'),
    W('u10-w-livingroom', '[li]ving room', 'salón', 'n.', 'También sitting room o lounge.'),
    W('u10-w-garden', '[gar]den', 'jardín', 'n.', 'Para los británicos, cualquier patio con algo de verde es a garden.'),
    W('u10-w-stairs', 'stairs', 'escaleras', 'n.', 'En plural: go up the stairs, subir las escaleras. Upstairs, arriba; downstairs, abajo.'),
    W('u10-w-floor', 'floor', 'suelo; planta (de un edificio)', 'n.', 'La planta baja es the ground floor y la primera, the first floor.'),
    W('u10-w-wall', 'wall', 'pared; muro', 'n.', 'Rima con all: [wɔːl].'),
    W('u10-w-door', 'door', 'puerta', 'n.', 'La oo suena larga, como en floor: [dɔː].'),
    W('u10-w-flat', 'flat', 'piso (vivienda)', 'n.', 'Británico; en Estados Unidos, apartment. Un compañero de piso es a flatmate.'),
    W('u10-w-small', 'small', 'pequeño', 'adj.', 'Más pequeño, smaller; el más pequeño, the smallest.'),
    W('u10-w-new', 'new', 'nuevo', 'adj.', 'En británico suena [njuː], con una i delante de la u.'),
    W('u10-w-modern', '[mo]dern', 'moderno', 'adj.', 'La tónica va al principio, no al final como en español.'),
    W('u10-w-noisy', '[noi]sy', 'ruidoso', 'adj.', 'De noise, ruido. Lo contrario es quiet.'),
    W('u10-w-bright', 'bright', 'luminoso; brillante', 'adj.', 'La gh no suena: [braɪt]. Bright también es listo.'),
    W('u10-w-dark', 'dark', 'oscuro', 'adj.', 'Dark blue, azul oscuro. En invierno oscurece a las cuatro.'),
    W('u10-w-comfortable', '[com]fortable', 'cómodo', 'adj.', 'Se dice con tres sílabas: [ˈkʌmftəbl]. La or casi desaparece.'),
    W('u10-w-clean', 'clean', 'limpio', 'adj.', 'También es limpiar. Lo contrario es dirty.'),
    W('u10-w-cosy', '[co]sy', 'acogedor', 'adj.', 'Así en británico; en americano, cozy. Lo que es un pub con chimenea en invierno.'),
    W('u10-w-huge', 'huge', 'enorme', 'adj.', 'Suena [hjuːdʒ]. Más que big.'),
  ],
  respond: {
    'u10-l1': [
      { context: 'Llamas a una agencia inmobiliaria.', npc: L('Good morning . How can I help ?', 'Buenos días. ¿En qué puedo ayudarle?'), answer: 'u10-lookingfor', wrong: ['u10-bills', 'u10-rent'] },
      { context: 'Te dicen el alquiler, pero no hablan de las facturas.', npc: L('It’s nine hundred pounds a month .', 'Son novecientas libras al mes.'), answer: 'u10-bills', wrong: ['u10-bedrooms', 'u10-lookingfor'] },
      { context: 'Te enseñan un anuncio y quieres saber cuántas habitaciones tiene.', npc: L('This one is nice .', 'Este está bien.'), answer: 'u10-bedrooms', wrong: ['u10-lookingfor', 'u4-keepchange'] },
    ],
    'u10-l2': [
      { context: 'Comparas dos pisos: el nuevo es más grande.', npc: L('Which flat do you prefer ?', '¿Qué piso prefieres?'), answer: 'u10-bigger', wrong: ['u10-centre', 'u10-bedrooms'] },
      { context: 'Tu amiga quiere vivir en el centro, pero tiene poco dinero.', npc: L('I want to live in the centre .', 'Quiero vivir en el centro.'), answer: 'u10-centre', wrong: ['u10-better', 'u10-lookingfor'] },
      { context: 'Ves un piso que cuesta menos que el tuyo.', npc: L('What do you think of the price ?', '¿Qué te parece el precio?'), answer: 'u10-cheaper', wrong: ['u10-better', 'u10-bills'] },
    ],
    'u10-l3': [
      { context: 'En tu calle hay mucho ruido y te quieres mudar.', npc: L('Why are you moving ?', '¿Por qué te mudas?'), answer: 'u10-quieter', wrong: ['u10-biggest', 'u10-better'] },
      { context: 'En el piso nuevo te has quedado la habitación grande.', npc: L('Which room is yours ?', '¿Cuál es tu habitación?'), answer: 'u10-biggest', wrong: ['u10-worst', 'u10-quieter'] },
      { context: 'El piso que has visto está sucio, es oscuro y está lejos de todo.', npc: L('How was the flat ?', '¿Qué tal el piso?'), answer: 'u10-worst', wrong: ['u10-biggest', 'u10-area'] },
    ],
    'u10-l4': [
      { context: 'Ves un anuncio que te interesa y llamas.', npc: L('Hello , Clarke Lettings .', 'Hola, inmobiliaria Clarke.'), answer: 'u10-cansee', wrong: ['u10-tooexpensive', 'u10-worst'] },
      { context: 'Tú no tienes muebles y quieres saber si el piso los tiene.', npc: L('The flat is free from June .', 'El piso está libre a partir de junio.'), answer: 'u10-furnished', wrong: ['u10-close', 'u10-biggest'] },
      { context: 'El alquiler es mucho más de lo que puedes pagar.', npc: L('It’s two thousand pounds a month .', 'Son dos mil libras al mes.'), answer: 'u10-tooexpensive', wrong: ['u10-close', 'u10-furnished'] },
    ],
  },
  turns: {
    'u10-c': [
      { npc: L('Hello ! Come in . This is the living room .', '¡Hola! Pasa. Este es el salón.') },
      { me: { answer: 'u10-bedrooms', wrong: ['u10-tooexpensive', 'u10-worst'], hint: 'Pregunta cuántos dormitorios tiene.' } },
      { npc: L('Two . And this is the biggest room .', 'Dos. Y esta es la habitación más grande.') },
      { me: { answer: 'u10-furnished', wrong: ['u10-lookingfor', 'u10-cheaper'], hint: 'Pregunta si está amueblado.' } },
      { npc: L('Yes , it is . And it’s close to the station .', 'Sí. Y está cerca de la estación.') },
      { me: { answer: 'u10-rent', wrong: ['u10-cansee', 'u10-biggest'], hint: 'Pregunta cuánto es el alquiler.' } },
      { npc: L('Nine hundred pounds a month .', 'Novecientas libras al mes.') },
      { me: { answer: 'u10-bills', wrong: ['u10-better', 'u10-quieter'], hint: 'Pregunta si incluye las facturas.' } },
      { npc: L('No , I’m afraid not .', 'No, me temo que no.') },
      { me: { answer: L('Hmm … It’s too expensive for me .', 'Mmm… Es demasiado caro para mí.'), wrong: ['u10-area', 'u10-close'], phrase: 'u10-tooexpensive', hint: 'Se te va de presupuesto.' } },
    ],
  },
};

export default text;
