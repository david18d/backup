import type { Variant } from '../variant';
import { BACKUP_ACHIEVEMENTS } from '../logic/achievements';
import { GRUNDREGELN, REGEL_ABSTEIGEN, SEED_EXERCISES, SEED_UNITS, type SeedExercise } from '../seed';
import { LOCKED_EXERCISES } from '../katalog/exercises';
import { GRUPPEN as KLETTER_GRUPPEN, LOCKED_UNITS } from '../katalog/units';

/** Gruppen im Trainings-Katalog: zuerst der Rücken-Plan, dann die Kletter-Trainings */
export const GRUPPEN: { id: string; name: string }[] = [{ id: 'ruecken', name: 'Rücken-Plan' }, ...KLETTER_GRUPPEN];

/** Kletter-Kategorien (finger, zug, …) auf Gesundheit/Bouldern abbilden */
function kategorieVon(k: string): string {
  const t = k.split('+');
  const klettern = t.some((x) => ['finger', 'zug', 'wand'].includes(x));
  const gesund = t.some((x) => ['core', 'anta', 'mobility'].includes(x));
  return klettern && gesund ? 'beide' : klettern ? 'bouldern' : 'gesundheit';
}

// Übungen, die es in BackUp schon gibt, behalten ihre BackUp-Fassung (nur die Hantel-Auswahl kommt dazu)
const KLETTER = new Map(LOCKED_EXERCISES.map((e) => [e.id, e]));
const EXERCISES: SeedExercise[] = [
  ...SEED_EXERCISES.map((e) => {
    const hantel = KLETTER.get(e.id)?.parameter?.find((p) => p.id === 'hantel');
    return hantel && !e.parameter?.some((p) => p.id === 'hantel') ? { ...e, parameter: [...(e.parameter ?? []), hantel] } : e;
  }),
  ...LOCKED_EXERCISES.filter((e) => !SEED_EXERCISES.some((b) => b.id === e.id)).map((e) => ({ ...e, kategorie: kategorieVon(e.kategorie) }))
];

// In BackUp heißt die Kategorie nur „Bouldern“, deshalb stehen die Finger-Übungen hier einzeln
const FINGER = [
  'haengen_griffbrett', 'hangboard_frei', 'loading_pin_erhoeht', 'loading_pin_boden', 'max_hangs', 'density_hangs', 'sloper_hang',
  'pinch_block', 'plate_pinch', 'einarmig_haengen', 'pinch_haengen', 'einarmig_block',
  ...LOCKED_EXERCISES.filter((e) => e.kategorie.split('+').includes('finger')).map((e) => e.id)
];

const UNITS = [
  ...SEED_UNITS.map((u) => ({ ...u, gruppe: 'ruecken' })),
  ...LOCKED_UNITS.map((u) => ({ ...u, reihenfolge: u.reihenfolge + 100 }))
];

export const BACKUP: Variant = {
  id: 'backup',
  name: 'BackUp',
  dbName: 'backup-training',
  speicher: 'backup',
  punkteArten: [
    { id: 'gesundheit', name: 'Gesundheit', farbe: 'var(--p-gesundheit)', hell: 'var(--p-gesundheit-hell)', icon: 'leaf' },
    { id: 'bouldern', name: 'Bouldern', farbe: 'var(--p-bouldern)', hell: 'var(--p-bouldern-hell)', icon: 'mountain' }
  ],
  anteil: (k) => {
    if (k === 'bouldern') return { gesundheit: 0, bouldern: 1 };
    if (k === 'beide') return { gesundheit: 0.5, bouldern: 0.5 };
    return { gesundheit: 1, bouldern: 0 };
  },
  kategorieName: (k) => ({ gesundheit: 'Gesundheit', bouldern: 'Bouldern', beide: 'Gesundheit + Bouldern' })[k] ?? k,
  kategorieWahl: {
    art: 'optionen',
    optionen: [
      { wert: 'gesundheit', name: 'Gesundheit' },
      { wert: 'bouldern', name: 'Bouldern' },
      { wert: 'beide', name: 'Beides (je ½)' }
    ],
    hinweis: '1 Punkt pro Satz. Bei „Beides“ je ein halber Punkt für Gesundheit und Bouldern.'
  },
  kategorieFilter: [
    { wert: 'gesundheit', name: 'Gesundheit', passt: (k) => k === 'gesundheit' },
    { wert: 'bouldern', name: 'Bouldern', passt: (k) => k === 'bouldern' },
    { wert: 'beide', name: 'Beides', passt: (k) => k === 'beide' }
  ],
  standardKategorie: 'gesundheit',
  fingerUebungen: FINGER,
  exercises: EXERCISES,
  units: UNITS,
  achievements: BACKUP_ACHIEVEMENTS,
  grundregeln: GRUNDREGELN,
  regelAbsteigen: REGEL_ABSTEIGEN,
  schmerz: true,
  routen: { param: 'schmerz', einzahl: 'Route', mehrzahl: 'Routen', knopf: 'Route geschafft' },
  tests: [],
  geraet: 'iPhone'
};
