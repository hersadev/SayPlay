import { useState } from 'react';
import { Stamp, LoadError } from '../components/ui';
import { Deferred, NeedsContent } from '../components/Deferred';
import { VoiceCheck } from '../components/VoiceCheck';
import { LESSON_UNIT, LESSONS, sessionKind } from '../data';
import { cleanName, NAME_MAX } from '../engine/cheer';
import { buildLesson } from '../engine/lessonBuilder';
import { applySession, GOALS } from '../engine/progress';
import { placementSkips } from '../engine/placement';
import { exerciseOptions } from '../services/exerciseOptions';
import { navigate } from '../state/router';
import { useStore } from '../state/store';
import { Placement, type PlacementResult } from './Placement';
import { Session } from './Session';

type Step = 'welcome' | 'name' | 'level' | 'goal' | 'voice';

/** La primera lección de la ruta (1·01), que se puede probar antes de configurar nada. */
const FIRST = LESSONS[0];

/**
 * Por dónde va la bienvenida:
 * - `start`: solo la portada, con «Probar mi primera lección» y «Ya sé algo de inglés».
 * - `trial`: haciendo la 1·01, sin vidas. Lo primero que se ve de la app es inglés, no un formulario.
 * - `after-trial`: 1·01 superada; se pregunta lo justo (nombre, ritmo, voz) y se empieza de cero.
 * - `guided`: quien ya sabe algo hace el examen de nivel (o empieza por el principio) antes de empezar.
 * - `placement`: haciendo el examen de nivel, a pantalla completa.
 */
type Path = 'start' | 'trial' | 'after-trial' | 'guided' | 'placement';

export function Onboarding() {
  const { progress, update } = useStore();
  // Si se recarga después de la prueba, no se vuelve a ofrecer: se sigue con las preguntas.
  const [path, setPath] = useState<Path>(() => (progress.completed[FIRST.id] ? 'after-trial' : 'start'));
  const [i, setI] = useState(0);
  const [goal, setGoal] = useState(progress.dailyGoal);
  const [name, setName] = useState(progress.name);
  /** Resultado del examen de nivel, si lo ha hecho (sin él, se empieza por el principio). */
  const [placed, setPlaced] = useState<PlacementResult | null>(null);
  const steps: Step[] =
    path === 'start'
      ? ['welcome']
      : path === 'after-trial'
        ? ['name', 'goal', 'voice']
        : ['welcome', 'name', 'level', 'goal', 'voice'];
  const step = steps[i];
  const last = i === steps.length - 1;

  const finish = () => {
    update((p) => {
      const next = {
        ...p,
        name: cleanName(name),
        askedName: true,
        dailyGoal: goal,
        onboarded: true,
        // La guía de pronunciación se ofrece en la ruta solo a quien empieza por el principio.
        basicsSeen: !!placed && placed.level !== 'A1',
      };
      // Lo que el examen de nivel da por sabido queda saltado y sus frases entran en el repaso.
      const skip = placed ? placementSkips(placed.level) : [];
      if (!skip.length) return next;
      return applySession(next, { kind: 'exam', skipLessons: skip, graded: placed!.graded, mistakes: placed!.mistakes, phrases: {}, finishedAt: new Date() }).progress;
    });
    navigate('/', { replace: true });
  };
  const next = () => (last ? finish() : setI(i + 1));

  if (path === 'placement')
    return (
      <Placement
        onDone={(r) => {
          setPlaced(r);
          setPath('guided');
          setI(steps.indexOf('level') + 1);
        }}
        onQuit={() => setPath('guided')}
      />
    );

  if (path === 'trial')
    return (
      <Deferred failed={<LoadError onExit={() => setPath('start')} />}>
        <NeedsContent>
          <TrialLesson
            onDone={() => {
              setPath('after-trial');
              setI(0);
            }}
            onQuit={() => setPath('start')}
          />
        </NeedsContent>
      </Deferred>
    );

  return (
    <div className="onboarding">
      <div className="onb-body" key={step}>
        {step === 'welcome' && (
          <>
            <img src="icons/icon-192.png" alt="" className="onb-logo" />
            <h1>SayPlay</h1>
            <p className="onb-en" lang="en">Fancy a chat?</p>
            <p className="onb-lead">Aprende inglés británico desde cero hasta el C1: lecciones cortas, conversaciones reales y la gramática justa en cada línea.</p>
            <ul className="onb-points">
              <li><span aria-hidden="true">🚇</span> Una ruta como el metro de Londres: de la zona 1 (A1) a la 5 (C1)</li>
              <li><span aria-hidden="true">💬</span> Diálogos de la vida real, en cafés, trenes y oficinas británicas</li>
              <li><span aria-hidden="true">🔥</span> Lecciones de 3 minutos, rachas y repaso espaciado</li>
              <li><span aria-hidden="true">📴</span> Gratis, sin registro y también sin conexión</li>
            </ul>
          </>
        )}
        {step === 'name' && (
          <>
            {path === 'after-trial' ? (
              <>
                <Stamp text="Passed" size={88} animate />
                <p className="onb-passed">Primera estación superada. Ya sabes saludar en inglés.</p>
              </>
            ) : (
              <span className="page-mark big" aria-hidden="true">👋</span>
            )}
            <h1>¿Cómo te llamas?</h1>
            <p className="muted">Lo usaremos para animarte por el camino. Puedes cambiarlo desde tu perfil.</p>
            <form
              className="name-form"
              onSubmit={(e) => {
                e.preventDefault();
                next();
              }}
            >
              <input
                className="name-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                maxLength={NAME_MAX}
                placeholder="Tu nombre"
                aria-label="Tu nombre"
                autoComplete="given-name"
                autoCapitalize="words"
                enterKeyHint="next"
              />
            </form>
            {cleanName(name) && (
              <p className="onb-en" lang="en">
                Lovely to meet you, {cleanName(name)}!
              </p>
            )}
          </>
        )}
        {step === 'level' && (
          <>
            <span className="page-mark big" aria-hidden="true">🧭</span>
            <h1>¿Cuánto inglés sabes?</h1>
            <p className="muted">
              {placed
                ? `Según el examen, tu nivel es ${placed.level === 'A1' ? 'el de la zona 1: empiezas por el principio' : `${placed.level}: las líneas de antes quedarán como saltadas y sus frases, en tu repaso`}.`
                : 'La ruta va del A1 al C1. Un examen corto te coloca en tu zona: las líneas de antes se dan por sabidas y sus frases pasan a tu repaso.'}
            </p>
            <div className="goal-options">
              <button type="button" className="goal-opt level-opt" onClick={() => setPath('placement')}>
                <strong>{placed ? 'Repetir el examen de nivel' : 'Hacer el examen de nivel'}</strong>
                <small>De 5 a 20 preguntas, unos 3 minutos. Se para solo al llegar a tu nivel.</small>
              </button>
              {placed && placed.level !== 'A1' && (
                <button type="button" className="goal-opt level-opt" onClick={() => setPlaced(null)}>
                  <strong>Prefiero empezar por el principio</strong>
                  <small>Sin saltar nada. Cada línea tiene su examen por si alguna ya la dominas.</small>
                </button>
              )}
            </div>
          </>
        )}
        {step === 'goal' && (
          <>
            <span className="page-mark big" aria-hidden="true">🎯</span>
            <h1>¿Qué ritmo de viaje quieres?</h1>
            <p className="muted">Puedes cambiarlo cuando quieras desde tu perfil.</p>
            <div className="goal-options">
              {GOALS.map((g) => (
                <button key={g.xp} type="button" className={`goal-opt ${goal === g.xp ? 'selected' : ''}`} onClick={() => setGoal(g.xp)}>
                  <strong>{g.label}</strong>
                  <small>{g.xp} puntos · {g.detail}</small>
                </button>
              ))}
            </div>
          </>
        )}
        {step === 'voice' && (
          <>
            <span className="page-mark big" aria-hidden="true">🔊</span>
            <h1>Escucha el inglés</h1>
            <p className="muted">SayPlay usa la voz inglesa de tu dispositivo para leer las frases. Comprueba que suena:</p>
            <p className="muted small">¿No puedes poner sonido ahora? En cada lección tienes «No puedo escuchar ahora» para saltar los audios.</p>
            <VoiceCheck />
          </>
        )}
      </div>
      <footer className="onb-foot">
        {path === 'start' ? (
          <>
            <button type="button" className="btn btn-ink btn-block" onClick={() => setPath('trial')}>
              Probar mi primera lección
            </button>
            <p className="onb-hint">2 minutos · sin registro</p>
            <button
              type="button"
              className="btn btn-ghost btn-block"
              onClick={() => {
                setPath('guided');
                setI(1);
              }}
            >
              Ya sé algo de inglés
            </button>
          </>
        ) : (
          <>
            <div className="dots">
              {steps.map((s, n) => (
                <i key={s} className={n === i ? 'on' : ''} />
              ))}
            </div>
            <button type="button" className="btn btn-ink btn-block" onClick={next}>
              {step === 'name' && !cleanName(name) ? 'Prefiero no decirlo' : last ? (path === 'after-trial' ? 'Seguir el viaje' : 'Empezar el viaje') : 'Continuar'}
            </button>
          </>
        )}
      </footer>
    </div>
  );
}

/**
 * La lección 1·01 de verdad, antes de configurar nada: cuenta como hecha, da sus puntos y
 * termina con el billete. Sin vidas, para que nadie se quede fuera en su primer contacto.
 */
function TrialLesson({ onDone, onQuit }: { onDone: () => void; onQuit: () => void }) {
  const { progress } = useStore();
  // Se genera una vez: si cambiara el progreso a mitad, la lección no se rehace.
  const [exercises] = useState(() => buildLesson(FIRST, exerciseOptions(progress.settings)));
  return (
    <Session
      exercises={exercises}
      kind={sessionKind(FIRST)}
      lessonId={FIRST.id}
      color={LESSON_UNIT[FIRST.id].color}
      title={FIRST.title}
      // Se sale igual al terminar (desde el billete) que al abandonar a mitad.
      onExit={() => (progress.completed[FIRST.id] ? onDone() : onQuit())}
    />
  );
}
