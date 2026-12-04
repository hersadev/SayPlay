import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u4: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u4-canihave', 'Can I have a coffee , please ?', '¿Me pones un café, por favor?', 'La forma más natural de pedir en un café británico. Más formal: «Could I have…?». Sin please suena brusco.'),
    P('u4-tea', 'A tea with milk , please .', 'Un té con leche, por favor', 'En el Reino Unido el té se sirve con leche si no dices lo contrario. Sin leche: «black tea».'),
    P('u4-eatin', 'Eat in or take away ?', '¿Para tomar aquí o para llevar?', 'Take away es británico; en Estados Unidos, «to go». También se oye «To have here or to take away?».'),
    P('u4-takeaway', 'To take away , please .', 'Para llevar, por favor', 'Para tomarlo allí: «To have here, please». Un takeaway es también la comida para llevar y el local que la vende.'),
    P('u4-bread', 'We need {some|any|a} bread .', 'Necesitamos pan', 'Some en las frases afirmativas. Bread es incontable: nunca «a bread» ni «breads»; una barra es «a loaf».'),
    P('u4-anysugar', 'Have you got any sugar ?', '¿Tienes azúcar?', 'Any en las preguntas: any sugar, any milk. En español no hace falta traducirlo.'),
    P('u4-nosugar', 'There isn’t {any|some|no} sugar .', 'No hay azúcar', 'En la negativa, any. También se dice «There’s no sugar», con no y el verbo en afirmativa, pero nunca las dos negaciones juntas.'),
    P('u4-cake', 'Would you like some cake ?', '¿Quieres un poco de tarta?', 'Al ofrecer algo va some aunque sea una pregunta: se espera un sí. Would you like…? es la forma educada de «¿quieres…?».'),
    P('u4-isthere', 'Is there a toilet here ?', '¿Hay un baño aquí?', 'Toilet es el baño de un local; informal, loo. Bathroom es el cuarto de baño de casa.'),
    P('u4-twotables', 'There {are|is|have} two free tables .', 'Hay dos mesas libres', 'Para decir «hay», there is con una cosa y there are con varias. Nunca «it has» ni «have».'),
    P('u4-window', 'There’s a table by the window .', 'Hay una mesa junto a la ventana', 'There’s es la forma corta de there is. By the window, junto a la ventana.'),
    P('u4-vegan', 'Are there any vegan options ?', '¿Hay opciones veganas?', 'Para preguntar, se da la vuelta: there are → are there? Con plurales, any.'),
    P('u4-howmuch', 'How much is it ?', '¿Cuánto es?', 'How much para el precio. Para varias cosas: «How much are they?».'),
    P('u4-fourfifty', 'That’s four pounds fifty .', 'Son cuatro libras con cincuenta', 'Primero las libras y luego los peniques, sin and. Informal: «four fifty».'),
    P('u4-bycard', 'Can I pay by card ?', '¿Puedo pagar con tarjeta?', 'By card, con tarjeta; in cash, en efectivo. Casi todo se paga contactless: acercando la tarjeta o el móvil.'),
    P('u4-keepchange', 'Keep the change .', 'Quédese con el cambio', 'Change es el cambio y las monedas sueltas. En los pubs no se deja propina en la barra.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u4-w-sandwich', '[sand]wich', 'sándwich, bocadillo', 'n.', 'Vale para el de pan de molde y para el de barra. Se dice [ˈsænwɪtʃ], casi sin d.'),
    W('u4-w-juice', 'juice', 'zumo', 'n.', 'Orange juice, zumo de naranja. Suena [dʒuːs], con una ui larga.'),
    W('u4-w-scone', 'scone', 'bollo del té (scone)', 'n.', 'Bollo típico del té de la tarde, con nata y mermelada. Unos dicen [skɒn] y otros [skəʊn], y se discute mucho.'),
    W('u4-w-biscuit', '[bis]cuit', 'galleta', 'n.', 'En el Reino Unido, galleta; en Estados Unidos, cookie. La ui suena como una i corta: [ˈbɪskɪt].'),
    W('u4-w-crisps', 'crisps', 'patatas fritas de bolsa', 'n.', 'En Estados Unidos, chips. Se piden en plural: a packet of crisps.'),
    W('u4-w-chips', 'chips', 'patatas fritas (de sartén)', 'n.', 'Las de fish and chips. En Estados Unidos, fries.'),
    W('u4-w-toast', 'toast', 'pan tostado', 'n.', 'Incontable: a slice of toast, una tostada. Para el desayuno, con mantequilla y mermelada.'),
    W('u4-w-soup', 'soup', 'sopa', 'n.', 'La ou suena como una u larga: [suːp].'),
    W('u4-w-cup', 'cup', 'taza', 'n.', 'A cup of tea, una taza de té; informal, a cuppa.'),
    W('u4-w-glass', 'glass', 'vaso', 'n.', 'También es el cristal. A glass of water, un vaso de agua.'),
    W('u4-w-money', '[mo]ney', 'dinero', 'n.', 'Incontable: some money, nunca «moneys». La o suena como una a corta: [ˈmʌni].'),
    W('u4-w-pound', 'pound', 'libra (moneda)', 'n.', 'Se escribe £ delante: £5. Informal, a quid (no cambia en plural: five quid).'),
    W('u4-w-pence', 'pence', 'peniques', 'n.', 'Plural de penny. Se abrevia p y se lee «pee»: 50p, fifty pee.'),
    W('u4-w-cash', 'cash', 'efectivo', 'n.', 'Pay in cash, pagar en efectivo. Un cajero automático es a cash machine.'),
    W('u4-w-receipt', 're[ceipt]', 'tique, recibo', 'n.', 'La p no suena: [rɪˈsiːt].'),
    W('u4-w-bill', 'bill', 'cuenta (en un restaurante)', 'n.', 'Can we have the bill, please? En Estados Unidos, check.'),
    W('u4-w-price', 'price', 'precio', 'n.'),
    W('u4-w-cheap', 'cheap', 'barato', 'adj.', 'Con ea larga: [tʃiːp]. Con i corta sería chip.'),
    W('u4-w-expensive', 'ex[pen]sive', 'caro', 'adj.', 'Lo contrario de cheap. Ojo: «caro» en el sentido de querido es dear.'),
    W('u4-w-tip', 'tip', 'propina', 'n.', 'En los restaurantes la cuenta suele incluir un 12,5 % de service charge; entonces no hace falta dejar más.'),
  ],
  respond: {
    'u4-l1': [
      { context: 'Llegas a la barra de una cafetería.', npc: L('Hi ! What would you like ?', '¡Hola! ¿Qué te pongo?'), answer: 'u4-canihave', wrong: ['u4-eatin', 'u4-takeaway'] },
      { context: 'Te lo quieres llevar a la oficina.', npc: 'u4-eatin', answer: 'u4-takeaway', wrong: ['u4-tea', 'u4-canihave'] },
    ],
    'u4-l2': [
      { context: 'Tu compañero de piso mira la nevera antes de ir al súper. No queda pan.', npc: L('What do we need ?', '¿Qué necesitamos?'), answer: 'u4-bread', wrong: ['u4-anysugar', 'u4-cake'] },
      { context: 'Buscas en el armario y no queda nada.', npc: 'u4-anysugar', answer: 'u4-nosugar', wrong: ['u4-bread', 'u4-cake'] },
      { context: 'Has hecho una tarta y tienes visita.', npc: L('Mmm , that smells good !', '¡Mmm, qué bien huele!'), answer: 'u4-cake', wrong: ['u4-nosugar', 'u4-anysugar'] },
    ],
    'u4-l3': [
      { context: 'Entras con una amiga en un café lleno de gente, pero ves un sitio libre.', npc: L('Is there anywhere to sit ?', '¿Hay algún sitio para sentarse?'), answer: 'u4-window', wrong: ['u4-nosugar', 'u4-isthere'] },
      { context: 'Ves dos mesas vacías al fondo.', npc: L('Can we sit down ?', '¿Podemos sentarnos?'), answer: 'u4-twotables', wrong: ['u4-vegan', 'u4-takeaway'] },
    ],
    'u4-l4': [
      { context: 'Has pedido un café y quieres pagar.', npc: L('Anything else ?', '¿Algo más?'), answer: L('No , thanks . How much is it ?', 'No, gracias. ¿Cuánto es?'), wrong: ['u4-keepchange', 'u4-twotables'], phrase: 'u4-howmuch' },
      { context: 'Solo llevas tarjeta.', npc: 'u4-fourfifty', answer: 'u4-bycard', wrong: ['u4-keepchange', 'u4-anysugar'] },
      { context: 'Pagas en efectivo una cuenta de 9,50 £ con un billete de diez.', npc: L('Here’s your change .', 'Aquí tiene el cambio.'), answer: 'u4-keepchange', wrong: ['u4-bycard', 'u4-howmuch'] },
    ],
  },
  turns: {
    'u4-c': [
      { npc: L('Hi there ! What can I get you ?', '¡Hola! ¿Qué te pongo?') },
      { me: { answer: 'u4-canihave', wrong: ['u4-howmuch', 'u4-keepchange'], hint: 'Pide un café.' } },
      { npc: 'u4-eatin' },
      { me: { answer: 'u4-takeaway', wrong: ['u4-nosugar', 'u4-vegan'], hint: 'Te lo llevas a clase.' } },
      { npc: 'u4-cake' },
      { me: { answer: L('No , thanks . How much is it ?', 'No, gracias. ¿Cuánto es?'), wrong: ['u4-isthere', 'u4-bread'], phrase: 'u4-howmuch', hint: 'No quieres tarta: pregunta el precio.' } },
      { npc: 'u4-fourfifty' },
      { me: { answer: 'u4-bycard', wrong: ['u4-anysugar', 'u4-twotables'], hint: 'Solo llevas la tarjeta.' } },
      { npc: L('Of course . Here you are !', 'Claro. ¡Aquí tienes!') },
      { me: { answer: L('Thanks very much . Bye !', 'Muchas gracias. ¡Adiós!'), wrong: ['u4-cake', 'u4-window'], phrase: 'u1-thankyou', hint: 'Dale las gracias y despídete.' } },
    ],
  },
};

export default text;
