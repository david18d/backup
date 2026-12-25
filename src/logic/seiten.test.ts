import { describe, expect, it } from 'vitest';
import type { SatzWert, SessionEintrag } from '../types';
import { V } from '../variant';
import { katalog, paramScore } from './params';
import { entryScore } from './rules';
import { berechnePunkte } from './points';
import { getrennt, kannSeiten, mitSeitenWert, satzAendern, zumSpeichern } from './seiten';

const params = [katalog('gewicht'), katalog('wdh')];
const satz: SatzWert & { done: boolean } = { gewicht: 10, wdh: 8, done: false };

describe('Links und rechts getrennt', () => {
  it('rechts beginnt mit den Werten von links', () => {
    expect(getrennt(satz)).toEqual({ ...satz, rechts: { gewicht: 10, wdh: 8 } });
    const s = mitSeitenWert(getrennt(satz), 'rechts', 'gewicht', 7.5);
    expect([s.gewicht, s.rechts?.gewicht]).toEqual([10, 7.5]);
    expect(getrennt(s)).toBe(s);
  });
  it('übernimmt Änderungen je Seite nur in offene Sätze', () => {
    const sets = [getrennt(satz), { ...getrennt(satz), done: true }, getrennt(satz)];
    const neu = satzAendern(sets, 0, mitSeitenWert(sets[0], 'rechts', 'gewicht', 6), params);
    expect(neu.map((s) => [s.gewicht, s.rechts?.gewicht])).toEqual([[10, 6], [10, 10], [10, 6]]);
  });
  it('ohne Trennung bleibt alles wie gehabt', () => {
    expect(satzAendern([satz, satz], 0, { ...satz, wdh: 9 }, params).map((s) => s.wdh)).toEqual([9, 9]);
    expect(zumSpeichern({ ...satz })).toEqual({ gewicht: 10, wdh: 8 });
  });
  it('speichert beide Seiten', () => {
    expect(zumSpeichern(getrennt(satz))).toEqual({ gewicht: 10, wdh: 8, rechts: { gewicht: 10, wdh: 8 } });
  });
  it('Bestwert ist die stärkere Seite, die Kurve kennt beide, Punkte zählen den Satz einmal', () => {
    const e: SessionEintrag = { exerciseId: 'bulgarian_split_squat', schmerzVeraenderung: 'gleich', saetze: [{ gewicht: 10, wdh: 8, rechts: { gewicht: 12, wdh: 8 } }] };
    expect(entryScore(e, 'gewicht_wdh')).toBe(entryScore({ ...e, saetze: [{ gewicht: 12, wdh: 8 }] }, 'gewicht_wdh'));
    expect([paramScore(e, params[0]), paramScore(e, params[0], 'links'), paramScore(e, params[0], 'rechts')]).toEqual([12, 10, 12]);
    const alle = V.exercises.map((x) => ({ ...x, vordefiniert: true, pausiert: false }));
    expect(berechnePunkte([e], alle)).toEqual(berechnePunkte([{ ...e, saetze: [{ gewicht: 10, wdh: 8 }] }], alle));
  });
  it('gibt es nur, wo es passt', () => {
    const ex = (id: string, vordefiniert = true) => ({ id, messart: 'wdh' as const, vordefiniert });
    expect([kannSeiten(ex('side_plank')), kannSeiten(ex('klimmzug')), kannSeiten(ex('klimmzug'), { jeSeite: true }), kannSeiten(ex('eigene', false))]).toEqual([true, false, true, true]);
    expect(kannSeiten({ ...ex('eigene', false), messart: 'routen' })).toBe(false);
  });
});
