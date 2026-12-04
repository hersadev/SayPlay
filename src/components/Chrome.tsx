import { type ReactNode, type RefObject, useEffect, useRef, useState } from 'react';
import { learnedPhrases } from '../data';
import { hasReading } from '../data/reading';
import { reviewIds } from '../engine/reviewItems';
import { dayKey } from '../engine/dates';
import { CHALLENGE_LENGTH } from '../engine/sizes';
import { CHALLENGE_COOLDOWN_DAYS, challengeStatus, duePhrases } from '../engine/progress';
import { challengeNote } from './umbrellaText';
import { FREEZE_EVERY, MAX_FREEZES, practicedToday, visibleStreak } from '../engine/streak';
import { levelOf, levelProgress, rankOf } from '../engine/xp';
import { UmbrellaSlots } from './UmbrellaSlots';
import { navigate, navigateTab } from '../state/router';
import { useStore } from '../state/store';
import { UmbrellaIcon, ProgressBar, Sheet, StreakBadge } from './ui';

/** Barra superior del móvil y la tableta; en el ordenador sus datos van al pie de la barra lateral. */
export function TopBar() {
  return (
    <header className="topbar">
      <button type="button" className="brand" onClick={() => navigate('/')} aria-label="SayPlay: ir a la pantalla principal">
        <img src="icons/icon-192.png" alt="" />
        <span>SayPlay</span>
      </button>
      <QuickStats />
    </header>
  );
}

/**
 * Racha, paraguas y rango. Arriba es una fila compacta; en la barra lateral del ordenador
 * (`side`) el rango se acompaña del nivel y de lo que falta para el siguiente.
 */
function QuickStats({ side }: { side?: boolean }) {
  const { progress } = useStore();
  const [umbrella, setUmbrella] = useState(false);
  const [rankOpen, setRankOpen] = useState(false);
  const today = dayKey();
  const streak = visibleStreak(progress.streak, today);
  const level = levelOf(progress.xp);
  const rank = rankOf(level);
  const [inLevel, levelSize] = levelProgress(progress.xp);
  const streakBtn = (
    <button type="button" className="topbar-item" onClick={() => navigateTab('/perfil')} aria-label={`Racha de ${streak} días`} title={`Racha de ${streak} días`}>
      <StreakBadge days={streak} active={practicedToday(progress.streak, today)} />
    </button>
  );
  const umbrellaBtn = (
    <button
      type="button"
      className="topbar-item topbar-umbrella"
      onClick={() => setUmbrella(true)}
      title={`Tienes ${progress.streak.freezes} de ${MAX_FREEZES} paraguas. Si un día no practicas, se gasta uno y tu racha sigue viva.`}
      aria-label={`Paraguas: tienes ${progress.streak.freezes} de ${MAX_FREEZES} protectores de racha`}
    >
      <UmbrellaIcon /> {progress.streak.freezes}
    </button>
  );
  const sheets = (
    <>
      {umbrella && <UmbrellaSheet onClose={() => setUmbrella(false)} />}
      {rankOpen && <RankSheet onClose={() => setRankOpen(false)} />}
    </>
  );

  if (side) {
    return (
      <div className="nav-stats">
        <button type="button" className="nav-level" onClick={() => setRankOpen(true)} aria-label={`Tu rango: ${rank.en}, nivel ${level}`} title={`Tu rango: ${rank.en} (${rank.es})`}>
          <span className="nav-seal">{level}</span>
          <span className="nav-level-text">
            <strong lang="en">{rank.en}</strong>
            <ProgressBar value={inLevel / levelSize} />
            <small>
              {inLevel}/{levelSize} puntos
            </small>
          </span>
        </button>
        <div className="nav-stats-row">
          {streakBtn}
          {umbrellaBtn}
        </div>
        {sheets}
      </div>
    );
  }

  return (
    <div className="topbar-stats">
      {streakBtn}
      {umbrellaBtn}
      <button
        type="button"
        className="topbar-item topbar-rank"
        onClick={() => setRankOpen(true)}
        title={`Tu rango: ${rank.en} (${rank.es}), nivel ${level}`}
        aria-label={`Tu rango: ${rank.en}, nivel ${level}`}
      >
        {level}
      </button>
      {sheets}
    </div>
  );
}

/** Qué es un paraguas, cuántos tienes y el desafío para conseguir otro. */
function UmbrellaSheet({ onClose }: { onClose: () => void }) {
  const { progress } = useStore();
  const status = challengeStatus(progress, learnedPhrases(progress.completed).length);
  return (
    <Sheet onClose={onClose}>
      <div className="sheet-kicker" style={{ color: 'var(--green-dark)' }}>
        <span lang="en">Brolly</span> · paraguas, en el inglés de la calle
      </div>
      <h3>Protectores de racha</h3>
      <UmbrellaSlots count={progress.streak.freezes} />
      <p className="center">
        Tienes{' '}
        <b>
          {progress.streak.freezes} de {MAX_FREEZES}
        </b>
: es el número que ves junto al paraguas arriba.
      </p>
      <p className="muted">
        Si un día no practicas, se gasta un paraguas solo y tu racha sigue viva. Puedes tener hasta {MAX_FREEZES}. Tras completar las dos primeras líneas, ganas uno
        cada {FREEZE_EVERY} días seguidos, y cuando no te queda ninguno puedes conseguirlo con el desafío (como mucho uno cada {CHALLENGE_COOLDOWN_DAYS} días).
      </p>
      {status === 'available' && (
        <>
          <p className="small">
            <b>Desafío:</b> acierta {CHALLENGE_LENGTH} preguntas seguidas sin fallar y gana un paraguas. Tienes un intento al día: si fallas o lo abandonas a medias, tendrás que esperar a mañana.
          </p>
          <button
            type="button"
            className="btn btn-ink btn-block"
            onClick={() => {
              onClose();
              navigate('/desafio');
            }}
          >
            Empezar el desafío
          </button>
        </>
      )}
      {status !== 'available' && <p className="note-line">{challengeNote(status, progress)}</p>}
      <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>
        Cerrar
      </button>
    </Sheet>
  );
}

/** Qué significa el rango y cuánto falta para el siguiente. */
function RankSheet({ onClose }: { onClose: () => void }) {
  const { progress } = useStore();
  const level = levelOf(progress.xp);
  const rank = rankOf(level);
  const next = rankOf(level + 1);
  const [inLevel, levelSize] = levelProgress(progress.xp);
  return (
    <Sheet onClose={onClose}>
      <div className="sheet-kicker" style={{ color: 'var(--blue)' }}>
        Nivel {level} · <span lang="en">{rank.en}</span>
      </div>
      <h3>Tu rango</h3>
      <p>
        Estás en el <b>nivel {level}</b>, y a ese nivel le corresponde el rango <b lang="en">{rank.en}</b> ({rank.es}).
      </p>
      <p className="muted">
        El rango sube con los puntos que ganas practicando: de <span lang="en">Tourist</span> a <span lang="en">Wordsmith</span>. No es tu nivel de
        inglés: ese lo marcan las zonas de la ruta (de la 1, el A1, a la 5, el C1).
      </p>
      <ProgressBar value={inLevel / levelSize} />
      <p className="small center">
        {inLevel}/{levelSize} puntos para el nivel {level + 1}
        {next.en !== rank.en && (
          <>
            {' '}
            (<span lang="en">{next.en}</span>)
          </>
        )}
      </p>
      <button
        type="button"
        className="btn btn-ink btn-block"
        onClick={() => {
          onClose();
          navigateTab('/perfil');
        }}
      >
        Ver mi perfil
      </button>
      <button type="button" className="btn btn-ghost btn-block" onClick={onClose}>
        Cerrar
      </button>
    </Sheet>
  );
}

/** Las pestañas de la barra inferior. Historias no sale hasta que haya algo que leer. */
const TABS = [
  { path: '', label: 'Ruta', icon: '🚇' },
  ...(hasReading ? [{ path: 'historias', label: 'Historias', icon: '📖' }] : []),
  { path: 'practica', label: 'Repaso', icon: '🔁' },
  { path: 'logros', label: 'Sellos', icon: '🎫' },
  { path: 'perfil', label: 'Perfil', icon: '👤' },
];

/** Sentido del último cambio de pestaña por gesto, para que la nueva entre desde ese lado. */
let swipeDir: 'next' | 'prev' | null = null;

/** Zona principal de las pestañas: cambia de pestaña al deslizar y anima la entrada. */
export function TabPane({ current, children }: { current: string; children: ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  useTabSwipe(ref, current);
  return (
    <main ref={ref} className="shell-main">
      <SwipeIn key={current}>{children}</SwipeIn>
    </main>
  );
}

function SwipeIn({ children }: { children: ReactNode }) {
  const [dir] = useState(() => swipeDir);
  useEffect(() => {
    swipeDir = null;
  }, []);
  return <div className={dir ? `swipe-in-${dir}` : undefined}>{children}</div>;
}

/** Hay algo con desplazamiento horizontal propio entre el toque y la zona del gesto. */
function scrollsHorizontally(el: Element | null, stop: Element): boolean {
  for (; el && el !== stop; el = el.parentElement) {
    if (el.scrollWidth > el.clientWidth + 1 && /auto|scroll/.test(getComputedStyle(el).overflowX)) return true;
  }
  return false;
}

/**
 * Deslizar el dedo a la izquierda o a la derecha sobre `area` lleva a la pestaña siguiente o
 * anterior, en el orden de la barra inferior. Se ignoran los gestos que empiezan en un campo,
 * un deslizador o junto al borde (allí el sistema tiene su propio gesto de atrás), y los que
 * son más verticales que horizontales para no estorbar al scroll.
 */
function useTabSwipe(area: RefObject<HTMLElement | null>, current: string) {
  useEffect(() => {
    const el = area.current;
    if (!el) return;
    let start: { x: number; y: number; t: number } | null = null;

    const onStart = (e: TouchEvent) => {
      start = null;
      if (e.touches.length !== 1) return;
      const touch = e.touches[0];
      const target = e.target as Element;
      if (touch.clientX < 24 || touch.clientX > window.innerWidth - 24) return;
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (scrollsHorizontally(target, el)) return;
      start = { x: touch.clientX, y: touch.clientY, t: e.timeStamp };
    };

    const onEnd = (e: TouchEvent) => {
      if (!start || e.changedTouches.length !== 1) return;
      const touch = e.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      const fast = e.timeStamp - start.t < 700;
      start = null;
      if (!fast || Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      if (window.getSelection()?.toString()) return;
      const i = TABS.findIndex((t) => t.path === current);
      const next = TABS[i + (dx < 0 ? 1 : -1)];
      if (i < 0 || !next) return;
      swipeDir = dx < 0 ? 'next' : 'prev';
      navigateTab('/' + next.path);
    };

    const onCancel = () => (start = null);
    el.addEventListener('touchstart', onStart, { passive: true });
    el.addEventListener('touchend', onEnd, { passive: true });
    el.addEventListener('touchcancel', onCancel, { passive: true });
    return () => {
      el.removeEventListener('touchstart', onStart);
      el.removeEventListener('touchend', onEnd);
      el.removeEventListener('touchcancel', onCancel);
    };
  }, [area, current]);
}

export function BottomNav({ current }: { current: string }) {
  const { progress } = useStore();
  const due = reviewIds(progress.completed).length >= 3 ? duePhrases(progress).length : 0;
  return (
    <nav className="bottomnav">
      <button type="button" className="nav-brand desktop-only" onClick={() => navigate('/')} aria-label="SayPlay: ir a la pantalla principal">
        <img src="icons/icon-192.png" alt="" />
        <span>SayPlay</span>
      </button>
      {TABS.map((t) => (
        <button
          key={t.path}
          type="button"
          className={`tab ${current === t.path ? 'active' : ''}`}
          onClick={() => navigateTab('/' + t.path)}
        >
          <span className="tab-icon" aria-hidden="true">{t.icon}</span>
          <span className="tab-label">{t.label}</span>
          {t.path === 'practica' && due > 0 && (
            <span className="tab-badge" aria-label={`${due} para repasar`}>
              {due > 99 ? '99+' : due}
            </span>
          )}
        </button>
      ))}
      <div className="nav-foot desktop-only">
        <QuickStats side />
      </div>
    </nav>
  );
}
