// Haltungen der Strichfigur je Übung (Reihenfolge der Winkel und Felder: siehe logic/figur.ts).
import type { Animation, Art, Haltung, Ort } from './logic/figur';

const KAEFER: Haltung = [180, 172, 90, 90, 90, 0, 90, 90, 90, 0];
const VIERFUESSLER: Haltung = [13, 8, -90, -90, -90, -180, -90, -90, -90, -180];
const VOGELHUND: Animation = {
  haltungen: [VIERFUESSLER, [13, 8, 8, 8, -90, -180, -90, -90, -180, -180], VIERFUESSLER, [13, 8, -90, -90, -180, -180, 8, 8, -90, -180]],
  anker: { punkt: 'huefte', orte: [[88, 34]] }
};
/** Aufrecht, von vorn oder hinten gesehen */
const STAND: Haltung = [90, 90, -85, -85, -88, -88, -95, -95, -92, -92];

const BASIS: Record<string, Animation> = {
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
    gewicht: { an: 'hand1', unter: [20] },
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
    gewicht: { an: 'hand1', unter: [9] },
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

/* ── Baukasten für die übrigen Übungen ─────────────────── */

type Winkel = [oben: number, unten: number];
interface Bau extends Omit<Animation, 'haltungen' | 'anker' | 'fest'> {
  huefte: Ort[];
  rumpf?: number[];
  kopf?: number[];
  arm?: Winkel[]; arm2?: Winkel[];
  bein?: Winkel[]; bein2?: Winkel[];
  /** Hände und Füße an festen Orten; ell und knie = Seite, zu der das Gelenk zeigt */
  griff?: Ort[]; griff2?: Ort[] | null; ell?: 1 | -1 | 0; ell2?: 1 | -1 | 0;
  tritt?: Ort[]; tritt2?: Ort[] | null; knie?: 1 | -1 | 0; knie2?: 1 | -1 | 0;
  /** Punkte für beide Seiten, die linke gespiegelt */
  beide?: Partial<Record<'ellbogen' | 'hand' | 'knie' | 'fuss', Ort[]>>;
  anker?: Animation['anker'];
  n?: number;
}

const dreh = <T extends number>(k: T | undefined) => (k === undefined ? undefined : (-k || 0) as 1 | -1 | 0);
const spiegel = (o: Ort[]): Ort[] => o.map(([x, h]) => [200 - x, h]);

/** Baut eine Animation. In der Seitenansicht (Blick nach rechts) machen beide Seiten dasselbe, von vorn gespiegelt. */
function bau({ huefte, rumpf = [90], kopf = rumpf, arm = [[-88, -88]], arm2, bein = [[-89, -89]], bein2, griff, griff2, ell = -1, ell2, tritt, tritt2, knie = 1, knie2, beide, anker, n, ...rest }: Bau): Animation {
  const b = !!rest.breit;
  const gegen = (w: Winkel[]): Winkel[] => (b ? w.map(([o, u]) => [180 - o, 180 - u]) : w);
  const a2 = arm2 ?? gegen(arm), b2 = bein2 ?? gegen(bein);
  const g2 = griff2 === null ? undefined : griff2 ?? (griff && (b ? spiegel(griff) : griff));
  const t2 = tritt2 === null ? undefined : tritt2 ?? (tritt && (b ? spiegel(tritt) : tritt));
  const punkte = { ...rest.punkte };
  for (const [k, o] of Object.entries(beide ?? {}) as ['hand', Ort[]][]) { punkte[`${k}1`] = o; punkte[`${k}2`] = spiegel(o); }
  const anzahl = n ?? Math.max(...[huefte, rumpf, kopf, arm, a2, bein, b2, griff, g2, tritt, t2, rest.hand, rest.fuss, rest.schulterhub, rest.rundung, ...Object.values(punkte)].map((x) => x?.length ?? 0));
  const w = <T,>(l: T[], i: number) => l[i % l.length];
  return {
    ...rest, punkte,
    haltungen: Array.from({ length: anzahl }, (_, i): Haltung => [w(rumpf, i), w(kopf, i), ...w(arm, i), ...w(bein, i), ...w(a2, i), ...w(b2, i)]),
    anker: anker ?? { punkt: 'huefte', orte: huefte },
    fest: {
      ...(griff ? { hand1: { orte: griff, knick: ell } } : {}), ...(g2 ? { hand2: { orte: g2, knick: ell2 ?? (b ? dreh(ell)! : ell) } } : {}),
      ...(tritt ? { fuss1: { orte: tritt, knick: knie } } : {}), ...(t2 ? { fuss2: { orte: t2, knick: knie2 ?? (b ? dreh(knie)! : knie) } } : {})
    }
  };
}

const HALTEN: [number, number] = [1.2, 2.6];
const GEHEN: [number, number] = [0.45, 0];
const STEHT: Pick<Bau, 'huefte' | 'tritt' | 'oben'> = { huefte: [[100, 67]], tritt: [[100, 0]], oben: -38 };
const VORN: Pick<Bau, 'huefte' | 'breit' | 'bein' | 'oben'> = { huefte: [[100, 68]], breit: true, bein: [[-88, -88]], oben: -38 };
const BEIDE_HAENDE = [{ an: 'hand1' as const }, { an: 'hand2' as const }];

/* Hängen und Ziehen: von hinten gesehen, Griff auf Höhe 161 */
const STANGE: [Ort, Ort][] = [[[45, 161], [155, 161]]];
const BRETT: Animation['kaesten'] = [[62, 156, 76, 15]];
const hang = (x: Partial<Bau>): Animation => bau({ huefte: [[100, 74]], breit: true, bein: [[-88, -88]], griff: [[120, 161]], linien: STANGE, oben: -84, ...x });
const einarmig = (hoehe: number, x: Partial<Bau> = {}): Animation =>
  hang({ huefte: [[93, 73], [95, 73 + hoehe]], griff: [[108, 161]], griff2: null, arm2: [[268, 268], [262, 262]], ...x });
const oben = (hoehe: number, x: Partial<Bau> = {}) => hang({ huefte: [[100, 74], [100, 74 + hoehe]], tempo: HALTEN, ...x });
const HAENGEN = { ...BASIS.hangboard_frei, tempo: HALTEN };
const HAENGEN_MIT_FUESSEN = hang({ huefte: [[100, 71.5], [100, 74]], linien: undefined, kaesten: [[62, 156, 76, 15], [78, -5, 44, 14]], tritt: [[107, 14]], tempo: HALTEN });

/* Im Hang von der Seite, Blick nach rechts */
const SEITHANG: Bau = { huefte: [[96, 74]], rumpf: [90], kopf: [75], griff: [[100, 161]], ell: 0, linien: [[[96, 161], [104, 161]]], oben: -72 };
const lever = (bein: Winkel[], bein2: Winkel[] = bein, x: Partial<Bau> = {}) => bau({
  huefte: [[96, 74], [126, 119]], rumpf: [90, 180], kopf: [80, 176], bein: [[-88, -88], ...bein], bein2: [[-88, -88], ...bein2],
  griff: [[100, 161]], ell: 0, linien: [[[96, 161], [104, 161]]], tempo: HALTEN, oben: -72, ...x
});

/* Liegen und Stützen, Kopf links */
const RUECKENLAGE: Bau = { huefte: [[112, 0]], rumpf: [180], kopf: [176], arm: [[0, 0]], bein: [[64, -64]] };
const BRUECKE: Bau = { huefte: [], anker: { punkt: 'schulter', orte: [[52, 0]] }, rumpf: [180, 206], kopf: [176], arm: [[0, 0]], bein: [[64, -64], [26, -84]] };
const PLANK: Bau = { huefte: [[93.3, 13.3]], rumpf: [168.7], arm: [[-90, 180]], tritt: [[160, 0]], knie: 0 };
const LIEGESTUETZ: Bau = { huefte: [[97.5, 26.7], [92.4, 7.3]], rumpf: [156.9, 173.8], griff: [[57, 0]], ell: 1, tritt: [[160, 0]], knie: 0 };
const BANK: Animation['kaesten'] = [[36, -5, 84, 37]];
const BANKLAGE: Bau = { huefte: [[112, 38]], rumpf: [180], kopf: [180], tritt: [[142, 0]], kaesten: BANK, oben: -10 };
const SEITSTUETZ: Bau = { huefte: [[94.7, 12], [98.6, 22]], rumpf: [151.5, 165.5], kopf: [160, 166], breit: true, arm: [[90, 90]], arm2: [[-90, 180]], tritt: [[162, 7]], tritt2: [[162, 0]], knie: 0, oben: 4 };
const SEITLAGE: Bau = { huefte: [[100, 8]], rumpf: [177], kopf: [178], breit: true, arm: [[-35, -25]], arm2: [[180, 180]], punkte: { knie1: [[126, 12]], fuss1: [[142, 5]], knie2: [[126, 4]], fuss2: [[142, 1]] } };

/* Vierfüßlerstand, Blick nach rechts */
const VIER: Bau = { huefte: [[88, 34]], rumpf: [13], kopf: [8], arm: [[-90, -90]], bein: [[-90, -180]] };

/* Gehen auf der Stelle */
const GANG: Bau = {
  huefte: [[100, 64], [100, 68], [100, 64], [100, 68]],
  arm: [[-110, -100], [-90, -85], [-68, -55], [-90, -85]], arm2: [[-68, -55], [-90, -85], [-110, -100], [-90, -85]],
  bein: [[-70, -70], [-90, -90], [-110, -110], [-65, -115]], bein2: [[-110, -110], [-65, -115], [-70, -70], [-90, -90]], tempo: GEHEN, oben: -38
};

/* Aus der Hüfte beugen */
const HINGE: Bau = { huefte: [[82, 60], [100, 67]], rumpf: [20, 90], kopf: [25, 90], tritt: [[100, 0]], griff: [[108, 36], [108, 70]], gewicht: { an: 'hand1' }, oben: -38 };
const HEBEN: Bau = { ...HINGE, huefte: [[78, 38], [100, 67]], rumpf: [32, 90], kopf: [42, 90], griff: [[109, 18], [108, 69]], gewicht: { an: 'hand1', r: 20 } };
const WIPPE: Bau = { huefte: [[100, 67], [97, 65]], rumpf: [90, 10], kopf: [90, 14], arm: [[-88, -88], [-90, -90]], tritt: [[100, 0]], tritt2: null, bein2: [[-92, -95], [-188, -188]], oben: -38 };
const RUDERN: Bau = { huefte: [[80, 60]], rumpf: [15], kopf: [22], tritt: [[96, 0]], arm: [[-90, -90], [-195, -92]], gewicht: { an: 'hand1' }, oben: 0 };

/* Kniebeugen */
const TIEF: Bau = { huefte: [[100, 67], [80, 32]], rumpf: [90, 62], kopf: [90, 75], tritt: [[103, 0]], oben: -38 };
const VOR_DER_BRUST: Winkel[] = [[-65, 60]];
const SPLIT: Bau = { huefte: [[98, 60], [100, 36]], arm: [[-88, -88]], tritt: [[128, 0]], tritt2: [[66, 4]], oben: -34 };
const SEITSCHRITT: Bau = {
  huefte: [[100, 50], [114, 32], [100, 50], [86, 32]], breit: true, arm: [[-50, -140]], tritt: [[152, 0]], tritt2: [[48, 0]], oben: -20
};

/* Kabel und Band, stehend mit Blick nach rechts */
const zug = (x: Partial<Bau> & { von: Ort }): Animation => { const { von, ...rest } = x; return bau({ ...STEHT, seile: [['hand1', von]], ...rest }); };

/* Drücken über Kopf, von vorn */
const DRUECKEN: Bau = { ...VORN, beide: { ellbogen: [[126, 96], [115, 133]], hand: [[122, 117], [113, 155]] }, gewicht: BEIDE_HAENDE, oben: -68 };
const vomSitz = (o: Ort[]): Ort[] => o.map(([x, h]) => [x, h - 33]);

/* Klettern von hinten gesehen: hinauf und wieder abklettern */
const { seile: _seil, ...KLETTERN } = BASIS.toprope_route;
const GRIFFE: Ort[] = [[62, 40], [84, 118], [118, 138], [140, 70], [70, 90], [132, 104], [100, 150], [150, 128], [52, 132]];
const quer: Animation = bau({
  huefte: [[70, 56], [84, 54], [98, 56], [112, 54], [126, 56], [112, 54], [98, 56], [84, 54]], breit: true,
  griff: [[92, 118], [118, 122], [118, 122], [118, 122], [146, 118], [118, 122], [118, 122], [118, 122]], griff2: [[56, 122], [56, 122], [82, 118], [92, 118], [106, 122], [92, 118], [82, 118], [56, 122]],
  tritt: [[88, 6], [104, 8], [104, 8], [130, 6], [140, 8], [130, 6], [104, 8], [104, 8]], tritt2: [[52, 8], [60, 6], [78, 8], [88, 6], [104, 8], [88, 6], [78, 8], [60, 6]],
  griffe: [[56, 122], [82, 118], [92, 118], [106, 122], [118, 122], [146, 118], [52, 8], [60, 6], [78, 8], [88, 6], [104, 8], [130, 6], [140, 8]], tempo: [0.7, 0.3], oben: -30
});
/* Überhang von der Seite, die Wand lehnt sich über die Figur */
const UEBERHANG: Animation = bau({
  huefte: [[89, 41], [84, 48], [82, 51], [84, 48]], rumpf: [125], kopf: [112], linien: [[[150, -4], [42, 150]]],
  griff: [[72, 108], [59, 126], [59, 126], [59, 126]], griff2: [[77, 100], [77, 100], [65, 118], [77, 100]], ell: -1,
  tritt: [[139, 12], [139, 12], [126, 30], [139, 12]], tritt2: [[135, 18]], tempo: [0.7, 0.5], oben: -50
});
const SPRUNG: Animation = bau({
  huefte: [[100, 60], [100, 46], [100, 96], [100, 92]], breit: true, griff: [[116, 122], [116, 122], [116, 172], [116, 172]],
  tritt: [[118, 6], [118, 6], [110, 32], [108, 26]], griffe: [[116, 122], [84, 122], [118, 6], [82, 6], [116, 172], [84, 172]], tempo: [0.5, 0.6], oben: -80
});
const SPROSSEN: [Ort, Ort][] = [154, 166, 178, 190, 202].map((h) => [[62, h], [138, h]]);
const campus = (r: number[], l: number[], x: Partial<Bau> = {}): Animation => bau({
  huefte: r.map((_, i) => [100, Math.max(r[i], l[i]) - 87.3]), breit: true, bein: [[-80, -100]],
  griff: r.map((h) => [112, h]), griff2: l.map((h) => [88, h]), linien: SPROSSEN, tempo: [0.5, 0.4], oben: -106, ...x
});

/* Freie Zeichnungen */
const strich = (art: Art, ...orte: Ort[][]) => ({ art, orte });
const zeichnung = (z: NonNullable<Animation['zeichnung']>, x: Partial<Animation> = {}): Animation => ({
  haltungen: Array.from({ length: Math.max(...z.striche.map((s) => s.orte.length)) }, () => STAND), anker: { punkt: 'huefte', orte: [[100, 68]] }, zeichnung: z, vonOben: true, ...x
});
const FINGERANFANG: Ort[] = [[78, 40], [88, 46], [100, 48], [112, 45]];
const faecher = (spitzen: Ort[][]) => zeichnung({
  striche: [
    strich('koerper', [[95, -2], [95, 20]]), ...([[[84, 18], [82, 34]], [[91, 17], [90, 38]], [[98, 17], [99, 39]], [[105, 18], [108, 36]]] as Ort[][]).map((l) => strich('koerper', l)),
    ...FINGERANFANG.map((a, i) => strich('glied', ...spitzen.map((s) => [a, s[i + 1]]))), strich('glied', ...spitzen.map((s): Ort[] => [[78, 16], s[0]])),
    strich('band', ...spitzen.map((s): Ort[] => [s[0], s[1], s[2], s[3], s[4], s[0]]))
  ]
}, { oben: 0 });
const FAECHER = faecher([[[70, 58], [84, 72], [92, 76], [101, 76], [110, 71]], [[42, 42], [66, 78], [86, 88], [106, 88], [126, 78]]]);
/** Ein Finger von der Seite: Handrücken und drei Glieder mit Winkeln */
const finger = (haltungen: [number, number, number][], x: Partial<Animation> = {}): Animation => {
  const kette = (w: number[]): Ort[] => { let p: Ort = [100, 50]; return [p, ...w.map((g, i): Ort => { const l = [24, 17, 13][i]; p = [p[0] + l * Math.cos((g * Math.PI) / 180), p[1] + l * Math.sin((g * Math.PI) / 180)]; return p; })]; };
  return zeichnung({ striche: [strich('koerper', [[30, 50], [100, 50]]), strich('glied', ...haltungen.map(kette))] }, x);
};
const hammer = zeichnung({
  striche: [strich('band', ...[90, 170, 90, 10].map((g): Ort[] => [[100, 40], [100 + 46 * Math.cos((g * Math.PI) / 180), 40 + 46 * Math.sin((g * Math.PI) / 180)]]))],
  kreise: [{ art: 'geraet', r: 9, orte: [90, 170, 90, 10].map((g): Ort => [100 + 46 * Math.cos((g * Math.PI) / 180), 40 + 46 * Math.sin((g * Math.PI) / 180)]) }, { art: 'glied', r: 13, orte: [[100, 40]] }]
}, { oben: 0, hinweis: 'Blick auf die Faust' });
const PALLOF = zeichnung({
  striche: [
    strich('band', [[100, 62], [14, 78]], [[100, 90], [14, 78]]), strich('koerper', [[80, 44], [120, 44]]),
    strich('glied', [[80, 44], [76, 62], [100, 62]], [[80, 44], [89, 68], [100, 90]]), strich('glied', [[120, 44], [124, 62], [100, 62]], [[120, 44], [111, 68], [100, 90]])
  ],
  kreise: [{ art: 'koerper', r: 10, orte: [[100, 46]] }, { art: 'geraet', r: 6, orte: [[14, 78]] }]
}, { oben: 0, hinweis: 'Von oben gesehen' });

const GOBLET = { arm: VOR_DER_BRUST, gewicht: { an: 'hand1' as const } };
const WANDRECHTS: Animation['kaesten'] = [[150, -5, 6, 150]];
const PULLUP = BASIS.klimmzug;
const SQUAT = bau({ ...TIEF, arm: [[-100, 70], [-125, 45]], gewicht: { an: 'schulter', r: 14 } });
const LIZARD = bau({ huefte: [[92, 32], [94, 22]], rumpf: [16, 18], kopf: [25], griff: [[138, 0]], ell: 1, tritt: [[126, 0]], tritt2: [[30, 2]], tempo: HALTEN });
const HALBKNIE: Bau = { huefte: [], anker: { punkt: 'knie2', orte: [[74, 0]] }, rumpf: [88, 92], bein: [[0, -90]], bein2: [[-92, 180], [-122, 180]], tritt: [[118, 0]], tritt2: null, arm: [[-60, -140]], tempo: HALTEN, oben: 0 };
const KNIEND: Bau = { huefte: [[90, 34]], bein: [[-90, 180]], oben: -48 };
const PIKEPUSH = bau({ huefte: [[104, 64], [96, 58]], rumpf: [220, 228], griff: [[52, 0]], ell: 1, tritt: [[128, 0]], knie: 0 });
const YTW: Bau = { huefte: [[100, 60]], breit: true, bein: [[-88, -88]], vonOben: true, hinweis: 'Von oben gesehen', oben: -50 };
const GESTRECKT_OBEN: Winkel[] = [[180, 180], [165, 165]];
const DIPS: Bau = { huefte: [[100, 69], [96, 47]], rumpf: [90, 80], bein: [[-80, -150]], griff: [[102, 70]], ell: -1, linien: [[[78, 70], [130, 70]], [[78, 70], [78, -4]], [[130, 70], [130, -4]]], oben: -40 };
const LANGSITZ: Bau = { huefte: [[70, 3]], bein: [[0, 0]], oben: 20 };
const CROSS_LIFT: Bau = { huefte: [[100, 63], [100, 67]], arm: [[-60, -60]], arm2: [[-95, -95]], tritt: [[96, 0]], gewicht: { an: 'hand1', unter: [20] }, kaesten: [[110, -5, 24, 46]], tempo: HALTEN, oben: -38 };
const OPENBOOK: Bau = { huefte: [[116, 58]], rumpf: [180], kopf: [180], arm: [[-90, -90], [90, 90]], arm2: [[-90, -90]], bein: [[-80, 10]], vonOben: true, hinweis: 'Von oben gesehen', oben: -10 };
const SCHULTERKREIS = bau({ ...STEHT, arm: [[-90, -90], [0, 0], [90, 90], [180, 180]], arm2: [[-88, -88]], kreis: true, tempo: [0.8, 0], oben: -62 });
const BEINHEBEN = (bein: Winkel[]): Animation => bau({ ...SEITHANG, bein: [[-88, -88], ...bein] });
const ROLLOUT = bau({ huefte: [[66, 33], [91, 15]], rumpf: [8, 2], kopf: [0], bein: [[-100, 180], [-154, 180]], griff: [[112, 6], [176, 6]], gewicht: { an: 'hand1' } });

const MEHR: Record<string, Animation> = {
  /* Rumpf */
  side_plank_knie: bau({ ...SEITSTUETZ, huefte: [[93.3, 10], [97.3, 17.7]], rumpf: [148, 159.7], kopf: [155, 160], tritt: undefined, tritt2: null, punkte: { knie1: [[129, 8]], fuss1: [[158, 6]], knie2: [[129, 1]], fuss2: [[158, 0]] }, tempo: [1.2, 1.6] }),
  side_plank_hip: bau(SEITSTUETZ),
  side_plank_wand: bau({ huefte: [[113, 67.5], [100, 65]], rumpf: [92, 107], breit: true, arm: [[-88, -88]], arm2: [[200, 100], [185, 92]], tritt: [[126, 0]], tritt2: [[114, 0]], knie: 0, kaesten: [[42, -5, 6, 150]], tempo: HALTEN, oben: -42 }),
  copenhagen: bau({ ...SEITSTUETZ, huefte: [[97, 17], [100, 31]], rumpf: [157, 177], kopf: [165, 177], tritt: [[162, 30]], tritt2: [[158, 6], [160, 14]], kaesten: [[148, -5, 36, 29]], tempo: [1.2, 1.8] }),
  copenhagen_knie: bau({ ...SEITSTUETZ, huefte: [[97, 17], [100, 31]], rumpf: [157, 177], kopf: [165, 177], tritt: undefined, tritt2: null, punkte: { knie1: [[131, 30]], fuss1: [[162, 30]], knie2: [[127, 6], [129, 14]], fuss2: [[150, 5], [154, 12]] }, kaesten: [[122, -5, 58, 29]], tempo: [1.2, 1.8] }),
  glute_bridge: bau(BRUECKE),
  glute_bridge_halten: bau({ ...BRUECKE, tempo: HALTEN }),
  glute_bridge_marsch: bau({ ...BRUECKE, rumpf: [206], bein: [[26, -84], [26, -84], [26, -84], [80, -30]], bein2: [[26, -84], [80, -30], [26, -84], [26, -84]] }),
  hip_thrust: bau({ huefte: [[88, 13], [96, 37]], rumpf: [146, 180], kopf: [130, 170], arm: [[175, 180]], tritt: [[132, 0]], kaesten: [[24, -5, 34, 36]], gewicht: { an: 'huefte', unter: [-14], r: 10 }, oben: 10 }),
  pallof_press: PALLOF,
  pallof_hold: { ...PALLOF, tempo: HALTEN },
  katze_kuh: bau({ ...VIER, kopf: [-45, 35], rundung: [11, -6], tempo: [1.8, 0.6] }),
  beckenkippen: bau({ ...RUECKENLAGE, rundung: [0, 5], bein: [[64, -64], [62, -66]], tempo: [1.4, 0.4] }),
  bracing_liegend: bau({ ...RUECKENLAGE, rundung: [1, 3], arm: [[20, -20]], tempo: [2, 0.6] }),
  plank_knie: bau({ huefte: [[101.4, 5], [101.4, 9.6]], rumpf: [157, 163.6], arm: [[-90, 180]], bein: [[-9, 15], [-16.4, 20]], tempo: HALTEN }),
  plank: bau({ ...PLANK, huefte: [[93.5, 6], [93.3, 13.3]], rumpf: [159, 168.7], tempo: HALTEN }),
  stir_the_pot: bau({ huefte: [[101, 33]], rumpf: [150.8], arm: [[-84, -178], [-90, 172], [-96, 180], [-90, 188]], tritt: [[160, 0]], knie: 0, ball: [58, 15, 19], tempo: [0.5, 0], oben: 10 }),
  body_saw: bau({ huefte: [], anker: { punkt: 'ellbogen1', orte: [[54, 0]] }, rumpf: [168.7], arm: [[-104, 180], [-74, 180]], bein: [[-11.3, -11.3]] }),
  bear_hold: bau({ ...VIER, huefte: [[88, 34], [88, 38]], rumpf: [13, 8], griff: [[131, 0]], tritt: [[56, 2]], tempo: HALTEN }),
  rollout_knie: ROLLOUT,
  ab_wheel: ROLLOUT,
  ab_wheel_stehend: bau({ huefte: [[40, 62], [81, 11]], rumpf: [-40, 4], griff: [[90, 6], [168, 6]], tritt: [[14, 0]], knie: 0, gewicht: { an: 'hand1' } }),
  dead_bug_gewicht: bau({ ...RUECKENLAGE, kopf: [172], arm: [[90, 90]], bein: [[90, 0], [14, 8], [90, 0], [90, 0]], bein2: [[90, 0], [90, 0], [90, 0], [14, 8]], gewicht: { an: 'hand1' } }),
  hollow_hold: bau({ huefte: [[100, 0]], rumpf: [180, 166], arm: GESTRECKT_OBEN, bein: [[0, 0], [12, 12]], tempo: HALTEN }),
  hollow_rocks: bau({ huefte: [[100, 1]], rumpf: [160, 176], arm: [[158, 158], [172, 172]], bein: [[3, 3], [20, 20]], tempo: [0.6, 0.05] }),
  v_ups: bau({ huefte: [[100, 0]], rumpf: [180, 120], arm: [[180, 180], [30, 30]], bein: [[0, 0], [58, 58]], oben: 10 }),
  dragon_flag: bau({ huefte: [], anker: { punkt: 'schulter', orte: [[64, 38]] }, rumpf: [245, 190], kopf: [180], arm: [[165, 195]], bein: [[65, 65], [10, 10]], kaesten: [[22, -5, 70, 37]], oben: -44 }),
  russian_twist: bau({ huefte: [[100, 6]], breit: true, griff: [[124, 28], [76, 28]], griff2: [[124, 28], [76, 28]], ell: -1, ell2: 1, beide: { knie: [[110, 26]], fuss: [[106, 12]] }, gewicht: { an: 'hand1' }, tempo: [0.8, 0.3], oben: 14 }),
  l_sit: bau({ huefte: [[94, 28]], arm: [[-90, -90]], bein: [[30, -70], [0, 0]], kaesten: [[84, -5, 20, 29]], tempo: HALTEN, oben: 4 }),
  pike_compression: bau({ ...LANGSITZ, rumpf: [70], griff: [[98, 2]], bein: [[0, 0], [16, 16]], tempo: [0.8, 0.6] }),
  straddle_lifts: bau({ ...LANGSITZ, rumpf: [70], griff: [[98, 2]], bein: [[0, 0], [16, 16]], bein2: [[0, 0], [22, 22]], tempo: [0.8, 0.6] }),
  human_flag: bau({ huefte: [[116, 85]], rumpf: [180], breit: true, griff: [[44, 118]], griff2: [[44, 54]], ell: 0, bein: [[40, -140], [0, 0]], bein2: [[40, -140], [0, 0]], kaesten: [[38, -5, 6, 145]], tempo: HALTEN, oben: -40 }),
  windmill: bau({ huefte: [[100, 64], [110, 62]], rumpf: [90, 152], breit: true, arm: [[90, 90]], arm2: [[-92, -92], [-90, -90]], tritt: [[126, 0]], tritt2: [[76, 0]], knie: 0, gewicht: { an: 'hand1' }, oben: -72 }),
  turkish_getup: bau({
    huefte: [[100, 0], [100, 4], [100, 22], [100, 37], [106, 67], [100, 37], [100, 22], [100, 4]], rumpf: [180, 115, 150, 90, 90, 90, 150, 115], kopf: [176, 110, 145, 90, 90, 90, 145, 110],
    arm: [[90, 90]], griff2: [[66, 0], [66, 2], [62, 2], [100, 36], [108, 68], [100, 36], [62, 2], [66, 2]], ell2: 1,
    tritt: [[132, 0], [132, 0], [132, 0], [130, 0], [108, 0], [130, 0], [132, 0], [132, 0]], tritt2: [[168, 0], [168, 0], [162, 0], [66, 0], [104, 0], [66, 0], [162, 0], [168, 0]], gewicht: { an: 'hand1' }, tempo: [1.1, 0.4], oben: -64
  }),

  /* Hüfte beugen und strecken */
  hip_hinge_stab: bau({ ...HINGE, huefte: [[100, 67], [82, 62]], rumpf: [90, 25], kopf: [90, 25], griff: undefined, arm: [[158, 64], [93, -1]], arm2: [[-152, -62], [-217, -127]], gewicht: undefined, seile: [['hand1', 'hand2']], oben: -46 }),
  einbeinig_hinge: bau(WIPPE),
  rdl_einbeinig_kh: bau({ ...WIPPE, gewicht: { an: 'hand1' } }),
  rdl_kurzhantel: bau({ ...HINGE, n: 2 }),
  kb_deadlift: bau({ ...HINGE, huefte: [[80, 46], [100, 67]], rumpf: [34, 90], griff: [[104, 30], [108, 69]], gewicht: { an: 'hand1', unter: [12] } }),
  rack_pull: bau({ ...HEBEN, huefte: [[82, 54], [100, 67]], rumpf: [44, 90], griff: [[108, 41], [108, 69]], kaesten: [[96, -5, 26, 26]] }),
  trap_bar_deadlift: bau({ ...HEBEN, huefte: [[80, 38], [100, 67]], rumpf: [48, 90], griff: [[104, 28], [102, 68]], gewicht: { an: 'hand1', unter: [6], r: 18 } }),
  kreuzheben_langhantel: bau(HEBEN),
  kb_swing: bau({ ...HINGE, griff: undefined, arm: [[-118, -118], [0, 0]], tempo: [0.6, 0.15] }),
  good_morning: bau({ ...HINGE, huefte: [[100, 67], [82, 62]], rumpf: [90, 22], kopf: [90, 30], griff: undefined, arm: [[-100, 75], [-165, 8]], gewicht: { an: 'schulter', r: 14 } }),
  band_pull_through: bau({ ...HINGE, griff: undefined, arm: [[-128, -128], [-80, -80]], gewicht: undefined, seile: [['hand1', [14, 12]]] }),
  jefferson_light: bau({ ...HINGE, huefte: [[100, 67], [84, 62]], rumpf: [90, 0], kopf: [90, 0], griff: undefined, arm: [[-88, -88], [-90, -90]], gewicht: undefined, tempo: [1.6, 1] }),
  rueckenstrecker_45: bau({ huefte: [[96, 46]], rumpf: [-45, 42], kopf: [-40, 45], arm: [[-140, -10], [-60, 80]], tritt: [[46, 0]], knie: 0, linien: [[[40, -4], [50, -4]], [[104, 36], [112, -4]]], oben: 0 }),

  /* Beine */
  split_squat: bau(SPLIT),
  ausfallschritt_rueck: bau({ huefte: [[108, 67], [82, 36]], tritt: [[110, 0]], tritt2: [[106, 0], [48, 4]], oben: -38 }),
  bulgarian_split_squat: bau({ huefte: [[92, 61], [92, 38]], tritt: [[116, 0]], tritt2: [[52, 34]], kaesten: [[32, -5, 30, 34]], gewicht: { an: 'hand1' }, oben: -34 }),
  wadenheben: { ...BASIS.wadenheben_einbeinig, haltungen: BASIS.wadenheben_einbeinig.haltungen.map((h): Haltung => [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], h[4], h[5]]) },
  step_up: bau({ huefte: [[94, 67], [122, 95]], arm: [[-88, -88]], tritt: [[120, 29]], tritt2: [[90, 0], [124, 29]], kaesten: [[108, -5, 44, 29]], oben: -66 }),
  step_down: bau({ huefte: [[94, 86], [92, 64]], tritt: [[94, 19]], tritt2: [[98, 20], [118, 2]], kaesten: [[64, -5, 42, 19]], oben: -58 }),
  box_squat: { ...BASIS.goblet_squat_bank, gewicht: undefined, haltungen: [[90, 90, -80, -80, -90, -90, -80, -80, -90, -90], [70, 80, 0, 0, 0, -110, 0, 0, 0, -110]] },
  kniebeuge: SQUAT,
  goblet_squat: bau({ ...TIEF, ...GOBLET }),
  tiefe_hocke: bau({ ...TIEF, huefte: [[96, 60], [78, 24]], rumpf: [88, 66], griff: [[134, 78]], kaesten: [[134, -5, 8, 150]], tempo: HALTEN }),
  pistol: bau({ ...TIEF, huefte: [[101, 67], [82, 30]], arm: [[-60, -60], [0, 0]], tritt2: null, bein2: [[-65, -65], [4, 4]] }),
  wandsitzen: bau({ huefte: [[84, 58], [84, 34]], tritt: [[118, 0]], arm: [[-85, -85]], kaesten: [[72, -5, 6, 145]], tempo: HALTEN, oben: -34 }),
  einbeinstand: bau({ ...VORN, huefte: [[100, 68], [102, 68]], arm: [[-40, -30], [-25, -15]], bein: [[-90, -90], [-92, -92]], bein2: [[268, 268]], punkte: { knie2: [[94, 34], [88, 50]], fuss2: [[94, 0], [92, 26]] }, tempo: HALTEN }),
  high_step_aktiv: bau({ ...STEHT, tritt2: [[102, 0], [130, 55]], kaesten: [[118, -5, 40, 55]], tempo: [1.2, 1.4] }),
  hueft_cars: bau({ ...STEHT, tritt2: null, bein2: [[-90, -92], [0, -90], [-40, -120], [-130, -190]], arm: [[-50, -140]], tempo: [1.1, 0.1] }),
  cossack: bau(SEITSCHRITT),
  adduktoren_dehnung: bau({ ...SEITSCHRITT, tempo: HALTEN }),
  seitspagat: bau({ huefte: [[100, 60], [100, 30]], breit: true, tritt: [[136, 0], [166, 0]], knie: 0, beide: { ellbogen: [[122, 84], [122, 52]], hand: [[116, 64], [122, 31]] }, tempo: HALTEN, oben: -34 }),
  monster_walk: { ...BASIS.seitliches_gehen, seile: [['fuss1', 'fuss2']] },
  beinheben_seitlich: bau({ ...SEITLAGE, bein: [[-2, -2], [26, 26]], punkte: { knie2: [[122, 3]], fuss2: [[142, 1]] } }),
  fire_hydrant: zeichnung({
    striche: [strich('hinten', [[80, 48], [80, 0]]), strich('hinten', [[120, 48], [120, 0]]), strich('koerper', [[88, 38], [112, 38]]), strich('glied', [[88, 34], [88, 0]]), strich('glied', [[112, 34], [112, 0]], [[112, 34], [142, 32], [142, 32]].slice(0, 2) as Ort[])],
    kreise: [{ art: 'koerper', r: 9, orte: [[100, 58]] }, { art: 'glied', r: 5, orte: [[112, 2], [146, 24]] }]
  }, { vonOben: false, hinweis: 'Von hinten gesehen' }),

  /* Drücken */
  liegestuetz: bau({ ...LIEGESTUETZ, huefte: [[103, 38], [96, 24]], rumpf: [146, 160], griff: [[58, 27]], kaesten: [[38, -5, 38, 28]], oben: 10 }),
  liegestuetz_boden: bau(LIEGESTUETZ),
  liegestuetz_weste: bau({ ...LIEGESTUETZ, gewicht: { an: 'schulter', unter: [-12] } }),
  wand_liegestuetz: bau({ huefte: [[89.9, 65], [101.9, 60]], rumpf: [73, 62], griff: [[144, 100]], tritt: [[70, 0]], knie: 0, kaesten: WANDRECHTS, oben: -42 }),
  push_up_plus: bau({ ...LIEGESTUETZ, huefte: [[97.5, 24], [97.5, 28]], rumpf: [162, 153], griff: undefined, punkte: { schulter1: [[57, 42]], schulter2: [[57, 42]], ellbogen1: [[57, 21]], ellbogen2: [[57, 21]], hand1: [[57, 0]], hand2: [[57, 0]] }, tempo: [0.9, 0.7] }),
  pseudo_planche: bau({ ...LIEGESTUETZ, huefte: [[92, 24], [88, 8]], rumpf: [159, 173], griff: [[70, 0]], tritt: [[155, 0]] }),
  archer_pushup: zeichnung({
    striche: [strich('koerper', [[86, 44], [114, 44]], [[112, 18], [140, 22]], [[86, 44], [114, 44]], [[60, 22], [88, 18]]), strich('glied', [[86, 44], [68, 24], [50, 0]], [[112, 18], [82, 9], [50, 0]], [[86, 44], [68, 24], [50, 0]], [[60, 22], [40, 24], [50, 0]]),
      strich('glied', [[114, 44], [132, 24], [150, 0]], [[140, 22], [160, 24], [150, 0]], [[114, 44], [132, 24], [150, 0]], [[88, 18], [118, 9], [150, 0]])],
    kreise: [{ art: 'koerper', r: 9, orte: [[100, 56], [126, 32], [100, 56], [74, 32]] }]
  }, { vonOben: false, hinweis: 'Von vorn gesehen' }),
  pike_push_up: PIKEPUSH,
  handstand: bau({ huefte: [[100, 87]], rumpf: [-90], griff: [[100, 0]], bein: [[70, 100], [89, 89]], bein2: [[120, 100], [89, 89]], kaesten: [[112, -5, 6, 172]], tempo: HALTEN, oben: -66 }),
  handstand_pushup: bau({ huefte: [[100, 87], [98, 64]], rumpf: [-90], griff: [[102, 0]], ell: 1, bein: [[89, 89]], kaesten: [[112, -5, 6, 172]], oben: -66 }),
  dips: bau(DIPS),
  ring_dips: bau({ ...DIPS, linien: undefined, seile: [['hand1', [102, 150]]], oben: -50 }),
  scapula_dips: bau({ ...DIPS, huefte: [[100, 61], [100, 69]], rumpf: [90], griff: [[100, 70]], schulterhub: [8, 0], tempo: [0.9, 0.7] }),
  floor_press: bau({ ...RUECKENLAGE, arm: [[8, 90], [90, 90]], gewicht: { an: 'hand1' } }),
  bankdruecken_kh: bau({ ...BANKLAGE, arm: [[-20, 90], [90, 90]], gewicht: { an: 'hand1' } }),
  bank_eng: bau({ ...BANKLAGE, arm: [[-8, 95], [90, 90]], gewicht: { an: 'hand1', r: 13 } }),
  schraegbank: bau({ huefte: [[106, 37]], rumpf: [142], kopf: [140], arm: [[-50, 85], [85, 85]], tritt: [[138, 0]], kaesten: [[84, -5, 38, 36]], linien: [[[92, 33], [58, 60]]], gewicht: { an: 'hand1' }, oben: -30 }),
  fliegende: zeichnung({
    striche: [strich('geraet', [[84, 30], [116, 30]]), strich('geraet', [[100, 28], [100, -4]]), strich('koerper', [[88, 42], [112, 42]]), strich('glied', [[88, 42], [70, 50], [50, 54]], [[88, 42], [82, 64], [92, 84]]), strich('glied', [[112, 42], [130, 50], [150, 54]], [[112, 42], [118, 64], [108, 84]])],
    kreise: [{ art: 'koerper', r: 9, orte: [[100, 50]] }, { art: 'band', r: 7, orte: [[50, 54], [92, 84]] }, { art: 'band', r: 7, orte: [[150, 54], [108, 84]] }]
  }, { vonOben: false, oben: 0, hinweis: 'Vom Kopfende gesehen' }),
  skull_crusher: bau({ ...BANKLAGE, arm: [[92, 92], [100, 190]], gewicht: { an: 'hand1' } }),
  kh_pullover: bau({ ...BANKLAGE, arm: [[88, 88], [168, 172]], gewicht: { an: 'hand1' } }),
  schulterdruecken: bau(DRUECKEN),
  schulterdruecken_sitzend: bau({ ...DRUECKEN, huefte: [[100, 35]], beide: { ellbogen: vomSitz([[126, 96], [115, 133]]), hand: vomSitz([[122, 117], [113, 155]]), knie: [[112, 30]], fuss: [[112, 0]] }, kaesten: [[78, -5, 44, 34], [82, 29, 36, 50]], oben: -34 }),
  arnold_press: bau({ ...DRUECKEN, beide: { ellbogen: [[112, 94], [128, 106], [115, 133]], hand: [[106, 114], [128, 128], [113, 155]] } }),
  kb_bottom_up_press: bau({ ...VORN, arm2: [[268, 268]], punkte: { ellbogen1: [[124, 94], [115, 133]], hand1: [[120, 116], [113, 155]] }, gewicht: { an: 'hand1', unter: [-12] }, oben: -78 }),
  landmine_press: bau({ ...STEHT, griff: [[114, 104], [126, 144]], griff2: null, arm2: [[-88, -88]], seile: [['hand1', [188, -2]]], gewicht: { an: 'hand1' }, oben: -56 }),
  cuban_press: bau({ ...DRUECKEN, beide: { ellbogen: [[113, 90], [133, 112], [133, 112], [115, 133]], hand: [[114, 68], [133, 90], [133, 134], [113, 155]] }, tempo: [0.9, 0.4] }),
  seitheben: bau({ ...VORN, arm: [[-86, -86], [-3, 0]], gewicht: BEIDE_HAENDE }),
  frontheben: bau({ ...STEHT, arm: [[-84, -84], [0, 0]], gewicht: { an: 'hand1' } }),
  shrugs: bau({ ...VORN, schulterhub: [0, 8], gewicht: BEIDE_HAENDE, tempo: [0.7, 0.7] }),
  ueberkopf_trizeps: bau({ ...STEHT, arm: [[82, 215], [88, 88]], gewicht: { an: 'hand1' }, oben: -72 }),
  mantle: bau({ huefte: [[100, 67], [104, 80], [108, 84], [104, 80]], rumpf: [80, 70, 60, 70], griff: [[122, 78]], ell: 1, bein: [[-89, -91], [-92, -98], [48, -95], [-92, -98]], bein2: [[-89, -91], [-92, -98]], kaesten: [[118, -5, 60, 78]], tempo: [0.9, 0.5], oben: -48 }),

  /* Ziehen mit Band, Kabel und Hanteln */
  lat_zug_band: bau({ ...KNIEND, arm: [[62, 62], [-100, 62]], seile: [['hand1', [132, 150]]] }),
  latzug: bau({ huefte: [[90, 35]], bein: [[0, -90]], arm: [[78, 78], [-100, 72]], seile: [['hand1', [104, 158]]], kaesten: [[70, -5, 40, 34]], oben: -56 }),
  latzug_einarmig: bau({ huefte: [[90, 35]], bein: [[0, -90]], arm: [[78, 78], [-100, 72]], arm2: [[-60, -10]], seile: [['hand1', [104, 158]]], kaesten: [[70, -5, 40, 34]], oben: -56 }),
  straight_arm_pulldown: zug({ von: [140, 158], huefte: [[96, 66]], rumpf: [80], arm: [[45, 45], [-78, -78]], oben: -58 }),
  rudern_band: zug({ von: [190, 102], arm: [[-10, -10], [-130, 8]] }),
  kabelrudern: zug({ von: [190, 44], huefte: [[70, 22]], tritt: [[134, 14]], arm: [[-12, -12], [-130, 8]], kaesten: [[50, -5, 36, 21], [138, -5, 5, 36]], oben: 10 }),
  face_pull: zug({ von: [190, 126], punkte: { ellbogen1: [[121, 116], [92, 118]], ellbogen2: [[121, 116], [92, 118]], hand1: [[142, 120], [111, 127]], hand2: [[142, 120], [111, 127]] } }),
  trizeps_band: zug({ von: [122, 165], arm: [[-95, 45], [-92, -84]], oben: -64 }),
  holzhacker: bau({ ...VORN, griff: [[118, 142], [76, 86]], griff2: [[116, 141], [74, 87]], ell2: 1, seile: [['hand1', [166, 164]]], oben: -62 }),
  holzhacker_halbknie: bau({ huefte: [[100, 34]], breit: true, griff: [[118, 108], [76, 52]], griff2: [[116, 107], [74, 53]], ell2: 1, punkte: { knie1: [[112, 30]], fuss1: [[114, 0]], knie2: [[92, 1]], fuss2: [[84, 0]] }, seile: [['hand1', [166, 130]]], oben: -30 }),
  band_pull_apart: bau({ ...VORN, beide: { ellbogen: [[113, 105], [133, 111]], hand: [[112, 103], [155, 111]] }, seile: [['hand1', 'hand2']] }),
  aussenrotation_90: bau({ ...VORN, beide: { ellbogen: [[133, 112]], hand: [[138, 106], [133, 134]] }, gewicht: BEIDE_HAENDE }),
  aussenrotation_seitlage: bau({ ...SEITLAGE, punkte: { ...SEITLAGE.punkte, ellbogen1: [[80, 25]], hand1: [[86, 8], [80, 47]] }, gewicht: { an: 'hand1', r: 6 } }),
  ytw_schraegbank: bau({ ...YTW, beide: { ellbogen: [[114, 86], [122, 124], [114, 86], [133, 104], [114, 86], [126, 92]], hand: [[114, 70], [133, 143], [114, 70], [155, 104], [114, 70], [134, 112]] }, tempo: [0.8, 0.5] }),
  prone_y: bau({ ...YTW, beide: { ellbogen: [[114, 86], [122, 124]], hand: [[114, 70], [133, 143]] }, gewicht: BEIDE_HAENDE }),
  reverse_fly: bau({ ...YTW, beide: { ellbogen: [[114, 100], [133, 104]], hand: [[112, 94], [155, 106]] }, gewicht: BEIDE_HAENDE }),
  kh_rudern_einarmig: bau({ huefte: [[80, 67]], rumpf: [14], kopf: [20], arm: [[-90, -90], [-195, -92]], griff2: [[124, 34]], ell2: 0, tritt: [[86, 0]], tritt2: null, bein2: [[-90, 180]], kaesten: [[40, -5, 100, 33]], gewicht: { an: 'hand1' }, oben: -4 }),
  rudern_vorgebeugt: bau(RUDERN),
  pendlay_rudern: bau({ ...RUDERN, huefte: [[80, 56]], rumpf: [4], gewicht: { an: 'hand1', r: 18 } }),
  t_bar_rudern: bau({ ...RUDERN, rumpf: [28], seile: [['hand1', [186, -2]]], gewicht: { an: 'hand1', r: 11 } }),
  hammer_curl: bau({ ...STEHT, arm: [[-92, -84], [-90, 65]], gewicht: { an: 'hand1' } }),

  /* Schulter beweglich machen */
  schulter_dislocates: bau({ ...STEHT, arm: [[-65, -65], [90, 90], [225, 225], [90, 90]], tempo: [1.1, 0.1], oben: -62 }),
  schulter_cars: SCHULTERKREIS,
  aufwaermen: { ...SCHULTERKREIS, haltungen: SCHULTERKREIS.haltungen.map((h): Haltung => [h[0], h[1], h[2], h[3], h[4], h[5], h[2] + 180, h[3] + 180, h[8], h[9]]) },
  wall_slide: bau({ ...STEHT, huefte: [[98, 67]], punkte: { ellbogen1: [[117, 102], [114, 126]], ellbogen2: [[117, 102], [114, 126]], hand1: [[120, 124], [120, 148]], hand2: [[120, 124], [120, 148]] }, kaesten: [[125, -5, 6, 165]], oben: -62 }),
  wall_slides: bau({ ...VORN, beide: { ellbogen: [[129, 98], [122, 131]], hand: [[133, 120], [130, 152]] }, kaesten: [[50, -5, 100, 165]], oben: -62 }),
  brust_dehnung: bau({ ...VORN, huefte: [[102, 68], [92, 68]], arm2: [[268, 268]], punkte: { ellbogen1: [[133, 110]], hand1: [[134, 132]] }, kaesten: [[138, -5, 8, 160]], tempo: HALTEN, oben: -58 }),
  lat_dehnung: bau({ huefte: [[66, 33]], rumpf: [12, -4], kopf: [5, -12], bein: [[-90, 180]], punkte: { ellbogen1: [[130, 33]], ellbogen2: [[130, 33]], hand1: [[128, 54]], hand2: [[128, 54]] }, kaesten: [[120, -5, 44, 33]], tempo: HALTEN }),
  sleeper_stretch: bau({ ...OPENBOOK, arm: [[-80, -30]], arm2: [[-90, -90]], punkte: { ellbogen2: [[72, 36]], hand2: [[76, 34], [93, 34]], ellbogen1: [[84, 46], [90, 50]], hand1: [[80, 36], [94, 38]] }, tempo: HALTEN }),
  nacken_mobi: bau({ ...VORN, kopf: [90, 62, 90, 118], ausschnitt: [50, 100], oben: -44, tempo: [1.1, 0.6] }),
  handgelenk_mobi: bau({ ...VIER, huefte: [], anker: { punkt: 'knie1', orte: [[88, 0]] }, bein: [[-102, 180], [-76, 180]], griff: [[131, 0]], rumpf: [12, 11], tempo: [1.1, 0.3] }),

  /* Dehnen */
  sphinx: bau({ huefte: [[110, 1]], rumpf: [152, 153], kopf: [160, 138], arm: [[-88, 180]], bein: [[0, 0]], tempo: HALTEN }),
  nervengleiten: bau({ huefte: [[78, 35]], kopf: [55, 100], arm: [[-70, -30]], bein: [[0, -95], [0, -12]], bein2: [[0, -90]], kaesten: [[54, -5, 48, 34]], tempo: [1.4, 0.4], oben: -4 }),
  open_book: bau({ ...OPENBOOK, tempo: [1.6, 1] }),
  bretzel: bau({ ...OPENBOOK, bein: [[-70, 15]], bein2: [[10, 60], [30, 150]], arm: [[-60, -60], [40, 20]], tempo: HALTEN }),
  bws_rolle: bau({ huefte: [[114, 4]], rumpf: [160, 164], kopf: [150, 200], arm: [[125, 200], [150, 215]], tritt: [[148, 0]], ball: [78, 3, 8] }),
  hueftbeuger_dehnung: bau(HALBKNIE),
  couch_stretch: bau({ ...HALBKNIE, bein2: [[-92, 110], [-118, 95]], kaesten: [[58, -5, 6, 90]] }),
  gesaess_dehnung: bau({ ...RUECKENLAGE, huefte: [[116, 0]], bein: [[70, 130], [92, 150]], bein2: [[90, 0], [115, 25]], griff: [[108, 26], [96, 28]], ell: 1, tempo: HALTEN, oben: 14 }),
  waden_dehnung: bau({ huefte: [[90, 61], [97, 60]], rumpf: [80, 78], griff: [[144, 98]], tritt: [[118, 0]], tritt2: [[64, 0]], kaesten: WANDRECHTS, tempo: HALTEN, oben: -42 }),
  sprunggelenk: bau({ huefte: [[97, 61], [106, 57]], rumpf: [88, 84], griff: [[144, 98]], tritt: [[112, 0]], tritt2: [[66, 3]], kaesten: WANDRECHTS, tempo: [1.1, 0.5], oben: -42 }),
  frosch_dehnung: bau({ ...VIER, huefte: [], anker: { punkt: 'knie1', orte: [[88, 0]] }, bein: [[-90, 180], [-42, 180]], rumpf: [13, 12], griff: [[128, 0], [128, 2]], ell: 1, tempo: HALTEN }),
  adduktoren_rock: bau({ ...VIER, huefte: [], anker: { punkt: 'knie2', orte: [[88, 0]] }, bein2: [[-90, 180], [-46, 180]], rumpf: [13, 10], griff: [[128, 0]], ell: 1, tritt: [[112, 0]], tritt2: null, knie: 0 }),
  hueft_90_90: bau({ huefte: [[100, 6]], breit: true, griff: [[122, 8]], punkte: { knie1: [[138, 6], [122, 30], [94, 8], [122, 30]], knie2: [[106, 8], [78, 30], [62, 6], [78, 30]], fuss1: [[124, 0]], fuss2: [[76, 0]] }, oben: 14 }),
  schmetterling: bau({ huefte: [[100, 6]], breit: true, griff: [[108, 10]], ell: 1, beide: { knie: [[130, 22], [134, 8]], fuss: [[104, 2]] }, tempo: HALTEN, oben: 14 }),
  taube: bau({ huefte: [[90, 8]], rumpf: [88, 50], arm: [[-70, -60], [-75, -50]], bein: [[-10, 180]], bein2: [[186, 184]], punkte: { knie1: [[122, 2]], fuss1: [[102, 0]] }, tempo: HALTEN, oben: 14 }),
  pike_dehnung: bau({ ...LANGSITZ, rumpf: [88, 32], kopf: [88, 28], arm: [[-50, -40], [-20, -12]], tempo: HALTEN }),
  pancake: bau({ ...LANGSITZ, rumpf: [88, 24], kopf: [88, 20], arm: [[-60, -50], [-12, -8]], punkte: { knie1: [[98, 1]], fuss1: [[124, 0]], knie2: [[96, 6]], fuss2: [[120, 10]] }, tempo: HALTEN }),
  echse: LIZARD,
  worlds_greatest: bau({ huefte: [[94, 26]], rumpf: [18], kopf: [25, 40], arm: [[-100, -60], [90, 90]], griff2: [[138, 0]], ell2: 1, tritt: [[126, 0]], tritt2: [[30, 2]], tempo: [1.4, 1], oben: 0 }),
  thread_the_needle: bau({ ...VIER, rumpf: [13, 8, 13], kopf: [8, -12, 25], arm: [[-90, -90], [-160, -168], [90, 90]], griff2: [[131, 0]], ell2: 1, tempo: [1.4, 0.7], oben: 0 }),
  bruecke: bau({ huefte: [[110, 0], [110, 55]], rumpf: [180, 195], kopf: [178, 235], griff: [[60, 0]], ell: -1, tritt: [[140, 0]], rundung: [0, 8], tempo: HALTEN }),
  unterarm_dehnung: bau({ ...STEHT, arm: [[0, 0]], griff2: [[143, 104], [143, 118]], ell2: -1, hand: [-85, 85], tempo: HALTEN, ausschnitt: [70, 110], oben: -42 }),
  faszienrolle: bau({ ...SEITLAGE, huefte: [[110, 10], [98, 10]], rumpf: [165], kopf: [170], punkte: { knie1: [[130, 14], [118, 16]], fuss1: [[150, 4], [144, 4]], knie2: [[130, 4], [118, 4]], fuss2: [[150, 0], [142, 0]] }, ball: [66, 2, 7] }),

  /* Ausdauer */
  spaziergang: bau(GANG),
  farmers_walk: bau({ ...GANG, arm: [[-90, -90]], arm2: [[-90, -90]], gewicht: [{ an: 'hand1', unter: [9] }, { an: 'hand2', unter: [9] }] }),
  goblet_carry: bau({ ...GANG, arm2: VOR_DER_BRUST, ...GOBLET }),
  ueberkopf_tragen: bau({ ...GANG, arm: [[90, 90]], gewicht: { an: 'hand1' }, oben: -72 }),
  radfahren: bau({
    huefte: [[78, 62]], rumpf: [66], kopf: [72], griff: [[134, 88]], tritt: [[104, 34], [115, 23], [104, 12], [93, 23]], tritt2: [[104, 12], [93, 23], [104, 34], [115, 23]],
    linien: [[[76, 54], [104, 23]], [[104, 23], [56, 15]], [[134, 86], [150, 15]], [[82, 48], [138, 70]], [[104, 23], [138, 70]]], ball: [[56, 15, 19], [150, 15, 19], [104, 23, 11]], tempo: [0.3, 0], oben: -26
  }),
  schwimmen: bau({
    huefte: [[88, 46]], rumpf: [3], kopf: [8], arm: [[0, 0], [-90, -90], [180, 180], [90, 90]], arm2: [[180, 180], [90, 90], [0, 0], [-90, -90]],
    bein: [[172, 170], [188, 192]], bein2: [[188, 192], [172, 170]], kreis: true, vonOben: true, hinweis: 'Von oben gesehen', tempo: [0.7, 0], oben: -4
  }),

  /* Hände und Unterarme */
  loading_pin_erhoeht: bau({ ...CROSS_LIFT, arm2: [[-60, -60]] }),
  pinch_block: bau(CROSS_LIFT),
  finger_curls: { ...BASIS.reverse_wrist_curl, hand: [-70, 75] },
  wrist_curl: { ...BASIS.reverse_wrist_curl, hand: [-50, 45] },
  wrist_roller: bau({ ...STEHT, arm: [[-4, -2]], hand: [-20, 20, -20, 20], gewicht: { an: 'hand1', unter: [70, 48, 26, 48] }, tempo: [0.9, 0.1] }),
  unterarm_rotation: hammer,
  fingerstrecker_band: FAECHER,
  sehnengleiten: finger([[0, 0, 0], [0, -110, -180], [-90, -90, -90], [-90, -180, -190], [-90, -180, -260]], { tempo: [0.8, 0.7] }),
  handtrainer: finger([[-15, -45, -70], [-60, -150, -230]], { ball: [118, 36, 9], tempo: [0.7, 0.5] }),
  reiseimer: bau({ ...STEHT, huefte: [[92, 67]], arm2: [[-88, -88]], griff: [[122, 95], [122, 81], [118, 82], [125, 83]], griff2: null, kaesten: [[106, -5, 32, 70], [110, 65, 24, 19]], tempo: [0.7, 0.2] }),

  /* Hängen */
  haengen_griffbrett: HAENGEN_MIT_FUESSEN,
  repeaters: { ...HAENGEN, tempo: [0.7, 1.4] },
  max_hangs: HAENGEN,
  dead_hang: hang({ huefte: [[99, 73], [101, 73]], schulterhub: [1, 1], tempo: [1.6, 0.3] }),
  handtuch_haengen: hang({ huefte: [[100, 74], [100, 80]], linien: [[[45, 185], [155, 185]]], seile: [['hand1', [120, 185]], ['hand2', [80, 185]]], oben: -90, tempo: HALTEN }),
  einarm_hang: einarmig(4, { linien: undefined, kaesten: BRETT, tempo: HALTEN }),
  klimmzug_band: { ...PULLUP, seile: [['fuss1', [100, 161]]] },
  klimmzug_gewicht: { ...PULLUP, gewicht: { an: 'huefte', unter: [30], r: 10 } },
  power_pulls: oben(42, { tempo: [0.45, 0.35] }),
  hangboard_klimmzug: oben(36, { linien: undefined, kaesten: BRETT, tempo: [1.2, 0.8] }),
  klimmzug_breit: hang({ huefte: [[100, 81], [100, 108]], griff: [[136, 161]] }),
  klimmzug_pause: hang({ huefte: [[100, 74], [100, 86], [100, 98], [100, 110]], tempo: [0.8, 1.2] }),
  frenchies: hang({ huefte: [[100, 74], [100, 110], [100, 74], [100, 96], [100, 74], [100, 85]], tempo: [0.8, 1] }),
  lock_off_oben: oben(36),
  lock_off_90: oben(22),
  offset_pullup: hang({ huefte: [[100, 74], [104, 108]], griff2: [[82, 136]], seile: [['hand2', [82, 161]]] }),
  typewriter: hang({ huefte: [[86, 106], [114, 106]], griff: [[138, 161]], griff2: [[62, 161]] }),
  archer_pullup: hang({ huefte: [[100, 83], [116, 104], [100, 83], [84, 104]], griff: [[138, 161]] }),
  einarm_klimmzug: einarmig(36),
  lockoff_90: einarmig(22, { tempo: HALTEN }),
  lockoff_oben: einarmig(36, { tempo: HALTEN }),
  lockoff_unten: einarmig(10, { tempo: HALTEN }),
  l_sit_pullup: bau({ ...SEITHANG, huefte: [[96, 74], [92, 106]], ell: 1, bein: [[0, 0]] }),
  muscle_up: hang({ huefte: [[100, 74], [100, 112], [100, 154]], griff: [[120, 161]], tempo: [0.7, 0.5], oben: -126 }),
  campus_ladder: campus([154, 166, 166, 190, 190, 166], [154, 154, 178, 178, 202, 178]),
  campus_max_reach: campus([154, 190, 154, 154], [154, 154, 154, 190]),
  campus_doubles: campus([154, 166], [154, 166], { tempo: [0.4, 0.5] }),
  knieheben_hang: BEINHEBEN([[5, -95]]),
  beinheben_haengend: BEINHEBEN([[2, 2]]),
  toes_to_bar: bau({ ...SEITHANG, huefte: [[96, 74], [82, 78]], rumpf: [90, 74], kopf: [75, 60], bein: [[-88, -88], [66, 72]] }),
  knieheben_seitlich: hang({ punkte: { knie1: [[106, 40], [134, 88], [106, 40], [80, 92]], fuss1: [[106, 6], [132, 58], [106, 6], [82, 60]], knie2: [[94, 40], [120, 92], [94, 40], [66, 88]], fuss2: [[94, 6], [118, 60], [94, 6], [68, 58]] } }),
  scheibenwischer: hang({ bein: [[35, 35], [145, 145]], bein2: [[35, 35], [145, 145]], tempo: [1.2, 0.3] }),
  fl_tuck: lever([[125, -45]]),
  fl_adv_tuck: lever([[92, 0]]),
  fl_einbeinig: lever([[0, 0]], [[120, -30]]),
  fl_straddle: lever([[9, 9]], [[-9, -9]]),
  fl_voll: lever([[0, 0]]),
  fl_rows: bau({ huefte: [[130, 119], [130, 136]], rumpf: [180], kopf: [176], bein: [[125, -45]], griff: [[100, 161]], ell: -1, linien: [[[96, 161], [104, 161]]], oben: -76 }),
  back_lever_tuck: bau({ huefte: [[134, 132], [140, 119]], rumpf: [205, 180], kopf: [200, 184], bein: [[-150, -20]], griff: [[108, 161]], ell: 0, linien: [[[104, 161], [112, 161]]], tempo: HALTEN, oben: -72 }),

  /* Klettern */
  boulder_leicht: KLETTERN,
  quergang: quer,
  board_session: UEBERHANG,
  dach_boulder: bau({
    huefte: [[84, 78], [96, 78], [106, 78], [96, 78]], rumpf: [8], kopf: [20], linien: [[[20, 116], [186, 116]]], griff: [[134, 112], [156, 112], [156, 112], [156, 112]], griff2: [[122, 112], [122, 112], [142, 112], [122, 112]], ell: -1,
    tritt: [[52, 112], [52, 112], [72, 112], [52, 112]], tritt2: [[40, 112], [40, 112], [52, 112], [40, 112]], knie: -1, tempo: [0.7, 0.5], oben: -16
  }),
  dyno: SPRUNG,
  ohne_fuesse: campus([156, 178, 178, 178], [154, 154, 190, 154], { linien: undefined, griffe: [[112, 156], [112, 178], [88, 154], [88, 190], [60, 120], [140, 140], [136, 196], [64, 170]] }),
  hover_haende: { ...bau({
    huefte: [[100, 60]], breit: true, griff: [[120, 112], [114, 126], [118, 138], [118, 138], [114, 126]], griff2: [[82, 122]], tritt: [[118, 6]], tritt2: [[84, 4]], griffe: [[120, 112], [118, 138], [82, 122], [118, 6], [84, 4], ...GRIFFE.slice(6)], tempo: [0.6, 1], oben: -52
  }) },
  gerade_arme: bau({
    huefte: [[100, 44], [88, 48], [100, 44], [112, 48]], breit: true, griff: [[128, 126]], griff2: [[72, 126]], ell: 0, tritt: [[122, 4]], griffe: [[128, 126], [72, 126], [122, 4], [78, 4], [100, 150], [60, 60], [142, 66]], tempo: [1, 0.4], oben: -52
  }),
  hooks_drill: bau({
    huefte: [[100, 62], [94, 64]], rumpf: [90, 98], breit: true, griff: [[118, 126]], griff2: [[82, 122]], tritt: [[118, 8], [148, 88]], tritt2: [[86, 4]], griffe: [[118, 126], [82, 122], [118, 8], [148, 88], [86, 4], [58, 70], [104, 154]], tempo: [1.1, 1], oben: -52
  })
};

/** Übungen mit gleicher Bewegung */
const GLEICH: Record<string, string[]> = {
  ring_rows: ['ring_rudern'], loading_pin_boden: ['no_hang_block'], schulterblatt_klimmzug: ['active_hang', 'scapula_pullups'],
  aussenrotation_band: ['aussenrotation'], klimmzug: ['klimmzug_max'], haengen_griffbrett: ['finger_aufwaermen', 'abrahangs', 'recruitment_pulls'],
  max_hangs: ['min_edge', 'density_hangs', 'sloper_hang', 'max_hang_20', 'max_hang_offen', 'pocket_hang', 'vollkrimp_hang', 'drei_finger_drag', 'halbkrimp_hang', 'pinch_haengen'],
  einarm_hang: ['einarmig_haengen'], klimmzug_gewicht: ['chinup_gewicht'], fl_tuck: ['tuck_front_lever'], knieheben_hang: ['knieheben_haengend'],
  pinch_block: ['plate_pinch', 'einarmig_block', 'max_pickup', 'scheiben_pinch'], kreuzheben_langhantel: ['kreuzheben'], rdl_einbeinig_kh: ['rdl_einbeinig'], rueckenstrecker_45: ['rueckenstrecker'],
  bulgarian_split_squat: ['bulgarian_split'], cossack: ['ausfallschritt_seitlich'], hueft_90_90: ['hip_90_90'], frosch_dehnung: ['frog'], hueftbeuger_dehnung: ['hueftbeuger'], echse: ['eidechse'],
  open_book: ['bws_rotation'], thread_the_needle: ['thread_needle'], schulter_dislocates: ['dislocates'], push_up_plus: ['serratus_pushup'], pike_push_up: ['pike_pushup'], dips: ['dips_barren'],
  kb_bottom_up_press: ['kb_bottom_up'], ytw_schraegbank: ['ytw'], trizeps_band: ['trizeps_kabel'], kh_rudern_einarmig: ['kh_rudern'], hammer_curl: ['bizeps_curl', 'reverse_curl'],
  unterarm_rotation: ['pronation'], fingerstrecker_band: ['fingerstrecker'], reiseimer: ['reisbehaelter'],
  toprope_route: ['route_vorstieg', 'routen_pyramide', 'route_rotpunkt', 'route_onsight', 'route_laps'],
  boulder_leicht: ['einklettern', 'projekt', 'flash_training', 'boulder_triples', 'vier_mal_vier', 'linked_boulders', 'on_off', 'technik_drills', 'abklettern', 'onsight_boulder', 'platte', 'leise_fuesse'],
  quergang: ['quergang_pump', 'arc'], board_session: ['limit_boulder', 'board_limit', 'board_volumen', 'board_zirkel'], dyno: ['comp_style', 'koordination']
};

export const ANIMATIONEN: Record<string, Animation> = { ...BASIS, ...MEHR };
for (const [vorbild, ids] of Object.entries(GLEICH)) for (const id of ids) ANIMATIONEN[id] = ANIMATIONEN[vorbild];
