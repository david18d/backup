import type { Gefuehl, ParamWert, SatzWert, SchmerzVeraenderung, SessionEintrag, Unit, UnitItem } from '../types';
import type { Zeitpunkte } from '../logic/zeiten';
import { V } from '../variant';
import { ohneAlteIds } from '../logic/doppelt';

export interface DraftSet {
  wdh?: number;
  sekunden?: number;
  gewicht?: number;
  werte?: Record<string, ParamWert>;
  rechts?: SatzWert['rechts'];
  done: boolean;
}

export interface DraftEntry {
  exerciseId: string;
  sets: DraftSet[];
  feedback?: SchmerzVeraenderung;
  schmerzWert?: number;
  gefuehl?: Gefuehl;
  skipped?: boolean;
  /** Aus dem Training genommen */
  entfernt?: boolean;
  /** Rechte Seiten nach dem Ausschalten der Trennung, falls es ein Versehen war */
  rechtsVorher?: SatzWert['rechts'][];
  /** Werte, die einmal pro Übung gelten */
  werte?: Record<string, ParamWert>;
}

export interface Draft extends Zeitpunkte {
  unitId: string;
  /** Übungen dieses Trainings; im Training veränderbar. Fehlt nur bei Ständen aus älteren Versionen. */
  items?: UnitItem[];
  /** Index in items */
  current: number;
  /** Zirkel: aktuelle Runde (Satz-Index), 0-basiert */
  round: number;
  mode: 'normal' | 'zirkel';
  /** weiter = alles erledigt, nächste Übung wählen oder beenden */
  phase: 'start' | 'sets' | 'feedback' | 'weiter' | 'abschluss' | 'summary';
  entries: Record<number, DraftEntry>;
  abschluss?: Record<string, boolean>;
  /** Weitertrainieren: ein schon gespeichertes Training wird ergänzt statt neu angelegt */
  sessionId?: string;
  datum?: string;
  /** Einträge des alten Trainings, die zu keiner Übung des Trainings mehr passen */
  extra?: SessionEintrag[];
}

const KEY = `${V.speicher}-training-draft`;

export function loadDraft(): Draft | null {
  try {
    const raw = localStorage.getItem(KEY);
    const d = raw ? (JSON.parse(raw) as Draft) : null;
    // Entwürfe aus älteren Versionen verwerfen
    if (d && (!d.mode || !Object.values(d.entries ?? {}).every((e) => e.exerciseId))) {
      localStorage.removeItem(KEY);
      return null;
    }
    if (d) {
      if (d.items) d.items = ohneAlteIds(d.items);
      if (d.extra) d.extra = ohneAlteIds(d.extra);
      for (const k of Object.keys(d.entries).map(Number)) d.entries[k] = ohneAlteIds([d.entries[k]])[0];
    }
    return d;
  } catch {
    return null;
  }
}

export function saveDraft(d: Draft): void {
  localStorage.setItem(KEY, JSON.stringify(d));
}

export function clearDraft(): void {
  localStorage.removeItem(KEY);
}

/** Begonnenes, noch nicht abgeschlossenes Training. */
export function offenerDraft(): Draft | null {
  const d = loadDraft();
  return d && d.phase !== 'start' && d.phase !== 'summary' && Object.keys(d.entries).length > 0 ? d : null;
}

/** Freies Training: leer beginnen, Übungen unterwegs dazunehmen. */
export const FREI = 'frei';
export const freiesTraining = (items: UnitItem[] = []): Unit => ({ id: FREI, name: 'Freies Training', vordefiniert: false, items, reihenfolge: 0, inRotation: false });
