import { useMemo, useRef, useState, type PointerEvent } from 'react';
import { Icon } from './Icon';
import type { Exercise, Kategorie, Punkte, Session } from '../types';
import { dayKey, formatShort } from '../logic/dates';
import { sessionDay } from '../logic/rules';
import { balkenIm, bewegeFenster, einheitVon, maxTage, MIN_TAGE, naechsteStufe, type Fenster } from '../logic/zeitfenster';
import { add, anteil, fmtPunkte, levelInfo, NULL_PUNKTE, PUNKTE_ARTEN, PUNKTE_FARBE, PUNKTE_HELL, PUNKTE_ICON, PUNKTE_NAME, sessionPunkte, summe, type PunkteArt } from '../logic/points';

/** Level-Karte einer Punkteart: Level, Balken bis zum nächsten Level, optional Wochenpunkte. */
export function LevelKarte({ art, gesamt, woche, onOpen }: { art: PunkteArt; gesamt: number; woche?: number; onOpen?: () => void }) {
  const info = levelInfo(gesamt);
  const Tag = onOpen ? 'button' : 'section';
  return (
    <Tag className="card stack" style={{ gap: 8, padding: '14px 14px', ...(onOpen ? { border: 0, textAlign: 'left', width: '100%', font: 'inherit', color: 'inherit', cursor: 'pointer' } : {}) }}
      {...(onOpen ? { onClick: onOpen, 'aria-label': `${PUNKTE_NAME[art]} Level ${info.level} öffnen` } : {})}>
      <div className="row" style={{ gap: 8 }}>
        <span className="punkte-icon" style={{ background: PUNKTE_HELL[art], color: PUNKTE_FARBE[art] }}>
          <Icon name={PUNKTE_ICON[art]} size={20} stroke={2.4} />
        </span>
        <div className="stack" style={{ gap: 0, minWidth: 0 }}>
          <span style={{ fontWeight: 700, fontSize: 15 }}>{PUNKTE_NAME[art]}</span>
          <span className="small muted">Level {info.level}</span>
        </div>
      </div>
      {woche !== undefined ? (
        <p className="display" style={{ fontWeight: 800, fontSize: 30, lineHeight: 1, color: PUNKTE_FARBE[art] }}>
          {fmtPunkte(woche)}<span className="small muted" style={{ fontWeight: 600, marginLeft: 6, fontFamily: 'inherit' }}>diese Woche</span>
        </p>
      ) : (
        <p className="display" style={{ fontWeight: 800, fontSize: 30, lineHeight: 1, color: PUNKTE_FARBE[art] }}>
          {fmtPunkte(gesamt)}<span className="small muted" style={{ fontWeight: 600, marginLeft: 6, fontFamily: 'inherit' }}>Punkte</span>
        </p>
      )}
      <span className="bar" role="img" aria-label={`Level ${info.level}, noch ${fmtPunkte(info.bisNaechstes)} Punkte bis Level ${info.level + 1}`}>
        <span style={{ width: `${(info.imLevel / info.spanne) * 100}%`, background: PUNKTE_FARBE[art] }} />
      </span>
      <span className="muted" style={{ fontSize: 12 }}>noch {fmtPunkte(info.bisNaechstes)} bis Level {info.level + 1}</span>
    </Tag>
  );
}

export function LevelKarten({ gesamt, woche, onOpen }: { gesamt: Punkte; woche?: Punkte; onOpen?: (art: PunkteArt) => void }) {
  return (
    <div className="grid2" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
      {PUNKTE_ARTEN.map((a) => <LevelKarte key={a} art={a} gesamt={gesamt[a] ?? 0} woche={woche ? woche[a] ?? 0 : undefined} onOpen={onOpen ? () => onOpen(a) : undefined} />)}
    </div>
  );
}

/** Kleine Chips „+4 Gesundheit“ */
export function PunkteChips({ punkte, plus = true }: { punkte: Punkte; plus?: boolean }) {
  return (
    <span className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
      {PUNKTE_ARTEN.filter((a) => (punkte[a] ?? 0) > 0).map((a) => (
        <span key={a} className="punkte-chip" style={{ background: PUNKTE_HELL[a], color: PUNKTE_FARBE[a], padding: '2px 8px', fontSize: 12 }}>
          <Icon name={PUNKTE_ICON[a]} size={13} stroke={2.4} />{plus ? '+' : ''}{fmtPunkte(punkte[a])}
        </span>
      ))}
    </span>
  );
}

/** Maße des Balkendiagramms (viewBox); der Zoom rechnet damit Fingerpositionen in Tage um. */
const W = 340, PAD_L = 28, PAD_R = 6;

/** Gestapelte Balken je Zeitraum. */
function PunkteBalken({ daten, titel = 'Punkte pro Woche' }: { daten: { label: string; punkte: Punkte }[]; titel?: string }) {
  const H = 170, padL = PAD_L, padB = 24, padT = 10;
  const max = Math.max(10, ...daten.map((d) => summe(d.punkte)));
  const nice = Math.ceil(max / 10) * 10;
  const bw = (W - padL - PAD_R) / daten.length;
  // Nur so viele Beschriftungen, wie nebeneinander passen; der neueste Balken ist immer dabei
  const schritt = Math.ceil(36 / bw);
  const y = (v: number) => padT + (H - padT - padB) * (1 - v / nice);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={titel}>
      {[0, 0.5, 1].map((f) => (
        <g key={f}>
          <line x1={padL} x2={W} y1={y(nice * f)} y2={y(nice * f)} style={{ stroke: 'var(--line)' }} strokeWidth={1} />
          <text x={padL - 6} y={y(nice * f) + 4} fontSize={10} textAnchor="end" style={{ fill: 'var(--soft)' }}>{Math.round(nice * f)}</text>
        </g>
      ))}
      {daten.map((d, i) => {
        const x = padL + i * bw + bw * 0.18;
        const w = bw * 0.64;
        let unten = 0;
        return (
          <g key={i}>
            {PUNKTE_ARTEN.map((a) => {
              const v = d.punkte[a] ?? 0;
              if (v <= 0) return null;
              const rect = <rect key={a} x={x} y={y(unten + v)} width={w} height={y(unten) - y(unten + v)} rx={2} fill={PUNKTE_FARBE[a]} />;
              unten += v;
              return rect;
            })}
            {(daten.length - 1 - i) % schritt === 0 && (
              <text x={Math.min(x + w / 2, W - 14)} y={H - 8} fontSize={9.5} textAnchor="middle" style={{ fill: 'var(--soft)' }}>{d.label}</text>
            )}
          </g>
        );
      })}
    </svg>
  );
}

const MEHRZAHL = { Tag: 'Tage', Woche: 'Wochen', Monat: 'Monate' } as const;

/**
 * Punkte pro Tag, Woche oder Monat, je nach Zoom: zwei Finger oder −/+ zoomen, seitlich wischen verschiebt.
 */
export function PunkteDiagramm({ sessions, exercises, art }: { sessions: Session[]; exercises: Exercise[]; art?: PunkteArt }) {
  const today = dayKey();
  const [fenster, setFenster] = useState<Fenster>({ tage: 84, versatz: 0 });
  const max = useMemo(() => maxTage(sessions, today), [sessions, today]);
  const proTraining = useMemo(() => sessions.map((s) => ({ tag: sessionDay(s), punkte: sessionPunkte(s, exercises) })), [sessions, exercises]);
  const flaeche = useRef<HTMLDivElement>(null);
  const finger = useRef(new Map<number, { x: number; y: number }>());
  const start = useRef<{ fenster: Fenster; mitte: number; abstand: number } | null>(null);

  const einheit = einheitVon(fenster.tage);
  const titel = `Punkte pro ${einheit}`;
  const balken = balkenIm(fenster, today);
  const daten = balken.map((b) => {
    const p = proTraining.filter((t) => t.tag >= b.von && t.tag <= b.bis).reduce((sum, t) => add(sum, t.punkte), NULL_PUNKTE);
    return { label: b.label, punkte: art ? { [art]: p[art] ?? 0 } : p };
  });
  const von = balken[0].von;
  const bis = balken[balken.length - 1].bis;
  const mitJahr = (d: string) => (von.slice(0, 4) === bis.slice(0, 4) ? formatShort(d) : `${formatShort(d)}${d.slice(2, 4)}`);

  /** Mitte der Finger als Anteil der Diagrammbreite (0 = links) und ihr Abstand. */
  const geste = () => {
    const r = flaeche.current!.getBoundingClientRect();
    const p = [...finger.current.values()];
    const px = p.reduce((s, f) => s + f.x, 0) / p.length;
    const mitte = (((px - r.left) / r.width) * W - PAD_L) / (W - PAD_L - PAD_R);
    return { mitte, abstand: p.length > 1 ? Math.max(20, Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y)) : 0 };
  };
  const neuStart = () => { start.current = finger.current.size ? { fenster, ...geste() } : null; };
  const runter = (e: PointerEvent<HTMLDivElement>) => {
    if (finger.current.size >= 2) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    finger.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    neuStart();
  };
  const bewegt = (e: PointerEvent<HTMLDivElement>) => {
    if (!finger.current.has(e.pointerId) || !start.current) return;
    finger.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    const s = start.current;
    const g = geste();
    setFenster(bewegeFenster(s.fenster, s.abstand && g.abstand ? s.abstand / g.abstand : 1, s.mitte, g.mitte, max));
  };
  const hoch = (e: PointerEvent<HTMLDivElement>) => {
    if (finger.current.delete(e.pointerId)) neuStart();
  };
  // Knöpfe halten den rechten Rand fest, damit die neuesten Trainings sichtbar bleiben
  const zoom = (laenger: boolean) => setFenster((f) => naechsteStufe(f, laenger, max));
  const knopf = (laenger: boolean, aus: boolean) => (
    <button className="icon-btn" aria-label={laenger ? 'Längeren Zeitraum zeigen' : 'Kürzeren Zeitraum zeigen'} disabled={aus}
      style={{ background: 'var(--track)', opacity: aus ? 0.4 : 1 }} onClick={() => zoom(laenger)}><Icon name={laenger ? 'minus' : 'plus'} size={20} /></button>
  );

  return (
    <>
      <div className="spread">
        <div className="stack" style={{ gap: 2 }}>
          <h2>{titel}</h2>
          <span className="small muted" aria-live="polite">{mitJahr(von)} – {mitJahr(bis)} · {balken.length} {MEHRZAHL[einheit]}</span>
        </div>
        <div className="row" style={{ gap: 6 }}>
          {knopf(true, fenster.tage >= max)}
          {knopf(false, fenster.tage <= MIN_TAGE)}
        </div>
      </div>
      <div ref={flaeche} style={{ touchAction: 'pan-y', userSelect: 'none', WebkitUserSelect: 'none', cursor: 'grab' }}
        onPointerDown={runter} onPointerMove={bewegt} onPointerUp={hoch} onPointerCancel={hoch}>
        <PunkteBalken daten={daten} titel={titel} />
      </div>
    </>
  );
}

export function PunkteLegende() {
  return (
    <div className="row small muted" style={{ gap: '6px 14px', flexWrap: 'wrap' }}>
      {PUNKTE_ARTEN.map((a) => (
        <span key={a} className="row" style={{ gap: 6 }}>
          <span style={{ width: 10, height: 10, borderRadius: 3, background: PUNKTE_FARBE[a] }} /> {PUNKTE_NAME[a]}
        </span>
      ))}
    </div>
  );
}

/** Kategorie einer Übung als farbige Chips. */
export function KategorieChips({ kategorie }: { kategorie: Kategorie }) {
  const a = anteil(kategorie);
  const arten: PunkteArt[] = PUNKTE_ARTEN.filter((x) => (a[x] ?? 0) > 0);
  return (
    <span className="row" style={{ gap: 6, flexWrap: 'wrap' }}>
      {arten.map((x) => (
        <span key={x} className="punkte-chip" style={{ background: PUNKTE_HELL[x], color: PUNKTE_FARBE[x], padding: '2px 8px', fontSize: 12 }}>
          <Icon name={PUNKTE_ICON[x]} size={13} stroke={2.4} />{a[x] < 1 ? '½ ' : ''}{PUNKTE_NAME[x]}
        </span>
      ))}
    </span>
  );
}
