// Haltungen der Strichfigur je Übung (Reihenfolge der Winkel und Felder: siehe logic/figur.ts).
import type { Animation, Haltung } from './logic/figur';

const KAEFER: Haltung = [180, 172, 90, 90, 90, 0, 90, 90, 90, 0];
const VIERFUESSLER: Haltung = [13, 8, -90, -90, -90, -180, -90, -90, -90, -180];
const VOGELHUND: Animation = {
  haltungen: [VIERFUESSLER, [13, 8, 8, 8, -90, -180, -90, -90, -180, -180], VIERFUESSLER, [13, 8, -90, -90, -180, -180, 8, 8, -90, -180]],
  anker: { punkt: 'huefte', orte: [[88, 34]] }
};
/** Aufrecht, von vorn oder hinten gesehen */
const STAND: Haltung = [90, 90, -85, -85, -88, -88, -95, -95, -92, -92];

export const ANIMATIONEN: Record<string, Animation> = {
  mcgill_curl_up: {
    haltungen: [[180, 176, 12, -12, 0, 0, 12, -12, 64, -64], [172, 164, 2, -17, 0, 0, 2, -17, 64, -64]],
    anker: { punkt: 'huefte', orte: [[108, 0]] },
    tempo: [1, 2]
  },
  side_plank: {
    haltungen: [[151.5, 160, 90, 90, -5, -5, -90, 180, -5, -5], [165.5, 166, 90, 90, -14, -14, -90, 180, -14, -14]],
    anker: { punkt: 'huefte', orte: [[94.7, 12], [98.6, 22]] },
    breit: true,
    fest: { fuss1: { orte: [[162, 7]], knick: 0 }, fuss2: { orte: [[162, 0]], knick: 0 } },
    tempo: [1.2, 1.6],
    oben: 4
  },
  bird_dog: VOGELHUND,
  bird_dog_last: VOGELHUND,
  dead_bug: {
    haltungen: [KAEFER, [180, 172, 168, 168, 90, 0, 90, 90, 14, 8], KAEFER, [180, 172, 90, 90, 14, 8, 168, 168, 90, 0]],
    anker: { punkt: 'huefte', orte: [[112, 0]] }
  },
  glute_bridge_einbeinig: {
    haltungen: [[180, 176, 0, 0, 64, -64, 0, 0, 40, 40], [206, 176, 0, 0, 26, -84, 0, 0, 26, 26]],
    anker: { punkt: 'schulter', orte: [[52, 0]] }
  },
  clamshell: {
    haltungen: [[177, 178, -35, -25, 0, 0, 180, 180, 0, 0], [177, 178, -35, -25, 0, 0, 180, 180, 0, 0]],
    anker: { punkt: 'huefte', orte: [[100, 8]] },
    breit: true,
    punkte: { knie1: [[126, 12], [118, 37]], fuss1: [[142, 5]], knie2: [[126, 4]], fuss2: [[142, 1]] },
    seile: [['knie1', 'knie2']]
  },
  ring_rows: {
    haltungen: [[162, 162, 0, 0, -18, -18, 0, 0, -18, -18], [143, 143, 0, 0, -37, -37, 0, 0, -37, -37]],
    anker: { punkt: 'fuss1', orte: [[160, 0]] },
    fest: { hand1: { orte: [[85, 67]], knick: -1 }, hand2: { orte: [[85, 67]], knick: -1 } },
    seile: [['hand1', [85, 118]]],
    oben: -15
  },
  klimmzug: {
    haltungen: [STAND, STAND],
    anker: { punkt: 'huefte', orte: [[100, 74], [100, 110]] },
    breit: true,
    fest: { hand1: { orte: [[120, 161]], knick: -1 }, hand2: { orte: [[80, 161]], knick: 1 } },
    linien: [[[55, 161], [145, 161]]],
    oben: -84
  },
  schulterblatt_klimmzug: {
    haltungen: [STAND, STAND],
    anker: { punkt: 'huefte', orte: [[100, 70], [100, 78]] },
    breit: true,
    schulterhub: [8, 0],
    fest: { hand1: { orte: [[118, 165.4]], knick: -1 }, hand2: { orte: [[82, 165.4]], knick: 1 } },
    linien: [[[55, 165.4], [145, 165.4]]],
    tempo: [0.9, 1],
    oben: -74
  },
  aussenrotation_band: {
    haltungen: [STAND, STAND],
    anker: { punkt: 'huefte', orte: [[100, 68]] },
    breit: true,
    punkte: { ellbogen1: [[113, 90]], hand1: [[108, 87], [134, 90]], ellbogen2: [[87, 90]], hand2: [[92, 87], [66, 90]] },
    seile: [['hand1', 'hand2']],
    oben: -40
  },
  y_raises_band: {
    haltungen: [STAND, STAND],
    anker: { punkt: 'huefte', orte: [[100, 68]] },
    breit: true,
    punkte: { ellbogen1: [[114, 90], [122, 131]], hand1: [[113, 68], [133, 150]], ellbogen2: [[86, 90], [78, 131]], hand2: [[87, 68], [67, 150]] },
    seile: [['hand1', 'hand2']],
    oben: -58
  },
  hangboard_frei: {
    haltungen: [STAND, STAND],
    anker: { punkt: 'huefte', orte: [[100, 68]] },
    breit: true,
    fest: { hand1: { orte: [[120, 155]], knick: -1 }, hand2: { orte: [[80, 155]], knick: 1 } },
    punkte: { knie1: [[107, 34], [109, 38]], fuss1: [[107, 0], [108, 18]], knie2: [[93, 34], [91, 38]], fuss2: [[93, 0], [92, 18]] },
    kaesten: [[62, 150, 76, 15]],
    tempo: [1, 2.5],
    oben: -66
  },
  loading_pin_boden: {
    haltungen: [[50, 62, -90, -90, -15, -108, -90, -90, -15, -108], [90, 90, -80, -80, -90, -90, -80, -80, -90, -90]],
    anker: { punkt: 'fuss1', orte: [[100, 0]] },
    gewicht: { an: 'hand1', unter: 20 },
    tempo: [1.2, 1.6],
    oben: -38
  },
  reverse_wrist_curl: {
    haltungen: [[48, 60, -125, -10, 0, -90, -125, -10, 0, -90], [48, 60, -125, -10, 0, -90, -125, -10, 0, -90]],
    anker: { punkt: 'huefte', orte: [[80, 35]] },
    hand: [-60, 40],
    gewicht: { an: 'finger1' },
    kaesten: [[56, -5, 44, 34]],
    ausschnitt: [40, 110],
    oben: 4
  },
  ring_liegestuetz: {
    haltungen: [[150.6, 150, 0, 0, -29.4, -29.4, 0, 0, -29.4, -29.4], [167.6, 167, 0, 0, -12.4, -12.4, 0, 0, -12.4, -12.4]],
    anker: { punkt: 'fuss1', orte: [[160, 0]] },
    fest: { hand1: { orte: [[62, 12]], knick: 1 }, hand2: { orte: [[62, 12]], knick: 1 } },
    seile: [['hand1', [62, 118]]],
    oben: -15
  },
  goblet_squat_bank: {
    haltungen: [[90, 90, -65, 60, -90, -90, -65, 60, -90, -90], [70, 80, -65, 60, 0, -110, -65, 60, 0, -110]],
    anker: { punkt: 'fuss1', orte: [[112, 0]] },
    kaesten: [[58, -5, 44, 33]],
    gewicht: { an: 'hand1' },
    oben: -38
  },
  seitliches_gehen: {
    haltungen: [0, 1, 2, 3].map(() => [90, 90, -50, -140, -90, -90, -130, -40, -90, -90] satisfies Haltung),
    anker: { punkt: 'huefte', orte: [[75, 67], [90, 64], [105, 67], [90, 64]] },
    breit: true,
    fest: { fuss1: { orte: [[84, 0], [114, 0], [114, 0], [114, 0]], knick: 1 }, fuss2: { orte: [[66, 0], [66, 0], [96, 0], [66, 0]], knick: -1 } },
    seile: [['knie1', 'knie2']],
    tempo: [0.7, 0.3],
    oben: -34
  },
  suitcase_carry: {
    haltungen: [
      [90, 90, -90, -90, -70, -70, -110, -105, -110, -110], [90, 90, -90, -90, -90, -90, -90, -85, -65, -115],
      [90, 90, -90, -90, -110, -110, -72, -62, -70, -70], [90, 90, -90, -90, -65, -115, -90, -85, -90, -90]
    ],
    anker: { punkt: 'huefte', orte: [[100, 64], [100, 68], [100, 64], [100, 68]] },
    gewicht: { an: 'hand1', unter: 9 },
    tempo: [0.45, 0],
    oben: -38
  },
  wadenheben_einbeinig: {
    haltungen: [[90, 90, 0, 0, -90, -90, 0, 0, -84, -165], [90, 90, 0, 0, -90, -90, 0, 0, -84, -165]],
    anker: { punkt: 'zehe1', orte: [[108, 0]] },
    fuss: [0, -52],
    fest: { hand1: { orte: [[136, 104]], knick: -1 }, hand2: { orte: [[136, 104]], knick: -1 } },
    kaesten: [[140, -5, 6, 145]],
    oben: -46
  },
  toprope_route: {
    haltungen: [0, 1, 2, 3, 4, 3, 2, 1].map(() => STAND),
    anker: { punkt: 'huefte', orte: [[100, 46], [102, 53], [101, 59], [99, 66], [100, 73], [99, 66], [101, 59], [102, 53]] },
    breit: true,
    fest: {
      hand1: { orte: [[122, 110], [118, 138], [118, 138], [118, 138], [118, 138], [118, 138], [118, 138], [118, 138]], knick: -1 },
      hand2: { orte: [[80, 118], [80, 118], [80, 118], [84, 148], [84, 148], [84, 148], [80, 118], [80, 118]], knick: 1 },
      fuss1: { orte: [[118, 6], [118, 6], [120, 30], [120, 30], [120, 30], [120, 30], [120, 30], [118, 6]], knick: 1 },
      fuss2: { orte: [[84, 2], [84, 2], [84, 2], [84, 2], [82, 34], [84, 2], [84, 2], [84, 2]], knick: -1 }
    },
    griffe: [[122, 110], [118, 138], [80, 118], [84, 148], [118, 6], [120, 30], [84, 2], [82, 34], [62, 70], [140, 84], [138, 150]],
    seile: [['huefte', [100, 170]]],
    tempo: [0.7, 0.4],
    oben: -62
  }
};
