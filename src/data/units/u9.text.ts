import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u9: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u9-matter', 'What’s the matter ?', '¿Qué te pasa?', 'Para preguntar qué le pasa a alguien. El médico dirá también «What seems to be the problem?».'),
    P('u9-headache', 'I’ve got a headache .', 'Me duele la cabeza', 'Los dolores en -ache van con have got y a: a headache, a stomach ache, a toothache.'),
    P('u9-back', 'My back hurts .', 'Me duele la espalda', 'Hurt, doler: lo que duele es el sujeto. My back hurts, nunca «it hurts me the back».'),
    P('u9-feelwell', 'I don’t feel well .', 'No me encuentro bien', 'Feel well, encontrarse bien. Ill es enfermo; sick, con ganas de vomitar: I feel sick.'),
    P('u9-stayinbed', 'You should stay in bed .', 'Deberías quedarte en la cama', 'Should + verbo en su forma base, para aconsejar. Sin to: «should to» está mal.'),
    P('u9-shouldnt', 'You {shouldn’t|don’t_should|shouldn’t_to} work today .', 'Hoy no deberías trabajar', 'La negativa es shouldn’t, sin do. Should no cambia con he o she: he should, nunca «he shoulds».'),
    P('u9-shouldi', 'Should I see a doctor ?', '¿Debería ir al médico?', 'En la pregunta, should va delante del sujeto. See a doctor, ir al médico; el de cabecera es el GP.'),
    P('u9-water', 'Drink lots of water .', 'Bebe mucha agua', 'Lots of, mucho o muchos, en frases afirmativas. Un poco más formal: a lot of.'),
    P('u9-pills', 'I {have|must|has} to take these pills .', 'Tengo que tomarme estas pastillas', 'Have to + verbo: tener que, por obligación. Con he y she, has to.'),
    P('u9-doesnthaveto', 'She doesn’t have to go to work .', 'No tiene que ir a trabajar (ella)', 'Don’t have to es no tener que, no hace falta. No es una prohibición.'),
    P('u9-appointment', 'Do I have to make an appointment ?', '¿Tengo que pedir cita?', 'La pregunta de have to lleva do: Do I have to…? Make an appointment, pedir cita.'),
    P('u9-twice', 'Take one tablet twice a day .', 'Tome una pastilla dos veces al día', 'Once, una vez; twice, dos veces; three times, tres veces. A day, al día.'),
    P('u9-cold', 'Have you got anything for a cold ?', '¿Tiene algo para el resfriado?', 'Anything for…, algo para… Have a cold, estar resfriado; flu es la gripe.'),
    P('u9-prescription', 'Do I need a prescription ?', '¿Necesito receta?', 'Prescription, receta médica. Recipe es la receta de cocina.'),
    P('u9-allergic', 'I’m {allergic|allergy|allergics} to penicillin .', 'Soy alérgico a la penicilina', 'Allergic to, alérgico a: con to. Se pronuncia [əˈlɜːdʒɪk], con la tónica en la segunda sílaba.'),
    P('u9-getwell', 'Get well soon !', '¡Que te mejores!', 'Para desear que alguien se recupere. Es lo que se escribe en las tarjetas.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u9-w-head', 'head', 'cabeza', 'n.', 'La ea suena como una e corta: [hed].'),
    W('u9-w-stomach', '[sto]mach', 'estómago; tripa', 'n.', 'La ch suena [k] y la o como una a corta: [ˈstʌmək].'),
    W('u9-w-back', 'back', 'espalda', 'n.', 'También es atrás: come back, volver.'),
    W('u9-w-arm', 'arm', 'brazo', 'n.', 'La r no suena: [ɑːm].'),
    W('u9-w-leg', 'leg', 'pierna', 'n.', 'De una mesa, la pata.'),
    W('u9-w-hand', 'hand', 'mano', 'n.', 'Con la h aspirada, como un suspiro: [hænd].'),
    W('u9-w-foot', 'foot', 'pie', 'n.', 'Plural irregular: feet. Con u corta: [fʊt].'),
    W('u9-w-knee', 'knee', 'rodilla', 'n.', 'La k no suena: [niː]. Igual que en know o knife.'),
    W('u9-w-throat', 'throat', 'garganta', 'n.', 'A sore throat, dolor de garganta.'),
    W('u9-w-tooth', 'tooth', 'diente, muela', 'n.', 'Plural irregular: teeth. Brush your teeth, lavarse los dientes.'),
    W('u9-w-nurse', 'nurse', 'enfermero, enfermera', 'n.', 'La ur suena como en girl: [nɜːs].'),
    W('u9-w-medicine', '[me]dicine', 'medicina, medicamento', 'n.', 'En británico casi siempre con dos sílabas al hablar: [ˈmedsn].'),
    W('u9-w-pill', 'pill', 'pastilla', 'n.', 'Más formal, a tablet. The pill es también la píldora anticonceptiva.'),
    W('u9-w-fever', '[fe]ver', 'fiebre', 'n.', 'Al hablar se dice más «I’ve got a temperature».'),
    W('u9-w-cough', 'cough', 'tos', 'n.', 'La gh suena [f]: [kɒf]. También es toser.'),
    W('u9-w-flu', 'flu', 'gripe', 'n.', 'Con the: I’ve got the flu. Es la forma corta de influenza.'),
    W('u9-w-ill', 'ill', 'enfermo', 'adj.', 'Va detrás del verbo: she’s ill. Delante de un nombre se usa sick: a sick child.'),
    W('u9-w-sick', 'sick', 'mareado, con náuseas', 'adj.', 'I feel sick, tengo ganas de vomitar. Sick of, harto de.'),
    W('u9-w-dentist', '[den]tist', 'dentista', 'n.', 'Go to the dentist’s, ir al dentista.'),
    W('u9-w-hospital', '[hos]pital', 'hospital', 'n.', 'In hospital, ingresado, sin the: es británico. La sanidad pública es el NHS.'),
  ],
  respond: {
    'u9-l1': [
      { context: 'Tu compañero te ve con mala cara. Te duele mucho la cabeza.', npc: 'u9-matter', answer: 'u9-headache', wrong: ['u9-back', 'u6-itwasgreat'] },
      { context: 'Has movido muebles todo el día y te duele la espalda.', npc: L('Are you OK ?', '¿Estás bien?'), answer: 'u9-back', wrong: ['u9-headache', 'u7-lovelyday'] },
      { context: 'Te vas a casa a mediodía y tu jefa te pregunta por qué.', npc: L('Are you going home ?', '¿Te vas a casa?'), answer: L('Yes , I don’t feel well .', 'Sí, no me encuentro bien.'), phrase: 'u9-feelwell', wrong: ['u9-matter', 'u8-soundsgreat'] },
    ],
    'u9-l2': [
      { context: 'Tu amigo tiene fiebre y quiere ir a trabajar.', npc: L('I’ve got a temperature , but I’m going to work .', 'Tengo fiebre, pero voy a trabajar.'), answer: 'u9-shouldnt', wrong: ['u9-shouldi', 'u8-meetatseven'] },
      { context: 'Llevas una semana con tos y no se te pasa.', npc: L('That cough sounds bad .', 'Esa tos suena fatal.'), answer: 'u9-shouldi', wrong: ['u9-water', 'u8-idlove'] },
      { context: 'Tu hermano tiene la gripe y te pide consejo.', npc: L('I feel terrible . What should I do ?', 'Me encuentro fatal. ¿Qué hago?'), answer: 'u9-stayinbed', wrong: ['u9-shouldi', 'u9-back'] },
    ],
    'u9-l3': [
      { context: 'Ya estás mejor, pero el médico te ha recetado unas pastillas.', npc: L('Are you better now ?', '¿Ya estás mejor?'), answer: L('Yes , but I have to take these pills .', 'Sí, pero tengo que tomarme estas pastillas.'), phrase: 'u9-pills', wrong: ['u9-appointment', 'u9-matter'] },
      { context: 'Tu amiga Emma está de vacaciones esta semana.', npc: L('Is Emma at work today ?', '¿Está Emma hoy en el trabajo?'), answer: L('No , she doesn’t have to go to work this week .', 'No, esta semana no tiene que ir a trabajar.'), phrase: 'u9-doesnthaveto', wrong: ['u9-twice', 'u9-pills'] },
      { context: 'Llamas al centro de salud y no sabes si puedes ir sin cita.', npc: L('Good morning , Hill Street Surgery .', 'Buenos días, centro de salud de Hill Street.'), answer: 'u9-appointment', wrong: ['u9-doesnthaveto', 'u9-shouldnt'] },
    ],
    'u9-l4': [
      { context: 'Estás resfriado y entras en una farmacia.', npc: L('Hello , can I help you ?', 'Hola, ¿le ayudo?'), answer: 'u9-cold', wrong: ['u9-getwell', 'u9-allergic'] },
      { context: 'La farmacéutica te ofrece un antibiótico con penicilina.', npc: L('Take this twice a day .', 'Tómese esto dos veces al día.'), answer: 'u9-allergic', wrong: ['u9-getwell', 'u9-cold'] },
      { context: 'Tu compañera de trabajo está en casa con gripe y te escribe.', npc: L('I’ve got the flu . I’m in bed .', 'Tengo la gripe. Estoy en la cama.'), answer: 'u9-getwell', wrong: ['u9-prescription', 'u9-allergic'] },
    ],
  },
  turns: {
    'u9-c': [
      { npc: L('Hello . Please sit down . What’s the matter ?', 'Hola. Siéntese, por favor. ¿Qué le pasa?') },
      { me: { answer: 'u9-headache', wrong: ['u9-getwell', 'u9-shouldi'], hint: 'Te duele la cabeza.' } },
      { npc: L('Have you got a temperature ?', '¿Tiene fiebre?') },
      { me: { answer: L('Yes , and I don’t feel well .', 'Sí, y no me encuentro bien.'), wrong: ['u9-twice', 'u9-water'], phrase: 'u9-feelwell', hint: 'Sí, y te encuentras mal.' } },
      { npc: L('It’s the flu . You should stay in bed for three days .', 'Es la gripe. Debería quedarse en la cama tres días.') },
      { me: { answer: L('Do I have to take anything ?', '¿Tengo que tomar algo?'), wrong: ['u9-back', 'u9-prescription'], phrase: 'u9-appointment', hint: 'Pregunta si tienes que tomar algo.' } },
      { npc: L('Yes . Take this medicine twice a day .', 'Sí. Tómese este medicamento dos veces al día.') },
      { me: { answer: 'u9-allergic', wrong: ['u9-matter', 'u9-shouldnt'], hint: 'Avisa de que eres alérgico a la penicilina.' } },
      { npc: L('Don’t worry , it’s paracetamol . Get well soon !', 'Tranquilo, es paracetamol. ¡Que se mejore!') },
      { me: { answer: L('Thank you , doctor .', 'Gracias, doctora.'), wrong: ['u9-getwell', 'u9-cold'], phrase: 'u1-thankyou', hint: 'Dale las gracias.' } },
    ],
  },
};

export default text;
