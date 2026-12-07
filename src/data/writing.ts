import type { Cefr } from '../types';

/**
 * Redacciones: la producción escrita de los exámenes de Cambridge (un correo, un artículo, un
 * ensayo…). La app no puede corregir un texto libre, así que cada una trae la consigna, un
 * modelo de respuesta y una lista para que el alumno revise su propio texto. Se desbloquean con
 * la conversación de la línea que da lo necesario para escribirlas. Aquí está lo que se ve en la
 * lista; la consigna, la lista y el modelo, en data/writingTexts.ts, que va con su pantalla.
 *
 * Empiezan con el PET, en la zona 3: un correo y una historia o un artículo de unas 100 palabras,
 * como en su parte de escritura. En la zona 4 llegan las del First, de 140 a 190 palabras: dos
 * ensayos (su parte obligatoria), un correo formal y una crítica. Una palabra es lo que va entre dos espacios: «don’t» cuenta una.
 */
export interface WritingMeta {
  id: string;
  title: string;
  titleEn: string;
  emoji: string;
  /** Tipo de texto, como lo llama el examen: postal, correo, invitación… */
  genre: string;
  level: Cefr;
  /** Lección que hay que completar para desbloquearla (la conversación de su línea). */
  unlockAfter: string;
  /** Palabras que pide: mínimo y máximo. */
  words: [number, number];
}

/** El texto de una redacción, en data/writingTexts.ts: va en el trozo de su pantalla. */
export interface WritingText {
  /** La consigna en inglés, como en el examen. */
  promptEn: string;
  /** La consigna en español. */
  prompt: string;
  /** Preguntas para revisar el propio texto antes de darlo por terminado. */
  checklist: string[];
  /** Un modelo de respuesta, por párrafos (en inglés), y su traducción, párrafo a párrafo. */
  model: string[];
  modelEs: string[];
}

export type WritingTask = WritingMeta & WritingText;

export const WRITING: WritingMeta[] = [
  {
    id: 'w1',
    title: 'Sam viene a España',
    titleEn: 'Sam’s trip to Spain',
    emoji: '✈️',
    genre: 'Correo a un amigo',
    level: 'B1',
    unlockAfter: 'u12-c',
    words: [100, 120],
  },
  {
    id: 'w2',
    title: 'No me lo podía creer',
    titleEn: 'I couldn’t believe my eyes',
    emoji: '🚪',
    genre: 'Historia',
    level: 'B1',
    unlockAfter: 'u14-c',
    words: [100, 120],
  },
  {
    id: 'w3',
    title: 'Las normas del piso',
    titleEn: 'A room for the summer',
    emoji: '🏠',
    genre: 'Correo a un amigo',
    level: 'B1',
    unlockAfter: 'u17-c',
    words: [100, 120],
  },
  {
    id: 'w4',
    title: '¿Ciudad o pueblo?',
    titleEn: 'City or village?',
    emoji: '🏙️',
    genre: 'Artículo',
    level: 'B1',
    unlockAfter: 'u19-c',
    words: [100, 120],
  },
  {
    id: 'w5',
    title: 'Un año fuera',
    titleEn: 'A year abroad',
    emoji: '🎓',
    genre: 'Ensayo',
    level: 'B2',
    unlockAfter: 'u20-c',
    words: [140, 190],
  },
  {
    id: 'w6',
    title: 'Los cascos que no llegaban',
    titleEn: 'A disappointing order',
    emoji: '🎧',
    genre: 'Correo formal de queja',
    level: 'B2',
    unlockAfter: 'u23-c',
    words: [140, 190],
  },
  {
    id: 'w7',
    title: 'Una noche en el Fringe',
    titleEn: 'A night at the Fringe',
    emoji: '🎭',
    genre: 'Crítica',
    level: 'B2',
    unlockAfter: 'u24-c',
    words: [140, 190],
  },
  {
    id: 'w8',
    title: '¿Dos idiomas en el colegio?',
    titleEn: 'Two languages at school?',
    emoji: '🗣️',
    genre: 'Ensayo',
    level: 'B2',
    unlockAfter: 'u27-c',
    words: [140, 190],
  },
];

/**
 * Palabras de un texto, como las cuenta Cambridge: lo que va entre dos espacios («don’t» es una).
 * Los signos sueltos («!», «–») no cuentan.
 */
export const countWords = (text: string) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** Color de las redacciones en la lista y en su pantalla. */
export const WRITING_COLOR = '#7b4ea3';
