import { describe, expect, it } from 'vitest';
import { BACKUP } from '../variants/backup';
import { DOPPELT, ohneAlteIds, trainingOhneDoppelte } from './doppelt';

describe('Doppelte Übungen', () => {
  const ids = new Set(BACKUP.exercises.map((e) => e.id));
  it('alte Fassung ist weg, die andere gibt es', () => {
    for (const [alt, neu] of Object.entries(DOPPELT)) {
      expect(ids.has(alt), alt).toBe(false);
      expect(ids.has(neu), neu).toBe(true);
    }
  });
  it('keine zwei Übungen mit gleichem Namen', () => {
    const namen = BACKUP.exercises.map((e) => e.name.toLowerCase());
    expect(namen.filter((n, i) => namen.indexOf(n) !== i)).toEqual([]);
  });
  it('Verlauf behält alle Sätze', () => {
    const vorher = [{ exerciseId: 'dips_barren', saetze: [{ wdh: 8, gewicht: 5 }] }, { exerciseId: 'dead_bug', saetze: [{ wdh: 8 }] }];
    expect(ohneAlteIds(vorher)).toEqual([{ ...vorher[0], exerciseId: 'dips' }, vorher[1]]);
    expect(ohneAlteIds([vorher[1]])[0]).toBe(vorher[1]);
  });
  it('im Training steht jede zusammengelegte Übung nur einmal, andere Wiederholungen bleiben', () => {
    const t = (...l: string[]) => l.map((exerciseId) => ({ exerciseId, saetze: 3 }));
    expect(trainingOhneDoppelte(t('frosch_dehnung', 'plank', 'frog', 'plank'))).toEqual(t('frosch_dehnung', 'plank', 'plank'));
  });
});
