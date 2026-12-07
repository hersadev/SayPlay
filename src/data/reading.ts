import { CURIOSITIES } from './curiosities';
import { SCREEN } from './screen';
import { STORIES } from './stories';
import { WRITING } from './writing';

/** Las cuatro vistas de la pestaña Historias. */
export type ReadingView = 'historias' | 'curiosidades' | 'pantalla' | 'redaccion';

/**
 * Las vistas que ya tienen contenido, en orden. Llegan por partes a partir de la zona 2 (fases 3
 * y 4 del ROADMAP): lo que está vacío no se enseña.
 */
export const READING_VIEWS: ReadingView[] = [
  ...(STORIES.length ? (['historias'] as const) : []),
  ...(CURIOSITIES.length ? (['curiosidades'] as const) : []),
  ...(SCREEN.length ? (['pantalla'] as const) : []),
  ...(WRITING.length ? (['redaccion'] as const) : []),
];

/** Hay algo en la pestaña Historias; si no, la pestaña no se enseña. */
export const hasReading = READING_VIEWS.length > 0;

/** La vista que pide la ruta (/historias/<vista>) o, si no existe o está vacía, la primera que hay. */
export const readingView = (param?: string): ReadingView =>
  READING_VIEWS.find((v) => v === param) ?? READING_VIEWS[0] ?? 'historias';
