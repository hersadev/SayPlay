import { Stamp } from '../components/ui';
import { StoryCover } from '../components/StoryCover';
import { LESSON_UNIT, lessonById, lineName, UNITS } from '../data';
import { CURIOSITIES, CURIOSITY_COLOR } from '../data/curiosities';
import { SCREEN, SCREEN_COLOR } from '../data/screen';
import { STORIES } from '../data/stories';
import { WRITING, WRITING_COLOR } from '../data/writing';
import { READING_VIEWS, type ReadingView } from '../data/reading';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { unitVars } from '../engine/contrast';
import { enText } from '../data/line';

export type StoriesView = ReadingView;

const VIEW_LABEL: Record<ReadingView, string> = { historias: 'Historias', curiosidades: 'Curiosidades', pantalla: 'En pantalla', redaccion: 'Escribir' };

/** Pestaña de lectura (historias, curiosidades y frases de cine y series británicos) y de escritura (redacciones). */
export function Stories({ view }: { view: StoriesView }) {
  return (
    <div className="page">
      {READING_VIEWS.length > 1 && (
        <div className="segmented">
          {READING_VIEWS.map((v) => (
            <button key={v} type="button" className={view === v ? 'active' : ''} onClick={() => navigate(v === READING_VIEWS[0] ? '/historias' : `/historias/${v}`, { replace: true })}>
              {VIEW_LABEL[v]}
            </button>
          ))}
        </div>
      )}
      {view === 'historias' ? <Library /> : view === 'curiosidades' ? <Curiosities /> : view === 'pantalla' ? <OnScreen /> : <Writings />}
    </div>
  );
}

/** Curiosidades del Reino Unido: todas abiertas desde el principio. */
function Curiosities() {
  const { progress } = useStore();
  const done = CURIOSITIES.filter((c) => progress.completed[c.id]).length;
  return (
    <>
      <header className="page-head">
        <span className="page-mark" aria-hidden="true">🧭</span>
        <div>
          <h1>Curiosidades</h1>
          <p className="muted small">
            Costumbres y rarezas del Reino Unido y del mundo anglohablante, cada una con cuatro palabras para practicar. {done}/{CURIOSITIES.length} practicadas.
          </p>
        </div>
      </header>
      <div className="conv-list curio-list" style={unitVars(CURIOSITY_COLOR)}>
        {CURIOSITIES.map((c) => (
          <button key={c.id} type="button" className="conv-item" onClick={() => navigate(`/curiosidad/${c.id}`)}>
            <span className="conv-avatar" aria-hidden="true">{c.emoji}</span>
            <span>
              <strong>{c.title}</strong>
              <small>{c.summary}</small>
            </span>
            {progress.completed[c.id] ? <span className="curio-done" aria-label="Practicada">✓</span> : <span className="chev">›</span>}
          </button>
        ))}
      </div>
    </>
  );
}

/** Frases célebres del cine y la televisión británicos: se desbloquean al ver su gramática en la ruta. */
function OnScreen() {
  const { progress } = useStore();
  const done = SCREEN.filter((q) => progress.completed[q.id]).length;
  return (
    <>
      <header className="page-head">
        <span className="page-mark" aria-hidden="true">🎬</span>
        <div>
          <h1>En pantalla</h1>
          <p className="muted small">
            Frases célebres de películas y series británicas: quién las dice, por qué se dicen así y cuatro palabras para practicar. Se desbloquean al llegar a su gramática. {done}/{SCREEN.length} practicadas.
          </p>
        </div>
      </header>
      <div className="conv-list curio-list" style={unitVars(SCREEN_COLOR)}>
        {SCREEN.map((q) => {
          const unit = LESSON_UNIT[q.unlockAfter];
          const unlocked = !!progress.completed[q.unlockAfter];
          return (
            <button key={q.id} type="button" className={`conv-item ${unlocked ? '' : 'locked'}`} disabled={!unlocked} onClick={() => navigate(`/escena/${q.id}`)}>
              <span className="conv-avatar" aria-hidden="true">{unlocked ? q.emoji : '🔒'}</span>
              <span>
                <strong lang="en">{unlocked ? `«${enText(q.quote)}»` : q.work}</strong>
                <small>
                  <span lang="en">{q.work}</span> · {q.medium} · {q.year}
                  {!unlocked && ` · se desbloquea con la lección «${lessonById(q.unlockAfter)?.title}» de la línea ${lineName(UNITS.indexOf(unit))}`}
                </small>
              </span>
              {progress.completed[q.id] ? <span className="curio-done" aria-label="Practicada">✓</span> : unlocked && <span className="chev">›</span>}
            </button>
          );
        })}
      </div>
    </>
  );
}

/** Redacciones como las de Cambridge: se desbloquean, como las historias, al terminar una línea. */
function Writings() {
  const { progress } = useStore();
  const done = WRITING.filter((w) => progress.completed[w.id]).length;
  return (
    <>
      <header className="page-head">
        <span className="page-mark" aria-hidden="true">✍️</span>
        <div>
          <h1>Escribir</h1>
          <p className="muted small">
            Correos, artículos y ensayos como los de los exámenes de Cambridge. Escribes tu texto, lo revisas con una lista y lo comparas con un modelo. {done}/{WRITING.length} escritas.
          </p>
        </div>
      </header>
      <div className="conv-list curio-list" style={unitVars(WRITING_COLOR)}>
        {WRITING.map((w) => {
          const unit = LESSON_UNIT[w.unlockAfter];
          const unlocked = !!progress.completed[w.unlockAfter];
          const draft = !!progress.writings?.[w.id]?.trim();
          return (
            <button key={w.id} type="button" className={`conv-item ${unlocked ? '' : 'locked'}`} disabled={!unlocked} onClick={() => navigate(`/redaccion/${w.id}`)}>
              <span className="conv-avatar" aria-hidden="true">{unlocked ? w.emoji : '🔒'}</span>
              <span>
                <strong>{w.title}</strong>
                <small>
                  {w.level} · {w.genre} · {w.words[0]}–{w.words[1]} palabras
                  {!unlocked && ` · se desbloquea al terminar la línea ${lineName(UNITS.indexOf(unit))} (${unit.title})`}
                  {unlocked && !progress.completed[w.id] && draft && ' · borrador guardado'}
                </small>
              </span>
              {progress.completed[w.id] ? <span className="curio-done" aria-label="Escrita">✓</span> : unlocked && <span className="chev">›</span>}
            </button>
          );
        })}
      </div>
    </>
  );
}

/** Biblioteca de historias: se desbloquean al terminar cada línea de la ruta. */
function Library() {
  const { progress } = useStore();
  const read = STORIES.filter((s) => progress.completed[s.id]).length;
  return (
    <>
      <header className="page-head">
        <span className="page-mark" aria-hidden="true">📖</span>
        <div>
          <h1>Historias</h1>
          <p className="muted small">
            Lee y escucha pequeñas historias con lo que ya sabes. Toca cualquier palabra para ver qué significa. {read}/{STORIES.length} leídas.
          </p>
        </div>
      </header>

      <div className="books">
        {STORIES.map((s) => {
          const unit = LESSON_UNIT[s.unlockAfter];
          const unlocked = !!progress.completed[s.unlockAfter];
          const done = progress.completed[s.id];
          const letter = lineName(UNITS.indexOf(unit));
          return (
            <button
              key={s.id}
              type="button"
              className={`book ${unlocked ? '' : 'locked'}`}
              style={unitVars(unit.color)}
              disabled={!unlocked}
              onClick={() => navigate(`/historia/${s.id}`)}
            >
              <span className="book-spine" lang="en">{s.titleEn}</span>
              <span className="book-body">
                <StoryCover story={s} locked={!unlocked} className="book-art" />
                <strong>{s.title}</strong>
                <small>{unlocked ? s.summary : `Se desbloquea al terminar la línea ${letter} (${unit.title}).`}</small>
                {done && <small className="book-best">Mejor precisión {Math.round(done.best * 100)}%</small>}
              </span>
              {done && (
                <span className="book-stamp">
                  <Stamp text="Read" size={44} />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}
