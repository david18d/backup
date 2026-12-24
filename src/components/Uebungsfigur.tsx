import { useEffect, useState } from 'react';
import { ANIMATIONEN } from '../animationen';
import { BODEN, OBEN, haltungBei, zeichne, type Punkt } from '../logic/figur';

/** Animierte Strichfigur einer Übung; ohne Animation wird nichts angezeigt. */
export function Uebungsfigur({ id, name }: { id: string; name: string }) {
  const a = ANIMATIONEN[id];
  const [zeit, setZeit] = useState(0);
  const [laeuft, setLaeuft] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches);
  useEffect(() => {
    if (!a || !laeuft) return;
    let bild = 0, letzte = 0;
    const weiter = (jetzt: number) => {
      const seit = letzte ? Math.min(0.1, (jetzt - letzte) / 1000) : 0;
      letzte = jetzt;
      setZeit((z) => z + seit);
      bild = requestAnimationFrame(weiter);
    };
    bild = requestAnimationFrame(weiter);
    return () => cancelAnimationFrame(bild);
  }, [a, laeuft]);
  if (!a) return null;

  const f = zeichne(a, haltungBei(a, zeit));
  const oben = a.oben ?? OBEN;
  const linie = (punkte: Punkt[], breite: number, farbe: string) => (
    <polyline points={punkte.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} style={{ stroke: farbe }} strokeWidth={breite} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
  return (
    <button type="button" className="figur" aria-label={`Animation ${name} ${laeuft ? 'anhalten' : 'abspielen'}`} onClick={(e) => { e.stopPropagation(); setLaeuft(!laeuft); }}>
      <svg viewBox={`0 ${oben} 200 ${120 - oben}`} aria-hidden="true">
        <line x1="8" x2="192" y1={BODEN} y2={BODEN} style={{ stroke: 'var(--line)' }} strokeWidth="2" strokeLinecap="round" />
        {a.bank && <rect x={a.bank[0]} y={BODEN - a.bank[2]} width={a.bank[1]} height={a.bank[2]} rx="4" style={{ fill: 'var(--track)' }} />}
        {linie([f.schulter, f.ellbogen2, f.hand2], 7, 'var(--accent-2)')}
        {linie([f.huefte, f.knie2, f.fuss2], 8, 'var(--accent-2)')}
        {linie([f.huefte, f.schulter], 11, 'var(--ink)')}
        <circle cx={f.kopf.x} cy={f.kopf.y} r="8.5" style={{ fill: 'var(--ink)' }} />
        {linie([f.huefte, f.knie1, f.fuss1], 8, 'var(--orange)')}
        {a.gewicht && <circle cx={f.hand1.x} cy={f.hand1.y} r="8" style={{ fill: 'var(--soft)' }} />}
        {linie([f.schulter, f.ellbogen1, f.hand1], 7, 'var(--orange)')}
      </svg>
    </button>
  );
}
