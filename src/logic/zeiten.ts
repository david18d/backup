// Wie lange hat das Training gedauert: gesamt, Übungen (oder Zirkel mit Runden) und Dehnen danach.
import type { Zeiten } from '../types';

/** Zeitpunkte eines laufenden Trainings (Millisekunden) */
export interface Zeitpunkte {
  startedAt: number;
  /** Bewusst unterbrochen („Später weitermachen“) */
  pausiertSeit?: number;
  /** Letzte Eingabe */
  zuletzt?: number;
  /** Übungen fertig, danach wird gedehnt */
  uebungenBis?: number;
  /** Zirkel: Ende jeder Runde */
  rundenBis?: Record<number, number>;
  /** Sekunden aus dem schon gespeicherten Teil beim Weitertrainieren */
  dauerVorher?: number;
  uebungenVorher?: number;
}

/** So lange ohne Eingabe gilt ein wieder geöffnetes Training als unterbrochen. Großzügig, wegen langem Radfahren und Co. */
const VERGESSEN = 90 * 60000;

/** Beim Wiederöffnen: die Unterbrechung zählt nicht mit. */
export function ohnePause<T extends Zeitpunkte>(d: T, jetzt: number): T {
  const { pausiertSeit, ...rest } = d;
  const seit = pausiertSeit ?? (d.zuletzt && jetzt - d.zuletzt > VERGESSEN ? d.zuletzt : jetzt);
  const pause = Math.max(0, jetzt - seit);
  return {
    ...rest, startedAt: d.startedAt + pause,
    ...(d.uebungenBis ? { uebungenBis: d.uebungenBis + pause } : {}),
    ...(d.rundenBis ? { rundenBis: Object.fromEntries(Object.entries(d.rundenBis).map(([r, t]) => [r, t + pause])) } : {})
  } as T;
}

const sek = (ms: number) => Math.max(0, Math.round(ms / 1000));

export const dauerBis = (d: Zeitpunkte, jetzt: number): number => (d.dauerVorher ?? 0) + sek(jetzt - d.startedAt);

export function zeitenVon(d: Zeitpunkte, jetzt: number): { dauer: number; zeiten: Zeiten } {
  const dauer = dauerBis(d, jetzt);
  const uebungen = Math.min(dauer, (d.uebungenVorher ?? d.dauerVorher ?? 0) + sek((d.uebungenBis ?? jetzt) - d.startedAt));
  // Wer zwischen Runden hin und her springt, hat keine sinnvollen Rundenzeiten
  const enden: number[] = [];
  for (let r = 0; d.rundenBis?.[r] !== undefined; r++) enden.push(d.rundenBis[r]);
  const runden = enden.map((t, r) => sek(t - (enden[r - 1] ?? d.startedAt)));
  const sauber = enden.length > 1 && enden.every((t, r) => t > (enden[r - 1] ?? d.startedAt));
  return { dauer, zeiten: { uebungen, ...(sauber ? { runden } : {}) } };
}

/** Zeit fürs Dehnen; ein paar Sekunden bis zum Auslassen zählen nicht. */
export function dehnZeit(dauer: number, zeiten: Zeiten): number {
  const rest = dauer - zeiten.uebungen;
  return rest >= 15 ? rest : 0;
}
