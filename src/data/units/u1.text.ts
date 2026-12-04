import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u1: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u1-hello', 'Hello !', 'Hola', 'Vale a cualquier hora y con cualquiera; entre amigos, más corto: «Hi!». La h suena: es un soplo suave, no la j española.'),
    P('u1-goodmorning', 'Good morning !', 'Buenos días', 'Hasta mediodía. Por la tarde, «Good afternoon!». Entre amigos basta con «Morning!».'),
    P('u1-goodafternoon', 'Good afternoon !', 'Buenas tardes', 'De mediodía a las cinco o las seis. Suena algo formal: en una tienda o en una reunión.'),
    P('u1-goodevening', 'Good evening !', 'Buenas noches (al llegar)', 'Desde las cinco o las seis de la tarde, solo para saludar. Al irse a dormir se dice «Good night».'),
    P('u1-howareyou', 'How are you ?', '¿Cómo estás?', 'Casi un saludo: se contesta rápido y con una frase corta. Vale para tú y para usted, porque el inglés no los distingue.'),
    P('u1-fine', 'I’m fine , {thanks|thank|thanking} .', 'Bien, gracias', 'I’m es la forma corta de I am. Thanks es más informal que thank you; «thank» solo no se dice.'),
    P('u1-andyou', 'And you ?', '¿Y tú?', 'Para devolver la pregunta, con la fuerza en you. Es de buena educación hacerlo siempre.'),
    P('u1-notbad', 'Not bad .', 'No me va mal', 'Muy británico: suena modesto, pero quiere decir «bastante bien».'),
    P('u1-whatsyourname', 'What’s your name ?', '¿Cómo te llamas?', 'Literalmente «¿cuál es tu nombre?». What’s es la forma corta de what is.'),
    P('u1-myname', 'My name {is|are|am} Laura .', 'Me llamo Laura', 'Con my name va is: el nombre es «él». Para hablar de ti, am: «I am Laura».'),
    P('u1-imtom', 'I’m Tom .', 'Soy Tom', 'Más corto que «My name is…» y lo más natural al presentarse.'),
    P('u1-nicetomeet', 'Nice to meet you .', 'Encantado de conocerte', 'Al conocer a alguien. Se contesta «Nice to meet you too». No cambia si lo dice una mujer: el inglés no tiene género aquí.'),
    P('u1-wherefrom', 'Where are you from ?', '¿De dónde eres?', 'La preposición from se queda al final: en inglés es normal que una pregunta acabe así.'),
    P('u1-fromspain', 'I’m from {Spain|Spanish|Spaniard} .', 'Soy de España', 'Después de from, el país: from Spain. La nacionalidad va sin from: «I’m Spanish».'),
    P('u1-shesfrom', '{She’s|She|Her} from London .', 'Es de Londres (ella)', 'She’s es she is. En inglés el sujeto y el verbo no se pueden quitar: «She from London» está mal.'),
    P('u1-isheenglish', 'Is he English ?', '¿Es inglés?', 'Para preguntar con be se da la vuelta: he is → is he? English es de Inglaterra; British incluye a escoceses, galeses y norirlandeses.'),
    P('u1-thankyou', 'Thank you !', '¡Gracias!', 'La th se dice con la lengua entre los dientes, como la z de Castilla: [θæŋk].'),
    P('u1-welcome', 'You’re welcome .', 'De nada', 'La respuesta a thank you. Más informal: «No problem» o «No worries».'),
    P('u1-goodbye', 'Goodbye !', 'Adiós', 'Bye es más informal y se oye a todas horas, a veces doble: «Bye-bye!».'),
    P('u1-seeyou', 'See you {tomorrow|yesterday|tomorrows} !', '¡Hasta mañana!', 'See you sirve con cualquier momento: see you later (hasta luego), see you on Monday (hasta el lunes).'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u1-w-man', 'man', 'hombre', 'n.', 'Plural irregular: men.'),
    W('u1-w-woman', '[wo]man', 'mujer', 'n.', 'La o suena como una u corta: [ˈwʊmən]. En plural, women, se dice [ˈwɪmɪn].'),
    W('u1-w-friend', 'friend', 'amigo, amiga', 'n.', 'No tiene género: «my friend» vale para los dos. La ie suena como una e corta.'),
    W('u1-w-boy', 'boy', 'chico', 'n.'),
    W('u1-w-girl', 'girl', 'chica', 'n.', 'La ir suena como una e oscura y larga, sin r: [ɡɜːl].'),
    W('u1-w-name', 'name', 'nombre', 'n.', 'First name es el nombre de pila; surname, el apellido.'),
    W('u1-w-morning', '[mor]ning', 'mañana (parte del día)', 'n.', 'In the morning, por la mañana. «Mañana» (el día siguiente) es tomorrow.'),
    W('u1-w-afternoon', 'after[noon]', 'tarde (de las 12 a las 6)', 'n.', 'In the afternoon, por la tarde. Literalmente «después del mediodía».'),
    W('u1-w-evening', '[eve]ning', 'tarde-noche (hasta acostarse)', 'n.', 'Desde las cinco o las seis hasta la hora de dormir: por eso «Good evening» al llegar.'),
    W('u1-w-night', 'night', 'noche', 'n.', 'La de dormir. La gh no suena: [naɪt]. «Good night» solo al despedirse.'),
    W('u1-w-yes', 'yes', 'sí', 'excl.', 'Informal: yeah [jeə]. Para contestar con educación se añade algo: «Yes, please».'),
    W('u1-w-no', 'no', 'no', 'excl.', 'Suena [nəʊ], con una o que se cierra en u. Educado: «No, thanks».'),
    W('u1-w-please', 'please', 'por favor', 'adv.', 'En inglés se usa mucho más que en español: pedir algo sin please suena brusco.'),
    W('u1-w-sorry', '[sor]ry', 'perdón, lo siento', 'excl.', 'Los británicos lo dicen a todas horas, incluso cuando es el otro quien choca contigo.'),
    W('u1-w-okay', 'o[kay]', 'vale', 'excl.', 'También se escribe OK. Para aceptar algo: «Okay, see you at six».'),
    W('u1-w-maybe', '[may]be', 'quizá', 'adv.', 'Va al principio de la frase: «Maybe tomorrow».'),
    W('u1-w-cheers', 'cheers', '¡salud!; gracias (informal)', 'excl.', 'Al brindar, y en el Reino Unido también para dar las gracias o despedirse de forma informal.'),
    W('u1-w-excuseme', 'ex[cuse] me', 'disculpe', 'excl.', 'Antes de preguntar algo a un desconocido o para pedir paso.'),
    W('u1-w-pardon', '[par]don', '¿cómo? (no te he oído)', 'excl.', 'Para que te repitan algo con educación. También «Sorry?», con tono de pregunta.'),
    W('u1-w-ofcourse', 'of [course]', 'claro, por supuesto', 'adv.', 'Para aceptar o dar permiso. Ojo: contestar «Of course» a una pregunta sencilla puede sonar a «¡pues claro!».'),
  ],
  respond: {
    'u1-l1': [
      { context: 'Son las 9 de la mañana y entras en la recepción de un hotel.', npc: 'u1-goodmorning', answer: 'u1-goodmorning', wrong: ['u1-goodevening'] },
      { context: 'Llegas a una cena a las ocho de la tarde.', npc: 'u1-goodevening', answer: 'u1-goodevening', wrong: ['u1-goodmorning'] },
      { context: 'Son las 4 de la tarde y entras en una tienda.', npc: 'u1-goodafternoon', answer: 'u1-goodafternoon', wrong: ['u1-goodmorning', 'u1-goodevening'] },
    ],
    'u1-l2': [
      { npc: 'u1-howareyou', answer: 'u1-fine', wrong: ['u1-hello', 'u1-goodevening'] },
      {
        context: 'Un vecino te pregunta qué tal y quieres devolverle la pregunta.',
        npc: 'u1-howareyou',
        answer: L('Not bad , thanks . And you ?', 'No me va mal, gracias. ¿Y tú?'),
        wrong: ['u1-goodafternoon', 'u1-goodmorning'],
        phrase: 'u1-andyou',
      },
    ],
    'u1-l3': [
      { npc: 'u1-whatsyourname', answer: 'u1-myname', wrong: ['u1-howareyou', 'u1-andyou'] },
      { context: 'Tom se acaba de presentar.', npc: 'u1-imtom', answer: 'u1-nicetomeet', wrong: ['u1-whatsyourname', 'u1-goodevening'] },
    ],
    'u1-l4': [
      { npc: 'u1-wherefrom', answer: 'u1-fromspain', wrong: ['u1-myname', 'u1-notbad'] },
      { context: 'Te preguntan por tu amiga Kate, que es de Londres.', npc: L('Where’s Kate from ?', '¿De dónde es Kate?'), answer: 'u1-shesfrom', wrong: ['u1-fromspain', 'u1-isheenglish'] },
    ],
    'u1-l5': [
      { context: 'Un desconocido te sujeta la puerta del metro.', npc: L('After you .', 'Pase usted.'), answer: 'u1-thankyou', wrong: ['u1-welcome', 'u1-goodbye'] },
      { context: 'Le devuelves a una señora el guante que se le había caído.', npc: 'u1-thankyou', answer: 'u1-welcome', wrong: ['u1-seeyou', 'u1-goodafternoon'] },
      { context: 'Te despides de un compañero de clase: mañana os volvéis a ver.', npc: 'u1-seeyou', answer: 'u1-seeyou', wrong: ['u1-goodmorning', 'u1-welcome'] },
    ],
  },
  turns: {
    'u1-c': [
      { npc: L('Hello ! Good morning .', '¡Hola! Buenos días.') },
      { me: { answer: 'u1-goodmorning', wrong: ['u1-goodbye', 'u1-seeyou'], hint: 'Es por la mañana y acabas de llegar.' } },
      { npc: L('I’m Emma . What’s your name ?', 'Soy Emma. ¿Cómo te llamas?') },
      { me: { answer: L('My name is Laura . Nice to meet you .', 'Me llamo Laura. Encantada de conocerte.'), wrong: ['u1-wherefrom', 'u1-thankyou'], phrase: 'u1-nicetomeet', hint: 'Di tu nombre y que te alegras de conocerla.' } },
      { npc: L('Nice to meet you too . Where are you from ?', 'Encantada también. ¿De dónde eres?') },
      { me: { answer: 'u1-fromspain', wrong: ['u1-howareyou', 'u1-isheenglish'], hint: 'Dile de qué país eres.' } },
      { npc: L('Great ! Here’s your book . Have a nice day !', '¡Genial! Aquí tienes tu libro. ¡Que tengas un buen día!') },
      { me: { answer: L('Thank you ! Goodbye !', '¡Gracias! ¡Adiós!'), wrong: ['u1-andyou', 'u1-myname'], phrase: 'u1-goodbye', hint: 'Dale las gracias y despídete.' } },
    ],
  },
};

export default text;
