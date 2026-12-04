import { MAX_FREEZES } from '../engine/streak';
import { UmbrellaIcon } from './ui';

/** Los huecos de los paraguas: llenos los que tienes, vacíos los que puedes ganar. */
export function UmbrellaSlots({ count }: { count: number }) {
  return (
    <div className="umbrella-slots" aria-label={`${count} de ${MAX_FREEZES} paraguas`}>
      {Array.from({ length: MAX_FREEZES }, (_, i) => (
        <span key={i} className={`umbrella-slot ${i < count ? 'on' : ''}`}>
          <UmbrellaIcon size={34} />
        </span>
      ))}
    </div>
  );
}
