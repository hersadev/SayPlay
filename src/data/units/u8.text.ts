import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u8: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u8-visitaunt', 'I’m going to visit my aunt .', 'Voy a visitar a mi tía', 'Be going to + verbo, para planes ya decididos. Be cambia con el sujeto: I’m going to, she’s going to.'),
    P('u8-thisweekend', 'What are you going to do this weekend ?', '¿Qué vas a hacer este fin de semana?', 'This weekend, este fin de semana; next weekend, el que viene. En la pregunta, be va delante del sujeto.'),
    P('u8-notbuy', 'We {aren’t|don’t|not} going to buy a car .', 'No vamos a comprar un coche', 'La negativa va con be: aren’t going to, isn’t going to. Nunca «don’t going to».'),
    P('u8-clouds', 'Look at those clouds ! It’s going to rain .', 'Mira esas nubes: va a llover', 'Going to sirve también para predecir lo que se ve venir.'),
    P('u8-illhelp', 'I’ll help you .', 'Te ayudo', 'Will, para decidir en el momento de hablar: «Ya te ayudo yo». I’ll es la forma corta de I will.'),
    P('u8-fish', 'I think I’ll have the fish .', 'Creo que tomaré el pescado', 'Para decidir qué pedir en un restaurante: I’ll have… Fish es incontable: the fish, nunca «fishes».'),
    P('u8-sunnytomorrow', 'It’ll be sunny tomorrow .', 'Mañana hará sol', 'Will, para predecir: it’ll be, it will be. Es lo que dice el hombre del tiempo.'),
    P('u8-wontbelate', 'Don’t worry , I {won’t|don’t|willn’t} be late .', 'Tranquilo, no llegaré tarde', 'Won’t es la forma corta de will not; «willn’t» no existe. Sirve para prometer.'),
    P('u8-fancy', 'Do you fancy a drink after work ?', '¿Te apetece tomar algo después del trabajo?', 'Do you fancy…? es muy británico: ¿te apetece…? Detrás va un nombre o un verbo en -ing.'),
    P('u8-party', 'Would you like to come to my party ?', '¿Te gustaría venir a mi fiesta?', 'Would you like to + verbo, para invitar con educación. No es «¿te gusta…?», que sería Do you like…?'),
    P('u8-shallwe', 'Shall we go to the cinema ?', '¿Vamos al cine?', 'Shall we…? propone hacer algo juntos. Muy británico; en Estados Unidos dirían «Should we…?».'),
    P('u8-meetatseven', 'Let’s meet at seven .', 'Quedamos a las siete', 'Let’s + verbo: hagamos algo. Meet, quedar con alguien.'),
    P('u8-idlove', 'I’d love to !', '¡Me encantaría!', 'Para aceptar con ganas. I’d es I would, y no hace falta repetir el verbo: I’d love to.'),
    P('u8-afraid', 'I’m afraid I can’t .', 'Me temo que no puedo', 'I’m afraid suaviza un no: lo siento, pero… Se oye muchísimo en el Reino Unido.'),
    P('u8-anothertime', 'Maybe another time .', 'Quizá otro día', 'Para decir que no sin cerrar la puerta. Another time, otra vez, otro día.'),
    P('u8-soundsgreat', 'That {sounds|sound|sounds_like} great !', '¡Suena genial!', 'That sounds + adjetivo: suena bien, genial. Con un adjetivo no lleva like; con un nombre, sí: sounds like fun.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u8-w-wedding', '[wed]ding', 'boda', 'n.', 'Go to a wedding, ir a una boda. Los novios son the bride and groom.'),
    W('u8-w-birthday', '[birth]day', 'cumpleaños', 'n.', 'Happy birthday! Con la th entre los dientes y la ir de girl: [ˈbɜːθdeɪ].'),
    W('u8-w-picnic', '[pic]nic', 'pícnic', 'n.', 'Have a picnic, hacer un pícnic. Con sol, los parques de Londres se llenan de ellos.'),
    W('u8-w-barbecue', '[bar]becue', 'barbacoa', 'n.', 'Informal, a barbie o a BBQ. La tónica va en la primera sílaba.'),
    W('u8-w-trip', 'trip', 'excursión, viaje', 'n.', 'A day trip, una excursión de un día; a business trip, un viaje de trabajo.'),
    W('u8-w-festival', '[fes]tival', 'festival', 'n.', 'Glastonbury es el festival de música más famoso del país.'),
    W('u8-w-show', 'show', 'espectáculo; programa', 'n.', 'A show en el West End es un musical o una obra de teatro.'),
    W('u8-w-meal', 'meal', 'comida (cada una del día)', 'n.', 'Go out for a meal, salir a comer o a cenar fuera.'),
    W('u8-w-date', 'date', 'cita; fecha', 'n.', 'Go on a date, tener una cita. La fecha del calendario también es date.'),
    W('u8-w-invitation', 'invi[ta]tion', 'invitación', 'n.', 'Más informal, an invite, con la tónica al principio.'),
    W('u8-w-tonight', 'to[night]', 'esta noche', 'adv.', 'Sin the: tonight, nunca «this night».'),
    W('u8-w-later', '[la]ter', 'más tarde', 'adv.', 'See you later, hasta luego.'),
    W('u8-w-soon', 'soon', 'pronto (dentro de poco)', 'adv.', 'Pronto por la mañana es early. See you soon, hasta pronto.'),
    W('u8-w-next', 'next', 'próximo, que viene', 'adj.', 'Next week, la semana que viene, sin the.'),
    W('u8-w-plan', 'plan', 'plan', 'n.', 'Have plans, tener planes. Como verbo, planear: plan a trip.'),
    W('u8-w-invite', 'in[vite]', 'invitar', 'v.', 'Invite someone to a party. Ojo: invitar a algo en un bar se dice «It’s on me».'),
    W('u8-w-celebrate', '[ce]lebrate', 'celebrar', 'v.', 'Celebrate a birthday, celebrar un cumpleaños.'),
    W('u8-w-cancel', '[can]cel', 'cancelar, anular', 'v.', 'En británico el pasado dobla la l: cancelled.'),
    W('u8-w-busy', '[bu]sy', 'ocupado; concurrido', 'adj.', 'La u suena como una i: [ˈbɪzi]. A busy street, una calle con mucha gente.'),
    W('u8-w-promise', '[pro]mise', 'prometer', 'v.', 'I promise, te lo prometo. También es una promesa.'),
  ],
  oral: {
    'u8-visitaunt': { en: 'I’m gonna visit my aunt .', note: 'Going to se dice «gonna» al hablar: se oye a todas horas, pero no se escribe así.' },
  },
  respond: {
    'u8-l1': [
      { context: 'Este verano vas a ir a ver a tu tía a Escocia.', npc: L('Any plans for the summer ?', '¿Planes para el verano?'), answer: 'u8-visitaunt', wrong: ['u8-notbuy', 'u8-clouds'] },
      { context: 'Tu pareja y tú habéis decidido no comprar coche.', npc: L('So , are you buying a car ?', 'Entonces, ¿os compráis un coche?'), answer: 'u8-notbuy', wrong: ['u8-visitaunt', 'u8-thisweekend'] },
      { context: 'El cielo está negro y tu amigo quiere salir sin paraguas.', npc: L('I don’t need an umbrella .', 'No necesito paraguas.'), answer: 'u8-clouds', wrong: ['u8-visitaunt', 'u7-lovelyday'] },
    ],
    'u8-l2': [
      { context: 'Tu vecina sube por la escalera cargada de bolsas.', npc: L('Oh , these bags are heavy !', '¡Uf, cómo pesan estas bolsas!'), answer: 'u8-illhelp', wrong: ['u8-fish', 'u8-sunnytomorrow'] },
      { context: 'El camarero espera tu pedido. Te apetece el pescado.', npc: L('Are you ready to order ?', '¿Ya saben qué van a pedir?'), answer: 'u8-fish', wrong: ['u8-illhelp', 'u8-wontbelate'] },
      { context: 'Tu jefe te recuerda que la reunión empieza a las nueve.', npc: L('The meeting is at nine .', 'La reunión es a las nueve.'), answer: 'u8-wontbelate', wrong: ['u8-sunnytomorrow', 'u8-fish'] },
    ],
    'u8-l3': [
      { context: 'Al salir de la oficina, propones a una compañera ir al pub.', npc: L('Phew ! What a long day !', '¡Uf! ¡Qué día más largo!'), answer: 'u8-fancy', wrong: ['u8-notbuy', 'u8-fish'] },
      { context: 'Hay una peli nueva y quieres verla con tu amigo.', npc: L('I’m bored .', 'Me aburro.'), answer: 'u8-shallwe', wrong: ['u8-illhelp', 'u8-visitaunt'] },
      { context: 'Tu amigo acepta ir al cine. Propones quedar a las siete.', npc: L('Good idea ! What time ?', '¡Buena idea! ¿A qué hora?'), answer: 'u8-meetatseven', wrong: ['u8-shallwe', 'u8-fancy'] },
    ],
    'u8-l4': [
      { context: 'Te invitan a una fiesta y te apetece mucho ir.', npc: 'u8-party', answer: 'u8-idlove', wrong: ['u8-afraid', 'u8-anothertime'] },
      { context: 'Te proponen tomar algo, pero esta noche trabajas.', npc: 'u8-fancy', answer: 'u8-afraid', wrong: ['u8-idlove', 'u8-soundsgreat'] },
      { context: 'Tu amiga propone un pícnic el sábado y te parece buena idea.', npc: L('Let’s have a picnic on Saturday !', '¡Hagamos un pícnic el sábado!'), answer: 'u8-soundsgreat', wrong: ['u8-afraid', 'u8-thisweekend'] },
    ],
  },
  turns: {
    'u8-c': [
      { npc: 'u8-thisweekend' },
      { me: { answer: L('On Saturday I’m going to visit my aunt .', 'El sábado voy a visitar a mi tía.'), wrong: ['u8-shallwe', 'u8-party'], phrase: 'u8-visitaunt', hint: 'El sábado vas a ver a tu tía.' } },
      { npc: L('Oh ! Would you like to come to a barbecue on Sunday ?', '¡Ah! ¿Te gustaría venir a una barbacoa el domingo?') },
      { me: { answer: 'u8-idlove', wrong: ['u8-notbuy', 'u8-clouds'], hint: 'Aceptas encantado.' } },
      { npc: L('Great ! It’ll be sunny , I think .', '¡Genial! Creo que hará sol.') },
      { me: { answer: L('Shall I bring a cake ?', '¿Llevo una tarta?'), wrong: ['u8-fish', 'u8-anothertime'], phrase: 'u8-shallwe', hint: 'Ofrécete a llevar una tarta.' } },
      { npc: L('Yes , please ! Let’s meet at my house at one .', '¡Sí, por favor! Quedamos en mi casa a la una.') },
      { me: { answer: 'u8-soundsgreat', wrong: ['u8-afraid', 'u8-thisweekend'], hint: 'Te parece perfecto.' } },
      { npc: L('Don’t be late !', '¡No llegues tarde!') },
      { me: { answer: L('I won’t . See you on Sunday !', 'Que no. ¡Nos vemos el domingo!'), wrong: ['u8-sunnytomorrow', 'u8-illhelp'], phrase: 'u8-wontbelate', hint: 'Prométele que serás puntual y despídete.' } },
    ],
  },
};

export default text;
