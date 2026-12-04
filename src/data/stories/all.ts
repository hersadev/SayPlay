import type { Story, StoryContent } from '../../types';
import { STORIES } from '../stories';

/**
 * Todas las historias enteras, de golpe: para lo que necesita leerlas todas (el vocabulario,
 * `npm run verify`). La app normal carga cada una al abrirla (loadStory). Las primeras llegan
 * con la zona 2 (fase 3 del ROADMAP).
 */
const CONTENT: Record<string, StoryContent> = {};

export const FULL_STORIES: Story[] = STORIES.map((meta) => ({ ...meta, ...CONTENT[meta.id] }));
