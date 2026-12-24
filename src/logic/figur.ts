// Strichfigur für Übungs-Animationen: Gespeichert sind nur wenige Zahlen je Haltung, die Bewegung dazwischen wird berechnet.

/**
 * Winkel in Grad, 0 = nach rechts, 90 = nach oben, −90 = nach unten.
 * Reihenfolge: Rumpf (Hüfte → Schulter), Kopf, dann je Oberarm, Unterarm, Oberschenkel, Unterschenkel
 * für die vordere (von hinten gesehen: rechte) und danach für die andere Körperseite.
 */
export type Haltung = [rumpf: number, kopf: number, oa1: number, ua1: number, os1: number, us1: number, oa2: number, ua2: number, os2: number, us2: number];

export type Gelenk = 'huefte' | 'schulter' | 'kopf' | 'schulter1' | 'ellbogen1' | 'hand1' | 'finger1' | 'huefte1' | 'knie1' | 'fuss1' | 'zehe1'
  | 'schulter2' | 'ellbogen2' | 'hand2' | 'finger2' | 'huefte2' | 'knie2' | 'fuss2' | 'zehe2';
/** x von links, Höhe über dem Boden */
export type Ort = [x: number, hoehe: number];
/** Ein Wert für alle Haltungen oder einer je Haltung */
type JeHaltung<T> = T[];

export interface Last { an: Gelenk; unter?: JeHaltung<number>; r?: number }
export type Ball = [x: number, hoehe: number, r: number];
export type Art = 'koerper' | 'glied' | 'hinten' | 'band' | 'geraet';
export interface Zeichnung {
  striche: { art: Art; orte: JeHaltung<Ort[]> }[];
  kreise?: { art: Art; r: number; orte: JeHaltung<Ort> }[];
}

export interface Animation {
  haltungen: Haltung[];
  /** Dieser Punkt liegt an einem festen Ort, alles andere hängt daran */
  anker: { punkt: Gelenk; orte: JeHaltung<Ort> };
  /** Von vorn oder hinten gesehen: breite Schultern statt Seitenansicht */
  breit?: boolean;
  /** Hände und Füße, die an einem Ort sind; Ellbogen und Knie ergeben sich (knick = Seite, zu der sie zeigen, 0 = gestreckt) */
  fest?: Partial<Record<'hand1' | 'hand2' | 'fuss1' | 'fuss2', { orte: JeHaltung<Ort>; knick: 1 | -1 | 0 }>>;
  /** Punkte direkt gesetzt, für Bewegungen auf den Betrachter zu */
  punkte?: Partial<Record<Gelenk, JeHaltung<Ort>>>;
  /** Schultern hochgezogen (Einheiten) */
  schulterhub?: JeHaltung<number>;
  /** Winkel von Hand und Fuß, wenn sie sich bewegen */
  hand?: JeHaltung<number>;
  fuss?: JeHaltung<number>;
  /** Sekunden für Bewegen und Halten */
  tempo?: [bewegen: number, halten: number];
  /** Ausschnitt: oberer Rand (negativ für hohe Übungen), linker Rand und Breite */
  oben?: number;
  ausschnitt?: [x: number, breite: number];
  /** Bank, Board, Wand: x, Höhe über dem Boden, Breite, Höhe */
  kaesten?: [number, number, number, number][];
  /** Stange */
  linien?: [Ort, Ort][];
  griffe?: Ort[];
  /** Bänder und Seile */
  seile?: [Gelenk | Ort, Gelenk | Ort][];
  /** Gewicht an einem Gelenk, `unter` = hängt so weit darunter, r = Radius (Langhantelscheibe) */
  gewicht?: Last | Last[];
  /** Rücken rund (positiv) oder im Hohlkreuz */
  rundung?: JeHaltung<number>;
  /** Winkel immer auf dem kurzen Weg, für volle Kreise */
  kreis?: boolean;
  /** Ball, Rolle, Rad */
  ball?: Ball | Ball[];
  /** Kein Boden, weil man von oben schaut */
  vonOben?: boolean;
  /** Kurzer Satz unter dem Bild, z. B. aus welcher Richtung man schaut */
  hinweis?: string;
  /** Freie Zeichnung statt der Figur, z. B. eine Hand */
  zeichnung?: Zeichnung;
}

export interface Punkt { x: number; y: number }
export type Figur = Record<Gelenk, Punkt>;

/** Bild 200 breit, y nach unten; der Boden liegt bei 108, Gelenke am Boden etwas darüber. */
export const BODEN = 108;
export const OBEN = 24;
const AUFLAGE = 103;
const LAENGE = { rumpf: 44, kopf: 17, arm: 22, bein: 34, hand: 8, fuss: 10 };
const BREITE = { schulter: 11, huefte: 6 };

export const ort = ([x, hoehe]: Ort): Punkt => ({ x, y: AUFLAGE - hoehe });
const weiter = (p: Punkt, grad: number, l: number): Punkt => ({ x: p.x + l * Math.cos((grad * Math.PI) / 180), y: p.y - l * Math.sin((grad * Math.PI) / 180) });

/** Zwei gleich lange Glieder von `von` nach `nach`; zu weit entfernte Ziele werden gestreckt angepeilt. */
function beuge(von: Punkt, nach: Punkt, l: number, knick: number): [Punkt, Punkt] {
  if (!knick) return [{ x: (von.x + nach.x) / 2, y: (von.y + nach.y) / 2 }, nach];
  const weg = Math.min(Math.hypot(nach.x - von.x, nach.y - von.y), 2 * l);
  const grad = (Math.atan2(von.y - nach.y, nach.x - von.x) * 180) / Math.PI;
  return [weiter(von, grad + (knick * Math.acos(weg / (2 * l)) * 180) / Math.PI, l), weiter(von, grad, weg)];
}

/** Rechnet Werte je Haltung in den Wert zu einem Zeitpunkt um. */
function zeitpunkt(a: Animation, sekunden: number) {
  const [bewegen, halten] = tempo(a);
  const n = a.haltungen.length;
  const t = sekunden / (bewegen + halten);
  const i = Math.floor(t) % n;
  const p = Math.min(1, ((t % 1) * (bewegen + halten)) / bewegen);
  // Ohne Halten (Gehen) gleichmäßig, sonst weich anfahren und abbremsen
  const s = halten ? p * p * (3 - 2 * p) : p;
  const zahl = (w: JeHaltung<number>, kreis = false) => {
    const von = w[i % w.length], nach = w[((i + 1) % n) % w.length];
    const weg = kreis ? ((nach - von + 540) % 360) - 180 : nach - von;
    return von + weg * s;
  };
  const punkt = (w: JeHaltung<Ort>): Punkt => ort([zahl(w.map((o) => o[0])), zahl(w.map((o) => o[1]))]);
  return { zahl, punkt };
}

/** Zusatzwerte zu einem Zeitpunkt: runder Rücken, hängende Gewichte und freie Zeichnung. */
export function beiwerkBei(a: Animation, sekunden: number) {
  const { zahl, punkt } = zeitpunkt(a, sekunden);
  return {
    rundung: zahl(a.rundung ?? [0]),
    lasten: (a.gewicht ? [a.gewicht].flat() : []).map((g) => ({ an: g.an, r: g.r ?? 8, unter: zahl(g.unter ?? [0]) })),
    striche: (a.zeichnung?.striche ?? []).map((x) => ({ art: x.art, punkte: x.orte[0].map((_, k) => punkt(x.orte.map((o) => o[k]))) })),
    kreise: (a.zeichnung?.kreise ?? []).map((x) => ({ art: x.art, r: x.r, punkt: punkt(x.orte) }))
  };
}

/** Figur nach `sekunden`: weich zur nächsten Haltung, kurz halten, nach der letzten von vorn. */
export function figurBei(a: Animation, sekunden: number): Figur {
  const { zahl, punkt } = zeitpunkt(a, sekunden);
  const h = a.haltungen[0].map((_, k) => zahl(a.haltungen.map((x) => x[k]), a.kreis));

  // Erst mit der Hüfte bei 0 zeichnen und an den Anker schieben, danach feste Hände und Füße
  const baue = (huefte: Punkt, fest: boolean): Figur => {
    const schulter = weiter(huefte, h[0], LAENGE.rumpf);
    const seite = (nr: 1 | 2) => {
      const quer = h[0] + (nr === 1 ? -90 : 90), k = nr === 1 ? 2 : 6;
      const s0 = a.breit ? weiter(schulter, quer, BREITE.schulter) : schulter;
      const sch = a.schulterhub ? weiter(s0, h[0], zahl(a.schulterhub)) : s0;
      const hue = a.breit ? weiter(huefte, quer, BREITE.huefte) : huefte;
      const glied = (von: Punkt, w: number, l: number, f?: { orte: JeHaltung<Ort>; knick: number }) => {
        if (fest && f) return beuge(von, punkt(f.orte), l, f.knick);
        const mitte = weiter(von, h[w], l);
        return [mitte, weiter(mitte, h[w + 1], l)];
      };
      const [ellbogen, hand] = glied(sch, k, LAENGE.arm, a.fest?.[`hand${nr}`]);
      const [knie, fuss] = glied(hue, k + 2, LAENGE.bein, a.fest?.[`fuss${nr}`]);
      return { sch, hue, ellbogen, hand, knie, fuss, finger: a.hand ? weiter(hand, zahl(a.hand), LAENGE.hand) : hand, zehe: a.fuss ? weiter(fuss, zahl(a.fuss), LAENGE.fuss) : fuss };
    };
    const r = seite(1), l = seite(2);
    return {
      huefte, schulter, kopf: weiter(schulter, h[1], LAENGE.kopf),
      schulter1: r.sch, ellbogen1: r.ellbogen, hand1: r.hand, finger1: r.finger, huefte1: r.hue, knie1: r.knie, fuss1: r.fuss, zehe1: r.zehe,
      schulter2: l.sch, ellbogen2: l.ellbogen, hand2: l.hand, finger2: l.finger, huefte2: l.hue, knie2: l.knie, fuss2: l.fuss, zehe2: l.zehe
    };
  };
  const roh = baue({ x: 0, y: 0 }, false)[a.anker.punkt], ziel = punkt(a.anker.orte);
  const f = baue({ x: ziel.x - roh.x, y: ziel.y - roh.y }, true);
  for (const [k, w] of Object.entries(a.punkte ?? {}) as [Gelenk, JeHaltung<Ort>][]) {
    f[k] = punkt(w);
    // Ohne eigene Finger- oder Zehenbewegung enden Arm und Bein an Hand und Fuß
    if (k === 'hand1' || k === 'hand2') f[k === 'hand1' ? 'finger1' : 'finger2'] = f[k];
    if (k === 'fuss1' || k === 'fuss2') f[k === 'fuss1' ? 'zehe1' : 'zehe2'] = f[k];
  }
  return f;
}

const tempo = (a: Animation) => a.tempo ?? [1.2, 0.8];

/** Dauer einer ganzen Runde in Sekunden. */
export const rundeSekunden = (a: Animation) => a.haltungen.length * (tempo(a)[0] + tempo(a)[1]);
