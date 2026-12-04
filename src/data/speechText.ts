import type { Token } from '../types';

/** Texto que se pronuncia para una ficha suelta. */
export const tokenSpeech = (t: Token) => t.en;

/** Frase de prueba de la voz (perfil y bienvenida). */
export const VOICE_SAMPLE = 'Hello! Lovely to meet you. Shall we put the kettle on?';
