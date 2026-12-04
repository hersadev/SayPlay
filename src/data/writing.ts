import type { Cefr } from '../types';

/**
 * Redacciones: la producción escrita de los exámenes de Cambridge (un correo, un artículo, un
 * ensayo…). La app no puede corregir un texto libre, así que cada una trae la consigna, un
 * modelo de respuesta y una lista para que el alumno revise su propio texto. Se desbloquean con
 * la conversación de la línea que da lo necesario para escribirlas. Aquí está lo que se ve en la
 * lista; la consigna, la lista y el modelo, en data/writingTexts.ts, que va con su pantalla.
 *
 * Las primeras llegan con el PET, en la zona 3 (fase 4 del ROADMAP), y con ellas los largos de
 * Cambridge. Una palabra es lo que va entre dos espacios: «don’t» cuenta una.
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

export const WRITING: WritingMeta[] = [];

/**
 * Palabras de un texto, como las cuenta Cambridge: lo que va entre dos espacios («don’t» es una).
 * Los signos sueltos («!», «–») no cuentan.
 */
export const countWords = (text: string) => text.split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w)).length;

/** Color de las redacciones en la lista y en su pantalla. */
export const WRITING_COLOR = '#7b4ea3';
