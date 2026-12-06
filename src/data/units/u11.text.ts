import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u11: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u11-idlike', 'I’d like a glass of water , please .', 'Querría un vaso de agua, por favor', 'I’d like es I would like: más educado que «I want». Va con un nombre o con to + verbo.'),
    P('u11-book', 'I’d like to {book|booking|books} a table .', 'Quería reservar una mesa', 'I’d like to + verbo. Book es reservar, además de libro.'),
    P('u11-anythingelse', 'Would you like anything else ?', '¿Desea algo más?', 'La pregunta de siempre en tiendas y bares. Anything else, algo más.'),
    P('u11-thatsall', 'No , that’s all , thanks .', 'No, nada más, gracias', 'That’s all, eso es todo. Para cerrar un pedido con educación.'),
    P('u11-couldyou', 'Could you help me , please ?', '¿Podría ayudarme, por favor?', 'Could you…? es la forma educada de pedir algo; Can you…?, la más directa.'),
    P('u11-sayagain', 'Could you say that again ?', '¿Podría repetirlo?', 'Más natural que «repeat». Si no entiendes algo: «Sorry, could you say that again?».'),
    P('u11-slowly', 'Could you speak more {slowly|slow|slowlier} ?', '¿Podría hablar más despacio?', 'Slowly, despacio: los adverbios suelen acabar en -ly. Más despacio, more slowly.'),
    P('u11-mind', 'Do you mind if I open the window ?', '¿Le importa si abro la ventana?', 'Do you mind…?, ¿le importa…? Si no le importa, contestará con un no: «No, not at all».'),
    P('u11-enjoy', 'I enjoy {working|to_work|work} with people .', 'Me gusta trabajar con gente', 'Enjoy, finish y mind llevan detrás el verbo en -ing: I enjoy working, nunca «I enjoy to work».'),
    P('u11-changejobs', 'I want to {change|changing|changed} jobs .', 'Quiero cambiar de trabajo', 'Want, decide, hope y need van con to + verbo. Change jobs, cambiar de trabajo, en plural.'),
    P('u11-goodat', 'I’m good at solving problems .', 'Se me da bien resolver problemas', 'Good at + -ing: detrás de una preposición, el verbo va siempre en -ing.'),
    P('u11-lookforward', 'I look forward to hearing from you .', 'Quedo a la espera de su respuesta', 'El final típico de un correo formal. Aquí to es una preposición, así que va con -ing.'),
    P('u11-howsitgoing', 'How’s it going ?', '¿Cómo va todo?', 'Saludo informal entre compañeros. Se contesta «Not bad, thanks» o «Good, you?».'),
    P('u11-busy', 'I’m really busy this week .', 'Esta semana voy muy liado', 'Busy, ocupado, con mucho lío. Really, muy, delante de un adjetivo.'),
    P('u11-tea', 'Shall I make some tea ?', '¿Hago té?', 'Shall I…? para ofrecerte a hacer algo. En una oficina británica, hacer té para todos es casi una obligación.'),
    P('u11-goodweekend', 'Have a good weekend !', '¡Buen fin de semana!', 'La despedida de los viernes. Se contesta «You too!».'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u11-w-meeting', '[meet]ing', 'reunión', 'n.', 'Be in a meeting, estar reunido. Have a meeting, tener una reunión.'),
    W('u11-w-colleague', '[col]league', 'compañero de trabajo', 'n.', 'Suena [ˈkɒliːɡ]: la ue final no se pronuncia.'),
    W('u11-w-boss', 'boss', 'jefe, jefa', 'n.', 'Informal. En un correo se dice manager.'),
    W('u11-w-customer', '[cus]tomer', 'cliente (de una tienda)', 'n.', 'El cliente de un abogado o de una agencia es a client.'),
    W('u11-w-salary', '[sa]lary', 'sueldo', 'n.', 'El sueldo anual. Lo que se cobra por horas es wages.'),
    W('u11-w-job', 'job', 'trabajo, empleo', 'n.', 'Contable: a job, two jobs. Work, el trabajo en general, es incontable.'),
    W('u11-w-manager', '[ma]nager', 'encargado, director', 'n.', 'La tónica va al principio: [ˈmænɪdʒə].'),
    W('u11-w-email', 'email', 'correo electrónico', 'n.', 'La tónica va en la e, que suena larga: [ˈiːmeɪl]. También es el verbo: email me, escríbeme.'),
    W('u11-w-deadline', '[dead]line', 'fecha límite, plazo', 'n.', 'Meet a deadline, cumplir un plazo.'),
    W('u11-w-interview', '[in]terview', 'entrevista', 'n.', 'A job interview, una entrevista de trabajo.'),
    W('u11-w-answer', '[an]swer', 'contestar', 'v.', 'La w no suena: [ˈɑːnsə]. Answer the phone, coger el teléfono.'),
    W('u11-w-arrive', 'ar[rive]', 'llegar', 'v.', 'Arrive at un sitio concreto; arrive in una ciudad o un país. Nunca «arrive to».'),
    W('u11-w-organise', '[or]ganise', 'organizar', 'v.', 'Con -ise en británico; en americano, organize.'),
    W('u11-w-explain', 'ex[plain]', 'explicar', 'v.', 'Explain something to someone: explícamelo es explain it to me, nunca «explain me».'),
    W('u11-w-send', 'send', 'enviar, mandar', 'v.', 'Irregular: send – sent – sent.'),
    W('u11-w-earn', 'earn', 'ganar (dinero)', 'v.', 'Ganar un partido o un premio es win.'),
    W('u11-w-apply', 'ap[ply]', 'solicitar (un puesto)', 'v.', 'Apply for a job, presentarse a un puesto de trabajo.'),
    W('u11-w-employ', 'em[ploy]', 'contratar, emplear', 'v.', 'Employer, la empresa que contrata; employee, el empleado.'),
    W('u11-w-retire', 're[tire]', 'jubilarse', 'v.', 'Retired, jubilado. No es retirar algo, que sería remove o withdraw.'),
    W('u11-w-print', 'print', 'imprimir', 'v.', 'La impresora es the printer.'),
  ],
  oral: {
    'u11-changejobs': { en: 'I wanna change jobs .', note: 'Want to se dice «wanna» en la conversación informal. Como gonna, se oye mucho y no se escribe.' },
  },
  respond: {
    'u11-l1': [
      { context: 'Estás en un restaurante y tienes sed.', npc: L('What would you like to drink ?', '¿Qué le pongo de beber?'), answer: 'u11-idlike', wrong: ['u11-book', 'u11-anythingelse'] },
      { context: 'Llamas a un restaurante para cenar allí el sábado.', npc: L('Good evening , The Red Lion .', 'Buenas noches, The Red Lion.'), answer: 'u11-book', wrong: ['u11-thatsall', 'u11-idlike'] },
      { context: 'Ya has pedido todo lo que querías en la panadería.', npc: 'u11-anythingelse', answer: 'u11-thatsall', wrong: ['u11-book', 'u4-eatin'] },
    ],
    'u11-l2': [
      { context: 'En la estación no puedes subir la maleta por la escalera.', npc: L('Are you OK there ?', '¿Todo bien?'), answer: 'u11-couldyou', wrong: ['u11-mind', 'u11-slowly'] },
      { context: 'No has oído bien el número del andén.', npc: L('It’s platform nine .', 'Es el andén nueve.'), answer: 'u11-sayagain', wrong: ['u11-couldyou', 'u11-mind'] },
      { context: 'En el tren hace mucho calor y la ventana está junto a otra pasajera.', npc: L('It’s very hot in here , isn’t it ?', 'Qué calor hace aquí, ¿verdad?'), answer: 'u11-mind', wrong: ['u11-slowly', 'u11-sayagain'] },
    ],
    'u11-l3': [
      { context: 'En una entrevista te preguntan qué te gusta de tu trabajo.', npc: L('What do you like about your job ?', '¿Qué te gusta de tu trabajo?'), answer: 'u11-enjoy', wrong: ['u11-changejobs', 'u11-lookforward'] },
      { context: 'Estás harto de tu trabajo y se lo cuentas a un amigo.', npc: L('How’s work ?', '¿Qué tal el trabajo?'), answer: 'u11-changejobs', wrong: ['u11-goodat', 'u11-enjoy'] },
      { context: 'En la entrevista te piden uno de tus puntos fuertes.', npc: L('What are you good at ?', '¿Qué se te da bien?'), answer: 'u11-goodat', wrong: ['u11-changejobs', 'u11-lookforward'] },
    ],
    'u11-l4': [
      { context: 'Te cruzas con un compañero en el pasillo. Vas a tope de trabajo.', npc: 'u11-howsitgoing', answer: L('Not bad , thanks . I’m really busy this week .', 'Bien, gracias. Esta semana voy muy liado.'), phrase: 'u11-busy', wrong: ['u11-goodweekend', 'u11-tea'] },
      { context: 'Tu compañera parece cansada y tú vas a la cocina de la oficina.', npc: L('I’m so tired today .', 'Hoy estoy agotada.'), answer: 'u11-tea', wrong: ['u11-goodweekend', 'u11-howsitgoing'] },
      { context: 'Viernes, cinco y media. Tu compañero se va a casa.', npc: L('Right , I’m off . Bye !', 'Bueno, me voy. ¡Adiós!'), answer: 'u11-goodweekend', wrong: ['u11-tea', 'u11-busy'] },
    ],
  },
  turns: {
    'u11-c': [
      { npc: L('Hi ! I’m Sophie . Welcome to the team !', '¡Hola! Soy Sophie. ¡Bienvenido al equipo!') },
      { me: { answer: L('Thanks ! Nice to meet you .', '¡Gracias! Encantado de conocerte.'), wrong: ['u11-thatsall', 'u11-lookforward'], phrase: 'u1-nicetomeet', hint: 'Salúdala.' } },
      { npc: L('Would you like a cup of tea ?', '¿Quieres una taza de té?') },
      { me: { answer: L('I’d like a coffee , please .', 'Prefiero un café, por favor.'), wrong: ['u11-mind', 'u11-goodweekend'], phrase: 'u11-idlike', hint: 'Prefieres café.' } },
      { npc: L('Sure . So , do you enjoy working in an office ?', 'Claro. Oye, ¿te gusta trabajar en una oficina?') },
      { me: { answer: 'u11-enjoy', wrong: ['u11-changejobs', 'u11-howsitgoing'], hint: 'Te gusta trabajar con gente.' } },
      { npc: L('Great ! Our first meeting is at ten . The boss speaks very fast …', '¡Genial! La primera reunión es a las diez. El jefe habla muy rápido…') },
      { me: { answer: 'u11-couldyou', wrong: ['u11-thatsall', 'u11-goodat'], hint: 'Pídele que te ayude.' } },
      { npc: L('Of course ! Don’t worry .', '¡Claro! No te preocupes.') },
    ],
  },
};

export default text;
