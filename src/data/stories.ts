import type { Story, StoryContent, StoryMeta } from '../types';

/*
 * Historias cortas para leer y escuchar. Aquí solo está lo que se ve en la lista; el texto de
 * cada una está en stories/<id>.ts y se carga al abrirla, para que la app arranque más ligera.
 * Las palabras difíciles llevan su significado (`palabra=significado`, con `_` como espacio) y
 * se pueden tocar. En las preguntas, la primera opción es la correcta: se barajan al mostrarlas.
 */
export const STORIES: StoryMeta[] = [];

export const storyById = (id: string) => STORIES.find((st) => st.id === id);

/** El texto de cada historia, en un fichero aparte que se descarga al abrirla. */
const CONTENT: Record<string, () => Promise<{ default: StoryContent }>> = {};

/** Carga una historia entera (lista + texto). */
export async function loadStory(id: string): Promise<Story | undefined> {
  const meta = storyById(id);
  const load = CONTENT[id];
  if (!meta || !load) return undefined;
  return { ...meta, ...(await load()).default };
}
