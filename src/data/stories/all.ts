import type { Story, StoryContent } from '../../types';
import { STORIES } from '../stories';
import s1 from './s1';
import s2 from './s2';
import s3 from './s3';
import s4 from './s4';

/**
 * Todas las historias enteras, de golpe: para lo que necesita leerlas todas (el vocabulario,
 * `npm run verify`). La app normal carga cada una al abrirla (loadStory).
 */
const CONTENT: Record<string, StoryContent> = { s1, s2, s3, s4 };

export const FULL_STORIES: Story[] = STORIES.map((meta) => ({ ...meta, ...CONTENT[meta.id] }));
