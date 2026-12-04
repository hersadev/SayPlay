import { useEffect, useState } from 'react';
import { EnLine, Loading, SpeakButton } from '../components/ui';
import { enText } from '../data/line';
import { loadGuide } from '../data/guides';
import type { GuideSection } from '../types';
import { LESSON_UNIT, UNITS } from '../data';
import { VERBS } from '../data/verbs';
import { tenseLabel } from '../engine/conjugation';
import { ConjTable, VerbParts } from '../components/ConjTable';
import { SpokenNote } from '../components/SpokenNote';
import { goBack, navigate } from '../state/router';
import { unitVars } from '../engine/contrast';

export function Guide({ unitId }: { unitId: string }) {
  const unit = UNITS.find((u) => u.id === unitId);
  // La gramática de cada línea se descarga al abrir su guía; lo demás ya está en la app.
  const [guide, setGuide] = useState<GuideSection[] | null>(null);
  useEffect(() => {
    let alive = true;
    setGuide(null);
    loadGuide(unitId).then(
      (g) => alive && setGuide(g),
      () => alive && setGuide([]),
    );
    return () => {
      alive = false;
    };
  }, [unitId]);
  if (!unit) return null;
  const verbs = VERBS.filter((v) => LESSON_UNIT[v.lesson].id === unit.id);
  const spoken = unit.phrases.filter((p) => p.oral);
  return (
    <div className="page guide" style={unitVars(unit.color)}>
      <header className="guide-top">
        <button type="button" className="icon-btn" aria-label="Volver" onClick={() => goBack('/')}>
          ←
        </button>
        <div>
          <div className="unit-kicker">Guía</div>
          <h1>{unit.title}</h1>
        </div>
      </header>

      <div className="guide-cards">
      <div className="card can-card">
        <h3>
          <span className="level-chip">{unit.level}</span> Lo que trabaja esta línea
        </h3>
        <ul>
          {unit.can.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </div>
      {!guide && <Loading />}
      {guide?.length === 0 && <p className="muted small center">No se ha podido cargar la guía. Comprueba la conexión.</p>}
      {guide?.map((g) => (
        <div key={g.title} className="card">
          <h3>{g.title}</h3>
          <p>{g.body}</p>
          {g.examples?.map((e) => (
            <div key={e.en} className="example">
              <div className="example-row">
                <div lang="en" className="example-en grow">{e.en}</div>
                <SpeakButton line={{ tokens: [{ en: e.en }], es: e.es }} small withSlow={false} />
              </div>
              <div className="muted small">{e.es}</div>
            </div>
          ))}
        </div>
      ))}
      </div>

      {verbs.length > 0 && (
        <div className="card">
          <h3>Formas verbales de esta línea</h3>
          {verbs.map((v) => (
            <div key={v.id} className="guide-verb">
              <div className="guide-verb-head">
                <strong lang="en">{v.inf}</strong> <span className="muted">{v.es} · {tenseLabel(v)}</span> <VerbParts verb={v} />
              </div>
              <ConjTable verb={v} />
              <p className="muted small">{v.note}</p>
            </div>
          ))}
        </div>
      )}

      {spoken.length > 0 && (
        <div className="card">
          <h3>🗣️ Así se dice de verdad</h3>
          <p>Lo que se oye en la calle no siempre es lo que se escribe. Para escribir, la forma de la lección; para entender a la gente, esta.</p>
          {spoken.map((p) => (
            <div key={p.id} className="example">
              <div lang="en" className="muted small">{enText(p)}</div>
              <SpokenNote phrase={p} compact />
            </div>
          ))}
        </div>
      )}

      <button type="button" className="card basics-link" onClick={() => navigate('/basicos')}>
        <span aria-hidden="true">👄</span>
        <span className="grow">
          <strong>Pronunciación</strong>
          <small className="muted">La schwa, las letras que no suenan, los pares mínimos y el inglés de la calle</small>
        </span>
        <span aria-hidden="true">→</span>
      </button>

      <div className="card">
        <h3>Frases de la unidad</h3>
        <ul className="phrase-list">
          {unit.phrases.map((p) => (
            <li key={p.id}>
              <SpeakButton line={p} withSlow={false} />
              <div>
                <EnLine line={p} size="sm" />
                <div className="muted small">{p.es}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
