import { describe, expect, it } from 'vitest';
import type { PainLog, Session, Settings, WeekStatus } from '../types';
import { addDays, weekStart } from './dates';
import { computeStreak, entryScore, evaluateWeeks, formatScore, jokerAvailable, longestPainLogRun, pauseReason, schnellstart } from './rules';

const settings: Settings = {
  id: 'main',
  wochenziel: 3,
  schwelleUebungPausieren: 5,
  anzahlSchlimmerBisPause: 2,
  schwelleRuhetag: 6,
  backupErinnerungTage: 28,
  jokerProMonat: 1,
  startDatum: '2026-01-05',
  physioSchritteZeigen: false
};

let n = 0;
function session(day: string, unitId = 'unit_a', eintraege: Session['eintraege'] = []): Session {
  n += 1;
  return { id: `s${n}`, datum: new Date(`${day}T18:00:00`).toISOString(), unitId, eintraege, dauer: 1200 };
}
const pain = (datum: string, stufe: number, ruhetag = false): PainLog => ({
  datum, stufe, orte: [], ausstrahlung: false, taubheitKribbeln: false, notiz: '', ruhetag
});

describe('dates', () => {
  it('Woche beginnt am Montag', () => {
    expect(weekStart('2026-12-19')).toBe('2026-12-14'); // Samstag
    expect(weekStart('2026-12-20')).toBe('2026-12-14'); // Sonntag
    expect(weekStart('2026-12-21')).toBe('2026-12-21'); // Montag
  });
});

describe('evaluateWeeks', () => {
  const mon = '2026-01-05';
  it('erreicht, schmerzwoche, joker, verpasst', () => {
    const sessions = [
      session(mon), session(addDays(mon, 2)), session(addDays(mon, 4)), // Woche 1: erreicht
      session(addDays(mon, 7)), // Woche 2: Schmerz
      session(addDays(mon, 14)), // Woche 3: Joker (Januar)
      session(addDays(mon, 21)) // Woche 4 (26.1.–1.2.): endet im Februar → Februar-Joker
    ];
    const painLogs = [pain(addDays(mon, 9), 7)];
    const res = evaluateWeeks({ sessions, painLogs, settings, existing: [], today: addDays(mon, 35) });
    // Woche 5 (2.–8.2.): Februar-Joker schon verbraucht → verpasst
    expect(res.map((w) => w.status)).toEqual(['erreicht', 'schmerzwoche', 'joker', 'joker', 'verpasst']);
  });

  it('angenommener Ruhetag zählt als Schmerzwoche', () => {
    const res = evaluateWeeks({ sessions: [session(mon)], painLogs: [pain(addDays(mon, 1), 2, true)], settings, existing: [], today: addDays(mon, 7) });
    expect(res[0].status).toBe('schmerzwoche');
  });

  it('bestehende Wochen werden nicht neu bewertet, laufende Woche nicht', () => {
    const existing: WeekStatus[] = [{ wocheStart: mon, status: 'verpasst', anzahlSessions: 0 }];
    const res = evaluateWeeks({ sessions: [session(mon)], painLogs: [], settings, existing, today: addDays(mon, 8) });
    expect(res).toEqual([]);
  });
});

describe('computeStreak', () => {
  const w = (status: WeekStatus['status'], i: number): WeekStatus => ({ wocheStart: addDays('2026-01-05', i * 7), status, anzahlSessions: 0 });
  it('Schmerz- und Jokerwochen halten die Serie', () => {
    const s = computeStreak([w('erreicht', 0), w('schmerzwoche', 1), w('erreicht', 2), w('joker', 3), w('erreicht', 4)], false);
    expect(s).toEqual({ aktuell: 3, beste: 3, gebrochen: false });
  });
  it('verpasst startet neu, beste bleibt', () => {
    const s = computeStreak([w('erreicht', 0), w('erreicht', 1), w('verpasst', 2)], false);
    expect(s).toEqual({ aktuell: 0, beste: 2, gebrochen: true });
  });
  it('laufende Woche zählt, wenn erreicht', () => {
    expect(computeStreak([w('erreicht', 0)], true).aktuell).toBe(2);
  });
});

describe('jokerAvailable', () => {
  it('ein Joker pro Monat, nicht ansparbar', () => {
    expect(jokerAvailable([], settings, '2026-03-10')).toBe(1);
    const used: WeekStatus[] = [{ wocheStart: '2026-03-02', status: 'joker', anzahlSessions: 0 }];
    expect(jokerAvailable(used, settings, '2026-03-10')).toBe(0);
  });
});

describe('schnellstart', () => {
  const u = (id: string, reihenfolge: number, inRotation = true) => ({ id, name: id, vordefiniert: true, items: [], reihenfolge, inRotation });
  const ids = (units: ReturnType<typeof u>[], done: string[]) => schnellstart(units, done.map((id) => session('2026-01-05', id))).map((x) => x.id);
  it('Favoriten bleiben in ihrer Reihenfolge, egal was zuletzt dran war', () => {
    expect(ids([u('b', 2), u('a', 1)], ['a'])).toEqual(['a', 'b']);
  });
  it('füllt mit oft gemachten Trainings auf, nie gemachte ohne Stern fehlen', () => {
    expect(ids([u('a', 1), u('x', 2, false), u('y', 3, false), u('z', 4, false)], ['x', 'y', 'y'])).toEqual(['a', 'y', 'x']);
  });
  it('höchstens fünf: bei mehr Favoriten zählen die häufigsten', () => {
    expect(ids([1, 2, 3, 4, 5, 6].map((n) => u(`f${n}`, n)), ['f6', 'f6', 'f5'])).toEqual(['f1', 'f2', 'f3', 'f5', 'f6']);
  });
});

describe('pauseReason', () => {
  const e = (v: 'besser' | 'gleich' | 'schlimmer', wert?: number) => [{ exerciseId: 'x', saetze: [], schmerzVeraenderung: v, schmerzWert: wert }];
  it('hoher Schmerzwert pausiert sofort', () => {
    expect(pauseReason('x', [session('2026-01-05', 'a', e('gleich', 5))], settings)).toMatch(/Schmerzwert 5/);
  });
  it('2× schlimmer in Folge pausiert', () => {
    const s = [session('2026-01-05', 'a', e('schlimmer')), session('2026-01-07', 'a', e('schlimmer'))];
    expect(pauseReason('x', s, settings)).toMatch(/2×/);
  });
  it('unterbrochene Folge pausiert nicht', () => {
    const s = [session('2026-01-05', 'a', e('schlimmer')), session('2026-01-06', 'a', e('besser')), session('2026-01-07', 'a', e('schlimmer'))];
    expect(pauseReason('x', s, settings)).toBeNull();
  });
});

describe('longestPainLogRun', () => {
  it('zählt aufeinanderfolgende Tage', () => {
    const logs = ['2026-01-01', '2026-01-02', '2026-01-03', '2026-01-05'].map((d) => pain(d, 1));
    expect(longestPainLogRun(logs)).toBe(3);
  });
});

describe('Bestwerte mit halben Kilos', () => {
  it('Gewicht und Wiederholungen bleiben lesbar', () => {
    const e = (gewicht: number, rest: object) => ({ exerciseId: 'x', schmerzVeraenderung: 'gleich' as const, saetze: [{ gewicht, ...rest }] });
    expect(formatScore(entryScore(e(27.5, { wdh: 3 }), 'gewicht_wdh'), 'gewicht_wdh')).toBe('27,5 kg × 3');
    expect(formatScore(entryScore(e(-2.5, { sekunden: 10 }), 'gewicht_zeit'), 'gewicht_zeit')).toBe('−2,5 kg × 10 s');
    expect(entryScore(e(27.5, { wdh: 1 }), 'gewicht_wdh')).toBeGreaterThan(entryScore(e(27, { wdh: 12 }), 'gewicht_wdh'));
  });
});
