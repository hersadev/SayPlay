import type { LineText } from '../../types';
import { L, P, W } from '../line';

/** Texto de la línea u2: sus frases, las respuestas de cada lección y el diálogo de la conversación. */
const text: LineText = {
  phrases: [
    P('u2-mum', 'This is my mum .', 'Esta es mi madre', 'Mum es británico; en Estados Unidos, mom. Para presentar a alguien se usa this is: «This is my friend Tom».'),
    P('u2-brother', 'He’s my brother .', 'Es mi hermano', 'Brother es hermano y sister, hermana. Para «hermanos», mezclando chicos y chicas: brothers and sisters.'),
    P('u2-hisname', '{His|He|He’s} name is Jack .', 'Se llama Jack (él)', 'His si es de él y her si es de ella: concuerda con quien lo tiene, no con la cosa. «Her name», el nombre de ella.'),
    P('u2-parents', 'They’re my parents .', 'Son mis padres', 'Parents son el padre y la madre. Ojo: relatives son los parientes, no los padres.'),
    P('u2-ivegot', 'I’ve got {two|second|twice} brothers .', 'Tengo dos hermanos', 'Have got es «tener» en el inglés británico hablado. I’ve got es la forma corta de I have got.'),
    P('u2-shesgot', 'She’s got a sister .', 'Tiene una hermana (ella)', 'Con he, she e it, has: she has got, que se acorta en she’s got. Aquí ’s es has, no is.'),
    P('u2-haveyougot', 'Have you got any children ?', '¿Tienes hijos?', 'En la pregunta, have pasa delante: Have you got…? Children es el plural irregular de child.'),
    P('u2-noihavent', 'No , I haven’t .', 'No, no tengo', 'Respuesta corta: se repite el auxiliar, no el verbo. Si es que sí: «Yes, I have». Un «No» a secas suena seco.'),
    P('u2-howold', 'How old are you ?', '¿Cuántos años tienes?', 'En inglés la edad se «es», no se tiene: literalmente «¿cómo de viejo eres?».'),
    P('u2-im25', '{I’m|I_have|I’ve_got} twenty-five .', 'Tengo veinticinco años', 'Nunca «I have 25»: la edad va con be. Si quieres, añade years old: «I’m twenty-five years old».', ['I’m twenty-five years old']),
    P('u2-son', 'My son is ten .', 'Mi hijo tiene diez años', 'Basta el número. También vale «ten years old», pero nunca «ten years» solo.'),
    P('u2-phone', 'What’s your phone number ?', '¿Cuál es tu número de teléfono?', 'Se dice cifra a cifra. El 0 se lee «oh» y dos iguales seguidos, «double»: 077 es «oh double seven».'),
    P('u2-ourhouse', 'This is {our|we|us} house .', 'Esta es nuestra casa', 'Our (nuestro, nuestra) suena casi como hour, la hora: [aʊə].'),
    P('u2-theirdog', 'Their dog is called Max .', 'Su perro se llama Max (de ellos)', 'Their (su, de ellos) suena igual que there (allí) y they’re (ellos son). Para animales y cosas, is called: «se llama».'),
    P('u2-yourbag', 'Is this your bag ?', '¿Es este tu bolso?', 'Bag sirve para bolso, bolsa y mochila. Your vale para tu, su (de usted) y vuestro.'),
    P('u2-annas', 'It’s Anna’s .', 'Es de Anna', 'El ’s después de un nombre dice de quién es: Anna’s bag, el bolso de Anna. Aquí no es is.'),
    // Vocabulario: palabras sueltas, sin artículo, con su categoría y la sílaba tónica.
    W('u2-w-mother', '[mo]ther', 'madre', 'n.', 'En casa, mum. La o suena como una a corta y la th, como una d suave: [ˈmʌðə].'),
    W('u2-w-father', '[fa]ther', 'padre', 'n.', 'En casa, dad. La r final no suena en inglés británico: [ˈfɑːðə].'),
    W('u2-w-son', 'son', 'hijo', 'n.', 'Suena igual que sun, el sol: [sʌn].'),
    W('u2-w-daughter', '[daugh]ter', 'hija', 'n.', 'La gh no suena: [ˈdɔːtə].'),
    W('u2-w-husband', '[hus]band', 'marido', 'n.'),
    W('u2-w-wife', 'wife', 'esposa', 'n.', 'Plural irregular: wives.'),
    W('u2-w-grandmother', '[grand]mother', 'abuela', 'n.', 'En casa, gran, granny o nan.'),
    W('u2-w-grandfather', '[grand]father', 'abuelo', 'n.', 'En casa, grandad.'),
    W('u2-w-aunt', 'aunt', 'tía', 'n.', 'En el sur de Inglaterra suena [ɑːnt], como aren’t. El tío es uncle.'),
    W('u2-w-cousin', '[cou]sin', 'primo, prima', 'n.', 'Vale para los dos: no tiene femenino. La ou suena como una a corta: [ˈkʌzn].'),
    W('u2-w-three', 'three', 'tres', 'num.', 'La th con la lengua entre los dientes: [θriː]. Sin ella dices tree, árbol.'),
    W('u2-w-four', 'four', 'cuatro', 'num.', 'Suena igual que for: [fɔː].'),
    W('u2-w-five', 'five', 'cinco', 'num.'),
    W('u2-w-six', 'six', 'seis', 'num.'),
    W('u2-w-seven', '[se]ven', 'siete', 'num.', 'La v se dice con los dientes sobre el labio de abajo, no como una b.'),
    W('u2-w-eight', 'eight', 'ocho', 'num.', 'La gh no suena: [eɪt].'),
    W('u2-w-nine', 'nine', 'nueve', 'num.'),
    W('u2-w-eleven', 'e[le]ven', 'once', 'num.'),
    W('u2-w-twelve', 'twelve', 'doce', 'num.'),
    W('u2-w-twenty', '[twen]ty', 'veinte', 'num.', 'Ojo con thirteen (13) y thirty (30): en -teen la fuerza va al final; en -ty, al principio.'),
  ],
  respond: {
    'u2-l1': [
      { context: 'Un amigo ve una foto en tu móvil y señala a una mujer.', npc: L('Who’s this ?', '¿Quién es?'), answer: 'u2-mum', wrong: ['u2-parents', 'u2-hisname'] },
      { context: 'Ahora pregunta por el chico que está a su lado.', npc: L('And who’s he ?', '¿Y quién es él?'), answer: 'u2-brother', wrong: ['u2-mum', 'u2-parents'] },
    ],
    'u2-l2': [
      { context: 'Tienes dos hermanos.', npc: L('Have you got any brothers or sisters ?', '¿Tienes hermanos?'), answer: 'u2-ivegot', wrong: ['u2-noihavent', 'u2-parents'] },
      { context: 'No tienes hijos.', npc: 'u2-haveyougot', answer: 'u2-noihavent', wrong: ['u2-brother', 'u2-shesgot'] },
    ],
    'u2-l3': [
      { npc: 'u2-howold', answer: 'u2-im25', wrong: ['u2-phone', 'u2-brother'] },
      { context: 'Una vecina pregunta por la edad de tu hijo.', npc: L('How old is your son ?', '¿Cuántos años tiene tu hijo?'), answer: 'u2-son', wrong: ['u2-im25', 'u2-haveyougot'] },
    ],
    'u2-l4': [
      {
        context: 'En el tren, alguien señala una bolsa que se ha quedado en un asiento. Es de tu amiga Anna.',
        npc: 'u2-yourbag',
        answer: L('No , it’s Anna’s .', 'No, es de Anna.'),
        wrong: ['u2-ourhouse', 'u2-howold'],
        phrase: 'u2-annas',
      },
      { context: 'Unos amigos te enseñan su casa nueva.', npc: 'u2-ourhouse', answer: L('It’s lovely !', '¡Es preciosa!'), wrong: ['u2-theirdog', 'u2-noihavent'], phrase: null },
    ],
  },
  turns: {
    'u2-c': [
      { npc: L('Oh , who’s this ?', 'Anda, ¿quién es esta?') },
      { me: { answer: 'u2-mum', wrong: ['u2-howold', 'u2-annas'], hint: 'Es tu madre.' } },
      { npc: L('She’s lovely ! Have you got any brothers or sisters ?', '¡Qué maja! ¿Tienes hermanos?') },
      { me: { answer: 'u2-ivegot', wrong: ['u2-noihavent', 'u2-ourhouse'], hint: 'Tienes dos hermanos.' } },
      { npc: L('How old are they ?', '¿Cuántos años tienen?') },
      { me: { answer: L('They’re ten and twelve .', 'Tienen diez y doce años.'), wrong: ['u2-im25', 'u2-phone'], phrase: 'u2-w-twelve', hint: 'Uno tiene diez y el otro, doce.' } },
      { npc: L('And is this your dog ?', '¿Y este perro es tuyo?') },
      { me: { answer: L('No , it’s Anna’s . She’s my cousin .', 'No, es de Anna. Es mi prima.'), wrong: ['u2-theirdog', 'u2-haveyougot'], phrase: 'u2-annas', hint: 'El perro es de tu prima Anna.' } },
    ],
  },
};

export default text;
