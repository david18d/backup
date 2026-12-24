// Haltungen der Strichfigur je Übung (Reihenfolge der Winkel: siehe logic/figur.ts).
import type { Animation, Haltung } from './logic/figur';

const KAEFER: Haltung = [180, 172, 90, 90, 90, 0, 90, 90, 90, 0];
const VIERFUESSLER: Haltung = [13, 8, -90, -90, -90, -180, -90, -90, -90, -180];
const VOGELHUND: Animation = {
  haltungen: [VIERFUESSLER, [13, 8, 8, 8, -90, -180, -90, -90, -180, -180], VIERFUESSLER, [13, 8, -90, -90, -180, -180, 8, 8, -90, -180]],
  anker: { punkt: 'huefte', x: 88, hoehe: 34 }
};

export const ANIMATIONEN: Record<string, Animation> = {
  dead_bug: {
    haltungen: [KAEFER, [180, 172, 168, 168, 90, 0, 90, 90, 14, 8], KAEFER, [180, 172, 90, 90, 14, 8, 168, 168, 90, 0]],
    anker: { punkt: 'huefte', x: 112, hoehe: 0 }
  },
  bird_dog: VOGELHUND,
  bird_dog_last: VOGELHUND,
  side_plank: {
    haltungen: [[156, 160, 90, 90, -3, -3, -90, 180, -3, -3], [169, 169, 90, 90, -11, -11, -90, 180, -11, -11]],
    anker: { punkt: 'fuss1', x: 168, hoehe: 0 }
  },
  glute_bridge_einbeinig: {
    haltungen: [[180, 176, 0, 0, 64, -64, 0, 0, 40, 40], [206, 176, 0, 0, 26, -84, 0, 0, 26, 26]],
    anker: { punkt: 'schulter', x: 52, hoehe: 0 }
  },
  goblet_squat_bank: {
    haltungen: [[90, 90, -65, 60, -90, -90, -65, 60, -90, -90], [70, 80, -65, 60, 0, -110, -65, 60, 0, -110]],
    anker: { punkt: 'fuss1', x: 112, hoehe: 0 },
    oben: -38,
    bank: [58, 44, 33],
    gewicht: true
  }
};
