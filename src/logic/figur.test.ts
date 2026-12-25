import { describe, expect, it } from 'vitest';
import { ANIMATIONEN } from '../animationen';
import { BACKUP } from '../variants/backup';
import { ABSCHLUSS } from '../seed';
import { BODEN, OBEN, figurBei, ort, rundeSekunden, type Gelenk } from './figur';

/** Diese Punkte müssen während der Übung liegen bleiben. */
const RUHT: Record<string, Gelenk[]> = {
  mcgill_curl_up: ['huefte', 'fuss1', 'fuss2'], dead_bug: ['huefte', 'schulter'], bird_dog: ['huefte', 'schulter'], bird_dog_last: ['huefte', 'schulter'],
  side_plank: ['fuss1', 'fuss2', 'ellbogen2'], glute_bridge_einbeinig: ['schulter', 'fuss1'], clamshell: ['huefte', 'fuss1', 'knie2'],
  ring_rows: ['fuss1', 'hand1'], klimmzug: ['hand1', 'hand2'], schulterblatt_klimmzug: ['hand1', 'hand2'], aussenrotation_band: ['ellbogen1', 'fuss1'], y_raises_band: ['fuss1'],
  hangboard_frei: ['hand1', 'hand2'], loading_pin_boden: ['fuss1', 'fuss2'], reverse_wrist_curl: ['hand1', 'fuss1'], ring_liegestuetz: ['fuss1', 'hand1'],
  goblet_squat_bank: ['fuss1', 'fuss2'], wadenheben_einbeinig: ['zehe1', 'hand1']
};

describe('Animationen', () => {
  for (const [id, a] of Object.entries(ANIMATIONEN)) {
    it(`${id}: im Bild, nichts im Boden, Auflage rutscht nicht`, () => {
      if (a.zeichnung) return;
      const start = figurBei(a, 0);
      for (let t = 0; t < rundeSekunden(a); t += 0.1) {
        const f = figurBei(a, t);
        for (const [k, p] of Object.entries(f)) {
          if (!a.vonOben) expect(p.y, k).toBeLessThanOrEqual(BODEN - 1.5);
          expect(p.y, k).toBeGreaterThan((a.oben ?? OBEN) + (k === 'kopf' ? 8 : 3));
          expect(p.x, k).toBeGreaterThan((a.ausschnitt?.[0] ?? 0) + 5);
          expect(p.x, k).toBeLessThan(a.ausschnitt ? a.ausschnitt[0] + a.ausschnitt[1] - 5 : 195);
        }
        for (const k of RUHT[id] ?? []) expect(Math.hypot(f[k].x - start[k].x, f[k].y - start[k].y), k).toBeLessThan(4);
      }
    });
    it(`${id}: Hände und Füße erreichen ihren Ort`, () => {
      const [bewegen, halten] = a.tempo ?? [1.2, 0.8];
      a.haltungen.forEach((_, i) => {
        const f = figurBei(a, i * (bewegen + halten));
        for (const [k, v] of Object.entries(a.fest ?? {})) {
          const z = ort(v.orte[i % v.orte.length]);
          expect(Math.hypot(f[k as Gelenk].x - z.x, f[k as Gelenk].y - z.y), `${k} in Haltung ${i}`).toBeLessThan(3);
        }
      });
    });
  }
  it('jede Übung und jede Abschluss-Dehnung ist animiert, jede Animation wird gebraucht', () => {
    const ids = [...BACKUP.exercises.map((e) => e.id), ...Object.values(ABSCHLUSS).flatMap((a) => a.schritte.map((s) => s.figur))];
    expect(ids.filter((id) => !ANIMATIONEN[id])).toEqual([]);
    expect(Object.keys(ANIMATIONEN).filter((id) => !ids.includes(id))).toEqual([]);
  });
  it('läuft ohne Sprung wieder von vorn', () => {
    for (const a of Object.values(ANIMATIONEN)) {
      const f = figurBei(a, rundeSekunden(a) - 0.001), g = figurBei(a, 0);
      for (const k of Object.keys(g) as Gelenk[]) expect(Math.hypot(f[k].x - g[k].x, f[k].y - g[k].y)).toBeLessThan(0.5);
    }
  });
});
