import type { UoeItem } from '../types';

/*
 * Ejercicios con el formato del Use of English del First, escritos a mano y repartidos por las
 * lecciones de frases desde el B2. Cada uno practica la gramática de su lección:
 *
 *   T: transformación con palabra dada. La frase de partida, la palabra (que no cambia) y la
 *      nueva frase con el hueco. Entre dos y cinco palabras, como en el examen.
 *   F: formación de palabras. La frase con el hueco y la palabra de la que sale la respuesta.
 *   C: open cloze. Una sola palabra, sin opciones.
 *   E: error típico del hispanohablante. La palabra que está mal (o sobra) entre corchetes y su
 *      corrección ('' si sobra).
 *
 * Varias respuestas válidas van separadas por |: 'used to live|used to be living'. Las
 * equivocadas, para elegir cuando no se escribe, también: ninguna puede valer.
 */
const alts = (s: string) => s.split('|').map((x) => x.trim());

const T = (id: string, lesson: string, source: string, key: string, text: string, answer: string, wrong: string, es: string, note: string): UoeItem => ({ id, lesson, kind: 'transform', source, key, text, answer: alts(answer), wrong: alts(wrong), es, note });
const F = (id: string, lesson: string, text: string, key: string, answer: string, wrong: string, es: string, note: string): UoeItem => ({ id, lesson, kind: 'wordForm', key, text, answer: alts(answer), wrong: alts(wrong), es, note });
const C = (id: string, lesson: string, text: string, answer: string, wrong: string, es: string, note: string): UoeItem => ({ id, lesson, kind: 'cloze', text, answer: alts(answer), wrong: alts(wrong), es, note });
const E = (id: string, lesson: string, text: string, answer: string, es: string, note: string): UoeItem => ({ id, lesson, kind: 'error', text, answer: [answer], wrong: [], es, note });

export const UOE: UoeItem[] = [
  // Oxford · I used to…
  T('u20-t1', 'u20-l1', 'I lived in Oxford when I was a student, but I don’t now.', 'used', 'I ___ in Oxford when I was a student .', 'used to live', 'use to live|was used to living', 'Vivía en Oxford cuando era estudiante', 'Used to + verbo para lo que pasaba antes y ya no. Was used to living sería «estaba acostumbrado a vivir».'),
  E('u20-e1', 'u20-l1', 'I didn’t [used] to like tea .', 'use', 'Antes no me gustaba el té', 'Con did, use va sin -d: didn’t use to. El pasado ya lo lleva el auxiliar.'),
  T('u20-t2', 'u20-l2', 'Driving on the left is still strange for me.', 'used', 'I’m still not ___ on the left .', 'used to driving', 'used to drive|use to driving', 'Todavía no estoy acostumbrado a conducir por la izquierda', 'Be used to + -ing: estar acostumbrado. To es una preposición, así que el verbo va en -ing.'),
  C('u20-c1', 'u20-l2', 'It took me months to get used ___ the food .', 'to', 'for|at', 'Tardé meses en acostumbrarme a la comida', 'Get used to, siempre con to: acostumbrarse a algo.'),
  C('u20-c2', 'u20-l3', 'My tutor , ___ name I can’t remember , was Scottish .', 'whose', 'who|which', 'Mi tutor, cuyo nombre no recuerdo, era escocés', 'Whose + nombre es cuyo. Who’s, con apóstrofo, es who is: suenan igual.'),
  E('u20-e2', 'u20-l3', 'My brother , [that] lives in York , is a teacher .', 'who', 'Mi hermano, que vive en York, es profesor', 'Entre comas no vale that: who para personas y which para cosas.'),
  F('u20-f1', 'u20-l4', 'I have very happy ___ of my time in Oxford .', 'memory', 'memories', 'memorys|memorials', 'Tengo muy buenos recuerdos de mi época en Oxford', 'Fíjate en si el hueco pide plural: memories. La y detrás de consonante pasa a ies.'),
  T('u20-t3', 'u20-l4', 'There was a cinema here before, but not now.', 'be', 'There used ___ a cinema here .', 'to be', 'being|to been', 'Aquí antes había un cine', 'There used to be, antes había. Detrás de used to, el verbo sin más.'),
  // Brighton · If only…
  T('u21-t1', 'u21-l1', 'I didn’t know about the party, so I didn’t go.', 'known', 'I would have gone to the party if I ___ about it .', 'had known', 'knew|have known', 'Habría ido a la fiesta si lo hubiera sabido', 'Tercer condicional: en la parte del if va el past perfect, had known.'),
  F('u21-f1', 'u21-l1', 'It was a ___ day at the beach , so we left early .', 'disaster', 'disastrous', 'disasterous|disastered', 'Fue un día desastroso en la playa, así que nos fuimos pronto', 'Disaster → disastrous: el adjetivo pierde la e. Un error de ortografía muy típico.'),
  T('u21-t2', 'u21-l2', 'I’m sorry I can’t speak Welsh.', 'wish', 'I ___ speak Welsh .', 'wish I could', 'wish I can|wish I would', 'Ojalá supiera hablar galés', 'Wish + could para lo que te gustaría saber o poder hacer.'),
  E('u21-e1', 'u21-l2', 'I wish I [have] more free time .', 'had', 'Ojalá tuviera más tiempo libre', 'Wish + pasado para el presente: I wish I had, nunca «I wish I have».'),
  T('u21-t3', 'u21-l3', 'It was a mistake to buy that coat.', 'should', 'I ___ that coat .', 'should not have bought', 'should not buy|should have bought', 'No debería haber comprado ese abrigo', 'Should not have + participio: lo que fue un error. La palabra dada no cambia, pero al escribirlo vale shouldn’t.'),
  C('u21-c1', 'u21-l3', 'If ___ I had listened to my mum !', 'only', 'just|even', '¡Ojalá le hubiera hecho caso a mi madre!', 'If only, ojalá, para lamentar algo del pasado con past perfect.'),
  C('u21-c2', 'u21-l4', 'It could ___ been much worse .', 'have', 'of|had', 'Podría haber sido mucho peor', 'Could have + participio. Al hablar suena couldve, y por eso hay quien escribe «could of»: es un error.'),
  F('u21-f2', 'u21-l4', '___ , the train was late too , so we caught it .', 'luck', 'Luckily', 'Lucky|Luckly', 'Por suerte, el tren también llevaba retraso, así que lo cogimos', 'Luck → lucky → luckily: el adverbio cambia la y por i.'),
  E('u21-e2', 'u21-l5', 'There’s no point [to_worry] about it .', 'worrying', 'No sirve de nada preocuparse por eso', 'There’s no point + -ing: no tiene sentido hacer algo.'),
  // Bath · It must have been…
  T('u22-t1', 'u22-l1', 'I’m sure that isn’t Tom’s car.', 'be', 'That ___ Tom’s car .', 'can’t be', 'mustn’t be|doesn’t be', 'Ese no puede ser el coche de Tom', 'Lo contrario de must be es can’t be. Mustn’t es prohibir, no deducir.'),
  C('u22-c1', 'u22-l1', 'She ___ be at home : the lights are on .', 'must', 'can|has', 'Debe de estar en casa: hay luz', 'Must para deducir algo con casi total seguridad, por lo que ves.'),
  T('u22-t2', 'u22-l2', 'I’m sure someone took my bike.', 'must', 'Someone ___ my bike .', 'must have taken', 'must take|must have took', 'Alguien ha tenido que llevarse mi bici', 'Must have + participio para deducir el pasado. Take – took – taken.'),
  T('u22-t3', 'u22-l2', 'Perhaps she forgot about the meeting.', 'might', 'She ___ about the meeting .', 'might have forgotten', 'might forgot|might have forgot', 'Puede que se le olvidara la reunión', 'Might have + participio: una posibilidad sobre el pasado. Forget – forgot – forgotten.'),
  F('u22-f1', 'u22-l3', 'The police found no ___ that he was there .', 'evident', 'evidence', 'evidences|evidently', 'La policía no encontró pruebas de que estuviera allí', 'Evident → evidence. Es incontable: nunca «evidences».'),
  E('u22-e1', 'u22-l3', 'The police are looking for [an] evidence .', '', 'La policía está buscando pruebas', 'Evidence es incontable: sin a ni an y sin plural. Para contar, a piece of evidence.'),
  C('u22-c2', 'u22-l4', 'She’s bound ___ know the answer .', 'to', 'for|of', 'Seguro que ella sabe la respuesta', 'Be bound to + verbo: es casi seguro que…'),
  F('u22-f2', 'u22-l4', 'It’s highly ___ that he’ll come : he’s ill .', 'likely', 'unlikely', 'dislikely|unlikable', 'Es muy poco probable que venga: está enfermo', 'El contrario de likely se forma con un-: unlikely. Highly unlikely, muy poco probable.'),
  E('u22-e2', 'u22-l5', 'That [has] sense .', 'makes', 'Eso tiene sentido', 'Make sense, nunca «have sense».'),
  // Manchester · I’d like to complain
  T('u23-t1', 'u23-l1', 'A hairdresser cut my hair yesterday.', 'had', 'I ___ yesterday .', 'had my hair cut', 'had cut my hair|have my hair cut', 'Ayer me corté el pelo en la peluquería', 'Have something done: had + la cosa + el participio. Had cut my hair sería que te lo cortaste tú.'),
  E('u23-e1', 'u23-l1', 'We had our kitchen [paint] last month .', 'painted', 'Nos pintaron la cocina el mes pasado', 'Have something done: detrás de la cosa va el participio, painted.'),
  F('u23-f1', 'u23-l2', 'I’d like to make a ___ about the service .', 'complain', 'complaint', 'complaining|complainment', 'Quiero poner una reclamación sobre el servicio', 'Complain es el verbo; complaint, el nombre. Make a complaint.'),
  C('u23-c1', 'u23-l2', 'The phone stopped working , so they gave me my money ___ .', 'back', 'again|return', 'El móvil dejó de funcionar, así que me devolvieron el dinero', 'Give someone their money back, devolverle el dinero.'),
  E('u23-e2', 'u23-l3', 'I look forward to [hear] from you .', 'hearing', 'Quedo a la espera de su respuesta', 'Look forward to + -ing: to es una preposición.'),
  T('u23-t2', 'u23-l3', 'Please could you send me a new one?', 'grateful', 'I would be ___ send me a new one .', 'grateful if you could', 'grateful for you to|grateful that you can', 'Le agradecería que me enviara uno nuevo', 'I would be grateful if you could…, la fórmula educada de las cartas formales.'),
  F('u23-f2', 'u23-l4', 'Please bring a document with your ___ on it .', 'sign', 'signature', 'signing|signal', 'Traiga un documento con su firma, por favor', 'Sign → signature, la firma. Signal es una señal.'),
  C('u23-c2', 'u23-l4', 'You need to fill ___ this form .', 'in', 'up|on', 'Tiene que rellenar este formulario', 'Fill in, rellenar, en británico. Fill up es llenar del todo, como el depósito.'),
  // Edinburgh · Although…
  T('u24-t1', 'u24-l1', 'It was raining, but we went out.', 'although', 'We went out ___ raining .', 'although it was', 'although was|despite it was', 'Salimos aunque llovía', 'Although va con una frase completa, con sujeto y verbo: although it was raining.'),
  E('u24-e1', 'u24-l1', 'Although it was late , [but] we stayed .', '', 'Aunque era tarde, nos quedamos', 'Although y but no van juntos: con although basta.'),
  T('u24-t2', 'u24-l2', 'Although it rained, the show went on.', 'despite', 'The show went on ___ rain .', 'despite the', 'despite of the|despite it', 'El espectáculo siguió a pesar de la lluvia', 'Despite va con un nombre y sin of: despite the rain.'),
  E('u24-e2', 'u24-l2', 'Despite [of] the cold , we swam .', '', 'A pesar del frío, nos bañamos', 'Despite va sin of. In spite of, en cambio, sí lo lleva.'),
  C('u24-c1', 'u24-l3', 'My sister loves the city , ___ I prefer the country .', 'whereas|while', 'despite|unlike', 'A mi hermana le encanta la ciudad, mientras que yo prefiero el campo', 'Whereas o while unen dos frases que se oponen. Despite y unlike van con un nombre.'),
  F('u24-f1', 'u24-l3', 'The two cities are very ___ .', 'differ', 'different', 'difference|differently', 'Las dos ciudades son muy distintas', 'Differ → different (adjetivo) → difference (nombre). Detrás de very va el adjetivo.'),
  F('u24-f2', 'u24-l4', 'We had a ___ time at the festival .', 'wonder', 'wonderful', 'wonderous|wondering', 'Lo pasamos de maravilla en el festival', 'Wonder → wonderful, con una sola l al final, como todos los adjetivos en -ful.'),
  E('u24-e3', 'u24-l4', 'The tickets were expensive , [however] we bought them .', 'but', 'Las entradas eran caras, pero las compramos', 'However no une dos frases con una coma: empieza una frase nueva. Para unirlas, but.'),
  E('u24-e4', 'u24-l5', 'It depends [of] the weather .', 'on', 'Depende del tiempo', 'Depend on, nunca «depend of». Uno de los errores más típicos.'),
  // York · He denied it
  T('u25-t1', 'u25-l1', '“I didn’t break the window,” said Jack.', 'denied', 'Jack ___ the window .', 'denied breaking|denied having broken', 'denied to break|denied break', 'Jack negó haber roto la ventana', 'Deny + -ing. Having broken también vale: deja claro que es algo anterior.'),
  E('u25-e1', 'u25-l1', 'Tom suggested [to_go] to the cinema .', 'going', 'Tom propuso ir al cine', 'Suggest + -ing, nunca suggest to + verbo.'),
  T('u25-t2', 'u25-l2', '“I’ll call you tomorrow,” she said to me.', 'promised', 'She ___ me the next day .', 'promised to call', 'promised calling|promised me to call', 'Me prometió que me llamaría al día siguiente', 'Promise + to + verbo. Al pasarlo al estilo indirecto, tomorrow se convierte en the next day.'),
  C('u25-c1', 'u25-l2', 'He refused ___ pay the bill .', 'to', 'for|of', 'Se negó a pagar la cuenta', 'Refuse to + verbo: negarse a. Refuse no lleva of ni for.'),
  T('u25-t3', 'u25-l3', '“Don’t touch the paint,” he told us.', 'not', 'He warned us ___ the paint .', 'not to touch', 'not touch|don’t to touch', 'Nos advirtió que no tocáramos la pintura', 'Warn someone not to + verbo: la negación va delante de to.'),
  F('u25-f1', 'u25-l3', 'She made a formal ___ against her boss .', 'accuse', 'accusation', 'accusing|accusement', 'Presentó una acusación formal contra su jefe', 'Accuse → accusation. El sufijo -ation forma muchos nombres: invitation, explanation.'),
  E('u25-e2', 'u25-l4', 'She [said] me she was tired .', 'told', 'Me dijo que estaba cansada', 'Say no lleva a quién; tell, sí: she told me.'),
  C('u25-c2', 'u25-l4', 'They asked me ___ I was okay .', 'if|whether', 'that|what', 'Me preguntaron si estaba bien', 'Pregunta de sí o no en estilo indirecto: if o whether.'),
  F('u25-f2', 'u25-l5', '___ , the show has been cancelled .', 'apparent', 'Apparently', 'Apparent|Apparence', 'Por lo visto, han cancelado el espectáculo', 'Apparent → apparently: el adverbio que abre un cotilleo.'),
  // Cardiff · This time next year
  T('u26-t1', 'u26-l1', 'At ten tomorrow, I’m on a plane to Cardiff.', 'flying', 'At ten tomorrow , I ___ to Cardiff .', 'will be flying', 'will have flying|be flying', 'Mañana a las diez estaré volando a Cardiff', 'Future continuous: will be + -ing, lo que estará en marcha en ese momento.'),
  E('u26-e1', 'u26-l1', 'This time tomorrow , I’ll be [lie] on a beach .', 'lying', 'Mañana a estas horas estaré tumbado en una playa', 'Will be + -ing. Lie hace lying: la ie pasa a y.'),
  C('u26-c1', 'u26-l2', '___ the end of the year , I’ll have finished .', 'By', 'Until|In', 'Para final de año, habré terminado', 'By + un momento: para entonces ya estará hecho. Until es hasta, mientras dura algo.'),
  T('u26-t2', 'u26-l2', 'I’ll finish the report before Friday.', 'finished', 'I ___ the report by Friday .', 'will have finished', 'will finished|have finished', 'Habré terminado el informe para el viernes', 'Future perfect: will have + participio, con by y una fecha.'),
  F('u26-f1', 'u26-l3', 'There’s a strong ___ that prices will rise .', 'likely', 'likelihood', 'likelyhood|likehood', 'Hay muchas probabilidades de que suban los precios', 'Likely → likelihood: la y pasa a i delante de -hood.'),
  C('u26-c2', 'u26-l3', 'The train is ___ to leave , so hurry up !', 'about', 'near|close', 'El tren está a punto de salir, así que date prisa', 'Be about to + verbo: estar a punto de.'),
  E('u26-e2', 'u26-l4', 'I [won’t_probably] go to the party .', 'probably won’t', 'Seguramente no iré a la fiesta', 'Probably va delante de won’t, pero detrás de will: I’ll probably go.'),
  F('u26-f2', 'u26-l4', 'Nobody knows what will happen : the future is ___ .', 'predict', 'unpredictable', 'predictable|unpredicted', 'Nadie sabe qué pasará: el futuro es impredecible', 'Predict → predictable → unpredictable: un prefijo y un sufijo a la vez.'),
  // Cambridge · El simulacro
  C('u27-c1', 'u27-l1', 'Could you ___ me a favour ?', 'do', 'make|give', '¿Me haces un favor?', 'Do someone a favour, hacerle un favor a alguien. Con do, no con make.'),
  C('u27-c2', 'u27-l1', 'I always ___ mistakes with prepositions .', 'make', 'do|have', 'Siempre me equivoco con las preposiciones', 'Make a mistake, equivocarse. Nunca «do a mistake».'),
  C('u27-c3', 'u27-l2', 'It was ___ cold that we stayed in .', 'so', 'such|too', 'Hacía tanto frío que nos quedamos en casa', 'So + adjetivo + that. Such va con un nombre: such a cold day.'),
  C('u27-c4', 'u27-l2', 'She’s used to working long hours , ___ she ?', 'isn’t', 'doesn’t|wasn’t', 'Está acostumbrada a trabajar muchas horas, ¿verdad?', 'La coletilla repite el verbo en negativa: she is → isn’t she?'),
  F('u27-f1', 'u27-l3', 'Many young people are ___ and can’t find work .', 'employ', 'unemployed', 'employed|unemployment', 'Muchos jóvenes están en paro y no encuentran trabajo', 'Lee la frase entera: can’t find work pide un contrario, unemployed.'),
  F('u27-f2', 'u27-l3', 'He was very ___ and broke three glasses .', 'care', 'careless', 'careful|caring', 'Fue muy descuidado y rompió tres vasos', 'Care → careless (sin cuidado) o careful (con cuidado): el contexto decide.'),
  T('u27-t1', 'u27-l4', 'If you don’t hurry, you’ll miss the train.', 'unless', 'You’ll miss the train ___ .', 'unless you hurry|unless you hurry up', 'unless you don’t hurry|if you hurry', 'Perderás el tren si no te das prisa', 'Unless es if not: detrás, la frase en afirmativa. Unless you don’t sería una doble negación.'),
  T('u27-t2', 'u27-l4', 'I prefer to stay at home tonight.', 'rather', 'I ___ at home tonight .', 'would rather stay', 'would rather to stay|would prefer stay', 'Prefiero quedarme en casa esta noche', 'Would rather + verbo sin to. Prefer, en cambio, va con to: I’d prefer to stay.'),
  E('u27-e1', 'u27-l5', 'Both pictures [shows] people at work .', 'show', 'Las dos fotos muestran a gente trabajando', 'Both va con plural: both pictures show, sin -s.'),
  E('u27-e2', 'u27-l5', 'In this picture , people [is] working outside .', 'are', 'En esta foto, la gente está trabajando al aire libre', 'People es plural en inglés: people are, nunca «people is».'),
  E('u27-e3', 'u27-l5', 'I [have] twenty-five years old .', 'am', 'Tengo veinticinco años', 'La edad va con be: I am twenty-five (years old). Nunca «I have twenty-five years».'),
];

export const UOE_BY_ID: Record<string, UoeItem> = Object.fromEntries(UOE.map((u) => [u.id, u]));
