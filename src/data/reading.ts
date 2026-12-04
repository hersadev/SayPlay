import { CURIOSITIES } from './curiosities';
import { STORIES } from './stories';
import { WRITING } from './writing';

/**
 * Hay algo en la pestaña Historias: historias, curiosidades o redacciones. Llegan a partir de la
 * zona 2 (fases 3 y 4 del ROADMAP); hasta entonces la pestaña no se enseña.
 */
export const hasReading = STORIES.length + CURIOSITIES.length + WRITING.length > 0;
