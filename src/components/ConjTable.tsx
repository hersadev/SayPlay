import { tableRows } from '../engine/conjugation';
import { speakLine } from '../services/speech';
import type { Verb } from '../types';

/**
 * Tabla de un verbo en un tiempo, como en un libro: el singular a la izquierda y el plural a la
 * derecha. Cada forma se oye al tocarla. `highlight` marca una persona (0 I … 5 they).
 */
export function ConjTable({ verb, highlight }: { verb: Verb; highlight?: number }) {
  return (
    <ul className="conj-table" lang="en" aria-label={`Conjugación de ${verb.inf}`}>
      {tableRows(verb).map((r, i) => (
        <li key={i}>
          <button type="button" className={`conj-row ${i === highlight ? 'on' : ''}`} onClick={() => speakLine({ tokens: [{ en: r.speak }], es: '' })}>
            <span className="conj-who">{r.who}</span> <span className="conj-form">{r.form}</span>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** La serie de un verbo irregular, la que se aprende de memoria: go – went – gone. */
export function VerbParts({ verb }: { verb: Verb }) {
  if (!verb.parts.irregular) return null;
  const { base, past, pp } = verb.parts;
  return (
    <span className="conj-parts" lang="en-GB" aria-label={`Irregular: ${base}, ${past}, ${pp}`}>
      {base} – {past} – {pp}
    </span>
  );
}
