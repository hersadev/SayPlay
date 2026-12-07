import { useMemo, useState } from 'react';
import { EnLine, SpeakButton } from '../components/ui';
import { screenById, SCREEN_COLOR as COLOR } from '../data/screen';
import { unitVars } from '../engine/contrast';
import { wordSetPhrases } from '../engine/curiosityBuilder';
import { buildScreenPractice } from '../engine/screenBuilder';
import { exerciseOptions } from '../services/exerciseOptions';
import { useStore } from '../state/store';
import { Session } from './Session';

/** Una ficha de En pantalla: la cita con su audio, de dónde sale, por qué se dice así y sus palabras. */
export function ScreenQuoteReader({ id, onExit }: { id: string; onExit: () => void }) {
  const { progress } = useStore();
  const q = screenById(id)!;
  const [practice, setPractice] = useState(0);
  const phrases = useMemo(() => wordSetPhrases(q), [q]);
  // Se genera una vez por intento, como las lecciones.
  const exercises = useMemo(() => (practice ? buildScreenPractice(q, exerciseOptions(progress.settings)) : []), [practice]);
  const done = progress.completed[q.id];

  if (practice)
    return <Session key={practice} exercises={exercises} kind="screen" lessonId={q.id} color={COLOR} title={q.work} onExit={() => setPractice(0)} />;

  return (
    <div className="page curiosity" style={unitVars(COLOR)}>
      <header className="guide-top">
        <button type="button" className="icon-btn" aria-label="Volver" onClick={onExit}>
          ←
        </button>
        <div>
          <div className="unit-kicker">
            En pantalla · {q.medium} · {q.year}
          </div>
          <h1 lang="en">{q.work}</h1>
        </div>
      </header>

      <div className="curiosity-cols">
        <article className="card curiosity-text">
          <figure className="screen-quote">
            <span className="curiosity-emoji" aria-hidden="true">
              {q.emoji}
            </span>
            <blockquote>
              <SpeakButton line={q.quote} />
              <div>
                <EnLine line={q.quote} size="lg" />
                <div className="muted">«{q.quote.es}»</div>
              </div>
            </blockquote>
            <figcaption className="muted small">{q.who}</figcaption>
          </figure>
          {q.body.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </article>

        <div className="card">
          <h3>Vocabulario</h3>
          <ul className="phrase-list">
            {phrases.map((p) => (
              <li key={p.id}>
                <SpeakButton line={p} withSlow={false} />
                <div>
                  <EnLine line={p} size="sm" />
                  <div className="muted small">{p.es}</div>
                </div>
              </li>
            ))}
          </ul>
          <button type="button" className="btn btn-ink btn-block" onClick={() => setPractice((n) => n + 1)}>
            {done ? 'Practicar otra vez' : 'Practicar la frase y sus palabras'}
          </button>
          {done && <p className="muted small center">Mejor precisión {Math.round(done.best * 100)}%</p>}
        </div>
      </div>
    </div>
  );
}
