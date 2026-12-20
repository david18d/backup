import { describe, expect, it } from 'vitest';
import { BACKUP, GRUPPEN } from './backup';
import { SEED_EXERCISES } from '../seed';

describe('BackUp-Katalog', () => {
  const ids = BACKUP.exercises.map((e) => e.id);
  it('Übungs-IDs eindeutig, Kategorien gültig', () => {
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBeGreaterThan(SEED_EXERCISES.length + 150);
    for (const e of BACKUP.exercises) expect(['gesundheit', 'bouldern', 'beide'], e.id).toContain(e.kategorie);
  });
  it('Trainings verweisen auf vorhandene Übungen und Gruppen', () => {
    const gruppen = new Set(GRUPPEN.map((g) => g.id));
    const unitIds = BACKUP.units.map((u) => u.id);
    expect(new Set(unitIds).size).toBe(unitIds.length);
    for (const u of BACKUP.units) {
      expect(gruppen.has(u.gruppe ?? ''), u.id).toBe(true);
      for (const it of u.items) expect(ids, `${u.id}: ${it.exerciseId}`).toContain(it.exerciseId);
    }
  });
  it('Rücken-Plan bleibt Rotation, BackUp-Fassung bleibt erhalten', () => {
    const plan = BACKUP.units.filter((u) => u.gruppe === 'ruecken');
    expect(plan.map((u) => u.id)).toEqual(['unit_a', 'unit_b', 'unit_c', 'unit_d', 'unit_e']);
    expect(plan.every((u) => u.inRotation)).toBe(true);
    expect(BACKUP.units.filter((u) => u.gruppe !== 'ruecken').every((u) => !u.inRotation)).toBe(true);
    const repeaters = BACKUP.exercises.find((e) => e.id === 'repeaters')!;
    expect(repeaters.parameter?.map((p) => p.id)).toContain('entlastung');
    expect(BACKUP.exercises.find((e) => e.id === 'finger_curls')!.parameter?.map((p) => p.id)).toContain('hantel');
  });
});
