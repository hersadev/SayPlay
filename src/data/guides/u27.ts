import type { GuideSection } from '../../types';

const guide: GuideSection[] = [
  {
    title: 'Cómo es el First',
    body: 'El B2 First de Cambridge tiene cuatro pruebas: Reading and Use of English, Writing, Listening y Speaking. El Use of English tiene cuatro partes, y cada lección de esta línea trabaja una, con el doble de ejercicios con su formato: elegir la palabra justa (Part 1), completar sin opciones (Part 2), formar palabras (Part 3) y decir lo mismo con otras palabras (Part 4). La conversación final es la prueba oral.',
  },
  {
    title: 'Part 1: colocaciones',
    body: 'Cuatro opciones parecidas y solo una encaja con las palabras de alrededor. Muchas veces es una colocación fija: make a decision, do homework, take place, pay attention. No se deducen: se aprenden de memoria.',
    examples: [
      { en: 'It’s time to make a decision.', es: 'Es hora de tomar una decisión' },
      { en: 'The final will take place in May.', es: 'La final se celebrará en mayo' },
    ],
  },
  {
    title: 'Part 2: open cloze',
    body: 'Huecos de una sola palabra sin opciones. Casi siempre es gramática: preposiciones, artículos, auxiliares, relativos, conectores (as a result, in order to, no matter) y la pareja such / so.',
    examples: [
      { en: 'It was such a hard exam!', es: '¡Fue un examen tan difícil!' },
      { en: 'No matter what happens, keep calm.', es: 'Pase lo que pase, mantén la calma' },
    ],
  },
  {
    title: 'Part 3: word formation',
    body: 'Te dan una palabra en mayúsculas y tienes que cambiarla para que encaje: un nombre, un adjetivo, un adverbio o un contrario. Prefijos negativos: un-, in-, im- (delante de p, b, m), il- (delante de l), ir- (delante de r), dis-, mis-. Sufijos: -ment, -ness, -ion, -ity (nombres); -able, -ful, -less, -ous (adjetivos); -ly (adverbios). Mira siempre si hace falta un plural o un contrario.',
    examples: [
      { en: 'The result was unbelievable.', es: 'El resultado fue increíble' },
      { en: 'He drove carelessly.', es: 'Conducía sin cuidado' },
    ],
  },
  {
    title: 'Part 4: key word transformation',
    body: 'Una frase, una palabra dada que no puedes cambiar y otra frase a medias que tiene que decir lo mismo, con entre dos y cinco palabras (las contracciones cuentan dos). Los cambios más típicos: if not → unless, it’s a good idea → you’d better, I prefer → I’d rather, activa → pasiva, directo → indirecto, ago → for.',
    examples: [
      { en: 'You won’t pass unless you study.', es: 'No aprobarás si no estudias' },
      { en: 'I’d rather stay in.', es: 'Prefiero quedarme en casa' },
    ],
  },
  {
    title: 'La prueba oral',
    body: 'Se hace en pareja con dos examinadores. Part 1, preguntas sobre ti; Part 2, comparar dos fotos durante un minuto; Part 3, decidir algo con el otro candidato; Part 4, opinar más a fondo. Puedes pedir que te repitan la pregunta y ganar tiempo con let me think: lo que baja la nota es quedarse callado.',
    examples: [
      { en: 'Could you repeat the question, please?', es: '¿Podría repetir la pregunta, por favor?' },
      { en: 'Shall we move on to the next one?', es: '¿Pasamos a la siguiente?' },
    ],
  },
];

export default guide;
