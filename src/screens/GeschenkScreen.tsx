import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react';
import { Konfetti } from '../components/ui';
import { Icon } from '../components/Icon';
import { tone, unlockAudio } from '../components/sound';
import { geschenkOffen, type Ansicht } from '../logic/geschenk';
import { V } from '../variant';

/** Android bietet das Installieren selbst an; das Ereignis kommt oft schon vor dem ersten Bild. */
interface InstallEreignis extends Event { prompt: () => Promise<void> }
let angebot: InstallEreignis | null = null;
let beiAngebot: (() => void) | null = null;
addEventListener('beforeinstallprompt', (e) => {
  if (!new URLSearchParams(location.search).has('geschenk')) return;
  e.preventDefault();
  angebot = e as InstallEreignis;
  beiAngebot?.();
});

/** Zeigt je nach Start die Anleitung, das verpackte Geschenk oder gleich die App. */
export function Geschenk({ start, children }: { start: Ansicht; children: ReactNode }) {
  const [zeige, setZeige] = useState(start);
  if (zeige === 'anleitung') return <Anleitung onHier={() => setZeige('paket')} />;
  return (
    <>
      <div inert={zeige === 'paket'}>{children}</div>
      {zeige === 'paket' && <Paket probe={start !== 'paket'} onFertig={() => setZeige('app')} />}
    </>
  );
}

function Anleitung({ onHier }: { onHier: () => void }) {
  const [direkt, setDirekt] = useState(!!angebot);
  const [fertig, setFertig] = useState(false);
  useEffect(() => {
    beiAngebot = () => setDirekt(true);
    const installiert = () => setFertig(true);
    addEventListener('appinstalled', installiert);
    return () => { beiAngebot = null; removeEventListener('appinstalled', installiert); };
  }, []);
  const iphone = !/Android/.test(navigator.userAgent);
  const schritte = iphone
    ? [<>Tippe auf <b>Teilen</b> <Icon name="share" size={22} />, manchmal versteckt hinter <b>•••</b></>, <>Wähle <b>Zum Home-Bildschirm</b>, dann <b>Hinzufügen</b></>]
    : [<>Tippe oben auf das Menü <b>⋮</b></>, <>Wähle <b>Zum Startbildschirm hinzufügen</b> oder <b>App installieren</b></>];
  return (
    <main className="screen" style={{ justifyContent: 'center', paddingBottom: 'calc(var(--safe-bottom) + 28px)' }}>
      <svg viewBox="60 60 180 150" width="150" style={{ alignSelf: 'center' }} aria-hidden="true">
        <rect x="88" y="128" width="124" height="80" rx="10" style={{ fill: 'var(--orange)' }} />
        <rect x="142" y="128" width="16" height="80" style={{ fill: 'var(--peach)' }} />
        <Schleife zug={0} y={118} klein />
      </svg>
      <div style={{ textAlign: 'center' }}>
        <h1>Ein Geschenk für dich</h1>
        <p className="muted" style={{ marginTop: 8, lineHeight: 1.4 }}>Hol es dir erst auf dein Handy, dann darfst du es auspacken.</p>
      </div>
      {fertig ? (
        <div className="card" style={{ textAlign: 'center' }}><h2>Geschafft!</h2><p style={{ marginTop: 6, lineHeight: 1.4 }}>Öffne jetzt {V.name} auf deinem Startbildschirm.</p></div>
      ) : direkt ? (
        <button className="btn" onClick={() => { void angebot?.prompt(); angebot = null; setDirekt(false); }}>Geschenk holen</button>
      ) : (
        <ol className="card schritte">
          {[...schritte, <>Öffne <b>{V.name}</b> auf deinem {iphone ? 'Home-Bildschirm' : 'Startbildschirm'} und zieh an der Schleife</>].map((s, i) => <li key={i}><span>{i + 1}</span><p>{s}</p></li>)}
        </ol>
      )}
      <button className="btn ghost" onClick={onHier}>Nur kurz hier ansehen</button>
    </main>
  );
}

const ZUGWEG = 150;

/** `probe` = nur im Browser angesehen, in der installierten App bleibt die Schleife dann zu */
function Paket({ probe, onFertig }: { probe: boolean; onFertig: () => void }) {
  const [zug, setZug] = useState(0);
  const [auf, setAuf] = useState(false);
  const stand = useRef(0);
  const griff = useRef<{ y: number; weit: number } | null>(null);
  const lauf = useRef(0);
  const offen = useRef(false);
  const uhr = useRef(0);
  useEffect(() => () => { cancelAnimationFrame(lauf.current); clearTimeout(uhr.current); }, []);

  const setze = (z: number) => { stand.current = z; setZug(z); };
  const gleite = (ziel: number, danach?: () => void) => {
    cancelAnimationFrame(lauf.current);
    const von = stand.current, dauer = 450 * Math.abs(ziel - von) + 80;
    let beginn = 0;
    const weiter = (t: number) => {
      beginn ||= t;
      const p = Math.min(1, (t - beginn) / dauer);
      setze(von + (ziel - von) * p * (2 - p));
      if (p < 1) lauf.current = requestAnimationFrame(weiter);
      else danach?.();
    };
    lauf.current = requestAnimationFrame(weiter);
  };
  const oeffne = () => {
    if (offen.current) return;
    offen.current = true;
    unlockAudio();
    gleite(1, () => {
      setAuf(true);
      if (!probe) geschenkOffen();
      [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.4, i * 0.11));
      uhr.current = window.setTimeout(onFertig, 2300);
    });
  };

  const runter = (e: PointerEvent) => {
    if (offen.current) return;
    cancelAnimationFrame(lauf.current);
    e.currentTarget.setPointerCapture(e.pointerId);
    griff.current = { y: e.clientY - stand.current * ZUGWEG, weit: 0 };
  };
  const ziehe = (e: PointerEvent) => {
    if (!griff.current || offen.current) return;
    const weg = e.clientY - griff.current.y;
    griff.current.weit = Math.max(griff.current.weit, Math.abs(weg));
    setze(Math.max(0, Math.min(1, weg / ZUGWEG)));
  };
  // Weit genug gezogen: auf. Nur ein bisschen: die Schleife springt zurück. Antippen geht über onClick.
  const los = () => {
    if (!griff.current || offen.current) return;
    const { weit } = griff.current;
    griff.current = null;
    if (stand.current > 0.45) oeffne();
    else if (weit > 8) gleite(0);
  };
  const tipp = useRef(true);

  return (
    <div className={`paket${auf ? ' auf' : ''}`}>
      <div className="papier links" />
      <div className="papier rechts" />
      <div className="band quer" />
      <div className="band hoch" />
      <p className="anhaenger display">Für dich</p>
      <button
        type="button" className="schleife" aria-label="Schleife aufziehen und Geschenk öffnen"
        onPointerDown={(e) => { tipp.current = true; runter(e); }}
        onPointerMove={(e) => { ziehe(e); if (griff.current && griff.current.weit > 8) tipp.current = false; }}
        onPointerUp={los} onPointerCancel={() => { griff.current = null; if (!offen.current) gleite(0); }}
        onClick={() => { if (tipp.current) oeffne(); tipp.current = true; }}
      >
        <svg viewBox="0 0 300 380" aria-hidden="true"><Schleife zug={zug} y={130} /></svg>
      </button>
      <p className="hinweis" style={{ opacity: auf ? 0 : 1 - zug }}>Zieh an der Schleife</p>
      {auf && <Konfetti anzahl={40} />}
    </div>
  );
}

/** Schleife mit zwei Schlaufen und zwei Enden. Je weiter gezogen (0 bis 1), desto kleiner die Schlaufen. */
function Schleife({ zug, y, klein }: { zug: number; y: number; klein?: boolean }) {
  const g = (klein ? 0.5 : 1);
  const schlaufe = Math.max(0.001, 1 - zug);
  const band = { fill: 'var(--peach)', stroke: 'var(--peach-line)' };
  return (
    <g transform={`translate(150 ${y}) scale(${g})`} strokeWidth="3" strokeLinejoin="round">
      {!klein && [-1, 1].map((s) => {
        // Beim Ziehen wird das rechte Ende länger, das linke kürzer
        const l = s === 1 ? 130 + zug * 95 : 130 - zug * 70, x = 46 - zug * 22;
        return <path key={s} style={band} d={`M${-10 * s} 4 Q${x * s * 0.3} ${l * 0.5} ${(x - 14) * s} ${l} L${(x + 2) * s} ${l - 14} L${(x + 18) * s} ${l - 4} Q${x * s * 0.9} ${l * 0.45} ${12 * s} 0 Z`} />;
      })}
      {[-1, 1].map((s) => (
        <g key={s} transform={`scale(${s * schlaufe} ${0.35 + 0.65 * schlaufe}) rotate(${zug * 25})`}>
          <path style={band} d="M0 0 C30 -75 120 -95 128 -40 C134 10 60 32 0 0 Z" />
          <path style={{ fill: 'var(--peach-line)' }} d="M26 -10 C48 -50 100 -62 106 -35 C108 -8 62 4 26 -10 Z" />
        </g>
      ))}
      <rect x="-19" y="-20" width="38" height="38" rx="12" style={band} transform={`scale(${1 - zug * 0.6})`} />
    </g>
  );
}
