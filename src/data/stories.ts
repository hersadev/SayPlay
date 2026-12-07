import type { Story, StoryContent, StoryMeta } from '../types';

/*
 * Historias cortas para leer y escuchar. Aquí solo está lo que se ve en la lista; el texto de
 * cada una está en stories/<id>.ts y se carga al abrirla, para que la app arranque más ligera.
 * Las palabras difíciles llevan su significado (`palabra=significado`, con `_` como espacio) y
 * se pueden tocar. En las preguntas, la primera opción es la correcta: se barajan al mostrarlas.
 */
export const STORIES: StoryMeta[] = [
  {
    id: 's1',
    title: 'El primer día',
    titleEn: 'The first day',
    emoji: '🏫',
    summary: 'Llegas tarde a tu primera clase de inglés en Londres y no encuentras el aula.',
    unlockAfter: 'u4-c',
  },
  {
    id: 's2',
    title: 'Perdido en la Northern',
    titleEn: 'Lost on the Northern line',
    emoji: '🚇',
    summary: 'Has quedado con Priya en el mercado de Camden a las once. El tren va lleno y llevas un libro muy bueno.',
    unlockAfter: 'u5-c',
  },
  {
    id: 's3',
    title: 'La barbacoa del domingo',
    titleEn: 'The Sunday barbecue',
    emoji: '🌭',
    summary: 'Ravi te invita a una barbacoa en su jardín. Hace sol, es verano… ¿qué puede salir mal?',
    unlockAfter: 'u8-c',
  },
  {
    id: 's4',
    title: 'La entrevista',
    titleEn: 'The interview',
    emoji: '💼',
    summary: 'Tienes una entrevista de trabajo en una cafetería de la City. La entrevistadora habla muy deprisa.',
    unlockAfter: 'u11-c',
  },
  {
    id: 's5',
    title: 'El apagón',
    titleEn: 'The power cut',
    emoji: '🕯️',
    summary: 'Un viernes de noviembre se va la luz en toda la calle, con la pasta a medio hacer y sin una vela en casa.',
    unlockAfter: 'u14-c',
  },
  {
    id: 's6',
    title: 'El cuadro desaparecido',
    titleEn: 'The missing painting',
    emoji: '🖼️',
    summary: 'Lunes por la mañana, museo cerrado y un Turner que falta. Dev, el vigilante, dice que no vio a nadie…',
    unlockAfter: 'u18-c',
  },
];

export const storyById = (id: string) => STORIES.find((st) => st.id === id);

/** El texto de cada historia, en un fichero aparte que se descarga al abrirla. */
const CONTENT: Record<string, () => Promise<{ default: StoryContent }>> = {
  s1: () => import('./stories/s1'),
  s2: () => import('./stories/s2'),
  s3: () => import('./stories/s3'),
  s4: () => import('./stories/s4'),
  s5: () => import('./stories/s5'),
  s6: () => import('./stories/s6'),
};

/** Carga una historia entera (lista + texto). */
export async function loadStory(id: string): Promise<Story | undefined> {
  const meta = storyById(id);
  const load = CONTENT[id];
  if (!meta || !load) return undefined;
  return { ...meta, ...(await load()).default };
}
