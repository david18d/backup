import { describe, expect, it } from 'vitest';
import { ANIMATIONEN } from '../animationen';
import { BACKUP } from '../variants/backup';
import { BODEN, OBEN, haltungBei, rundeSekunden, zeichne, type Figur } from './figur';

/** Diese Punkte müssen während der Übung liegen bleiben. */
const FEST: Record<string, (keyof Figur)[]> = {
  dead_bug: ['huefte', 'schulter'], bird_dog: ['huefte', 'schulter'], bird_dog_last: ['huefte', 'schulter'],
  side_plank: ['fuss1', 'ellbogen2'], glute_bridge_einbeinig: ['schulter', 'fuss1'], goblet_squat_bank: ['fuss1', 'fuss2']
};

describe('Animationen', () => {
  for (const [id, a] of Object.entries(ANIMATIONEN)) {
    it(`${id}: im Bild, nichts im Boden, Auflage rutscht nicht`, () => {
      expect(BACKUP.exercises.some((e) => e.id === id)).toBe(true);
      const start = zeichne(a, a.haltungen[0]);
      for (let t = 0; t < rundeSekunden(a); t += 0.1) {
        const f = zeichne(a, haltungBei(a, t));
        for (const p of Object.values(f)) {
          expect(p.y).toBeLessThanOrEqual(BODEN - 2);
          expect(p.y).toBeGreaterThan((a.oben ?? OBEN) + 8);
          expect(p.x).toBeGreaterThan(5);
          expect(p.x).toBeLessThan(195);
        }
        for (const k of FEST[id]) expect(Math.hypot(f[k].x - start[k].x, f[k].y - start[k].y), k).toBeLessThan(4);
      }
    });
  }
  it('läuft ohne Sprung wieder von vorn', () => {
    const a = ANIMATIONEN.dead_bug;
    expect(haltungBei(a, rundeSekunden(a))).toEqual(a.haltungen[0]);
    expect(haltungBei(a, rundeSekunden(a) - 0.01)).toEqual(a.haltungen[0]);
  });
});
