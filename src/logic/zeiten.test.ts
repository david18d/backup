import { describe, expect, it } from 'vitest';
import { dauerBis, dehnZeit, ohnePause, zeitenVon } from './zeiten';

const min = 60000;
const start = 1_000_000_000;

describe('Trainingszeit', () => {
  it('teilt in Runden, Zirkel und Dehnen', () => {
    const { dauer, zeiten } = zeitenVon({ startedAt: start, rundenBis: { 0: start + 5 * min, 1: start + 9 * min }, uebungenBis: start + 9 * min }, start + 12 * min);
    expect(dauer).toBe(720);
    expect(zeiten).toEqual({ uebungen: 540, runden: [300, 240] });
    expect(dehnZeit(dauer, zeiten)).toBe(180);
  });
  it('ohne Dehnen zählt alles als Übungen', () => {
    const { dauer, zeiten } = zeitenVon({ startedAt: start }, start + min);
    expect([dauer, zeiten, dehnZeit(dauer, zeiten)]).toEqual([60, { uebungen: 60 }, 0]);
    expect(dehnZeit(70, { uebungen: 60 })).toBe(0);
  });
  it('zeigt keine Rundenzeiten bei nur einer Runde oder nach Springen', () => {
    expect(zeitenVon({ startedAt: start, rundenBis: { 0: start + min } }, start + min).zeiten.runden).toBeUndefined();
    expect(zeitenVon({ startedAt: start, rundenBis: { 0: start + 3 * min, 1: start + 2 * min } }, start + 4 * min).zeiten.runden).toBeUndefined();
  });
  it('zieht Unterbrechungen ab', () => {
    const d = ohnePause({ startedAt: start, pausiertSeit: start + 10 * min, zuletzt: start + 9 * min, rundenBis: { 0: start + 5 * min } }, start + 70 * min);
    expect(dauerBis(d, start + 71 * min)).toBe(11 * 60);
    expect(d.rundenBis).toEqual({ 0: start + 65 * min });
    expect('pausiertSeit' in d).toBe(false);
  });
  it('zählt nach kurzem Schließen weiter, ein vergessenes Training aber nicht', () => {
    expect(ohnePause({ startedAt: start, zuletzt: start + min }, start + 40 * min).startedAt).toBe(start);
    expect(dauerBis(ohnePause({ startedAt: start, zuletzt: start + min }, start + 600 * min), start + 600 * min)).toBe(60);
  });
  it('rechnet beim Weitertrainieren den alten Teil dazu', () => {
    const { dauer, zeiten } = zeitenVon({ startedAt: start, dauerVorher: 600, uebungenVorher: 500 }, start + min);
    expect([dauer, zeiten.uebungen]).toEqual([660, 560]);
  });
});
