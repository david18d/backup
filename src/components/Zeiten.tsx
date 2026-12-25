import { formatDuration } from '../logic/dates';
import { dehnZeit } from '../logic/zeiten';
import type { Zeiten } from '../types';

/** Dauer des Trainings, aufgeteilt in Übungen oder Zirkel mit Runden und Dehnen. */
export function ZeitenListe({ dauer, zeiten, zirkel }: { dauer: number; zeiten: Zeiten; zirkel: boolean }) {
  const dehnen = dehnZeit(dauer, zeiten);
  const zeile = (name: string, sek: number, art = '') => (
    <div key={name} className={`spread ${art}`}><span>{name}</span><span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatDuration(sek)}</span></div>
  );
  return (
    <div className="stack small" style={{ gap: 6 }}>
      <div className="spread" style={{ fontWeight: 700, fontSize: 16 }}><span>Trainingszeit</span><span style={{ fontVariantNumeric: 'tabular-nums' }}>{formatDuration(dauer)} min</span></div>
      {(dehnen > 0 || zirkel) && zeile(zirkel ? 'Zirkel' : 'Übungen', zeiten.uebungen)}
      {zeiten.runden?.map((r, i) => zeile(`Runde ${i + 1}`, r, 'muted einzug'))}
      {dehnen > 0 && zeile('Dehnen', dehnen)}
    </div>
  );
}
