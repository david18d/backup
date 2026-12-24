import { useEffect, useState } from 'react';
import { ANIMATIONEN } from '../animationen';
import { BODEN, OBEN, beiwerkBei, figurBei, ort, type Animation, type Art, type Ball, type Gelenk, type Ort, type Punkt } from '../logic/figur';

const FARBE: Record<Art, string> = { koerper: 'var(--ink)', glied: 'var(--orange)', hinten: 'var(--accent-2)', band: 'var(--soft)', geraet: 'var(--switch-off)' };
const DICKE: Record<Art, number> = { koerper: 11, glied: 7, hinten: 7, band: 2.5, geraet: 5 };

/** Rücken als Linie, bei Bedarf rund: `rundung` schiebt die Mitte nach oben. */
function ruecken(h: Punkt, s: Punkt, rundung: number): string {
  const n = (p: Punkt) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`;
  return `M${n(h)} Q${n({ x: (h.x + s.x) / 2, y: (h.y + s.y) / 2 - 2 * rundung })} ${n(s)}`;
}

/** Ein Bild der Bewegung. */
export function Bild({ a, zeit }: { a: Animation; zeit: number }) {
  const f = figurBei(a, zeit);
  const { rundung, lasten, striche, kreise } = beiwerkBei(a, zeit);
  const baelle = (a.ball ? (Array.isArray(a.ball[0]) ? a.ball : [a.ball]) : []) as Ball[];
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
  return (
    <svg viewBox={`${links} ${oben} ${breite} ${120 - oben}`} aria-hidden="true">
      {!a.vonOben && <line x1={links + 8} x2={links + breite - 8} y1={BODEN} y2={BODEN} style={{ stroke: 'var(--line)' }} strokeWidth="2" strokeLinecap="round" />}
      {a.kaesten?.map(([x, h, b, hoehe], i) => <rect key={i} x={x} y={ort([x, h]).y - hoehe} width={b} height={hoehe} rx="3" style={{ fill: 'var(--switch-off)' }} />)}
      {a.griffe?.map((g, i) => <circle key={i} cx={ort(g).x} cy={ort(g).y} r="6" style={{ fill: 'var(--switch-off)' }} />)}
      {a.linien?.map((l, i) => <g key={i}>{linie(l.map(ort), 5, 'var(--soft)')}</g>)}
              {baelle.map(([x, h, r], i) => <circle key={i} cx={x} cy={ort([x, h]).y} r={r} style={{ fill: 'var(--switch-off)' }} />)}
      {a.zeichnung ? <>
        {striche.map((x, i) => <g key={i}>{linie(x.punkte, DICKE[x.art], FARBE[x.art])}</g>)}
        {kreise.map((x, i) => <circle key={i} cx={x.punkt.x} cy={x.punkt.y} r={x.r} style={{ fill: FARBE[x.art] }} />)}
      </> : <>
      {seile(true)}
      {linie([f.schulter2, f.ellbogen2, f.hand2, f.finger2], 7, hinten)}
      {linie([f.huefte2, f.knie2, f.fuss2, f.zehe2], 8, hinten)}
      {a.breit
        ? <polygon points={[f.schulter1, f.schulter2, f.huefte2, f.huefte1].map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')} style={{ fill: 'var(--ink)', stroke: 'var(--ink)' }} strokeWidth="8" strokeLinejoin="round" />
        : <path d={ruecken(f.huefte, f.schulter, rundung)} style={{ stroke: 'var(--ink)' }} strokeWidth="11" fill="none" strokeLinecap="round" />}
      <circle cx={f.kopf.x} cy={f.kopf.y} r="8.5" style={{ fill: 'var(--ink)' }} />
      {linie([f.huefte1, f.knie1, f.fuss1, f.zehe1], 8, vorn)}
      {seile(false)}
      {lasten.map((g, i) => {
        const o = f[g.an], u = { x: o.x, y: o.y + g.unter };
        return <g key={i}>{g.unter > 0 && linie([o, u], 2.5, 'var(--soft)')}<circle cx={u.x} cy={u.y} r={g.r} style={{ fill: 'var(--soft)' }} /></g>;
      })}
      {linie([f.schulter1, f.ellbogen1, f.hand1, f.finger1], 7, vorn)}
      {a.breit && linie([f.schulter2, f.ellbogen2, f.hand2], 7, vorn)}
      </>}
    </svg>
  );
}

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

  return (
    <button type="button" className="figur" aria-label={`Animation ${name} ${laeuft ? 'anhalten' : 'abspielen'}`} onClick={(e) => { e.stopPropagation(); setLaeuft(!laeuft); }}>
      <Bild a={a} zeit={zeit} />
      {a.hinweis && <span className="small muted">{a.hinweis}</span>}
    </button>
  );
}
