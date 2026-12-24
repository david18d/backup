import { useEffect, useState } from 'react';
import { ANIMATIONEN } from '../animationen';
import { BODEN, OBEN, figurBei, ort, type Gelenk, type Ort, type Punkt } from '../logic/figur';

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

  const f = figurBei(a, zeit);
  const oben = a.oben ?? OBEN;
  const [links, breite] = a.ausschnitt ?? [0, 200];
  const vorn = 'var(--orange)', hinten = a.breit ? vorn : 'var(--accent-2)';
  const linie = (punkte: Punkt[], dicke: number, farbe: string) => (
    <polyline points={punkte.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} style={{ stroke: farbe }} strokeWidth={dicke} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
  const stelle = (o: Gelenk | Ort) => (typeof o === 'string' ? f[o] : ort(o));
  // Seile von oben laufen hinter der Figur, Bänder zwischen Händen oder Knien davor
  const seile = (vonOben: boolean) => a.seile?.filter(([, nach]) => (typeof nach !== 'string') === vonOben)
    .map(([von, nach], i) => <g key={i}>{linie([stelle(von), stelle(nach)], 2.5, 'var(--soft)')}</g>);
  const last = a.gewicht && { x: f[a.gewicht.an].x, y: f[a.gewicht.an].y + (a.gewicht.unter ?? 0) };
  return (
    <button type="button" className="figur" aria-label={`Animation ${name} ${laeuft ? 'anhalten' : 'abspielen'}`} onClick={(e) => { e.stopPropagation(); setLaeuft(!laeuft); }}>
      <svg viewBox={`${links} ${oben} ${breite} ${120 - oben}`} aria-hidden="true">
        <line x1={links + 8} x2={links + breite - 8} y1={BODEN} y2={BODEN} style={{ stroke: 'var(--line)' }} strokeWidth="2" strokeLinecap="round" />
        {a.kaesten?.map(([x, h, b, hoehe], i) => <rect key={i} x={x} y={ort([x, h]).y - hoehe} width={b} height={hoehe} rx="3" style={{ fill: 'var(--switch-off)' }} />)}
        {a.griffe?.map((g, i) => <circle key={i} cx={ort(g).x} cy={ort(g).y} r="6" style={{ fill: 'var(--switch-off)' }} />)}
        {a.linien?.map((l, i) => <g key={i}>{linie(l.map(ort), 5, 'var(--soft)')}</g>)}
        {seile(true)}
        {linie([f.schulter2, f.ellbogen2, f.hand2, f.finger2], 7, hinten)}
        {linie([f.huefte2, f.knie2, f.fuss2, f.zehe2], 8, hinten)}
        {a.breit
          ? <polygon points={[f.schulter1, f.schulter2, f.huefte2, f.huefte1].map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} style={{ fill: 'var(--ink)', stroke: 'var(--ink)' }} strokeWidth="8" strokeLinejoin="round" />
          : linie([f.huefte, f.schulter], 11, 'var(--ink)')}
        <circle cx={f.kopf.x} cy={f.kopf.y} r="8.5" style={{ fill: 'var(--ink)' }} />
        {linie([f.huefte1, f.knie1, f.fuss1, f.zehe1], 8, vorn)}
        {seile(false)}
        {last && a.gewicht?.unter && linie([f[a.gewicht.an], last], 2.5, 'var(--soft)')}
        {last && <circle cx={last.x} cy={last.y} r="8" style={{ fill: 'var(--soft)' }} />}
        {linie([f.schulter1, f.ellbogen1, f.hand1, f.finger1], 7, vorn)}
        {a.breit && linie([f.schulter2, f.ellbogen2, f.hand2], 7, vorn)}
      </svg>
    </button>
  );
}
