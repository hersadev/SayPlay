import { useState } from 'react';
import { EnLine, Segments, Stamp } from '../components/ui';
import { LEVELS, UNITS } from '../data';
import { isCorrect } from '../engine/lessonBuilder';
import { placedLevel, placementBlock, placementGoesOn, PLACEMENT_BLOCK, PLACEMENT_LEVELS } from '../engine/placement';
import { sfx } from '../services/feedback';
import type { Cefr } from '../types';

export interface PlacementResult {
  level: Cefr;
  /** Preguntas contestadas y falladas, para apuntar el examen como una sesión. */
  graded: number;
  mistakes: number;
}

/**
 * El examen de nivel: bloques de cinco preguntas de completar, del A1 al B2. Sin corrección
 * pregunta a pregunta (es una prueba, no una lección): se elige y se sigue. Al acabar dice el
 * nivel y qué líneas se dan por sabidas.
 */
export function Placement({ onDone, onQuit }: { onDone: (r: PlacementResult) => void; onQuit: () => void }) {
  const [scores, setScores] = useState<number[]>([]);
  const [block, setBlock] = useState(() => placementBlock(PLACEMENT_LEVELS[0]));
  const [pos, setPos] = useState(0);
  const [right, setRight] = useState(0);
  const [value, setValue] = useState<string | null>(null);
  const [result, setResult] = useState<PlacementResult | null>(null);

  if (result) return <PlacementVerdict result={result} onDone={() => onDone(result)} />;

  const ex = block[pos];
  const answered = scores.length * PLACEMENT_BLOCK + pos;
  const next = () => {
    const ok = isCorrect(ex, value);
    const total = right + (ok ? 1 : 0);
    setValue(null);
    if (pos + 1 < block.length) {
      setRight(total);
      setPos(pos + 1);
      return;
    }
    // Fin del bloque: se sigue con el nivel siguiente solo si se ha aprobado este.
    const done = [...scores, total];
    if (placementGoesOn(done)) {
      setScores(done);
      setBlock(placementBlock(PLACEMENT_LEVELS[done.length]));
      setPos(0);
      setRight(0);
      return;
    }
    const graded = done.length * PLACEMENT_BLOCK;
    setResult({ level: placedLevel(done), graded, mistakes: graded - done.reduce((a, b) => a + b, 0) });
  };

  return (
    <div className="session">
      <header className="session-top">
        <button type="button" className="icon-btn" aria-label="Salir del examen" onClick={onQuit}>
          ✕
        </button>
        <Segments total={PLACEMENT_LEVELS.length * PLACEMENT_BLOCK} done={answered} />
      </header>
      <main className="session-body">
        <div className="challenge-bar">
          <span aria-hidden="true">🧭</span> Examen de nivel · bloque {scores.length + 1} de {PLACEMENT_LEVELS.length}
        </div>
        <div className="ex" key={`${scores.length}-${pos}`}>
          <h2 className="ex-title">Elige la opción correcta</h2>
          <div className="prompt-line center">
            <EnLine line={ex.line} size="lg" blank={ex.blank} blankValue={value} />
          </div>
          <div className="opts opts-row opts-wrap">
            {ex.options.map((o) => (
              <button
                key={o}
                type="button"
                className={`opt opt-word ${value === o ? 'selected' : ''}`}
                aria-pressed={value === o}
                onClick={() => {
                  sfx.tap();
                  setValue(o);
                }}
              >
                <span lang="en">{o}</span>
              </button>
            ))}
          </div>
          <p className="muted small center">Si no lo sabes, elige la que te suene mejor: el examen se para solo cuando llega a tu nivel.</p>
        </div>
      </main>
      <footer className="session-foot">
        <button type="button" className="btn btn-ink btn-block" disabled={value === null} onClick={next}>
          Siguiente
        </button>
      </footer>
    </div>
  );
}

/** El resultado: el nivel y qué pasa con las líneas de antes. */
function PlacementVerdict({ result, onDone }: { result: PlacementResult; onDone: () => void }) {
  const level = LEVELS.find((lv) => lv.id === result.level)!;
  const first = level.zone === 1;
  const open = UNITS.some((u) => u.level === level.id);
  return (
    <div className="onboarding">
      <div className="onb-body">
        <Stamp text={level.id} size={110} tone="blue" animate />
        <h1>{first ? 'Empieza por la zona 1' : `Tu nivel: ${level.id}`}</h1>
        {first ? (
          <p className="muted">
            Te conviene empezar por el principio. Las líneas del A1 son cortas y te pondrán al día enseguida; si alguna ya la dominas, sáltala con su examen.
          </p>
        ) : (
          <>
            <p className="muted">
              Damos por sabidas {level.zone === 2 ? 'las líneas de la zona 1' : `las líneas de las zonas 1 a ${level.zone - 1}`}: quedan como saltadas y sus frases pasan a tu repaso. Puedes hacer cualquiera de sus lecciones cuando quieras.
            </p>
            {!open && (
              <p className="note-line">
                La zona {level.zone} ({level.id}) está en obras y llegará en una próxima versión. Mientras, el repaso te mantiene en forma.
              </p>
            )}
          </>
        )}
      </div>
      <footer className="onb-foot">
        <button type="button" className="btn btn-ink btn-block" onClick={onDone}>
          Continuar
        </button>
      </footer>
    </div>
  );
}
