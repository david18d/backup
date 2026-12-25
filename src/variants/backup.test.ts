import { describe, expect, it } from 'vitest';
import { BACKUP, GRUPPEN } from './backup';
import { SEED_EXERCISES } from '../seed';
import { fingerWarnung, haeufigeUebungen, istFingerHart, neuesItem } from '../logic/plan';

describe('BackUp-Katalog', () => {
  const ids = BACKUP.exercises.map((e) => e.id);
  it('Übungs-IDs eindeutig, Kategorien gültig', () => {
    expect(new Set(ids).size).toBe(ids.length);
    expect(ids.length).toBeGreaterThan(SEED_EXERCISES.length + 100);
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
    expect(plan.map((u) => u.id)).toEqual(['unit_a', 'unit_b', 'unit_c', 'unit_d', 'unit_e', 'unit_basic_health_1']);
    expect(plan.filter((u) => u.inRotation).map((u) => u.id)).toEqual(['unit_a', 'unit_b', 'unit_c', 'unit_d', 'unit_e']);
    expect(BACKUP.units.filter((u) => u.gruppe !== 'ruecken').every((u) => !u.inRotation)).toBe(true);
    const repeaters = BACKUP.exercises.find((e) => e.id === 'repeaters')!;
    expect(repeaters.parameter?.map((p) => p.id)).toContain('entlastung');
    expect(BACKUP.exercises.find((e) => e.id === 'finger_curls')!.parameter?.map((p) => p.id)).toContain('hantel');
  });
});

describe('Frei zusammenstellen', () => {
  const exs = BACKUP.exercises.map((e) => ({ ...e, vordefiniert: true, pausiert: false }));
  const units = BACKUP.units.map((u) => ({ ...u, vordefiniert: true }));
  const ex = (id: string) => exs.find((e) => e.id === id)!;
  it('neue Übung übernimmt Vorgaben aus dem Katalog und die Satzzahl von zuletzt', () => {
    const last = { exerciseId: 'hangboard_frei', schmerzVeraenderung: 'gleich' as const, saetze: [{}, {}] };
    expect(neuesItem(ex('hangboard_frei'), units, last)).toMatchObject({ saetze: 2, zielSekunden: 10, satzPauseSekunden: 120 });
    expect(neuesItem(ex('toprope_route'), units).saetze).toBe(0);
  });
  it('häufige Übungen: oft und kürzlich zuerst, pausierte nie', () => {
    const jetzt = new Date('2026-03-23T12:00:00Z').getTime();
    const s = (tage: number, ...ids: string[]) => ({ id: `s${tage}`, datum: new Date(jetzt - tage * 86400000).toISOString(), unitId: 'x', dauer: 1, eintraege: ids.map((exerciseId) => ({ exerciseId, schmerzVeraenderung: 'gleich' as const, saetze: [{}] })) });
    const liste = haeufigeUebungen(exs.map((e) => (e.id === 'klimmzug' ? { ...e, pausiert: true } : e)), [s(1, 'dead_bug', 'klimmzug'), s(3, 'dead_bug', 'ring_rows'), s(90, 'suitcase_carry')], jetzt);
    expect(liste.map((e) => e.id)).toEqual(['dead_bug', 'ring_rows', 'suitcase_carry']);
  });
  it('harte Finger-Übungen zählen für die 48-h-Pause auch im freien Training', () => {
    for (const id of BACKUP.fingerUebungen) expect(ex(id), id).toBeTruthy();
    for (const u of units.filter((x) => x.fingerEinheit)) expect(u.items.some((i) => istFingerHart(ex(i.exerciseId))), u.name).toBe(true);
    expect(istFingerHart(ex('dead_bug'))).toBe(false);
    const frei = { id: 'a', datum: '2026-03-22T12:00:00Z', unitId: 'frei', dauer: 1, eintraege: [], finger: true };
    expect(fingerWarnung(units, [frei], new Date('2026-03-23T12:00:00Z')).text).toMatch(/48 h/);
  });
});
