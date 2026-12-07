/**
 * Valida el contenido y la lógica sin abrir la app:
 *   - ids, traducciones únicas, huecos y referencias entre frases y lecciones
 *   - genera cada lección con muchas semillas y comprueba que cada ejercicio tiene solución única
 *   - casos de racha (paraguas, días saltados)
 *   - simula un recorrido completo, día a día, comprobando puntos, hitos y logros
 * Uso: npm run verify
 */
import { isWord, WORD_IDS, LESSON_UNIT, LESSONS, lessonIndex, LEVELS, lineCode, lineName, linesReady, loadContent, loadLines, PHRASES, UNITS, phrasesBefore, resolve, sessionKind } from '../src/data';
import { ACHIEVEMENTS } from '../src/data/achievements';
import { TUBE_LINE, TUBE_LINES } from '../src/data/tube';
import { enText, L, POS_LABEL, W, wordTokens } from '../src/data/line';
import { addDays, dayKey, diffDays } from '../src/engine/dates';
import { INTERVALS, isDue, MAX_BOX, reschedule } from '../src/engine/srs';
import { learnedWords, matchesQuery, meaningOf, phraseSearchText } from '../src/engine/vocab';
import { FUNCTION_GLOSS, GLOSSARY } from '../src/data/glossary';
import { buildChallenge, buildLesson, buildLineExam, buildPractice, EXAM_LENGTH, isContentWord, isCorrect, tilesText, writable } from '../src/engine/lessonBuilder';
import { CHALLENGE_LENGTH } from '../src/engine/sizes';
import { DAILY_FACTS, DAILY_PHRASES, SEASON } from '../src/data/daily';
import { loadGuide } from '../src/data/guides';
import { dailyPick, isEvent, nextCountdown, ROTATION, spanDays, spokenLine } from '../src/engine/daily';
import { applyChallengeWin, CHALLENGE_COOLDOWN_DAYS, challengeStatus, type Milestone } from '../src/engine/progress';
import { cleanName, greeting, personalize, sessionCheer, streakCheer, type CheerEvent } from '../src/engine/cheer';
import { FREEZE_EVERY, MAX_FREEZES } from '../src/engine/streak';
import { SELF_GRADED } from '../src/types';
import { applySession, duePhrases, examLine, initialProgress, migrate, nextReview, type Progress } from '../src/engine/progress';
import { seeded } from '../src/engine/random';
import { registerActivity, reconcile, emptyStreak, type StreakState } from '../src/engine/streak';
import { reminderText, streakAtRisk } from '../src/engine/reminder';
import type { Exercise, LineRef, Practiced, Tense, Token } from '../src/types';
import { loadStory, STORIES } from '../src/data/stories';
import { FULL_STORIES } from '../src/data/stories/all';
import { readFileSync } from 'node:fs';
import { importProgress } from '../src/services/storage';
import { CURIOSITIES, CURIOSITY_COLOR } from '../src/data/curiosities';
import { countWords, WRITING, WRITING_COLOR } from '../src/data/writing';
import { WRITING_TEXTS, writingTask } from '../src/data/writingTexts';
import { reviewIds } from '../src/engine/reviewItems';
import { applyStats } from '../src/engine/progress';
import { backupDue, BACKUP_EVERY_DAYS, lastBackupLabel } from '../src/engine/backup';
import { buildCuriosityPractice } from '../src/engine/curiosityBuilder';
import { QUOTE_MAX_WORDS, SCREEN, SCREEN_COLOR } from '../src/data/screen';
import { buildScreenPractice } from '../src/engine/screenBuilder';
import { expansions, matchesLine, normalizeEn, spellingSlip, spokenMatches } from '../src/engine/answer';
import { SOUNDS } from '../src/data/basics';
import { PAIR_GROUPS } from '../src/data/pairs';
import { buildPairs } from '../src/engine/pairs';
import { PAIRS_LENGTH } from '../src/engine/sizes';
import { BACKGROUNDS, contrastRatio, fillFor, inkFor, MIN_CONTRAST, textOn } from '../src/engine/contrast';
import { V, VERBS } from '../src/data/verbs';
import { conjSentence, conjStatId, conjugate, subjectsOf, SUBJECTS, tableRows, wrongForms } from '../src/engine/conjugation';
import { CONJ_PER_LESSON, EAR_PER_LESSON } from '../src/engine/lessonBuilder';
import { PLACEMENT } from '../src/data/placement';
import { UOE } from '../src/data/useOfEnglish';
import { spotSentence, UOE_PER_LESSON, UOE_PER_MOCK, uoeExercise, uoeSentence, uoeStatId } from '../src/engine/useOfEnglish';
import { placedLevel, placementBlock, placementGoesOn, placementSkips, PLACEMENT_BLOCK, PLACEMENT_LEVELS } from '../src/engine/placement';

let errors = 0;
let checks = 0;
function check(cond: unknown, msg: string) {
  checks++;
  if (!cond) {
    errors++;
    console.error('  ✗ ' + msg);
  }
}

// ---------- 0. Carga por partes ----------
// La app arranca con el esqueleto de las líneas y la lista de historias: el texto se carga
// aparte. Aquí se comprueba que cada parte encaja con su esqueleto.
console.log('• Carga por partes');
check(!linesReady() && Object.keys(PHRASES).length === 0, 'el texto de las líneas no debería estar cargado al arrancar');
for (const u of UNITS) {
  const text = (await import(`../src/data/units/${u.id}.text.ts`)).default as import('../src/types').LineText;
  const learn = new Set(u.lessons.filter((l) => l.kind === 'learn').map((l) => l.id));
  const convs = new Set(u.lessons.filter((l) => l.kind === 'conversation').map((l) => l.id));
  check(Object.keys(text.respond).every((id) => learn.has(id)), `${u.id}.text: respuestas para una lección que no existe o no es de aprender`);
  check([...convs].every((id) => text.turns[id]?.length) && Object.keys(text.turns).every((id) => convs.has(id)), `${u.id}.text: diálogos que no encajan con las conversaciones de la línea`);
  const own = new Set(text.phrases.map((p) => p.id));
  // «Así se dice de verdad»: de frases de la línea, distinta de la escrita y con su explicación.
  for (const [id, o] of Object.entries(text.oral ?? {})) {
    const p = text.phrases.find((x) => x.id === id);
    check(p && !isWord(id), `${u.id}.text: nota oral de una frase que no es de la línea (${id})`);
    check(p && normalizeEn(enText(L(o.en, ''))) !== normalizeEn(enText(p)), `${id}: la forma hablada es igual que la escrita`);
    check(/[.?!]$/.test(o.en), `${id}: la forma hablada termina con su signo`);
    check(o.note.length >= 20 && o.note.length <= 200, `${id}: la nota oral debería tener entre 20 y 200 caracteres`);
    check(!/'/.test(o.en + o.note), `${id}: apóstrofo recto en la nota oral`);
  }
  check(u.lessons.flatMap((l) => l.phrases ?? []).every((id) => own.has(id)), `${u.id}: una lección presenta frases que no están en ${u.id}.text`);
}
await loadContent();
await loadContent(); // dos veces no debe duplicar nada
await loadLines();
check(linesReady() && UNITS.every((u) => u.phrases.length > 0), 'el texto de las líneas no se ha cargado');

for (const st of STORIES) {
  const full = await loadStory(st.id);
  check(full && full.steps.length > 0 && full.title === st.title, `${st.id}: no se carga su texto`);
}

// ---------- 1. Contenido ----------
console.log('• Contenido');
const ids = new Set<string>();
const es = new Map<string, string>();
const en = new Map<string, string>();
for (const unit of UNITS) {
  check(LEVELS.some((lv) => lv.id === unit.level), `${unit.id}: nivel desconocido ${unit.level}`);
  for (const p of unit.phrases) {
    check(!ids.has(p.id), `id repetido: ${p.id}`);
    ids.add(p.id);
    check(p.id.startsWith(unit.id.split('-')[0] + '-'), `${p.id} debería empezar por ${unit.id.split('-')[0]}-`);
    check(!es.has(p.es), `traducción repetida «${p.es}» en ${p.id} y ${es.get(p.es)}`);
    es.set(p.es, p.id);
    const f = normalizeEn(enText(p));
    check(!en.has(f), `inglés repetido «${enText(p)}» en ${p.id} y ${en.get(f)}`);
    en.set(f, p.id);
    check(!/\.$/.test(p.es), `${p.id}: la traducción no lleva punto final («${p.es}»)`);
    check(!p.tokens.some((t) => /^\s|\s$/.test(t.en)), `${p.id}: ficha con espacios sobrantes`);
    // Tipografía inglesa: la puntuación va pegada a la palabra (la pega enText).
    check(!/\s[?!:;,.]/.test(enText(p)), `${p.id}: espacio antes de un signo`);
    for (const t of p.tokens) {
      if (!t.gap) continue;
      check(!t.punct && t.gap.length >= 2, `${p.id}: el hueco «${t.en}» necesita al menos 2 opciones incorrectas`);
      check(new Set([t.en, ...t.gap].map((x) => x.toLowerCase())).size === t.gap.length + 1, `${p.id}: el hueco «${t.en}» tiene opciones repetidas o igual a la respuesta`);
    }
    for (const a of p.accept ?? []) check(normalizeEn(a) !== normalizeEn(enText(p)), `${p.id}: accept repite la frase («${a}»)`);
  }
  const gapped = unit.phrases.filter((p) => p.tokens.some((t) => t.gap));
  check(gapped.length >= 2, `${unit.id}: pocas frases con hueco (${gapped.length} de ${unit.phrases.length})`);
}

const introducedIn = new Map<string, string>();
for (const l of LESSONS) for (const id of l.phrases ?? []) {
  check(PHRASES[id], `${l.id} presenta una frase que no existe: ${id}`);
  check(!introducedIn.has(id), `${id} se presenta dos veces (${introducedIn.get(id)} y ${l.id})`);
  introducedIn.set(id, l.id);
}
for (const id of ids) check(introducedIn.has(id), `la frase ${id} no se presenta en ninguna lección`);

function checkRef(ref: LineRef, known: Set<string>, where: string) {
  if (typeof ref !== 'string') return;
  check(PHRASES[ref], `${where}: frase inexistente ${ref}`);
  check(known.has(ref), `${where}: usa ${ref} antes de haberla enseñado`);
}

/** Una respuesta suelta no tiene estadística propia: dice qué frase practica (o null si ninguna). */
function checkPracticed(answer: LineRef, practiced: Practiced | undefined, known: Set<string>, where: string) {
  if (typeof answer === 'string') return check(practiced === undefined, `${where}: phrase sobra si la respuesta es un id`);
  check(practiced !== undefined, `${where}: la respuesta suelta necesita phrase (la frase que practica, o null)`);
  if (practiced) checkRef(practiced, known, where);
}

for (const l of LESSONS) {
  const known = new Set([...phrasesBefore(l.id), ...(l.phrases ?? [])]);
  if (l.kind === 'learn') {
    check((l.phrases ?? []).length >= 2, `${l.id}: una lección necesita al menos 2 frases`);
    for (const [i, r] of (l.respond ?? []).entries()) {
      const where = `${l.id} respond#${i}`;
      [r.npc, r.answer, ...r.wrong].forEach((x) => checkRef(x, known, where));
      const opts = [r.answer, ...r.wrong].map((x) => normalizeEn(enText(resolve(x))));
      check(new Set(opts).size === opts.length, `${where}: opciones repetidas`);
      check(r.wrong.length >= 1, `${where}: necesita al menos una opción incorrecta`);
      checkPracticed(r.answer, r.phrase, known, where);
    }
  } else if (l.kind === 'vocab') {
    const words = l.phrases ?? [];
    check(words.length >= 8 && words.length <= 10, `${l.id}: una lección de vocabulario lleva de 8 a 10 palabras (${words.length})`);
    check(!l.respond?.length, `${l.id}: una lección de vocabulario no lleva situaciones de diálogo`);
    for (const id of words) {
      const w = PHRASES[id];
      if (!w) continue;
      check(isWord(id) && w.tokens.length === 1 && !w.tokens[0].gap && !w.accept, `${id}: una palabra es una sola ficha, sin hueco ni alternativas`);
      check(id.startsWith(`${LESSON_UNIT[l.id].id}-w-`), `${id}: el id de una palabra empieza por ${LESSON_UNIT[l.id].id}-w-`);
      const en = w.tokens[0].en;
      // Sin artículo y con su categoría; si lleva la tónica marcada, es la misma palabra.
      check(!/^(the|a|an) /i.test(en), `${id}: «${en}» va sin artículo`);
      check(w.pos && w.pos in POS_LABEL, `${id}: «${en}» necesita su categoría (n., v., adj., phr. v.…)`);
      check(!w.stress || (w.stress.toLowerCase() === en.toLowerCase() && /^[^A-Z]*[A-Z]+[^A-Z]*$/.test(w.stress.slice(1))), `${id}: tónica mal marcada («${w.stress}»)`);
      check(w.pos !== 'phr. v.' || en.includes(' '), `${id}: un phrasal verb lleva su partícula («get up»)`);
      check(!/'/.test(en), `${id}: apóstrofo recto en «${en}» (se escribe ’)`);
      check(!CURIOSITIES.some((c) => c.words.some((cw) => cw.en === en)), `${id}: «${en}» ya está en una curiosidad`);
      check(writable(w), `${id}: demasiado larga para escribirla`);
    }
  } else {
    const c = l.conversation!;
    check(c.turns.some((t) => 'me' in t), `${l.id}: la conversación no tiene turnos del alumno`);
    for (const [i, t] of c.turns.entries()) {
      const where = `${l.id} turno ${i}`;
      if ('npc' in t) checkRef(t.npc, known, where);
      else {
        [t.me.answer, ...t.me.wrong].forEach((x) => checkRef(x, known, where));
        const opts = [t.me.answer, ...t.me.wrong].map((x) => normalizeEn(enText(resolve(x))));
        check(new Set(opts).size === opts.length, `${where}: opciones repetidas`);
        checkPracticed(t.me.answer, t.me.phrase, known, where);
      }
    }
  }
}
// Nombre de cada línea en el plano: una de data/tube.ts, sin repetir, con su color y su abreviatura.
{
  const names = UNITS.map((_, i) => lineName(i));
  check(new Set(names).size === names.length, `líneas con el mismo nombre en el plano: ${names.join(', ')}`);
  for (const [i, u] of UNITS.entries()) {
    const tube = TUBE_LINE[u.line];
    check(tube, `${u.id}: la línea «${u.line}» no está en data/tube.ts`);
    check(!tube || tube.color.toLowerCase() === u.color.toLowerCase(), `${u.id}: el color de ${u.line} es ${tube?.color}, no ${u.color}`);
    check(/^[A-Z&]{3}$/.test(lineCode(i)), `${u.id}: abreviatura no válida (${lineCode(i)})`);
  }
  check(new Set(TUBE_LINES.map((l) => l.code)).size === TUBE_LINES.length && new Set(TUBE_LINES.map((l) => l.color.toLowerCase())).size === TUBE_LINES.length, 'tube.ts: abreviaturas o colores repetidos');
  // Las zonas, del A1 al C1, son las 1 a 5 del plano.
  check(LEVELS.map((lv) => `${lv.zone}${lv.id}`).join() === '1A1,2A2,3B1,4B2,5C1', 'zonas: deberían ser 1 (A1) a 5 (C1)');
}
for (const u of UNITS) {
  check(u.lessons.at(-1)?.kind === 'conversation', `${u.id}: debería terminar con una conversación`);
  // 4 de frases y 2 de vocabulario; algunas líneas llevan una más de cada para temas que faltaban.
  const nLearn = u.lessons.filter((l) => l.kind === 'learn').length;
  const nVocab = u.lessons.filter((l) => l.kind === 'vocab').length;
  check(nLearn >= 4 && nLearn <= 5 && nVocab >= 2 && nVocab <= 3, `${u.id}: cada línea lleva 4 o 5 lecciones de frases y 2 o 3 de vocabulario`);
  check((await loadGuide(u.id)).length >= 2, `${u.id}: la guía está vacía`);
  check(u.can.length >= 2 && new Set(u.can).size === u.can.length, `${u.id}: faltan puntos de «lo que trabaja» o están repetidos`);
}

// ---------- 1b. Historias ----------
console.log('• Historias');
const storyIds = new Set<string>();
const storyWords = new Set<string>();
/** Nombres propios: palabras que en alguna historia salen con mayúscula a media frase. */
const storyProper = new Set<string>();
{
  const walk = (x: unknown): void => {
    if (!x || typeof x !== 'object') return;
    if (Array.isArray(x)) return x.forEach(walk);
    const o = x as Record<string, unknown>;
    if (Array.isArray(o.tokens)) (o.tokens as Token[]).forEach((t, i) => i > 0 && !t.punct && /^\p{Lu}/u.test(t.en) && storyProper.add(t.en));
    Object.values(o).forEach(walk);
  };
  walk(FULL_STORIES);
}
for (const st of FULL_STORIES) {
  check(!storyIds.has(st.id), `historia repetida: ${st.id}`);
  storyIds.add(st.id);
  check(LESSONS.some((l) => l.id === st.unlockAfter), `${st.id}: unlockAfter ${st.unlockAfter} no existe`);
  check(st.cast.alex && st.cast.narrator, `${st.id}: faltan alex o narrator en el reparto`);
  /** Cada palabra se puede tocar: lleva su significado, o lo da el glosario, o es un nombre propio. */
  const glossed = (line: { tokens: Token[] }, where: string) => {
    for (const [i, t] of line.tokens.entries()) {
      if (t.punct) continue;
      storyWords.add(t.en);
      const proper = (i > 0 && /^\p{Lu}/u.test(t.en)) || storyProper.has(t.en);
      check(t.es || meaningOf(t.en) || proper || st.cast[t.en.toLowerCase()], `${where}: la palabra «${t.en}» no tiene significado (añade =significado)`);
    }
  };
  st.steps.forEach((step, i) => {
    const where = `${st.id} paso ${i}`;
    if (step.kind === 'line') {
      check(st.cast[step.who], `${where}: personaje desconocido ${step.who}`);
      glossed(step.line, where);
    } else if (step.kind === 'question') {
      check(step.options.length >= 3 && new Set(step.options).size === step.options.length, `${where}: pregunta con opciones escasas o repetidas`);
    } else {
      check(step.options.length >= 2, `${where}: una decisión necesita al menos dos opciones`);
      for (const o of step.options) {
        check(st.cast[o.reply.who], `${where}: personaje desconocido ${o.reply.who}`);
        glossed(o.say, where);
        glossed(o.reply.line, where);
      }
    }
  });
  check(st.steps.filter((x) => x.kind === 'question').length >= 2, `${st.id}: pocas preguntas de comprensión`);
}

// ---------- 1d. Redacciones ----------
console.log('• Redacciones');
{
  const ids = new Set<string>();
  // Largo de cada nivel, el de Cambridge: unas 100 palabras en el PET, 140–190 en el First y 220–260 en el Advanced.
  const RANGE: Record<string, [number, number]> = { B1: [100, 120], B2: [140, 190], C1: [220, 260] };
  check(Object.keys(WRITING_TEXTS).join() === WRITING.map((w) => w.id).join(), 'redacción: la lista y los textos no tienen las mismas redacciones');
  for (const meta of WRITING) {
    const w = writingTask(meta.id);
    if (!w) {
      check(false, `${meta.id}: no tiene texto`);
      continue;
    }
    check(!ids.has(w.id) && !LESSONS.some((l) => l.id === w.id) && !STORIES.some((st) => st.id === w.id) && !CURIOSITIES.some((c) => c.id === w.id), `redacción: id repetido ${w.id}`);
    ids.add(w.id);
    check(LESSONS.some((l) => l.id === w.unlockAfter), `${w.id}: unlockAfter ${w.unlockAfter} no existe`);
    check(LESSON_UNIT[w.unlockAfter]?.level === w.level, `${w.id}: es de ${w.level}, pero se desbloquea en una línea de ${LESSON_UNIT[w.unlockAfter]?.level}`);
    check(RANGE[w.level] && w.words.join() === RANGE[w.level].join(), `${w.id}: el largo de ${w.level} es ${RANGE[w.level]?.join('–') ?? '(sin redacciones)'} palabras`);
    const n = countWords(w.model.join('\n'));
    check(n >= w.words[0] && n <= w.words[1], `${w.id}: el modelo tiene ${n} palabras y pide ${w.words.join('–')}`);
    check(w.model.length === w.modelEs.length, `${w.id}: el modelo y su traducción no tienen los mismos párrafos`);
    check(w.checklist.length >= 4 && w.checklist.every((q) => /^¿.+\?$/.test(q) || /^.+, ¿.+\?$/.test(q)), `${w.id}: la lista necesita al menos 4 preguntas (¿…?)`);
    check(w.promptEn && w.prompt && w.title && w.titleEn && w.genre, `${w.id}: falta la consigna, el título o el tipo de texto`);
    check(![...w.promptEn, ...w.model.join('')].some((ch, i, all) => ch === ' ' && /[?!:;]/.test(all[i + 1] ?? '')), `${w.id}: espacio normal antes de ? ! : ;`);
  }
  // Por orden de la ruta, como se desbloquean.
  const order = WRITING.map((w) => lessonIndex(w.unlockAfter));
  check(order.every((x, i) => i === 0 || x > order[i - 1]), 'redacción: no están en el orden en que se desbloquean');
  check(countWords('Hi everyone ! I’m twenty-eight – that is…') === 6, 'redacción: countWords no cuenta las palabras como Cambridge');
}

// ---------- 1c. Curiosidades ----------
console.log('• Curiosidades');
{
  const cids = new Set<string>();
  const wordEs = new Set<string>();
  const wordEn = new Set<string>();
  for (const c of CURIOSITIES) {
    check(!cids.has(c.id) && !LESSONS.some((l) => l.id === c.id) && !STORIES.some((st) => st.id === c.id), `curiosidad: id repetido ${c.id}`);
    cids.add(c.id);
    check(c.body.length >= 1 && c.body.every((p) => p.length > 40), `${c.id}: el texto está vacío o es muy corto`);
    check(c.words.length >= 4, `${c.id}: necesita al menos 4 palabras`);
    for (const w of c.words) {
      check(w.en && w.es, `${c.id}: palabra sin inglés o sin significado`);
      check(!wordEs.has(w.es), `${c.id}: el significado «${w.es}» ya está en otra curiosidad`);
      check(!wordEn.has(w.en), `${c.id}: la palabra «${w.en}» ya está en otra curiosidad`);
      wordEs.add(w.es);
      wordEn.add(w.en);
    }
  }
}

// ---------- 1c bis. En pantalla ----------
console.log('• En pantalla');
{
  const qids = new Set<string>();
  const wordEs = new Set<string>();
  const wordEn = new Set<string>();
  const vocab = new Set(Object.values(PHRASES).filter((ph) => isWord(ph.id)).map((ph) => ph.tokens[0].en.toLowerCase()));
  const curio = new Set(CURIOSITIES.flatMap((c) => c.words.map((w) => w.en.toLowerCase())));
  for (const q of SCREEN) {
    const taken = [LESSONS, STORIES, CURIOSITIES, WRITING].some((list) => list.some((x) => x.id === q.id));
    check(/^p\d+$/.test(q.id) && !qids.has(q.id) && !taken, `pantalla: id repetido o mal formado ${q.id}`);
    qids.add(q.id);
    check(LESSONS.some((l) => l.id === q.unlockAfter), `${q.id}: se desbloquea con una lección que no existe (${q.unlockAfter})`);
    check(q.work.trim() && q.who.length > 40 && q.year >= 1930 && q.year <= 2026, `${q.id}: falta la obra, quién lo dice o el año`);
    check(q.body.length >= 2 && q.body.every((para) => para.length > 40), `${q.id}: el texto está vacío o es muy corto`);
    check(q.quote.id === `${q.id}-q` && q.quote.es.trim(), `${q.id}: la cita necesita su id (${q.id}-q) y su traducción`);
    const n = wordTokens(q.quote).length;
    check(n >= 2 && n <= QUOTE_MAX_WORDS, `${q.id}: una cita breve lleva de 2 a ${QUOTE_MAX_WORDS} palabras (${n})`);
    check(!q.quote.tokens.some((t) => /'/.test(t.en)), `${q.id}: apóstrofo recto en la cita (se escribe ’)`);
    const gaps = q.quote.tokens.filter((t) => t.gap);
    check(gaps.length <= 1 && gaps.every((t) => t.gap!.length >= 2), `${q.id}: la cita lleva como mucho un hueco, con dos opciones incorrectas o más`);
    check(q.words.length === 4, `${q.id}: lleva 4 palabras`);
    for (const w of q.words) {
      check(w.en && w.es, `${q.id}: palabra sin inglés o sin significado`);
      check(!wordEs.has(w.es), `${q.id}: el significado «${w.es}» ya está en otra ficha`);
      check(!wordEn.has(w.en), `${q.id}: la palabra «${w.en}» ya está en otra ficha`);
      check(!vocab.has(w.en.toLowerCase()), `${q.id}: «${w.en}» ya está en el vocabulario de la ruta`);
      check(!curio.has(w.en.toLowerCase()), `${q.id}: «${w.en}» ya está en una curiosidad`);
      check(!/'/.test(w.en), `${q.id}: apóstrofo recto en «${w.en}» (se escribe ’)`);
      wordEs.add(w.es);
      wordEn.add(w.en);
    }
  }
  // Por orden de la ruta, como se desbloquean.
  const order = SCREEN.map((q) => lessonIndex(q.unlockAfter));
  check(order.every((x, i) => i === 0 || x >= order[i - 1]), 'pantalla: no están en el orden en que se desbloquean');
}

// ---------- 1d. Lo del día ----------
console.log('• Lo del día');
{
  const dids = new Set<string>();
  const checkText = (where: string, t: { en: string; es: string }) => {
    check(t.en.trim().length > 1 && t.es.trim().length > 1, `${where}: inglés o traducción vacíos`);
    check(!/[぀-ヿ一-鿿]/.test(t.en), `${where}: texto que no es inglés`);
    check(enText(spokenLine(t)).length > 0, `${where}: no hay texto para la voz`);
  };
  for (const item of [...SEASON, ...DAILY_PHRASES, ...DAILY_FACTS]) {
    check(!dids.has(item.id), `del día: id repetido ${item.id}`);
    dids.add(item.id);
    checkText(item.id, item);
    if (item.say) checkText(`${item.id} (se dice)`, item.say);
    check(item.note.length >= 40 && item.note.length <= 260, `${item.id}: la nota debería tener entre 40 y 260 caracteres (${item.note.length})`);
    check(!!item.emoji, `${item.id}: falta el emoji`);
  }
  for (const item of SEASON) {
    check(/^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(item.from) && /^(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(item.to), `${item.id}: fechas mal escritas`);
    check(spanDays(item) >= 1 && spanDays(item) <= 120, `${item.id}: el periodo dura ${spanDays(item)} días`);
    check(!item.countdown || isEvent(item), `${item.id}: solo las fiestas llevan cuenta atrás`);
  }
  // Sin contenido del día (llega con la zona 2), la portada no enseña nada.
  if (!SEASON.length && !ROTATION.length) check(dailyPick('2027-03-01') === null && nextCountdown('2027-03-01') === null, 'del día: sin contenido no debería salir nada');
  // Todos los días hay algo, y cada mes tiene algo de temporada.
  else for (const year of [2027, 2028]) {
    const seasonMonths = new Set<string>();
    for (let d = `${year}-01-01`; d.startsWith(String(year)); d = addDays(d, 1)) {
      const pick = dailyPick(d);
      check(!!pick, `del día: nada el ${d}`);
      if (pick && (pick.kind === 'event' || pick.kind === 'season')) seasonMonths.add(d.slice(5, 7));
    }
    check(seasonMonths.size === 12, `del día: hay meses sin nada de temporada en ${year}`);
  }
  // Las expresiones y los datos curiosos no se repiten en medio año, y cada mes salen de los dos.
  {
    const en = [...DAILY_PHRASES, ...DAILY_FACTS].map((x) => x.en.toLowerCase());
    check(new Set(en).size === en.length, 'del día: hay una expresión o un dato repetido');
    check(ROTATION.length === DAILY_PHRASES.length + DAILY_FACTS.length, 'del día: la rotación pierde expresiones o datos');
    const seen = new Map<string, string>();
    for (let d = '2027-01-01'; d < '2027-07-01'; d = addDays(d, 1)) {
      const pick = dailyPick(d);
      if (pick?.kind !== 'phrase' && pick?.kind !== 'fact') continue;
      check(!seen.has(pick.item.id), `del día: ${pick.item.id} se repite (${seen.get(pick.item.id)} y ${d})`);
      seen.set(pick.item.id, d);
    }
    for (const month of ['2027-01', '2027-03', '2027-06', '2027-12']) {
      const kinds = new Set<string>();
      for (let d = `${month}-01`; d.startsWith(month); d = addDays(d, 1)) kinds.add(dailyPick(d)?.kind ?? '');
      check(!ROTATION.length || (kinds.has('phrase') && kinds.has('fact')), `del día: en ${month} no se mezclan expresiones y datos`);
    }
  }
}

// ---------- 1e. Pronunciación ----------
console.log('• Pronunciación');
{
  const sids = new Set<string>();
  for (const sec of SOUNDS) {
    check(!sids.has(sec.id), `pronunciación: id repetido ${sec.id}`);
    sids.add(sec.id);
    check(sec.body.length > 40 && sec.examples.length >= 2, `pronunciación ${sec.id}: texto corto o pocos ejemplos`);
    check(sec.examples.every((e) => e.en && e.es), `pronunciación ${sec.id}: ejemplo sin inglés o sin traducción`);
  }
  check(SOUNDS.some((s) => s.drill), 'pronunciación: ninguna sección lleva a «¿Cuál has oído?»');

  // Pares mínimos: opciones distintas al oído (transcripción) y al leer (inglés y traducción).
  const gids = new Set<string>();
  for (const g of PAIR_GROUPS) {
    check(!gids.has(g.id) && g.id !== 'todo', `pares: id repetido o reservado ${g.id}`);
    gids.add(g.id);
    check(g.tip.length > 60 && g.sets.length >= 4, `pares ${g.id}: consejo corto o pocos juegos`);
    for (const set of g.sets) {
      const tag = `pares ${g.id} (${set.map((o) => o.en).join(' / ')})`;
      check(set.length >= 2 && set.length <= 3, `${tag}: 2 o 3 opciones`);
      for (const k of ['en', 'es', 'ipa'] as const) check(new Set(set.map((o) => o[k])).size === set.length, `${tag}: ${k} repetido`);
      check(set.every((o) => /^\[[^\]]+\]$/.test(o.ipa)), `${tag}: transcripción sin corchetes`);
      check(set.every((o) => !/'/.test(o.en) && !/[.?!]$/.test(o.es)), `${tag}: apóstrofo recto o punto final`);
    }
  }
  // Lecciones con oído: grupos que existen, solo en lecciones de frases, y dos rondas si hay audio.
  for (const l of LESSONS.filter((l) => l.ear)) {
    check(l.kind === 'learn' && l.ear!.every((id) => gids.has(id)), `${l.id}: ear con un grupo que no existe o en una lección que no es de frases`);
    for (let seed = 1; seed <= 10; seed++) {
      const n = (audio: boolean) => buildLesson(l, { audio, speak: false, write: false, rng: seeded(seed) }).filter((e) => e.type === 'pair').length;
      check(n(true) === EAR_PER_LESSON && n(false) === 0, `${l.id}: rondas de oído mal repartidas`);
    }
  }
  check(PAIR_GROUPS.every((g) => LESSONS.some((l) => l.ear?.includes(g.id))), 'oído: hay grupos de pares mínimos que ninguna lección entrena');
  for (const group of [null, ...PAIR_GROUPS.map((g) => g.id)]) {
    for (let seed = 1; seed <= 20; seed++) {
      const exs = buildPairs(group ? [group] : null, seeded(seed));
      check(exs.length === PAIRS_LENGTH, `pares ${group ?? 'todo'}: ${exs.length} rondas`);
      let prev = '';
      for (const ex of exs) {
        if (ex.type !== 'pair') continue;
        const key = ex.options.map((o) => enText(o.line)).sort().join('|');
        check(key !== prev, `pares ${group ?? 'todo'}: el mismo juego dos veces seguidas (semilla ${seed})`);
        prev = key;
        check(ex.options[ex.answer].line === ex.line && isCorrect(ex, ex.answer) && !isCorrect(ex, (ex.answer + 1) % ex.options.length), `pares: respuesta mal corregida`);
      }
      if (!group) check(new Set(exs.map((e) => (e.type === 'pair' ? e.tip : ''))).size === Math.min(PAIRS_LENGTH, PAIR_GROUPS.length), 'pares todo: no salen todos los grupos');
    }
  }
}

// ---------- 1e2. Palabras de vocabulario ----------
console.log('• Palabras');
{
  const photo = W('x-w-photo', 'pho[to]graphy', 'fotografía', 'n.');
  check(enText(photo) === 'photography' && photo.stress === 'phoTOgraphy' && photo.pos === 'n.', 'W: la tónica entre corchetes');
  const getUp = W('x-w-getup', 'get [up]', 'levantarse', 'phr. v.');
  check(enText(getUp) === 'get up' && getUp.stress === 'get UP', 'W: la tónica de un phrasal verb');
  check(!W('x-w-tea', 'tea', 'té', 'n.').stress, 'W: sin corchetes no hay tónica');
  let threw = false;
  try {
    W('x-w-bad', 'pho[to]gra[phy]', '', 'n.');
  } catch {
    threw = true;
  }
  check(threw, 'W: dos tónicas es un error');
}

// ---------- 1f. Escribir y hablar ----------
console.log('• Escribir y hablar');
{
  const line = L('I’m a student .', 'Soy estudiante');
  for (const ok of ['I’m a student.', "i'm a student", '  I AM A STUDENT!  ', 'I am a student'])
    check(matchesLine(line, ok), `respuesta libre: «${ok}» debería valer`);
  for (const bad of ['I’m a', 'I’m a teacher', 'am a student', 'I was a student', ''])
    check(!matchesLine(line, bad), `respuesta libre: «${bad}» no debería valer`);
  check(enText(L('How are you ?', '')) === 'How are you?' && enText(L('Yes , please .', '')) === 'Yes, please.', 'tipografía: la puntuación va pegada');
  check(matchesLine(L('A café , please .', ''), 'a cafe please'), 'tildes: café y cafe valen igual');
  // Contracciones: la forma corta y la larga valen igual, en los dos sentidos.
  const same = (a: string, b: string) => matchesLine(L(a, ''), b) && matchesLine(L(b, ''), a);
  for (const [a, b] of [['I don’t know .', 'I do not know'], ['She can’t come .', 'She cannot come'], ['We won’t stay .', 'We will not stay'], ['He’s got a car .', 'He has got a car'], ['It’s late .', 'It is late'], ['I’d like a tea .', 'I would like a tea'], ['They’ve gone .', 'They have gone'], ['Let’s go !', 'Let us go']])
    check(same(a, b), `contracciones: «${a}» y «${b}» deberían valer igual`);
  check(!matchesLine(L('Tom’s car is red .', ''), 'Tom is car is red'), 'contracciones: el posesivo no es is');
  check(!matchesLine(L('I don’t know .', ''), 'I does not know'), 'contracciones: don’t no es does not');
  check(expansions("he'd").join() === 'he would,he had', 'contracciones: ’d es would o had');
  // Ortografía americana: vale, pero se avisa de la británica.
  const colour = L('My favourite colour is blue .', 'Mi color favorito es el azul');
  check(matchesLine(colour, 'My favorite color is blue') && spellingSlip(colour, 'My favorite color is blue').join() === 'favourite,colour', 'ortografía: favorite color vale con aviso');
  check(!spellingSlip(colour, 'My favourite colour is blue').length, 'ortografía: la británica no lleva aviso');
  check(matchesLine(L('We travelled to the centre .', ''), 'We traveled to the center'), 'ortografía: traveled y center valen');
  check(!matchesLine(colour, 'My favorite color is red'), 'ortografía: el aviso no tapa otro error');
  check(spokenMatches(line, ['um', 'I am a student']), 'hablar: debe valer si alguna transcripción coincide');
  check(!spokenMatches(line, ['I am a teacher']), 'hablar: otra palabra no debe valer');
  // Las alternativas aceptadas (accept) valen al escribir.
  for (const p of Object.values(PHRASES)) for (const a of p.accept ?? []) check(matchesLine(p, a), `${p.id}: la alternativa «${a}» no se acepta`);
}

// ---------- 1b. Formas verbales ----------
console.log('• Formas verbales');
{
  // Las partes y las formas que salen de ellas.
  const go = V('x', 'go/went/gone', 'ir', 'present', 'to work by bus every day .', 'x');
  check(go.forms.join() === 'go,go,goes,go,go,go' && go.parts.irregular && go.parts.ing === 'going', 'verbos: present simple de go');
  check(V('x', 'go/went/gone', 'ir', 'perfect', 'home .', 'x').forms.join() === 'have gone,have gone,has gone,have gone,have gone,have gone', 'verbos: present perfect con has');
  check(V('x', 'be', 'ser', 'present', 'tired .', 'x').forms.join() === 'am,are,is,are,are,are', 'verbos: am, are, is');
  check(V('x', 'be/was/been', 'ser', 'past', 'tired .', 'x').forms.join() === 'was,were,was,were,were,were', 'verbos: was, were');
  check(V('x', 'have/had', 'tener', 'present', 'a car .', 'x').forms[2] === 'has', 'verbos: has');
  check(V('x', 'study', 'estudiar', 'present', 'English .', 'x').forms[2] === 'studies' && V('x', 'study', 'estudiar', 'past', 'English .', 'x').forms[0] === 'studied', 'verbos: study → studies, studied');
  check(V('x', 'watch', 'ver', 'present', 'TV .', 'x').forms[2] === 'watches' && V('x', 'make/made', 'hacer', 'continuous', 'tea .', 'x').forms[0] === 'am making', 'verbos: watches, making');
  check(!V('x', 'stop/stopped/stopped/stopping', 'parar', 'past', 'here .', 'x').parts.irregular && !V('x', 'work', 'trabajar', 'past', 'here .', 'x').parts.irregular, 'verbos: stopped y worked son regulares');
  check(V('x', 'feed/fed', 'dar de comer', 'past', 'the cat .', 'x').parts.irregular, 'verbos: fed es irregular');
  check(V('x', 'get/got up', 'levantarse', 'past', 'early .', 'x').forms[0] === 'got up' && V('x', 'get/got up', 'levantarse', 'present', 'early .', 'x').forms[2] === 'gets up', 'verbos: phrasal verbs');
  const neg = V('x', 'like', 'gustar', 'present', 'coffee .', 'x', undefined, 'negative');
  check(neg.forms.join() === 'don’t like,don’t like,doesn’t like,don’t like,don’t like,don’t like', 'verbos: negativa con don’t y doesn’t');
  check(V('x', 'go/went/gone', 'ir', 'past', 'out .', 'x', 'Yesterday ,', 'negative').forms[0] === 'didn’t go', 'verbos: negativa con didn’t');
  const q = V('x', 'live', 'vivir', 'present', 'near here ?', 'x', undefined, 'question');
  check(q.forms.join() === 'do,do,does,do,do,do' && q.main === 'live', 'verbos: pregunta con do y does');
  const s = conjSentence(q, 2, 'she');
  check(enText(s.line) === 'Does she live near here?' && s.answer === 'Does' && s.before === '', `verbos: la pregunta pone el auxiliar delante («${enText(s.line)}»)`);
  const be = conjSentence(V('x', 'be', 'estar', 'present', 'tired ?', 'x', undefined, 'question'), 1, 'you');
  check(enText(be.line) === 'Are you tired?', 'verbos: pregunta con be');
  const led = conjSentence(V('x', 'go/went/gone', 'ir', 'past', 'to the beach .', 'x', 'Last summer ,'), 0, 'I');
  check(enText(led.line) === 'Last summer, I went to the beach.' && led.before === 'Last summer, I', 'verbos: con un marcador delante');
  check(matchesLine(L('I don’t like coffee .', ''), 'I do not like coffee') && tableRows(neg)[2].speak === 'He doesn’t like', 'verbos: la negativa se oye con el sujeto');
  check(V('x', 'work', 'trabajar', 'futureContinuous', 'here .', 'x').forms[2] === 'will be working' && V('x', 'finish', 'terminar', 'futurePerfect', 'it .', 'x', undefined, 'negative').forms[0] === 'won’t have finished', 'verbos: future continuous y future perfect');
  const wh = conjSentence(V('x', 'go/went/gone', 'ir', 'wouldHave', 'there ?', 'x', undefined, 'question'), 1, 'you');
  check(V('x', 'go/went/gone', 'ir', 'wouldHave', 'home .', 'x').forms[0] === 'would have gone' && enText(wh.line) === 'Would you have gone there?', 'verbos: would have');
}
{
  // Verbos de prueba en todos los tiempos y modos, y los de la ruta: cada ejercicio, una sola respuesta.
  const TENSES: Tense[] = ['present', 'past', 'continuous', 'pastContinuous', 'perfect', 'perfectContinuous', 'pastPerfect', 'will', 'would', 'futureContinuous', 'futurePerfect', 'wouldHave'];
  const sample = TENSES.flatMap((t) => [
    V('x', 'go/went/gone', 'ir', t, 'home .', 'x'),
    V('x', 'work', 'trabajar', t, 'here .', 'x', undefined, 'negative'),
    V('x', 'be/was/been', 'estar', t, 'at home ?', 'x', undefined, 'question'),
    V('x', 'have/had', 'tener', t, 'lunch .', 'x', 'At one ,'),
  ]);
  check(new Set(VERBS.map((v) => v.id)).size === VERBS.length, 'verbos: hay ids repetidos');
  for (const v of [...sample, ...VERBS]) {
    const content = VERBS.includes(v);
    if (content) {
      const lesson = LESSONS.find((l) => l.id === v.lesson);
      check(lesson?.kind === 'learn', `${v.id}: su lección ${v.lesson} no existe o no es de frases`);
      check(v.es.length > 0 && v.inf.length > 0, `${v.id}: falta el infinitivo o su significado`);
      check(v.note.length >= 40 && v.note.length <= 200, `${v.id}: la nota debería tener entre 40 y 200 caracteres (${v.note.length})`);
      check(![v.inf, v.rest, v.lead ?? '', ...v.forms].some((t) => t.includes("'")), `${v.id}: apóstrofo recto`);
      check(v.mode === 'question' ? /\?$/.test(v.rest) : /[.!]$/.test(v.rest), `${v.id}: la frase debe terminar con su signo (? en las preguntas)`);
      check(!v.lead || /,$/.test(v.lead), `${v.id}: lo que va delante del sujeto termina en coma`);
    }
    check(v.forms.length === 6 && v.forms.every((f) => f.trim() === f && f.length > 0), `${v.id}: necesita seis formas`);
    check(tableRows(v).length === 6, `${v.id}: la tabla debe tener seis filas`);
    // Cada persona y cada sujeto forman una frase, y cada ejercicio tiene una sola respuesta.
    for (let slot = 0; slot < 6; slot++) {
      check(wrongForms(v, slot).length >= 2, `${v.id}/${slot}: pocas formas equivocadas para elegir`);
      for (const subject of subjectsOf(v, slot)) {
        const s = conjSentence(v, slot, subject);
        const text = normalizeEn(enText(s.line));
        check(text === normalizeEn(`${s.before} ${s.answer} ${s.after}`), `${v.id}: la frase no cuadra con el hueco (${text})`);
        check(/^\p{Lu}/u.test(enText(s.line)) && /\bI\b/.test(enText(s.line)) === (subject === 'I' || /\bI\b/.test(v.rest + (v.lead ?? ''))), `${v.id}: mayúsculas mal en «${enText(s.line)}»`);
      }
    }
    check(subjectsOf(v, 2).length >= 2, `${v.id}: faltan sujetos para he`);
    // Cada persona, para elegir y para escribir (checkExercise está más abajo).
    for (let slot = 0; slot < 6; slot++)
      for (const write of [false, true]) for (let seed = 1; seed <= 4; seed++) checkExercise(conjugate(v, write, seeded(seed * 7 + slot), slot), `${v.id}/${slot}`);
  }
  // Lo que repasa una lección sin tablas propias: verbos que existen y ya se han visto.
  for (const l of LESSONS) for (const id of l.drill ?? []) {
    const v = VERBS.find((x) => x.id === id);
    check(l.kind === 'learn' && !VERBS.some((x) => x.lesson === l.id), `${l.id}: drill solo en lecciones de frases sin tablas propias`);
    check(v && lessonIndex(v.lesson) < lessonIndex(l.id), `${l.id}: drill con un verbo que no existe o aún no se ha visto (${id})`);
  }
  check(SUBJECTS.flat().length === 7, 'conjugación: faltan sujetos');
}

// ---------- 1h. Use of English ----------
console.log('• Use of English');
{
  const uids = new Set<string>();
  const hasStraight = (x: string) => /'/.test(x);
  for (const u of UOE) {
    const where = `uoe ${u.id}`;
    check(!uids.has(u.id), `${where}: id repetido`);
    uids.add(u.id);
    const lesson = LESSONS.find((l) => l.id === u.lesson);
    check(lesson?.kind === 'learn', `${where}: su lección ${u.lesson} no existe o no es de frases`);
    check(lesson && ['B2', 'C1'].includes(LESSON_UNIT[lesson.id].level), `${where}: el formato del First empieza en el B2`);
    check(u.id.startsWith(`${u.lesson.split('-')[0]}-`), `${where}: el id empieza por la línea de su lección`);
    check(u.es && !/\.$/.test(u.es), `${where}: la traducción falta o lleva punto final`);
    check(u.note.length >= 30 && u.note.length <= 220, `${where}: la nota debería tener entre 30 y 220 caracteres (${u.note.length})`);
    check(![u.text, u.source ?? '', ...u.answer, ...u.wrong].some(hasStraight), `${where}: apóstrofo recto`);
    check(u.answer.length >= 1 && new Set(u.answer.map(normalizeEn)).size === u.answer.length, `${where}: respuestas vacías o repetidas`);
    if (u.kind === 'error') {
      check((u.text.match(/\[/g) ?? []).length === 1 && /\[[^\]\s]+\]/.test(u.text), `${where}: el error va entre corchetes, uno solo`);
      const sp = spotSentence(u);
      check(sp.wrong >= 0 && !sp.tokens[sp.wrong].punct, `${where}: el error no es una palabra`);
      check(normalizeEn(u.answer[0]) !== normalizeEn(sp.tokens[sp.wrong].en), `${where}: la corrección es igual que el error`);
      check(/[.?!]$/.test(enText(sp.line)), `${where}: la frase termina con su signo`);
      continue;
    }
    check(u.text.split('___').length === 2, `${where}: necesita un hueco ___ y solo uno`);
    check(u.wrong.length >= 2 && new Set(u.wrong.map(normalizeEn)).size === u.wrong.length, `${where}: pocas respuestas equivocadas o repetidas`);
    check(u.wrong.every((w) => !u.answer.some((a) => normalizeEn(a) === normalizeEn(w))), `${where}: una equivocada es también una respuesta`);
    const { line } = uoeSentence(u);
    check(/[.?!]$/.test(enText(line)) && !/\s[?!:;,.]/.test(enText(line)), `${where}: la frase termina con su signo y sin espacios antes`);
    if (u.kind === 'transform') {
      check(!!u.source && /[.?!]$/.test(u.source) && !!u.key && !u.key.includes(' '), `${where}: falta la frase de partida o la palabra dada`);
      const n = (a: string) => a.split(' ').length + (a.match(/’/g) ?? []).length;
      for (const a of u.answer) {
        check(new RegExp(`(^|\\s)${u.key}(\\s|$)`, 'i').test(a), `${where}: «${a}» no lleva la palabra dada (${u.key})`);
        check(n(a) >= 2 && n(a) <= 5, `${where}: «${a}» tiene que tener de dos a cinco palabras`);
      }
    }
    if (u.kind === 'wordForm') {
      check(!!u.key && /^[a-z]+$/.test(u.key), `${where}: la palabra de partida, en minúscula y sola`);
      check(u.answer.every((a) => !a.includes(' ') && normalizeEn(a) !== normalizeEn(u.key!)), `${where}: la respuesta es una palabra distinta de ${u.key}`);
    }
    if (u.kind === 'cloze') check(u.answer.every((a) => !a.includes(' ')), `${where}: el open cloze es de una sola palabra`);
  }
  // En cada lección caben las suyas, y cada línea del B2 en adelante trae las de su gramática.
  for (const l of LESSONS) {
    const n = UOE.filter((u) => u.lesson === l.id).length;
    check(n <= (LESSON_UNIT[l.id].mock ? UOE_PER_MOCK : UOE_PER_LESSON), `${l.id}: más fichas del First de las que se practican (${n})`);
  }
  for (const unit of UNITS.filter((u) => ['B2', 'C1'].includes(u.level))) {
    const own = UOE.filter((u) => LESSON_UNIT[u.lesson].id === unit.id);
    check(own.length >= 6, `${unit.id}: pocas fichas del First (${own.length})`);
    check(new Set(own.map((u) => u.kind)).size >= 3, `${unit.id}: las fichas del First deberían ser de al menos tres tipos`);
  }
  check(UNITS.filter((u) => u.mock).every((u) => u.lessons.at(-1)?.kind === 'conversation'), 'simulacro: termina con la prueba oral');
  check(!UOE.length || new Set(UOE.map((u) => u.kind)).size === 4, 'Use of English: faltan tipos de ejercicio');
  // Cada ficha, para elegir y para escribir.
  for (const u of UOE) for (const write of [false, true]) for (let seed = 1; seed <= 4; seed++) checkExercise(uoeExercise(u, write, seeded(seed)), `uoe ${u.id}`);
}

// ---------- 2. Generación de lecciones ----------
console.log('• Generación de ejercicios');
function correctValue(ex: Exercise): unknown {
  switch (ex.type) {
    case 'pickMeaning': return ex.answer;
    case 'pickEnglish': case 'listen': case 'respond': case 'pair': return ex.answer;
    case 'fill': return ex.line.tokens[ex.blank].en;
    case 'build': case 'dictation': return wordTokens(ex.line);
    case 'trueFalse': return ex.answer;
    case 'write': return enText(ex.line);
    case 'conjugate': return ex.answer;
    case 'uoe': return ex.item.answer[0];
    case 'spot': return ex.wrong;
    default: return undefined;
  }
}

function checkExercise(ex: Exercise, where: string) {
  check(isCorrect(ex, correctValue(ex)), `${where} ${ex.type}: la solución no se acepta`);
  switch (ex.type) {
    case 'pickMeaning':
      check(new Set(ex.options).size === ex.options.length && ex.options.length >= 3, `${where} pickMeaning: opciones repetidas o escasas`);
      check(ex.options.filter((o) => o !== ex.answer).every((o) => !isCorrect(ex, o)), `${where}: otra opción también es correcta`);
      break;
    case 'pickEnglish':
    case 'listen':
    case 'respond': {
      const texts = ex.options.map((o) => normalizeEn(enText(o)));
      check(new Set(texts).size === texts.length, `${where} ${ex.type}: opciones repetidas`);
      check(ex.answer >= 0 && ex.answer < ex.options.length, `${where} ${ex.type}: índice de respuesta inválido`);
      break;
    }
    case 'fill': {
      const t = ex.line.tokens[ex.blank];
      check(t.gap?.length, `${where} fill: el hueco no está marcado en la frase`);
      check(new Set(ex.options).size === ex.options.length && ex.options.length === 3 && ex.options.includes(t.en), `${where} fill: opciones repetidas, escasas o sin la respuesta`);
      check(ex.options.filter((o) => o !== t.en).every((o) => !isCorrect(ex, o)), `${where} fill: otra opción también es correcta`);
      // Ningún distractor puede formar otra frase del curso.
      for (const o of ex.options.filter((x) => x !== t.en)) {
        const alt = normalizeEn(enText({ ...ex.line, tokens: ex.line.tokens.map((k, i) => (i === ex.blank ? { en: o } : k)) }));
        check(!Object.values(PHRASES).some((p) => normalizeEn(enText(p)) === alt), `${where} fill: «${alt}» también es una frase del curso`);
      }
      break;
    }
    case 'pair':
      check(ex.options[ex.answer]?.line === ex.line && ex.options.every((_, i) => i === ex.answer || !isCorrect(ex, i)), `${where} pair: respuesta mal corregida`);
      break;
    case 'trueFalse':
      check(ex.answer === (ex.es === ex.line.es), `${where} trueFalse: la respuesta no cuadra con la tarjeta`);
      check(!isCorrect(ex, !ex.answer), `${where} trueFalse: las dos respuestas valen`);
      check(ex.answer || !Object.values(PHRASES).some((p) => p.es === ex.es && normalizeEn(enText(p)) === normalizeEn(enText(ex.line))), `${where} trueFalse: traducción falsa que en realidad es válida`);
      break;
    case 'dictation':
    case 'build': {
      const need = wordTokens(ex.line).map((t) => t.en.toLowerCase());
      const have = ex.tiles.map((t) => t.en.toLowerCase());
      check(need.every((t) => have.includes(t)), `${where} build: faltan fichas`);
      check(have.length > need.length, `${where} build: no hay fichas de distracción`);
      check(new Set(have).size === have.length || new Set(need).size < need.length, `${where} build: fichas repetidas`);
      {
        // Se pueden elegir las fichas, en orden, que forman la frase.
        const pool = [...ex.tiles];
        const chosen = need.map((w) => pool.splice(pool.findIndex((t) => t.en.toLowerCase() === w), 1)[0]).filter(Boolean);
        check(chosen.length === need.length && isCorrect(ex, chosen), `${where} build: las fichas no forman la frase`);
      }
      check(tilesText(ex.tiles) !== tilesText(wordTokens(ex.line)), `${where} build: las fichas ya están en orden`);
      break;
    }
    case 'write': {
      check(writable(ex.line), `${where} write: frase demasiado larga para escribirla`);
      check(isCorrect(ex, enText(ex.line).toUpperCase()), `${where} write: en mayúsculas debería aceptarse`);
      const words = wordTokens(ex.line);
      if (words.length > 1) check(!isCorrect(ex, words.slice(0, -1).map((t) => t.en).join(' ')), `${where} write: se acepta la frase incompleta`);
      check(!Object.values(PHRASES).some((p) => p.id !== ex.line.id && normalizeEn(enText(p)) !== normalizeEn(enText(ex.line)) && isCorrect(ex, enText(p))), `${where} write: otra frase también se acepta`);
      break;
    }
    case 'speak':
      check(!SELF_GRADED.includes(ex.fallback.type) && ex.fallback.type !== 'speak', `${where} speak: la alternativa debe corregirse`);
      checkExercise(ex.fallback, `${where}>alternativa`);
      break;
    case 'conjugate': {
      check(ex.phraseId === conjStatId(ex.verb) && normalizeEn(ex.answer) === normalizeEn(ex.verb.forms[ex.slot]), `${where} conjugate: respuesta o id mal`);
      const wrong = wrongForms(ex.verb, ex.slot);
      if (ex.options) {
        check(ex.options.length === 3 && new Set(ex.options).size === 3 && ex.options.includes(ex.answer), `${where} conjugate: opciones repetidas, escasas o sin la respuesta`);
        check(ex.options.filter((o) => o !== ex.answer).every((o) => !isCorrect(ex, o)), `${where} conjugate: otra opción también es correcta`);
      } else {
        check(isCorrect(ex, ex.answer.toUpperCase()), `${where} conjugate: en mayúsculas debería aceptarse`);
        check(wrong.every((f) => !isCorrect(ex, f)), `${where} conjugate: se acepta una forma equivocada`);
        check(isCorrect(ex, ex.answer.replace(/’/g, "'")) && (!/n’t/.test(ex.answer) || isCorrect(ex, ex.answer.replace(/won’t/, 'will not').replace(/n’t/, ' not'))), `${where} conjugate: la negativa entera o con apóstrofo recto debería aceptarse`);
      }
      break;
    }
    case 'uoe': {
      check(ex.phraseId === uoeStatId(ex.item), `${where} uoe: id mal`);
      check(normalizeEn(enText(ex.line)) === normalizeEn(`${ex.before} ${ex.item.answer[0]} ${ex.after}`), `${where} uoe: la frase no cuadra con el hueco`);
      if (ex.options) {
        check(ex.options.length === 3 && new Set(ex.options).size === 3 && ex.options.includes(ex.item.answer[0]), `${where} uoe: opciones repetidas, escasas o sin la respuesta`);
        check(ex.options.filter((o) => o !== ex.item.answer[0]).every((o) => !isCorrect(ex, o)), `${where} uoe: otra opción también es correcta`);
      } else {
        check(ex.item.answer.every((a) => isCorrect(ex, a) && isCorrect(ex, a.toUpperCase()) && isCorrect(ex, a.replace(/’/g, "'"))), `${where} uoe: no se acepta alguna respuesta válida`);
        check(ex.item.wrong.every((w) => !isCorrect(ex, w)), `${where} uoe: se acepta una respuesta equivocada`);
      }
      break;
    }
    case 'spot':
      check(ex.phraseId === uoeStatId(ex.item) && ex.tokens.every((_, i) => i === ex.wrong || !isCorrect(ex, i)), `${where} spot: más de una palabra vale`);
      check(normalizeEn(enText(ex.line)) !== normalizeEn(enText({ tokens: ex.tokens, es: '' })), `${where} spot: la frase corregida es igual`);
      break;
    case 'match':
      check(ex.pairs.length >= 3, `${where} match: pocas parejas`);
      check(new Set(ex.pairs.map((p) => p.es)).size === ex.pairs.length, `${where} match: parejas ambiguas`);
      check(new Set(ex.pairs.map((p) => normalizeEn(enText(p.en)))).size === ex.pairs.length, `${where} match: frases repetidas`);
      break;
  }
}

let generated = 0;
const seenTypes = new Set<string>();
for (const l of LESSONS) {
  for (let seed = 1; seed <= 40; seed++) {
    const all = seed % 4 === 0;
    const exs = buildLesson(l, { audio: seed % 2 === 0, speak: all, write: seed % 4 !== 1, rng: seeded(seed) });
    check(exs.length > 0, `${l.id}: lección vacía`);
    // La línea del simulacro lleva el doble de ejercicios del First: algo más larga.
    const maxLen = LESSON_UNIT[l.id].mock ? 30 : 28;
    if (l.kind !== 'conversation') check(exs.length >= 8 && exs.length <= maxLen, `${l.id}: ${exs.length} ejercicios (esperado 8–${maxLen})`);
    if (l.kind === 'learn') {
      // Conjugar: cada verbo nuevo con su tabla y su ejercicio; sin verbos nuevos, repaso de los vistos.
      const fresh = VERBS.filter((v) => v.lesson === l.id);
      const known = VERBS.filter((v) => LESSONS.findIndex((x) => x.id === v.lesson) < LESSONS.indexOf(l));
      const tables = exs.filter((e) => e.type === 'conjTable');
      const conj = exs.filter((e) => e.type === 'conjugate');
      check(tables.length === fresh.length && fresh.every((v) => tables.some((e) => e.type === 'conjTable' && e.verb === v)), `${l.id}: falta la tabla de algún verbo nuevo`);
      const expected = fresh.length ? CONJ_PER_LESSON : Math.min(known.length, CONJ_PER_LESSON);
      check(fresh.length <= CONJ_PER_LESSON, `${l.id}: presenta más verbos de los que practica`);
      check(conj.length === expected, `${l.id}: ${conj.length} ejercicios de conjugar (esperados ${expected})`);
      check(fresh.every((v) => conj.some((e) => e.type === 'conjugate' && e.verb === v)), `${l.id}: algún verbo nuevo no se practica`);
      check(!fresh.length || conj.every((e) => e.type === 'conjugate' && fresh.includes(e.verb)), `${l.id}: con verbos nuevos, se practican ellos`);
      check(conj.length < 2 || (conj[0].type === 'conjugate' && conj[1].type === 'conjugate' && (conj[0].verb !== conj[1].verb || conj[0].slot !== conj[1].slot)), `${l.id}: dos veces la misma pregunta de conjugar`);
      if (seed % 4 !== 1 && conj.length === CONJ_PER_LESSON) check(conj.filter((e) => e.type === 'conjugate' && !e.options).length === 1, `${l.id}: con teclado, una forma se escribe`);
      check(conj.every((e) => e.type === 'conjugate' && (fresh.includes(e.verb) || known.includes(e.verb))), `${l.id}: conjuga un verbo que aún no se ha visto`);
      // La tabla va antes que cualquier ejercicio de su verbo.
      for (const e of conj) if (e.type === 'conjugate' && fresh.includes(e.verb)) check(exs.indexOf(e) > exs.findIndex((t) => t.type === 'conjTable' && t.verb === e.verb), `${l.id}: se conjuga ${e.verb.id} antes de ver su tabla`);
      if (seed % 4 === 1) check(conj.every((e) => e.type === 'conjugate' && e.options), `${l.id}: sin teclado no se escribe`);
      if (l.drill) check(conj.every((e) => e.type === 'conjugate' && l.drill!.includes(e.verb.id)), `${l.id}: no repasa los verbos que pide (drill)`);
      // Use of English: las fichas de la lección siempre; si faltan, otras ya vistas.
      const uFresh = UOE.filter((u) => u.lesson === l.id);
      const uKnown = UOE.filter((u) => lessonIndex(u.lesson) < LESSONS.indexOf(l));
      const uoe = exs.flatMap((e) => (e.type === 'uoe' || e.type === 'spot' ? [e.item] : []));
      const uN = LESSON_UNIT[l.id].mock ? UOE_PER_MOCK : UOE_PER_LESSON;
      check(uoe.length === Math.min(uN, uFresh.length + uKnown.length), `${l.id}: ${uoe.length} ejercicios del First`);
      check(uFresh.every((u) => uoe.includes(u)) && uoe.every((u) => uFresh.includes(u) || uKnown.includes(u)) && new Set(uoe).size === uoe.length, `${l.id}: fichas del First que faltan, se repiten o aún no se han visto`);
    }
    if (l.kind !== 'conversation' && all) check(exs.some((e) => e.type === 'speak'), `${l.id}: falta el ejercicio de hablar`);
    if (l.kind === 'vocab') {
      check(exs.filter((e) => e.type === 'write').length === (seed % 4 !== 1 ? 2 : 0), `${l.id}: deberían salir dos palabras para escribir`);
      check((l.phrases ?? []).every((id) => exs.some((e) => e.type === 'intro' && e.phrase.id === id)), `${l.id}: alguna palabra no se presenta`);
      // Una palabra solo compite con palabras: una frase entre las opciones delataría la respuesta.
      for (const e of exs)
        if (e.type === 'pickEnglish' || e.type === 'listen') check(e.options.every((o) => "id" in o && isWord(String(o.id))), `${l.id}: opciones que mezclan palabras y frases`);
    }
    // Producir: con el teclado activado, dos frases para escribir si hay dos que quepan.
    if (l.kind === 'learn' && seed % 4 !== 1 && (l.phrases ?? []).filter((id) => writable(PHRASES[id])).length >= 2)
      check(exs.filter((e) => e.type === 'write').length === 2, `${l.id}: deberían salir dos ejercicios de escribir`);
    exs.forEach((ex, i) => {
      seenTypes.add(ex.type);
      checkExercise(ex, `${l.id}#${i}`);
    });
    generated += exs.length;
  }
}
// Las tablas y la conjugación solo salen si el contenido tiene verbos (llegan con la zona 1).
for (const t of ['intro', 'pickMeaning', 'pickEnglish', 'listen', 'build', 'fill', 'dictation', 'trueFalse', 'match', 'respond', 'conversation', 'write', 'speak', ...(VERBS.length ? ['conjTable', 'conjugate'] : []), ...(UOE.length ? ['uoe', 'spot'] : [])])
  check(seenTypes.has(t), `ninguna lección genera ejercicios de tipo ${t}`);
const allDone = Object.fromEntries(LESSONS.map((l) => [l.id, true]));
for (let seed = 1; seed <= 40; seed++) {
  const exs = buildPractice(allDone, {}, { audio: true, speak: true, write: true, rng: seeded(seed) });
  check(exs.length >= 8, `práctica: solo ${exs.length} ejercicios`);
  exs.forEach((ex, i) => checkExercise(ex, `práctica#${i}`));
  generated += exs.length;
}
check(buildPractice({}, {}, { audio: false }).length === 0, 'la práctica sin lecciones debería estar vacía');

// Desafío del paraguas: incluso con solo la primera lección hecha
for (const done of [{ [LESSONS[0].id]: true }, allDone]) {
  for (let seed = 1; seed <= 40; seed++) {
    const exs = buildChallenge(done, {}, { audio: seed % 2 === 0, speak: true, write: true, rng: seeded(seed) });
    check(exs.length === CHALLENGE_LENGTH, `desafío: ${exs.length} preguntas (esperadas ${CHALLENGE_LENGTH})`);
    check(exs.every((ex) => ex.type !== 'write' && ex.type !== 'speak'), 'desafío: no debe pedir escribir ni hablar');
    check(exs.every((ex) => !SELF_GRADED.includes(ex.type)), 'desafío: solo preguntas corregibles');
    exs.forEach((ex, i) => checkExercise(ex, `desafío#${i}`));
    generated += exs.length;
  }
}
check(buildChallenge({}, {}, { audio: false }).length === 0, 'el desafío sin lecciones debería estar vacío');

// Examen de línea: preguntas de tocar sobre las frases de la línea, repartidas entre sus lecciones
for (const unit of UNITS) {
  const own = new Set(unit.lessons.flatMap((l) => l.phrases ?? []));
  const withPhrases = unit.lessons.filter((l) => l.phrases?.length);
  for (let seed = 1; seed <= 20; seed++) {
    const exs = buildLineExam(unit, { audio: seed % 2 === 0, speak: true, write: true, rng: seeded(seed) });
    check(exs.length === EXAM_LENGTH, `examen ${unit.id}: ${exs.length} preguntas (esperadas ${EXAM_LENGTH})`);
    check(exs.every((ex) => ex.type !== 'write' && ex.type !== 'speak' && !SELF_GRADED.includes(ex.type)), `examen ${unit.id}: solo preguntas de tocar`);
    const asked = exs.map((ex) => (ex.type !== 'respond' && 'phraseId' in ex ? ex.phraseId : undefined)).filter((id): id is string => !!id);
    check(asked.every((id) => own.has(id)), `examen ${unit.id}: pregunta frases de otra línea`);
    check(withPhrases.length > EXAM_LENGTH || withPhrases.every((l) => l.phrases!.some((id) => asked.includes(id))), `examen ${unit.id}: alguna lección se queda sin preguntas`);
    exs.forEach((ex, i) => checkExercise(ex, `examen ${unit.id}#${i}`));
    generated += exs.length;
  }
}

// Práctica de En pantalla
for (const q of SCREEN) {
  for (let seed = 1; seed <= 40; seed++) {
    const exs = buildScreenPractice(q, { audio: seed % 2 === 0, rng: seeded(seed) });
    check(exs.length >= 12 && exs.length <= 28, `${q.id}: ${exs.length} ejercicios (esperado 12–28)`);
    check(exs.filter((e) => e.type === 'intro').length === q.words.length + 1, `${q.id}: no se presentan la cita y sus palabras`);
    check(exs.some((e) => e.type === 'build' && e.phraseId === q.quote.id), `${q.id}: no se ordena la cita`);
    check(!q.quote.tokens.some((t) => t.gap) || exs.some((e) => e.type === 'fill'), `${q.id}: no se completa el hueco de la cita`);
    exs.forEach((ex, i) => checkExercise(ex, `${q.id}#${i}`));
    generated += exs.length;
  }
}

// Práctica de las curiosidades
for (const c of CURIOSITIES) {
  for (let seed = 1; seed <= 40; seed++) {
    const exs = buildCuriosityPractice(c, { audio: seed % 2 === 0, rng: seeded(seed) });
    check(exs.length >= 8 && exs.length <= 26, `${c.id}: ${exs.length} ejercicios (esperado 8–26)`);
    check(exs.filter((e) => e.type === 'intro').length === c.words.length, `${c.id}: no se presentan todas las palabras`);
    exs.forEach((ex, i) => checkExercise(ex, `${c.id}#${i}`));
    generated += exs.length;
  }
}

// ---------- 3. Rachas ----------
console.log('• Rachas');
const D0 = '2026-01-01';
const dayN = (n: number) => addDays(D0, n);
let s = emptyStreak();
s = registerActivity(s, dayN(0)).streak;
check(s.current === 1, 'primer día: racha 1');
check(!registerActivity(s, dayN(0)).extended, 'segunda lección del mismo día no suma');
s = registerActivity(s, dayN(1)).streak;
check(s.current === 2, 'día siguiente: racha 2');
check(reconcile(s, dayN(3)).lost === 2, 'saltar un día sin paraguas pierde la racha');
check(registerActivity(s, dayN(3)).streak.current === 1, 'tras perderla, vuelve a 1');
for (let d = 2; d < FREEZE_EVERY; d++) s = registerActivity(s, dayN(d)).streak;
check(FREEZE_EVERY === 18, 'el paraguas por racha debe darse cada 18 días');
check(s.current === 18 && s.freezes === 1, `18 días: racha 18 y un paraguas (hay ${s.current}/${s.freezes})`);
const last = dayN(FREEZE_EVERY - 1);
const frozen = reconcile(s, addDays(last, 2));
check(frozen.usedFreezes === 1 && frozen.streak.current === 18 && frozen.streak.freezes === 0, 'un día saltado gasta el paraguas');
check(registerActivity(s, addDays(last, 2)).streak.current === 19, 'el paraguas mantiene la racha al volver');
check(reconcile(s, addDays(last, 3)).lost === 18, 'dos días saltados con un paraguas pierden la racha');
check(registerActivity(s, addDays(last, 60)).streak.best === 18, 'la mejor racha se conserva');
{
  let z = emptyStreak();
  for (let d = 0; d < FREEZE_EVERY; d++) z = registerActivity(z, dayN(d), false).streak;
  check(z.current === 18 && z.freezes === 0, 'sin las líneas 1 y 2 la racha de 18 días no da paraguas');
}

// Paraguas por desafío: líneas 1 y 2, solo sin paraguas activos, uno cada 4 días, fallo bloquea el día
{
  let pr: Progress = { ...initialProgress(), onboarded: true };
  const at = new Date(2026, 0, 10, 12);
  const rec = { times: 1, best: 1, firstAt: '', lastAt: '' };
  check(challengeStatus(pr, 5, at) === 'locked', 'sin las líneas 1 y 2 el desafío debe estar bloqueado');
  check(!applyChallengeWin(pr, at).earned, 'sin las líneas 1 y 2 no se puede ganar un paraguas');
  pr = { ...pr, completed: Object.fromEntries(UNITS[0].lessons.map((l) => [l.id, rec])) };
  check(challengeStatus(pr, 5, at) === 'locked', 'con solo la línea 1 el desafío sigue bloqueado');
  pr = { ...pr, completed: Object.fromEntries([...UNITS[0].lessons, ...UNITS[1].lessons].map((l) => [l.id, rec])) };
  check(challengeStatus(pr, 5, at) === 'available', 'con las líneas 1 y 2 el desafío está disponible');

  const won = applyChallengeWin(pr, at);
  check(won.earned && won.progress.streak.freezes === 1, 'superar el desafío da un paraguas');
  check(won.progress.counters.challenges === 1 && won.progress.achievements['umbrella'], 'el sello del guardián no se desbloquea');
  pr = won.progress;
  check(challengeStatus(pr, 5, at) === 'hasUmbrella', 'con un paraguas activo no se puede hacer el desafío');
  check(!applyChallengeWin(pr, at).earned, 'con un paraguas activo no se gana otro con el desafío');

  // Se gasta el paraguas: aun así hay que esperar 4 días desde que se ganó
  pr = { ...pr, streak: { ...pr.streak, freezes: 0 } };
  check(CHALLENGE_COOLDOWN_DAYS === 4, 'la espera del desafío debe ser de 4 días');
  for (let d = 0; d < 4; d++) check(challengeStatus(pr, 5, new Date(2026, 0, 10 + d, 9)) === 'cooldown', `día +${d}: el desafío debe seguir en espera`);
  check(challengeStatus(pr, 5, new Date(2026, 0, 14, 9)) === 'available', 'a los 4 días vuelve a estar disponible');
  check(!applyChallengeWin(pr, new Date(2026, 0, 12, 9)).earned, 'durante la espera no se gana un paraguas');

  const failed: Progress = { ...pr, challengeFailedOn: '2026-01-14' };
  check(challengeStatus(failed, 5, new Date(2026, 0, 14, 20)) === 'failedToday', 'tras fallar no se puede repetir el mismo día');
  check(challengeStatus(failed, 5, new Date(2026, 0, 15, 9)) === 'available', 'al día siguiente se puede volver a intentar');

  // Con la racha se puede llegar a 3, nunca más
  let st: StreakState = { ...emptyStreak(), freezes: MAX_FREEZES, current: 35, best: 35, lastDay: '2026-02-01' };
  st = registerActivity(st, '2026-02-02').streak; // día 36: múltiplo de 18
  check(st.freezes === MAX_FREEZES && MAX_FREEZES === 3, 'la racha no puede pasar de 3 paraguas');
}

// ---------- 4. Recorrido completo ----------
console.log('• Recorrido completo');
let p: Progress = { ...initialProgress(), onboarded: true };
let day = '2026-02-01';
const reached: Milestone[] = [];
for (const [i, l] of LESSONS.entries()) {
  if (i > 0 && i % 2 === 0) day = addDays(day, 1);
  const [y, m, d] = day.split('-').map(Number);
  const r = applySession(p, {
    kind: sessionKind(l),
    lessonId: l.id,
    graded: 10,
    mistakes: i % 3 === 0 ? 0 : 1,
    phrases: Object.fromEntries((l.phrases ?? []).map((id) => [id, { seen: 2, wrong: 0 }])),
    finishedAt: new Date(y, m - 1, d, 18),
  });
  check(r.summary.xp > 0, `${l.id}: no da XP`);
  const unit = UNITS.find((u) => u.lessons.includes(l))!;
  const closesUnit = unit.lessons.at(-1) === l;
  check(r.summary.milestones.some((m) => m.kind === 'unit' && m.id === unit.id) === closesUnit, `${l.id}: hito de línea ${closesUnit ? 'que falta' : 'antes de tiempo'}`);
  reached.push(...r.summary.milestones);
  p = r.progress;
}
for (const st of STORIES) {
  const r = applySession(p, { kind: 'story', lessonId: st.id, graded: 3, mistakes: 0, phrases: {}, finishedAt: new Date(`${day}T19:00:00`) });
  reached.push(...r.summary.milestones);
  p = r.progress;
}
check(reached.filter((m) => m.kind === 'unit').length === UNITS.length, 'cada línea debe celebrarse una vez');
check(reached.filter((m) => m.kind === 'route').length === 1 && reached.filter((m) => m.kind === 'stories').length === (STORIES.length ? 1 : 0), 'la ruta y las historias deben celebrarse una vez');
{
  const levelsWithLines = LEVELS.filter((lv) => UNITS.some((u) => u.level === lv.id)).map((lv) => lv.id);
  const celebrated = reached.flatMap((m) => (m.kind === 'level' ? [m.id] : []));
  check(JSON.stringify(celebrated) === JSON.stringify(levelsWithLines), `cada nivel con líneas debe celebrarse una vez (${celebrated.join(', ')})`);
}
// Saltar líneas con el examen: de una en una, celebrando cada línea, y sus frases entran en el repaso.
{
  let q: Progress = { ...initialProgress(), onboarded: true };
  const at = new Date(2026, 11, 1, 18);
  for (const unit of UNITS.slice(0, 3)) {
    check(examLine(q.completed)?.id === unit.id, `examen: la línea que se puede saltar debería ser ${unit.id}`);
    const pending = unit.lessons.filter((l) => !q.completed[l.id]).map((l) => l.id);
    const first = unit.lessons.find((l) => l.phrases?.length)!.phrases![0];
    const r = applySession(q, { kind: 'exam', skipLessons: pending, graded: 12, mistakes: 1, phrases: { [first]: { seen: 1, wrong: 1 } }, finishedAt: at });
    check(unit.lessons.every((l) => r.progress.completed[l.id]?.skipped), `examen ${unit.id}: no marca la línea como saltada`);
    check(r.summary.milestones.some((m) => m.kind === 'unit' && m.id === unit.id), `examen ${unit.id}: no se celebra la línea`);
    check(r.summary.xp > 0 && r.progress.counters.lessons === q.counters.lessons, `examen ${unit.id}: puntos o contador de lecciones mal`);
    const pids = unit.lessons.flatMap((l) => l.phrases ?? []);
    check(pids.every((id) => r.progress.stats[id]?.due), `examen ${unit.id}: hay frases sin calendario de repaso`);
    check(r.progress.stats[first].due === addDays(dayKey(at), 1), `examen ${unit.id}: lo fallado debería repasarse mañana`);
    const dueSoon = duePhrases(r.progress, addDays(dayKey(at), 3)).filter((id) => pids.includes(id));
    check(dueSoon.length <= Math.ceil(pids.length / 2), `examen ${unit.id}: demasiados repasos el mismo día (${dueSoon.length} de ${pids.length})`);
    q = r.progress;
  }
  // Hacer de verdad una lección saltada le quita la marca y cuenta como hecha una vez.
  const l = LESSONS[0];
  const r = applySession(q, { kind: sessionKind(l), lessonId: l.id, graded: 10, mistakes: 0, phrases: {}, finishedAt: at });
  check(!r.progress.completed[l.id].skipped && r.progress.completed[l.id].times === 1 && r.progress.completed[l.id].best === 1, 'hacer una lección saltada debería quitarle la marca');
  check(examLine(allDone) === null, 'con todo hecho no hay examen');
}
// Examen de nivel de la bienvenida: preguntas con una sola respuesta, bloques que se paran al
// suspender y, según el nivel, las líneas de antes saltadas con sus frases en el repaso.
{
  for (const level of PLACEMENT_LEVELS) {
    check(PLACEMENT[level].length === PLACEMENT_BLOCK, `nivel: el bloque ${level} debería tener ${PLACEMENT_BLOCK} preguntas`);
    for (const line of PLACEMENT[level]) {
      const gaps = line.tokens.filter((t) => t.gap);
      check(gaps.length === 1 && gaps[0].gap!.length >= 2, `nivel ${level}: «${enText(line)}» necesita un hueco con dos opciones incorrectas`);
      check(new Set([gaps[0]?.en, ...(gaps[0]?.gap ?? [])].map((x) => x?.toLowerCase())).size === (gaps[0]?.gap?.length ?? 0) + 1, `nivel ${level}: opciones repetidas en «${enText(line)}»`);
    }
    for (let seed = 1; seed <= 10; seed++) placementBlock(level, seeded(seed)).forEach((ex, i) => checkExercise(ex, `nivel ${level}#${i}`));
  }
  check(placedLevel([3]) === 'A1' && placedLevel([5, 2]) === 'A2' && placedLevel([4, 4, 1]) === 'B1' && placedLevel([5, 5, 5, 3]) === 'B2' && placedLevel([5, 5, 5, 5]) === 'B2', 'nivel: el nivel es el del primer bloque suspendido');
  check(placementGoesOn([5]) && !placementGoesOn([3]) && !placementGoesOn([5, 5, 5, 5]), 'nivel: el examen sigue solo mientras se aprueba');
  check(placementSkips('A1').length === 0, 'nivel: empezar en el A1 no salta nada');
  const zone1 = UNITS.filter((u) => u.level === 'A1').flatMap((u) => u.lessons.map((l) => l.id));
  check(JSON.stringify(placementSkips('A2')) === JSON.stringify(zone1), 'nivel: empezar en el A2 salta la zona 1 entera');
  check(placementSkips('B2').length === UNITS.filter((u) => ['A1', 'A2', 'B1'].includes(u.level)).reduce((n, u) => n + u.lessons.length, 0), 'nivel: empezar en el B2 salta las zonas 1 a 3');
  const r = applySession({ ...initialProgress(), onboarded: true }, { kind: 'exam', skipLessons: placementSkips('A2'), graded: 10, mistakes: 1, phrases: {}, finishedAt: new Date(2026, 11, 1, 18) });
  check(zone1.every((id) => r.progress.completed[id]?.skipped), 'nivel: las líneas saltadas quedan como saltadas');
  check(LESSONS.filter((l) => zone1.includes(l.id)).flatMap((l) => l.phrases ?? []).every((id) => r.progress.stats[id]?.due), 'nivel: las frases saltadas entran en el repaso');
}
// Repetir una lección ya hecha no vuelve a celebrar nada.
check(!applySession(p, { kind: sessionKind(LESSONS[0]), lessonId: LESSONS[0].id, graded: 5, mistakes: 0, phrases: {}, finishedAt: new Date() }).summary.milestones.length, 'repetir una lección no es un hito');
// Repetir lo mismo da menos puntos: la mitad desde la tercera vez, y en el repaso si no había nada pendiente.
{
  const lesson = LESSONS.find((l) => l.kind === 'learn')!;
  let q: Progress = { ...initialProgress(), onboarded: true };
  const xps: number[] = [];
  for (let i = 0; i < 4; i++) {
    const r = applySession(q, { kind: 'learn', lessonId: lesson.id, graded: 5, mistakes: 0, phrases: {}, finishedAt: new Date() });
    xps.push(r.summary.xp);
    q = r.progress;
  }
  check(xps[0] === xps[1] && xps[2] < xps[1] && xps[2] === xps[3] && xps[2] > 0, `repetir una lección: puntos ${xps.join(', ')}`);
  const id = lesson.phrases![0];
  const today = new Date();
  const due = { ...q, stats: { [id]: { seen: 3, wrong: 0, box: 1, due: addDays(dayKey(today), -1) } } };
  const notDue = { ...q, stats: { [id]: { seen: 3, wrong: 0, box: 1, due: addDays(dayKey(today), 3) } } };
  const practice = (from: Progress) => applySession(from, { kind: 'practice', graded: 5, mistakes: 0, phrases: { [id]: { seen: 1, wrong: 0 } }, finishedAt: today }).summary;
  check(!practice(due).reduced && practice(notDue).reduced && practice(notDue).xp < practice(due).xp, 'el repaso sin frases pendientes debe dar menos puntos');
}
// Una redacción da sus puntos y queda hecha, pero sin «sin fallos»: nadie la ha corregido.
{
  const writingId = WRITING[0]?.id ?? 'w1';
  const w = applySession(initialProgress(), { kind: 'writing', lessonId: writingId, graded: 1, mistakes: 0, phrases: {}, finishedAt: new Date() });
  check(w.summary.xp > 0 && !w.summary.perfect && w.progress.completed[writingId] && w.progress.counters.perfect === 0, 'una redacción terminada no se apunta bien');
  check(migrate({ ...initialProgress(), writings: undefined }).writings && !migrate({}).settings.hardConversations, 'migrate: faltan los borradores o el modo difícil');
}
// Modo difícil: en cada turno se enseña en español lo que hay que decir.
for (const l of LESSONS.filter((x) => x.conversation))
  for (const t of l.conversation!.turns) if ('me' in t) check(resolve(t.me.answer).es.trim(), `${l.id}: un turno sin traducción (el modo difícil la enseña)`);
// Las parejas y las conversaciones llevan la frase de cada pareja o respuesta, para el repaso.
for (const l of LESSONS) {
  for (const ex of buildLesson(l, { audio: false, write: false, speak: false, rng: seeded(LESSONS.indexOf(l) + 1) })) {
    if (ex.type === 'match') check(ex.pairs.every((pr) => pr.phraseId), `${l.id}: pareja sin frase`);
    if (ex.type === 'conversation') {
      const expected = l.conversation!.turns.flatMap((t) => ('me' in t ? [typeof t.me.answer === 'string' ? t.me.answer : (t.me.phrase ?? undefined)] : []));
      const got = ex.conversation.turns.flatMap((t) => ('me' in t ? [t.me.phraseId] : []));
      check(JSON.stringify(got) === JSON.stringify(expected), `${l.id}: turnos sin su frase`);
    }
  }
}
{
  let k: Progress = { ...initialProgress(), onboarded: true };
  for (const c of CURIOSITIES) k = applySession(k, { kind: 'curiosity', lessonId: c.id, graded: 8, mistakes: 0, phrases: {}, finishedAt: new Date() }).progress;
  check(!CURIOSITIES.length || (k.achievements['curieux'] && k.achievements['francophile']), 'los sellos de curiosidades no se desbloquean');
  for (const q of SCREEN) k = applySession(k, { kind: 'screen', lessonId: q.id, graded: 10, mistakes: 0, phrases: {}, finishedAt: new Date() }).progress;
  check(!SCREEN.length || (k.achievements['claqueta'] && k.achievements['cinefilo']), 'los sellos de En pantalla no se desbloquean');
  check(!LESSONS.some((l) => k.completed[l.id]), 'las curiosidades no deben completar lecciones de la ruta');
}

console.log('• Mensajes de ánimo');
check(personalize('¡Bien hecho{n}!', 'Ana') === '¡Bien hecho, Ana!' && personalize('¡Bien hecho{n}!', '') === '¡Bien hecho!', 'el vocativo no se rellena bien');
check(cleanName('  Ana   María ') === 'Ana María' && cleanName('x'.repeat(50)).length === 20, 'el nombre no se limpia bien');
{
  const rng = seeded(7);
  for (const ev of ['learn', 'conversation', 'practice', 'story', 'curiosity', 'screen', 'exam', 'writing'] as CheerEvent[])
    for (const acc of [1, 0.9, 0.5])
      for (let i = 0; i < 20; i++)
        for (const name of ['Ana', '']) {
          const c = sessionCheer(ev, acc, name, rng);
          check(c.es && !c.es.includes('{') && !c.es.includes(' ,') && !c.es.includes(',,'), `mensaje mal formado (${ev}): ${c.es}`);
          check(!name || c.es.includes(name), `el mensaje (${ev}) no usa el nombre: ${c.es}`);
          check(!c.en || !/[぀-ヿ一-鿿]/.test(c.en), `el mensaje (${ev}) no está en inglés: ${c.en}`);
        }
  for (const d of [1, 2, 7, 14, 30, 100, 101])
    for (const name of ['Ana', '']) {
      const t = streakCheer(d, name);
      check(!t.includes('{') && (!name || t.includes(name)), `racha ${d}: ${t}`);
    }
  for (const h of [3, 8, 15, 22]) check(greeting('Ana', new Date(2026, 0, 1, h)).es.endsWith(', Ana'), `saludo de las ${h}`);
  check(greeting('', new Date(2026, 0, 1, 9)).en === 'Good morning' && greeting('', new Date(2026, 0, 1, 15)).en === 'Good afternoon' && greeting('', new Date(2026, 0, 1, 21)).en === 'Good evening', 'saludo: morning, afternoon y evening');
}
check(LESSONS.every((l) => p.completed[l.id]), 'no se completaron todas las lecciones');
check(p.counters.stories === STORIES.length && (!STORIES.length || p.achievements['primera-historia']), 'las historias no cuentan para sus sellos');
check(p.streak.current === p.streak.best && p.streak.current > 7, `racha final inesperada: ${p.streak.current}`);
for (const id of ['primeros-pasos', 'primera-charla', 'racha-7', 'poli', 'bavard', 'a1', 'xp-100'])
  check(p.achievements[id], `el logro ${id} no se desbloqueó en el recorrido`);
check(ACHIEVEMENTS.every((a) => a.progress(p)[1] > 0), 'algún logro no tiene objetivo');
// Los sellos de lo que aún no existe no se enseñan: no se podrían conseguir.
check(!!STORIES.length === ACHIEVEMENTS.some((a) => a.id === 'primera-historia') && !!CURIOSITIES.length === ACHIEVEMENTS.some((a) => a.id === 'curieux'), 'logros: sellos de historias o curiosidades que no existen');
check(LEVELS.every((lv) => UNITS.some((u) => u.level === lv.id)) === ACHIEVEMENTS.some((a) => a.id === 'terminus'), 'logros: el final de trayecto solo cuando la ruta llega al C1');
check(new Set(ACHIEVEMENTS.map((a) => a.id)).size === ACHIEVEMENTS.length, 'logros con id repetido');

// ---------- 4b. Repaso espaciado y vocabulario ----------
console.log('• Repaso espaciado');
{
  const D = '2026-03-01';
  const at = (n: number) => addDays(D, n);
  const fresh = reschedule(undefined, false, D);
  check(fresh.box === 0 && fresh.due === at(1), 'una frase nueva se repasa al día siguiente');
  const up = reschedule(fresh, false, at(1));
  check(up.box === 1 && up.due === at(1 + INTERVALS[1]), 'acertar cuando toca sube de caja');
  const early = reschedule(up, false, at(1));
  check(early.box === 1 && early.due === up.due, 'acertar antes de tiempo no adelanta la frase');
  const down = reschedule({ box: 4, due: at(5), last: at(1) }, true, at(5));
  check(down.box === 0 && down.due === at(6), 'fallar devuelve la frase a la primera caja');
  check(reschedule({ box: MAX_BOX, due: D, last: D }, false, D).box === MAX_BOX, 'la caja no pasa de la última');
  check(isDue(fresh, at(1)) && !isDue(fresh, D) && isDue(fresh, at(9)), 'isDue: toca desde su día en adelante');

  // Una frase acertada siempre a tiempo se espacia cada vez más.
  let sch = reschedule(undefined, false, D);
  const gaps: number[] = [];
  for (let i = 0; i < INTERVALS.length + 1; i++) {
    const next = reschedule(sch, false, sch.due);
    gaps.push(diffDays(sch.due, next.due));
    sch = next;
  }
  check(gaps.every((g, i) => i === 0 || g >= gaps[i - 1]), `los intervalos deben crecer (${gaps.join(', ')})`);

  // Sesiones reales: aprender una lección programa sus frases para mañana.
  const learnAt = new Date(2026, 2, 1, 12);
  const lesson = LESSONS.find((l) => l.kind === 'learn' && (l.phrases?.length ?? 0) >= 3)!;
  const ids = lesson.phrases!;
  let pr: Progress = { ...initialProgress(), onboarded: true };
  pr = applySession(pr, {
    kind: 'learn',
    lessonId: lesson.id,
    graded: 10,
    mistakes: 1,
    phrases: Object.fromEntries(ids.map((id, i) => [id, { seen: 2, wrong: i === 0 ? 1 : 0 }])),
    finishedAt: learnAt,
  }).progress;
  check(ids.every((id) => pr.stats[id].due === at(1)), 'tras la lección, sus frases tocan mañana');
  check(duePhrases(pr, D).length === 0, 'el mismo día no hay nada que repasar');
  check(duePhrases(pr, at(1)).length === ids.length, 'al día siguiente tocan todas');
  check(nextReview(pr, D)?.day === at(1) && nextReview(pr, D)?.count === ids.length, 'nextReview: mañana, todas');
  // Repaso al día siguiente acertándolas todas: dejan de tocar y vuelven más tarde.
  pr = applySession(pr, {
    kind: 'practice',
    graded: ids.length,
    mistakes: 0,
    phrases: Object.fromEntries(ids.map((id) => [id, { seen: 1, wrong: 0 }])),
    finishedAt: new Date(2026, 2, 2, 12),
  }).progress;
  check(duePhrases(pr, at(1)).length === 0, 'tras repasarlas, ya no tocan hoy');
  check(ids.every((id) => pr.stats[id].box === 1 && pr.stats[id].due === at(1 + INTERVALS[1])), 'tras acertarlas suben a la caja 1');

  // El repaso empieza por las que tocan, las más atrasadas primero.
  const all = LESSONS.filter((l) => l.kind === 'learn').slice(0, 8);
  const completed = Object.fromEntries(all.map((l) => [l.id, { times: 1, best: 1, firstAt: '', lastAt: '' }]));
  const learnedIds = all.flatMap((l) => l.phrases ?? []);
  const stats: Progress['stats'] = {};
  learnedIds.forEach((id, i) => (stats[id] = { seen: 3, wrong: 0, box: 2, last: D, due: i < 12 ? addDays(D, -i) : at(5) }));
  const practice = buildPractice(completed, stats, { audio: false, speak: false, write: false, rng: seeded(7) }, D);
  const practiced = new Set(practice.flatMap((ex) => ('phraseId' in ex && ex.phraseId ? [ex.phraseId] : [])));
  const mostOverdue = learnedIds.slice(2, 12); // las 10 más atrasadas (i = 11…2)
  check(mostOverdue.every((id) => practiced.has(id)), 'el repaso debe incluir las frases más atrasadas');
  check(duePhrases({ completed, stats }, D)[0] === learnedIds[11], 'duePhrases: la más atrasada primero');

  // Progreso de una versión anterior: se le pone calendario a lo ya aprendido.
  const old = migrate({ version: 1, xp: 50, completed: { [lesson.id]: { times: 1, best: 1, firstAt: '2026-02-01T10:00:00.000Z', lastAt: '2026-02-01T10:00:00.000Z' } }, stats: { [ids[0]]: { seen: 4, wrong: 2 } } });
  check(ids.every((id) => old.stats[id]?.due === '2026-02-02' && old.stats[id].box === 0), 'migrate debe programar las frases ya aprendidas');
  check(old.stats[ids[0]].seen === 4 && old.stats[ids[0]].wrong === 2, 'migrate conserva vistas y fallos');
  check(JSON.stringify(migrate(old).stats) === JSON.stringify(old.stats), 'migrate dos veces no cambia nada');
}

console.log('• Repaso de todo lo aprendido');
{
  const rec = { times: 1, best: 1, firstAt: '2026-03-01T10:00:00.000Z', lastAt: '2026-03-01T10:00:00.000Z' };
  const everything = Object.fromEntries([...LESSONS, ...CURIOSITIES, ...SCREEN].map((l) => [l.id, rec]));
  const rids = reviewIds(everything);
  check((!CURIOSITIES.length || rids.some((id) => /^c\d+-\d+$/.test(id))) && rids.some((id) => PHRASES[id]), 'el repaso debe incluir frases y curiosidades');
  check(!SCREEN.length || rids.some((id) => /^p\d+-\d+$/.test(id)), 'el repaso debe incluir las palabras de En pantalla');
  check(VERBS.every((v) => rids.includes(conjStatId(v))), 'el repaso debe incluir los verbos de las tablas vistas');
  if (VERBS.length) {
    const lesson = VERBS[0].lesson;
    const got = reviewIds({ [lesson]: rec }).filter((id) => id.startsWith('conj-'));
    const want = VERBS.filter((v) => v.lesson === lesson).map(conjStatId);
    check(JSON.stringify(got) === JSON.stringify(want), 'el repaso solo debe incluir los verbos de las lecciones hechas');
  }
  check(new Set(rids).size === rids.length, 'el repaso no debe repetir ids');
  // Cada cosa que puede repasarse tiene un ejercicio que se puede resolver.
  for (const [i, id] of rids.entries()) {
    const stats = { [id]: { seen: 2, wrong: 1, box: 0, last: '2026-03-01', due: '2026-03-02' } };
    const exs = buildPractice(everything, stats, { audio: i % 2 === 0, speak: false, write: false, rng: seeded(i + 1) }, '2026-03-02');
    check(exs.some((ex) => 'phraseId' in ex && ex.phraseId === id), `repaso: ${id} toca hoy y no sale en el repaso`);
    exs.forEach((ex, n) => checkExercise(ex, `repaso ${id}#${n}`));
  }

  // Sesión sin terminar: lo fallado llega al repaso, pero no da puntos ni completa nada.
  const before: Progress = { ...initialProgress(), onboarded: true };
  const first = LESSONS[0].phrases![0];
  const stopped = applyStats(before, { [first]: { seen: 1, wrong: 1 } }, new Date(2026, 2, 1, 12));
  check(stopped.xp === before.xp && JSON.stringify(stopped.completed) === JSON.stringify(before.completed) && stopped.streak === before.streak, 'una sesión sin terminar no debe dar puntos ni racha');
  check(stopped.stats[first]?.due === '2026-03-02' && stopped.stats[first].wrong === 1, 'una sesión sin terminar debe programar lo fallado para mañana');
  check(applyStats(before, {}) === before, 'sin nada practicado, no cambia nada');
}

console.log('• Aviso de copia');
{
  const at = (y: number, m: number, d: number) => new Date(y, m - 1, d, 12);
  const started = { completed: { 'u1-l1': { times: 1, best: 1, firstAt: at(2026, 3, 1).toISOString(), lastAt: '' } } };
  check(backupDue({ completed: {}, lastBackupAt: null }, at(2026, 6, 1)) === null, 'sin progreso no se avisa');
  check(backupDue({ ...started, lastBackupAt: null }, at(2026, 3, 1 + BACKUP_EVERY_DAYS - 1)) === null, 'antes de 10 días no se avisa');
  const never = backupDue({ ...started, lastBackupAt: null }, at(2026, 3, 1 + BACKUP_EVERY_DAYS));
  check(never?.never === true && never.days === BACKUP_EVERY_DAYS, 'sin copia, a los 10 días de empezar se avisa');
  check(backupDue({ ...started, lastBackupAt: at(2026, 5, 28).toISOString() }, at(2026, 6, 1)) === null, 'con una copia reciente no se avisa');
  const old = backupDue({ ...started, lastBackupAt: at(2026, 5, 20).toISOString() }, at(2026, 6, 1));
  check(old?.never === false && old.days === 12, 'con una copia de hace 12 días se avisa');
  check(lastBackupLabel({ lastBackupAt: null }) === 'nunca' && lastBackupLabel({ lastBackupAt: at(2026, 5, 29).toISOString() }, at(2026, 6, 1)) === 'hace 3 días', 'etiqueta de la última copia');
}

console.log('• Recordatorio de racha');
{
  const at = (day: string, h: number, m = 0) => {
    const [y, mo, d] = day.split('-').map(Number);
    return new Date(y, mo - 1, d, h, m);
  };
  const T = '2026-05-10';
  const streak = (over: Partial<StreakState>): StreakState => ({ ...emptyStreak(), current: 5, best: 5, lastDay: addDays(T, -1), ...over });
  check(streakAtRisk(emptyStreak(), at(T, 10)) === null, 'sin racha no hay aviso');
  check(streakAtRisk(streak({ lastDay: T }), at(T, 10)) === null, 'si ya se practicó hoy no hay aviso');
  check(streakAtRisk(streak({ lastDay: addDays(T, -3) }), at(T, 10)) === null, 'si la racha ya se perdió no hay aviso');
  const morning = streakAtRisk(streak({}), at(T, 10))!;
  check(morning?.streak === 5 && morning.freezes === 0 && morning.hoursLeft === 14, `por la mañana: 5 días, 14 h (${JSON.stringify(morning)})`);
  const mt = reminderText(morning);
  check(mt.title.includes('5 días') && mt.body.includes('la perderás') && !mt.body.includes('Queda'), `texto de la mañana: ${mt.body}`);
  check(reminderText(streakAtRisk(streak({}), at(T, 21, 30))!).body.startsWith('Quedan 3 horas'), 'por la noche avisa de las horas que quedan');
  check(reminderText(streakAtRisk(streak({}), at(T, 23, 30))!).body.startsWith('Queda 1 hora'), 'a última hora: «Queda 1 hora»');
  check(reminderText(streakAtRisk(streak({ freezes: 1 }), at(T, 10))!).body.includes('tu único paraguas'), 'con un paraguas lo dice');
  check(reminderText(streakAtRisk(streak({ freezes: 2 }), at(T, 10))!).body.includes('uno de tus 2 paraguas'), 'con varios paraguas los cuenta');
  check(reminderText(streakAtRisk(streak({ current: 1 }), at(T, 10))!).title.includes('1 día '), 'singular: «1 día»');
  check(reminderText(morning, 'Ana').title.startsWith('¡Ojo, Ana!') && reminderText(morning).title.startsWith('¡Ojo!'), 'el aviso usa el nombre si lo hay');
  // Un día saltado cubierto por un paraguas: la racha sigue en juego, ya sin paraguas.
  const covered = streakAtRisk(streak({ lastDay: addDays(T, -2), freezes: 1 }), at(T, 10));
  check(covered?.streak === 5 && covered.freezes === 0, 'tras gastar el paraguas la racha sigue en juego');
}

console.log('• Vocabulario');
{
  const allIds = Object.keys(PHRASES);
  const words = learnedWords(allIds);
  check(words.length > 50, `pocas palabras extraídas (${words.length})`);
  check(new Set(words.map((w) => w.en.toLowerCase())).size === words.length, 'palabras repetidas en el vocabulario');
  check(words.every((w) => w.phrases.length > 0 && !FUNCTION_GLOSS[w.en.toLowerCase()]), 'cada palabra debe venir de alguna frase y no ser gramatical');
  const missing = words.filter((w) => !w.es).map((w) => w.en);
  check(!missing.length, `vocabulario: ${missing.length} palabras sin significado (p. ej. ${missing.slice(0, 5).join(', ')}): añádelas a src/data/glossary.ts`);
  const keys = new Set<string>();
  for (const ph of Object.values(PHRASES)) for (const t of wordTokens(ph).filter(isContentWord)) keys.add(t.en.toLowerCase().replace(/[’‘]/g, "'"));
  const unused = Object.keys(GLOSSARY).filter((k) => !keys.has(k));
  check(!unused.length, `glossary.ts: palabras que no salen en ninguna frase (${unused.slice(0, 5).join(', ')})`);
  check(Object.keys(GLOSSARY).every((k) => k === k.toLowerCase() && !k.includes('’')), 'glossary.ts: las claves van en minúscula y con apóstrofo recto');
  console.log(`    ${words.length} palabras, todas con significado; ${storyWords.size} palabras distintas en las historias`);

  const find = (q: string) => allIds.filter((id) => matchesQuery(q, phraseSearchText(id)));
  const thanks = allIds.find((id) => enText(PHRASES[id]) === 'Thank you!')!;
  check(!!thanks, 'falta una frase con «Thank you!» para probar la búsqueda');
  for (const q of ['gracias', 'GRACIAS', 'thank', 'THANK yo', '¡gra'])
    check(find(q).includes(thanks), `buscar «${q}» debe encontrar «Thank you!»`);
  check(find('').length === allIds.length, 'sin búsqueda se ve todo');
  check(find('cuantos').length > 0 && find('cuantos').length === find('cuántos').length, 'la búsqueda no distingue tildes');
}

// ---------- 5. Copias de seguridad ----------
console.log('• Copias');
const backup = (data: unknown) => new File([typeof data === 'string' ? data : JSON.stringify(data)], 'copia.json');
const accepts = (data: unknown) => importProgress(backup(data)).then(() => true, () => false);
const restored = await importProgress(backup({ ...p, settings: { ...p.settings, audioPausedUntil: Date.now() + 60_000 } }));
check(restored.xp === p.xp && Object.keys(restored.completed).length === Object.keys(p.completed).length, 'una copia válida no se importa entera');
check(restored.settings.audioPausedUntil === 0, 'la pausa de audio no debe venir de la copia');
check((await importProgress(backup({ ...p, lastBackupAt: '2026-05-01T10:00:00.000Z' }))).lastBackupAt === '2026-05-01T10:00:00.000Z', 'la fecha de la última copia debe venir en la copia');
check(await accepts({ version: 1, xp: 0 }), 'una copia mínima debe aceptarse');
check((await importProgress(backup({ ...p, name: 'Ana' }))).name === 'Ana', 'el nombre debe venir en la copia');
for (const [bad, why] of [
  ['no es json', 'texto que no es JSON'],
  [[], 'un array'],
  [{ ...p, version: 2 }, 'otra versión'],
  [{ ...p, xp: -5 }, 'puntos negativos'],
  [{ ...p, name: 42 }, 'un nombre que no es texto'],
  [{ ...p, completed: { [LESSONS[0].id]: { times: 'mucho' } } }, 'una lección mal formada'],
  [{ ...p, streak: { ...p.streak, lastDay: 'ayer' } }, 'una fecha de racha inválida'],
  [{ ...p, stats: [] }, 'estadísticas que no son un objeto'],
  [{ ...p, stats: { x: { seen: 1, wrong: 0, due: 'mañana' } } }, 'una fecha de repaso inválida'],
  [{ ...p, stats: { x: { seen: 1, wrong: 0, box: -1 } } }, 'una caja de repaso negativa'],
  [{ ...p, lastBackupAt: 'ayer' }, 'una fecha de copia inválida'],
] as const)
  check(!(await accepts(bad)), `se acepta una copia con ${why}`);

console.log('• Colores');
for (const { id, color } of [...UNITS, { id: 'curiosidades', color: CURIOSITY_COLOR }, { id: 'pantalla', color: SCREEN_COLOR }, { id: 'redacciones', color: WRITING_COLOR }]) {
  const ok = /^#[0-9a-f]{6}$/i.test(color);
  check(ok, `color: ${id} no es un hex de 6 cifras (${color})`);
  if (!ok) continue;
  const fill = fillFor(color);
  check(contrastRatio(textOn(fill), fill) >= MIN_CONTRAST, `color: el texto no se lee sobre la línea ${id} (${color})`);
  check(fill === color || contrastRatio(textOn(color), color) < MIN_CONTRAST, `color: ${id} se oscurece sin hacer falta`);
  for (const theme of ['light', 'dark'] as const)
    for (const bg of BACKGROUNDS[theme])
      check(contrastRatio(inkFor(color, theme), bg) >= MIN_CONTRAST, `color: el texto de la línea ${id} no se lee sobre ${bg} (tema ${theme})`);
}
check(new Set(UNITS.map((u) => u.color.toLowerCase())).size === UNITS.length, 'color: dos líneas con el mismo color');
// Los fondos de contrast.ts deben ser los de styles.css, o el cálculo no serviría.
{
  const css = readFileSync(new URL('../src/styles.css', import.meta.url), 'utf8');
  const block = (sel: string) => css.slice(css.indexOf(sel), css.indexOf('}', css.indexOf(sel)));
  const value = (b: string, v: string) => new RegExp(`${v}:\\s*(#[0-9a-f]{6})`, 'i').exec(b)?.[1].toLowerCase();
  for (const [theme, sel] of [['light', ':root {'], ['dark', ":root[data-theme='dark'] {"]] as const) {
    const b = block(sel);
    check(value(b, '--paper') === BACKGROUNDS[theme][0] && value(b, '--card') === BACKGROUNDS[theme][1], `color: BACKGROUNDS.${theme} no coincide con --paper/--card de styles.css`);
  }
}

console.log(`\n${UNITS.length} líneas · ${LESSONS.length} lecciones · ${Object.keys(PHRASES).length - WORD_IDS.size} frases · ${WORD_IDS.size} palabras de vocabulario · ${VERBS.length} tablas de conjugación · ${STORIES.length} historias · ${generated} ejercicios generados · ${checks} comprobaciones`);
if (errors) {
  console.error(`✗ ${errors} errores`);
  process.exit(1);
}
console.log('✓ Todo correcto');
