// Strichfigur für Übungs-Animationen: Gespeichert sind nur Winkel je Haltung, die Bewegung dazwischen wird berechnet.

/**
 * Winkel in Grad, 0 = nach rechts, 90 = nach oben, −90 = nach unten.
 * Reihenfolge: Rumpf (Hüfte → Schulter), Kopf, dann je Oberarm, Unterarm, Oberschenkel, Unterschenkel
 * für die vordere und danach für die hintere Körperseite.
 */
export type Haltung = [rumpf: number, kopf: number, oa1: number, ua1: number, os1: number, us1: number, oa2: number, ua2: number, os2: number, us2: number];

export interface Animation {
  haltungen: Haltung[];
  /** Dieser Punkt bleibt an seinem Platz (x von links, Höhe über dem Boden) */
  anker: { punkt: 'huefte' | 'schulter' | 'fuss1'; x: number; hoehe: number };
  /** Bank als Rechteck: x, Breite, Höhe */
  bank?: [number, number, number];
  /** Oberer Bildrand, wenn nicht OBEN; negativ für Übungen im Stehen */
  oben?: number;
  /** Gewicht in der vorderen Hand */
  gewicht?: boolean;
}

export interface Punkt { x: number; y: number }
export type Figur = Record<'huefte' | 'schulter' | 'kopf' | 'ellbogen1' | 'hand1' | 'knie1' | 'fuss1' | 'ellbogen2' | 'hand2' | 'knie2' | 'fuss2', Punkt>;

/** Bild 200 × 120, y nach unten; der Boden liegt bei 108, Gelenke am Boden etwas darüber. */
export const BODEN = 108;
export const OBEN = 24;
const AUFLAGE = 103;
const LAENGE = { rumpf: 44, kopf: 17, arm: 22, bein: 34 };
const BEWEGEN = 1.2;
const HALTEN = 0.8;

const weiter = (p: Punkt, grad: number, l: number): Punkt => ({ x: p.x + l * Math.cos((grad * Math.PI) / 180), y: p.y - l * Math.sin((grad * Math.PI) / 180) });

export function zeichne(a: Animation, h: Haltung): Figur {
  const huefte = { x: 0, y: 0 };
  const schulter = weiter(huefte, h[0], LAENGE.rumpf);
  const glied = (von: Punkt, i: number, l: number) => { const mitte = weiter(von, h[i], l); return [mitte, weiter(mitte, h[i + 1], l)]; };
  const [ellbogen1, hand1] = glied(schulter, 2, LAENGE.arm);
  const [knie1, fuss1] = glied(huefte, 4, LAENGE.bein);
  const [ellbogen2, hand2] = glied(schulter, 6, LAENGE.arm);
  const [knie2, fuss2] = glied(huefte, 8, LAENGE.bein);
  const f: Figur = { huefte, schulter, kopf: weiter(schulter, h[1], LAENGE.kopf), ellbogen1, hand1, knie1, fuss1, ellbogen2, hand2, knie2, fuss2 };
  const fest = f[a.anker.punkt];
  const dx = a.anker.x - fest.x, dy = AUFLAGE - a.anker.hoehe - fest.y;
  return Object.fromEntries(Object.entries(f).map(([k, p]) => [k, { x: p.x + dx, y: p.y + dy }])) as Figur;
}

/** Haltung nach `sekunden`: weich zur nächsten Haltung, kurz halten, nach der letzten von vorn. */
export function haltungBei(a: Animation, sekunden: number): Haltung {
  const n = a.haltungen.length;
  const t = sekunden / (BEWEGEN + HALTEN);
  const i = Math.floor(t) % n;
  const p = Math.min(1, ((t % 1) * (BEWEGEN + HALTEN)) / BEWEGEN);
  const weich = p * p * (3 - 2 * p);
  const ziel = a.haltungen[(i + 1) % n];
  return a.haltungen[i].map((w, k) => w + (ziel[k] - w) * weich) as Haltung;
}

/** Dauer einer ganzen Runde in Sekunden. */
export const rundeSekunden = (a: Animation) => a.haltungen.length * (BEWEGEN + HALTEN);
