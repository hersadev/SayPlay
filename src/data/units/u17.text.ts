import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u17: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u17-seatbelt', 'You must wear a seatbelt .', 'Es obligatorio llevar el cinturón', 'Must, deber, tener que: una obligación fuerte o una norma. Va con el verbo sin to: must wear.'),
    P('u17-mum', 'I must call my mum .', 'Tengo que llamar a mi madre', 'Con I, must es una obligación que me pongo yo. Must no cambia: he must, she must.'),
    P('u17-mustbe', 'You must be tired .', 'Debes de estar cansado', 'Must sirve también para deducir: lo veo casi seguro. Debes de estar cansado.'),
    P('u17-mustsee', 'You must see this film !', '¡Tienes que ver esta peli!', 'Must para recomendar con entusiasmo: es buenísima, no te la pierdas.'),
    P('u17-smoke', 'You {mustn’t|not_must|mustn’t_to} smoke here .', 'Aquí no se puede fumar', 'Mustn’t (must not) prohíbe: no se puede, está prohibido. La primera t casi no suena: [ˈmʌsnt].'),
    P('u17-forget', 'I mustn’t forget her birthday .', 'No se me puede olvidar su cumpleaños', 'Mustn’t con I: algo que no me puedo permitir. Her, de ella.'),
    P('u17-park', 'You’re not allowed to park here .', 'Aquí no está permitido aparcar', 'Be allowed to, tener permiso. Not allowed habla de prohibiciones que pone otro: una ley, una norma.'),
    P('u17-photos', 'Am I allowed to take photos ?', '¿Se pueden hacer fotos?', 'Take photos, hacer fotos: en inglés se «cogen». Am I allowed to…?, ¿está permitido…?'),
    P('u17-come', 'You don’t have to {come|coming|to_come} .', 'No hace falta que vengas', 'Don’t have to no prohíbe: no hace falta, no es obligatorio. Mustn’t sí prohíbe.'),
    P('u17-payfirst', 'Do I have to pay now ?', '¿Tengo que pagar ahora?', 'Have to se pregunta con do: Do I have to…? Must casi no se usa en preguntas.'),
    P('u17-hadto', 'I {had|musted|must} to wait for an hour .', 'Tuve que esperar una hora', 'Must no tiene pasado: se dice had to, igual para todas las personas.'),
    P('u17-gotto', 'Sorry , I’ve got to go .', 'Perdona, me tengo que ir', 'Have got to es como have to, más informal y muy británico. Para despedirte con prisa.'),
    P('u17-rules', 'These are the house rules .', 'Estas son las normas de la casa', 'Rule, norma, regla. House rules, las normas de un piso compartido o de un albergue.'),
    P('u17-yourturn', 'It’s your turn to clean the bathroom .', 'Te toca limpiar el baño', 'It’s your turn, te toca. Turn, turno.'),
    P('u17-noise', 'Please keep the noise down after eleven .', 'Por favor, no hagáis ruido después de las once', 'Keep the noise down, no hacer ruido, bajar el volumen. Una norma de todo piso compartido.'),
    P('u17-taketurns', 'We take turns to buy milk .', 'Nos turnamos para comprar la leche', 'Take turns, turnarse. En un piso compartido británico, la leche es un asunto serio.'),
    P('u17-visa', 'Do I need a visa ?', '¿Necesito visado?', 'Need, necesitar, hacer falta. En inglés es visa; en español, visado.'),
    P('u17-gate', 'You have to show your passport at the gate .', 'Hay que enseñar el pasaporte en la puerta de embarque', 'Have to, la obligación que pone otro: una norma, una ley. Gate, puerta de embarque.'),
    P('u17-liquids', 'You can’t take liquids on the plane .', 'No se pueden llevar líquidos en el avión', 'Can’t también prohíbe, y es más corriente que mustn’t al hablar.'),
    P('u17-needprint', 'You needn’t print your ticket .', 'No hace falta imprimir el billete', 'Needn’t es como don’t have to: no hace falta. Hoy basta con el móvil.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u17-w-rule', 'rule', 'norma, regla', 'n.', 'Break the rules, saltarse las normas. As a rule, por lo general.'),
    W('u17-w-sign', 'sign', 'señal, cartel', 'n.', 'La g no suena: [saɪn]. También es firmar: sign here, firme aquí.'),
    W('u17-w-law', 'law', 'ley', 'n.', 'Against the law, ilegal. Suena [lɔː], como lo que hay al final de saw.'),
    W('u17-w-allowed', 'al[lowed]', 'permitido', 'adj.', 'Suena igual que aloud, en voz alta: [əˈlaʊd]. Dogs not allowed, no se admiten perros.'),
    W('u17-w-forbidden', 'for[bid]den', 'prohibido', 'adj.', 'Más fuerte y formal que not allowed. Se ve en carteles: Entry forbidden.'),
    W('u17-w-uniform', 'uniform', 'uniforme', 'n.', 'La tónica va en la u, que suena como you: [ˈjuːnɪfɔːm]. En el Reino Unido casi todos los colegios lo llevan.'),
    W('u17-w-seatbelt', '[seat]belt', 'cinturón de seguridad', 'n.', 'Fasten your seatbelt, abróchese el cinturón. Belt a secas es un cinturón.'),
    W('u17-w-helmet', '[hel]met', 'casco', 'n.', 'Wear a helmet, llevar casco.'),
    W('u17-w-permission', 'per[mis]sion', 'permiso (autorización)', 'n.', 'Ask for permission, pedir permiso. Un permiso para conducir es a licence.'),
    W('u17-w-licence', '[li]cence', 'carné, licencia', 'n.', 'A driving licence, un carné de conducir. En británico el nombre va con c; en americano, license.'),
    W('u17-w-flatmate', '[flat]mate', 'compañero de piso', 'n.', 'Británico. En americano, roommate, que en el Reino Unido es quien comparte habitación.'),
    W('u17-w-landlord', '[land]lord', 'casero', 'n.', 'El dueño del piso que alquilas. Si es una mujer, landlady.'),
    W('u17-w-rent', 'rent', 'alquiler', 'n.', 'Pay the rent, pagar el alquiler. También el verbo: rent a flat, alquilar un piso.'),
    W('u17-w-deposit', 'de[po]sit', 'fianza; depósito', 'n.', 'Al alquilar un piso se paga a deposit, normalmente de un mes.'),
    W('u17-w-noise', 'noise', 'ruido', 'n.', 'Make noise, hacer ruido. Noisy, ruidoso.'),
    W('u17-w-neighbour', '[neigh]bour', 'vecino, vecina', 'n.', 'La gh no suena: [ˈneɪbə]. Con -our en británico; neighbor en americano.'),
    W('u17-w-key', 'key', 'llave', 'n.', 'Suena [kiː], como la i larga de sea.'),
    W('u17-w-mess', 'mess', 'desorden, lío', 'n.', 'What a mess!, ¡qué desastre! Messy, desordenado.'),
    W('u17-w-share', 'share', 'compartir', 'v.', 'Share a flat, compartir piso. Rima con hair: [ʃeə].'),
    W('u17-w-fridge', 'fridge', 'nevera, frigorífico', 'n.', 'Abreviatura de refrigerator, que casi no se usa.'),
  ],
  oral: {
    'u17-gotto': { en: 'Sorry , I gotta go .', note: 'I’ve got to se dice «I gotta» en la conversación rápida: el ’ve casi desaparece y got to se funde. No se escribe así.' },
  },
  respond: {
    'u17-l1': [
      { context: 'Tu amigo se sube al coche y no se pone el cinturón.', npc: L('OK , let’s go !', '¡Venga, vámonos!'), answer: 'u17-seatbelt', wrong: ['u17-mustsee', 'u17-mum'] },
      { context: 'Hace una semana que no hablas con tu madre.', npc: L('What are you doing tonight ?', '¿Qué haces esta noche?'), answer: 'u17-mum', wrong: ['u17-mustbe', 'u17-seatbelt'] },
      { context: 'Tu compañera vuelve de un viaje de catorce horas.', npc: L('I’ve been travelling all day .', 'Llevo todo el día viajando.'), answer: 'u17-mustbe', wrong: ['u17-mum', 'u17-mustsee'] },
      { context: 'Ayer viste una peli buenísima y tu amigo no la conoce.', npc: L('Is that new film good ?', '¿Está bien esa peli nueva?'), answer: 'u17-mustsee', wrong: ['u17-seatbelt', 'u17-mustbe'] },
    ],
    'u17-l2': [
      { context: 'Trabajas en un hospital y un visitante saca un cigarrillo.', npc: L('Excuse me , have you got a light ?', 'Perdone, ¿tiene fuego?'), answer: 'u17-smoke', wrong: ['u17-park', 'u17-forget'] },
      { context: 'Mañana es el cumpleaños de tu novia.', npc: L('Don’t you have plans tomorrow ?', '¿No tenías planes mañana?'), answer: 'u17-forget', wrong: ['u17-photos', 'u17-smoke'] },
      { context: 'Un conductor deja el coche en la puerta de tu garaje.', npc: L('I’ll only be five minutes !', '¡Solo serán cinco minutos!'), answer: 'u17-park', wrong: ['u17-photos', 'u17-forget'] },
      { context: 'En un museo quieres hacer fotos y no ves ningún cartel.', npc: L('Welcome to the museum .', 'Bienvenido al museo.'), answer: 'u17-photos', wrong: ['u17-smoke', 'u17-park'] },
    ],
    'u17-l3': [
      { context: 'Tu amigo se ofrece a acompañarte al médico, pero no hace falta.', npc: L('I’ll come with you tomorrow .', 'Mañana te acompaño.'), answer: 'u17-come', wrong: ['u17-hadto', 'u17-payfirst'] },
      { context: 'Ayer en el médico esperaste una hora.', npc: L('How was the doctor’s ?', '¿Qué tal en el médico?'), answer: 'u17-hadto', wrong: ['u17-come', 'u17-gotto'] },
      { context: 'Se te hace tardísimo y tienes que irte ya.', npc: L('Would you like another coffee ?', '¿Quieres otro café?'), answer: 'u17-gotto', wrong: ['u17-payfirst', 'u17-hadto'] },
    ],
    'u17-l4': [
      { context: 'Le enseñas el piso a un nuevo compañero y le das una hoja.', npc: L('What’s this ?', '¿Qué es esto?'), answer: 'u17-rules', wrong: ['u17-taketurns', 'u17-yourturn'] },
      { context: 'Esta semana le toca a tu compañera limpiar el baño.', npc: L('Is anybody cleaning the bathroom this week ?', '¿Alguien limpia el baño esta semana?'), answer: 'u17-yourturn', wrong: ['u17-noise', 'u17-rules'] },
      { context: 'Un compañero nuevo pregunta si puede poner música por la noche.', npc: L('Can I play music in the evening ?', '¿Puedo poner música por la noche?'), answer: 'u17-noise', wrong: ['u17-yourturn', 'u17-taketurns'] },
      { context: 'Un amigo pregunta quién compra la leche en tu piso.', npc: L('Who buys the milk in your flat ?', '¿Quién compra la leche en tu piso?'), answer: 'u17-taketurns', wrong: ['u17-rules', 'u17-noise'] },
    ],
    'u17-l5': [
      { context: 'Vas a viajar a la India y no sabes qué papeles hacen falta.', npc: L('Can I help you ?', '¿En qué le puedo ayudar?'), answer: 'u17-visa', wrong: ['u17-needprint', 'u17-liquids'] },
      { context: 'Un pasajero pregunta qué tiene que enseñar en la puerta de embarque.', npc: L('Do I need my passport again ?', '¿Necesito otra vez el pasaporte?'), answer: 'u17-gate', wrong: ['u17-visa', 'u17-needprint'] },
      { context: 'Tu amigo quiere subir al avión con una botella grande de agua.', npc: L('I’ll take this water with me .', 'Me llevo esta agua.'), answer: 'u17-liquids', wrong: ['u17-gate', 'u17-visa'] },
      { context: 'Tu abuela quiere imprimir el billete de tren, pero lo tiene en el móvil.', npc: L('Where can I print my ticket ?', '¿Dónde puedo imprimir el billete?'), answer: 'u17-needprint', wrong: ['u17-liquids', 'u17-gate'] },
    ],
  },
  turns: {
    'u17-c': [
      { npc: L('Welcome ! These are the house rules . Have a look .', '¡Bienvenido! Estas son las normas de la casa. Échales un vistazo.') },
      { me: { answer: L('OK . Do I have to pay the rent now ?', 'Vale. ¿Tengo que pagar el alquiler ahora?'), wrong: ['u17-mustbe', 'u17-rules'], phrase: 'u17-payfirst', hint: 'Pregunta si tienes que pagar ya el alquiler.' } },
      { npc: L('No , you don’t have to pay until Friday .', 'No, no hace falta que pagues hasta el viernes.') },
      { me: { answer: L('Great . Am I allowed to have guests ?', 'Genial. ¿Puedo traer invitados?'), wrong: ['u17-smoke', 'u17-hadto'], phrase: 'u17-photos', hint: 'Pregunta si puedes traer invitados.' } },
      { npc: L('Sure , but you mustn’t make noise after eleven .', 'Claro, pero no se puede hacer ruido después de las once.') },
      { me: { answer: L('No problem . I’m very quiet .', 'Sin problema. Soy muy tranquilo.'), wrong: ['u17-mustsee', 'u17-mum'], phrase: null, hint: 'Eres muy tranquilo.' } },
      { npc: L('Perfect . Oh , and it’s your turn to buy milk !', 'Perfecto. ¡Ah, y te toca comprar la leche!') },
      { me: { answer: L('Already ? OK , I must go to the shop , then .', '¿Ya? Vale, entonces tengo que ir a la tienda.'), wrong: ['u17-visa', 'u17-come'], phrase: 'u17-mum', hint: 'Tienes que ir a la tienda.' } },
    ],
  },
};

export default text;
