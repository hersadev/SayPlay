/**
 * Mensajes de ánimo personalizados con el nombre del usuario.
 *
 * En las plantillas, `{n}` es el vocativo: se convierte en «, Nombre» o desaparece si no
 * hay nombre, así que va siempre justo antes de un signo de puntuación
 * («¡Bien hecho{n}!» → «¡Bien hecho, Ana!» / «¡Bien hecho!»).
 */
import type { Rng } from './random';

export interface Cheer {
  /** Expresión inglesa que acompaña al mensaje (opcional). */
  en?: string;
  es: string;
}

export type CheerEvent = 'learn' | 'conversation' | 'practice' | 'story' | 'curiosity' | 'screen' | 'exam' | 'writing';

/** Largo máximo del nombre: cabe en los títulos sin romper la maqueta. */
export const NAME_MAX = 20;

/** Nombre limpio: sin espacios sobrantes y con un largo razonable. */
export const cleanName = (raw: string) => raw.replace(/\s+/g, ' ').trim().slice(0, NAME_MAX).trim();

/** Rellena el vocativo de una plantilla. */
export const personalize = (template: string, name: string) => template.replaceAll('{n}', name ? `, ${name}` : '');

const POOLS: Record<CheerEvent, Cheer[]> = {
  learn: [
    { en: 'Well done!', es: '¡Bien hecho{n}! Una estación más en tu viaje.' },
    { en: 'Brilliant!', es: '¡Así se hace{n}! Cada frase nueva te acerca a conversar de verdad.' },
    { en: 'Keep it up!', es: '¡Sigue así{n}! Ya le vas cogiendo el ritmo.' },
    { en: 'Step by step…', es: 'Paso a paso{n}. Hoy sabes más inglés que ayer.' },
    { es: 'Poco a poco{n}, el inglés va sonando cada vez más tuyo.' },
  ],
  conversation: [
    { en: 'Smooth!', es: '¡Has mantenido una conversación en inglés{n}!' },
    { en: 'Hats off!', es: '¡Qué bien te defiendes{n}! Esa charla la has llevado tú.' },
    { en: 'Spot on!', es: 'Ya no solo repites frases{n}: conversas.' },
    { es: 'Así se prepara quien va a hablar con gente de verdad{n}. ¡Muy bien!' },
  ],
  practice: [
    { en: 'Practice makes perfect.', es: 'La práctica hace al maestro{n}. Esas frases ya no se te escapan.' },
    { en: 'Good job!', es: '¡Buen trabajo{n}! Lo que repasas hoy, lo recuerdas mañana.' },
    { es: '¡Repaso hecho{n}! La memoria se entrena como un músculo.' },
  ],
  curiosity: [
    { en: 'Fancy that!', es: 'Ahora ya lo sabes{n}: una curiosidad más y unas palabras nuevas.' },
    { en: 'Who knew?', es: '¡Los británicos ya te sorprenden un poco menos{n}!' },
    { es: 'Cultura y vocabulario en el mismo viaje{n}. ¡Muy bien!' },
  ],
  screen: [
    { en: 'That’s a wrap!', es: '¡Fin del rodaje{n}! Una frase de película más que ya entiendes sin subtítulos.' },
    { en: 'And… cut!', es: '¡Corten{n}! Esa escena te ha salido a la primera.' },
    { es: 'Cine, series y vocabulario en el mismo billete{n}. ¡Muy bien!' },
  ],
  exam: [
    { en: 'Passed!', es: '¡Aprobado{n}! Esa línea ya la llevabas en el bolsillo.' },
    { en: 'Impressive!', es: '¡Se nota que ya sabías{n}! Sigues el viaje unas estaciones más adelante.' },
    { es: 'Línea saltada{n}. Sus frases entran en tu repaso para que no se olviden.' },
  ],
  writing: [
    { en: 'Well written!', es: '¡Un texto entero escrito por ti{n}! Eso es lo que piden los exámenes de Cambridge.' },
    { en: 'What a writer!', es: '¡Qué buena pluma{n}! Escribir es donde de verdad se fija la gramática.' },
    { es: 'Otro texto para tu carpeta{n}. Relee el modelo dentro de unos días y compáralo.' },
  ],
  story: [
    { en: 'You got it all!', es: '¡Has leído una historia entera en inglés{n}!' },
    { en: 'Did you enjoy it?', es: '¿Te ha gustado{n}? Leer historias es la mejor forma de fijar lo aprendido.' },
    { es: 'Otra historia para tu colección{n}. Cada lectura te hace más rápido.' },
  ],
};

/** Sin un fallo (no se usa en las historias, que tienen sus propios mensajes). */
const PERFECT: Cheer[] = [
  { en: 'Perfect!', es: 'Perfecto{n}. Ni un solo fallo.' },
  { en: 'Flawless!', es: '¡Increíble{n}! Lo tienes dominado.' },
  { en: 'Top marks!', es: '¡Impecable{n}! Así da gusto.' },
];

/** Superada, pero con bastantes fallos: se anima a seguir sin quitarle mérito. */
const TOUGH: Cheer[] = [
  { en: 'Keep going!', es: '¡Te lo has currado{n}! Los fallos de hoy son los aciertos de mañana.' },
  { en: 'Rome wasn’t built in a day.', es: 'Poco a poco se llega lejos. ¡Superada{n}!' },
  { es: 'Equivocarse es parte de aprender{n}. Lo importante es que has llegado al final.' },
];

/** Precisión por debajo de la cual se usan los mensajes de «te lo has currado». */
const TOUGH_BELOW = 0.7;

/** Mensaje de ánimo al terminar una sesión. */
export function sessionCheer(event: CheerEvent, accuracy: number, name: string, rng: Rng = Math.random): Cheer {
  const pool = event === 'writing' ? POOLS.writing : event !== 'story' && accuracy >= 1 ? PERFECT : event !== 'story' && accuracy < TOUGH_BELOW ? TOUGH : POOLS[event];
  const c = pool[Math.floor(rng() * pool.length)];
  return { ...c, es: personalize(c.es, name) };
}

/** Subtítulo de la pantalla de racha. */
export function streakCheer(days: number, name: string): string {
  if (days === 1) return personalize('Vuelve mañana para empezar tu racha{n}.', name);
  if (days % 100 === 0) return personalize(`¡${days} días{n}! Eso ya no es una racha: es un estilo de vida.`, name);
  if (days === 30) return personalize('¡Un mes entero sin fallar{n}! La constancia es tu superpoder.', name);
  if (days % 7 === 0) return personalize(`¡${days / 7 === 1 ? 'Una semana entera' : `${days / 7} semanas seguidas`}{n}! Cada día suma.`, name);
  return personalize('Cada día que practicas suma un sello más{n}.', name);
}

/** Saludo de la pantalla principal según la hora. */
export function greeting(name: string, now = new Date()): { en: string; es: string } {
  const h = now.getHours();
  const en = h >= 5 && h < 12 ? 'Good morning' : h >= 12 && h < 18 ? 'Good afternoon' : 'Good evening';
  const es = h >= 5 && h < 12 ? 'Buenos días' : h >= 12 && h < 20 ? 'Buenas tardes' : 'Buenas noches';
  return { en, es: personalize(`${es}{n}`, name) };
}
