/** Una ficha de una frase en inglés: una palabra (o grupo fijo, como «in front of»). */
export interface Token {
  en: string;
  /** Signo de puntuación: se muestra, pero no es una ficha al construir frases. */
  punct?: boolean;
  /** Significado de la palabra (glosario de las historias). */
  es?: string;
  /**
   * Hueco: la ficha se puede esconder en el ejercicio de completar, y estas son las opciones
   * incorrectas, escritas a mano para que ninguna sea también válida: `{du|de_la|des}`.
   */
  gap?: string[];
}

/** Una línea en inglés con su traducción. */
export interface Line {
  tokens: Token[];
  es: string;
}

/** Frase que se aprende: tiene id para seguir su progreso. */
export interface Phrase extends Line {
  id: string;
  /** Nota breve de uso que aparece al presentarla. */
  note?: string;
  /** Otras formas que también valen al escribirla o decirla («Tu t'appelles comment ?»). */
  accept?: string[];
  /** Cómo se dice de verdad al hablar, si cambia mucho de la forma escrita (ver LineText.oral). */
  oral?: Spoken;
  /** Palabra de vocabulario: su categoría (n., v., adj., phr. v.…). */
  pos?: Pos;
  /** Palabra de vocabulario de más de una sílaba: con la tónica en mayúsculas (phoTOgraphy). */
  stress?: string;
}

/** Categoría de una palabra de vocabulario, como en los diccionarios. */
export type Pos = 'n.' | 'v.' | 'phr. v.' | 'adj.' | 'adv.' | 'prep.' | 'conj.' | 'pron.' | 'num.' | 'excl.';

/**
 * El inglés que se oye en la calle: «Wanna cuppa?» por «Do you want a cup of tea?». No se pide
 * al escribir ni al hablar; se enseña para entenderlo cuando se oiga.
 */
export interface Spoken {
  /** La frase como se dice, en la notación de las frases (signos separados por espacios). */
  en: string;
  /** Qué cambia y por qué. */
  note: string;
}

/** Referencia a una frase aprendida (por id) o una línea suelta. */
export type LineRef = string | Line;

/** Mini diálogo: alguien te dice algo y eliges la respuesta adecuada. */
export interface Respond {
  npc: LineRef;
  /** Situación en español, opcional. */
  context?: string;
  answer: LineRef;
  wrong: LineRef[];
  phrase?: Practiced;
}

/**
 * Frase del curso que se practica cuando la respuesta es una línea suelta (no un id): acertar
 * o fallar cuenta para su repaso. null si no practica ninguna. Con una línea suelta es
 * obligatorio decidirlo (verify lo exige); con un id sobra.
 */
export type Practiced = string | null;

export interface Partner {
  name: string;
  avatar: string;
  /** Voz con la que habla: femenina o masculina. */
  voice?: Voice;
}

export type Voice = 'f' | 'm';

export type Turn =
  | { npc: LineRef }
  | { me: { answer: LineRef; wrong: LineRef[]; hint?: string; phrase?: Practiced } };

export interface Conversation {
  scene: string;
  partner: Partner;
  turns: Turn[];
}

export interface Lesson {
  id: string;
  title: string;
  /**
   * learn: frases con situaciones de diálogo. vocab: palabras sueltas del tema de la línea
   * (frases de una sola ficha, con su artículo). conversation: el diálogo final.
   */
  kind: 'learn' | 'vocab' | 'conversation';
  /** Frases (o palabras, en una lección de vocabulario) que se presentan en esta lección (ids). */
  phrases?: string[];
  respond?: Respond[];
  conversation?: Conversation;
  /**
   * Verbos ya vistos (ids de data/verbs.ts) que se conjugan en esta lección cuando no presenta
   * ninguno: «Shall we go out?» repasa want, can y have to.
   */
  drill?: string[];
  /**
   * Grupos de pares mínimos (ids de data/pairs.ts) que se oyen en esta lección: dos rondas de
   * «¿Cuál has oído?» (si hay audio): la del pasado entrena work / worked.
   */
  ear?: string[];
}

/**
 * El texto de una línea (units/uN.text.ts), que se carga aparte del esqueleto: sus frases,
 * las situaciones de diálogo de cada lección y los turnos de su conversación, por id de lección.
 */
export interface LineText {
  phrases: Phrase[];
  respond: Record<string, Respond[]>;
  turns: Record<string, Turn[]>;
  /** «Así se dice de verdad»: la forma hablada de algunas frases de la línea, por id. */
  oral?: Record<string, Spoken>;
}

export interface GuideSection {
  title: string;
  body: string;
  examples?: { en: string; es: string }[];
}

/** Niveles del Marco Común Europeo (MCER) que cubre la ruta. */
export type Cefr = 'A1' | 'A2' | 'B1' | 'B2' | 'C1';

export interface Unit {
  id: string;
  title: string;
  /** Título en inglés («Hello!»), junto al nombre de la línea en el plano. */
  titleEn: string;
  description: string;
  /** El color de su línea en data/tube.ts. */
  color: string;
  /** Nivel del MCER al que pertenece la línea. */
  level: Cefr;
  /** Nombre de la línea en el plano, uno de data/tube.ts: 'Victoria', 'Hammersmith & City', 'DLR'. */
  line: string;
  /** Lo que trabaja la línea, como los descriptores «puedo…» del MCER (se ve en la ruta y en la guía). */
  can: string[];
  /** Vacío hasta que se carga el texto de las líneas (loadLines). */
  phrases: Phrase[];
  /**
   * La línea del simulacro, al final de una zona: sus lecciones llevan el doble de ejercicios con
   * el formato del examen (Use of English) y su conversación es la prueba oral.
   */
  mock?: boolean;
  lessons: Lesson[];
  /* La guía de gramática va aparte: data/guides.ts. */
}

// ---------- Formas verbales ----------

/**
 * Tiempos que se conjugan en la ruta: present simple, past simple, present continuous, past
 * continuous, present perfect (simple y continuous), past perfect, los modales will y would y,
 * desde el B2, el future continuous (will be working), el future perfect (will have finished) y
 * el would have del tercer condicional.
 */
export type Tense =
  | 'present'
  | 'past'
  | 'continuous'
  | 'pastContinuous'
  | 'perfect'
  | 'perfectContinuous'
  | 'pastPerfect'
  | 'will'
  | 'would'
  | 'futureContinuous'
  | 'futurePerfect'
  | 'wouldHave';

/** Afirmativa, negativa (don’t go, hasn’t gone) o pregunta (Does she go…?, con el auxiliar en el hueco). */
export type VerbMode = 'affirmative' | 'negative' | 'question';

/** Las partes de un verbo: go – went – gone, más la -s de la 3.ª persona y la -ing. */
export interface VerbParts {
  base: string;
  third: string;
  past: string;
  pp: string;
  ing: string;
  /** El pasado o el participio no terminan en -ed: se aprende la serie (go – went – gone). */
  irregular: boolean;
}

/** Un verbo en un tiempo, con su tabla y la frase en la que se practica (data/verbs.ts). */
export interface Verb {
  id: string;
  /** Lección en la que se presenta su tabla. */
  lesson: string;
  /** Infinitivo sin to: go, be, get up. */
  inf: string;
  /** Significado del infinitivo. */
  es: string;
  tense: Tense;
  mode: VerbMode;
  parts: VerbParts;
  /**
   * Lo que va en el hueco para cada persona (I, you, he/she, we, you, they), sale de las partes:
   * goes, has gone, don’t go. En una pregunta, el auxiliar (do, does, have…).
   */
  forms: string[];
  /** En una pregunta, lo que sigue al sujeto antes de rest: go, gone, going (vacío con be: «Are you…?»). */
  main?: string;
  /** Lo que va delante del sujeto («Yesterday ,»), en la notación de las frases. */
  lead?: string;
  /** Lo que sigue al verbo, en la notación de las frases. Vale para las seis personas. */
  rest: string;
  /** Lo que hay que fijarse en la tabla. */
  note: string;
}

// ---------- Use of English (el formato del First) ----------

/**
 * Los ejercicios de la parte de Use of English del First: transformar una frase con una palabra
 * dada (key word transformation), formar una palabra a partir de otra (word formation), completar
 * con una palabra sin opciones (open cloze) y encontrar el error típico del hispanohablante.
 */
export type UoeKind = 'transform' | 'wordForm' | 'cloze' | 'error';

/** Un ejercicio de Use of English escrito a mano (data/useOfEnglish.ts). */
export interface UoeItem {
  id: string;
  /** Lección de frases en la que se presenta. */
  lesson: string;
  kind: UoeKind;
  /**
   * La frase en la notación de las frases, con el hueco escrito ___: 'She ___ live in Leeds .'.
   * En un error, la palabra que sobra o está mal va entre corchetes: 'People [is] very friendly .'.
   */
  text: string;
  /** Transformación: la frase de partida, que hay que decir de otra manera. */
  source?: string;
  /** Transformación: la palabra dada, que no cambia. Formación: la palabra de la que sale la respuesta. */
  key?: string;
  /**
   * Lo que va en el hueco: la primera forma es la que se enseña y las demás también valen. En un
   * error, la corrección ('are'), o una cadena vacía si la palabra sobra.
   */
  answer: string[];
  /** Respuestas equivocadas para elegir cuando no se escribe (no hacen falta en un error). */
  wrong: string[];
  /** La frase entera, ya corregida, en español. */
  es: string;
  /** Por qué: se ve al corregir. */
  note: string;
}

// ---------- Ejercicios generados ----------

export type Exercise =
  | { type: 'intro'; phrase: Phrase }
  | { type: 'pickMeaning'; line: Line; options: string[]; answer: string; phraseId?: string }
  | { type: 'pickEnglish'; es: string; options: Line[]; answer: number; phraseId?: string }
  | { type: 'listen'; line: Line; options: Line[]; answer: number; phraseId?: string }
  | { type: 'build'; es: string; line: Line; tiles: Token[]; phraseId?: string }
  /** Completar el hueco: una ficha marcada como hueco, con sus opciones. */
  | { type: 'fill'; line: Line; blank: number; options: string[]; phraseId?: string }
  /** Dictado: se oye la frase (sin traducción) y se ordenan las fichas. */
  | { type: 'dictation'; line: Line; tiles: Token[]; phraseId?: string }
  /** ¿Verdadero o falso?: ¿la frase significa lo que dice la tarjeta? */
  | { type: 'trueFalse'; line: Line; es: string; answer: boolean; phraseId?: string }
  | { type: 'match'; pairs: { en: Line; es: string; phraseId?: string }[] }
  | { type: 'respond'; npc: Line; context?: string; options: Line[]; answer: number; phraseId?: string }
  | { type: 'conversation'; conversation: ResolvedConversation }
  /** Escribir la frase con el teclado. */
  | { type: 'write'; line: Phrase; phraseId?: string }
  /** Decir la frase en voz alta. Si no se puede hablar ahora, se cambia por `fallback`. */
  | { type: 'speak'; line: Phrase; fallback: Exercise; phraseId?: string }
  /**
   * «¿Cuál has oído?»: suena `line`, una de las opciones de un par mínimo (ship / sheep).
   * `tip` dice qué hay que escuchar y se ve al corregir.
   */
  | { type: 'pair'; line: Line; options: { line: Line; ipa: string }[]; answer: number; tip: string }
  /** Presentación de la tabla de un verbo. */
  | { type: 'conjTable'; verb: Verb }
  /**
   * Conjugar: «She ___ to work by bus.» con el infinitivo a la vista. Con `options` se elige la
   * forma; sin ellas, se escribe. `line` es la frase entera, para oírla y para la solución.
   */
  | {
      type: 'conjugate';
      verb: Verb;
      /** Persona: 0 I, 1 you, 2 he/she, 3 we, 4 you (plural), 5 they. */
      slot: number;
      /** Lo que va antes del hueco («Yesterday, we») y después. */
      before: string;
      after: string;
      answer: string;
      options?: string[];
      line: Line;
      phraseId: string;
    }
  /**
   * Use of English: una frase con un hueco. Con `options` se elige; sin ellas, se escribe (lo
   * normal en el examen). `line` es la frase entera ya resuelta, para oírla y para la solución.
   */
  | { type: 'uoe'; item: UoeItem; before: string; after: string; options?: string[]; line: Line; phraseId: string }
  /**
   * ¿Dónde está el error?: se toca la palabra que está mal o sobra (`wrong`, su posición entre
   * las fichas). `line` es la frase corregida.
   */
  | { type: 'spot'; item: UoeItem; tokens: Token[]; wrong: number; line: Line; phraseId: string };

export type ResolvedTurn =
  | { npc: Line }
  | { me: { options: Line[]; answer: number; hint?: string; phraseId?: string } };

export interface ResolvedConversation {
  scene: string;
  partner: Partner;
  turns: ResolvedTurn[];
}

/** Ejercicios que no se corrigen con «Comprobar» (se completan solos). */
export const SELF_GRADED: Exercise['type'][] = ['intro', 'conjTable', 'match', 'conversation', 'speak'];

/** Ejercicios que se pueden continuar sin hacer nada (solo presentan algo). */
export const PRESENTATION: Exercise['type'][] = ['intro', 'conjTable'];

// ---------- Historias ----------

export interface StoryCharacter {
  name: string;
  avatar: string;
  voice: Voice;
}

export type StoryStep =
  | { kind: 'line'; who: string; line: Line }
  /** Comprensión lectora: una opción correcta (la primera; se barajan al mostrarlas). */
  | { kind: 'question'; prompt: string; options: string[] }
  /** Decides qué decir: no hay respuesta incorrecta, la historia reacciona. */
  | { kind: 'choice'; prompt: string; options: { say: Line; reply: { who: string; line: Line } }[] };

/** Lo que se ve de una historia en la lista. */
export interface StoryMeta {
  id: string;
  title: string;
  titleEn: string;
  emoji: string;
  summary: string;
  /** Lección que hay que completar para desbloquearla. */
  unlockAfter: string;
}

/** El texto de una historia, que se carga al abrirla. */
export interface StoryContent {
  cast: Record<string, StoryCharacter>;
  steps: StoryStep[];
}

export type Story = StoryMeta & StoryContent;
