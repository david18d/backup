// Werte links und rechts getrennt: Ein Satz bleibt ein Satz (und ein Punkt), er hat dann nur zwei Seiten.
import type { Exercise, ParamDef, SatzWert, UnitItem } from '../types';
import { getSetValue, withSetValue } from './params';

export type Seite = 'links' | 'rechts';
export const SEITE_NAME: Record<Seite, string> = { links: 'Links', rechts: 'Rechts' };

/** Übungen, die man je Seite macht, auch wenn sie in keinem Training „je Seite“ stehen. */
const EINSEITIG = new Set([
  'side_plank', 'side_plank_knie', 'side_plank_hip', 'side_plank_wand', 'copenhagen', 'copenhagen_knie', 'bird_dog', 'bird_dog_last', 'dead_bug', 'dead_bug_gewicht',
  'glute_bridge_einbeinig', 'glute_bridge_marsch', 'clamshell', 'fire_hydrant', 'beinheben_seitlich', 'hueftabduktion_band', 'beincurl_band', 'seitliches_gehen', 'monster_walk',
  'split_squat', 'bulgarian_split_squat', 'step_up', 'step_down', 'ausfallschritt_rueck', 'ausfallschritt_seitlich', 'cossack', 'pistol', 'einbeinstand', 'einbeinig_hinge', 'rdl_einbeinig_kh',
  'wadenheben_einbeinig', 'suitcase_carry', 'farmers_walk', 'ueberkopf_tragen', 'turkish_getup', 'windmill', 'pallof_press', 'pallof_hold', 'holzhacker', 'holzhacker_halbknie', 'russian_twist', 'knieheben_seitlich',
  'aussenrotation', 'aussenrotation_90', 'aussenrotation_band', 'aussenrotation_seitlage', 'kb_bottom_up_press', 'landmine_press', 'archer_pushup', 'archer_pullup', 'typewriter', 'offset_pullup',
  'kh_rudern_einarmig', 'latzug_einarmig', 'einarm_klimmzug', 'einarm_hang', 'einarmig_haengen', 'einarmig_block', 'lockoff_90', 'lockoff_oben', 'lockoff_unten', 'lock_off_90', 'lock_off_oben', 'campus_max_reach', 'fl_einbeinig',
  'loading_pin_boden', 'loading_pin_erhoeht', 'pinch_block', 'plate_pinch', 'no_hang_block', 'max_pickup', 'finger_curls', 'wrist_curl', 'reverse_wrist_curl', 'unterarm_rotation', 'handtrainer', 'hammer_curl', 'bizeps_curl',
  'nervengleiten', 'gesaess_dehnung', 'waden_dehnung', 'hueftbeuger_dehnung', 'hueft_90_90', 'adduktoren_dehnung', 'lat_dehnung', 'brust_dehnung', 'unterarm_dehnung', 'open_book', 'thread_the_needle', 'echse', 'taube',
  'high_step_aktiv', 'couch_stretch', 'worlds_greatest', 'sleeper_stretch', 'bretzel', 'hueft_cars', 'schulter_cars', 'sprunggelenk', 'pike_dehnung'
]);

/** Lässt sich die Übung getrennt eintragen? Bei eigenen Übungen wissen wir es nicht, dort steht die Wahl immer offen. */
export function kannSeiten(ex: Pick<Exercise, 'id' | 'messart' | 'vordefiniert'>, item?: Pick<UnitItem, 'jeSeite'>): boolean {
  return ex.messart !== 'routen' && (!!item?.jeSeite || !ex.vordefiniert || EINSEITIG.has(ex.id));
}

/** Werte einer Seite. Nicht getrennte Sätze gelten für beide Seiten. */
export function seiteVon(set: SatzWert, seite: Seite): SatzWert {
  return seite === 'rechts' && set.rechts ? set.rechts : set;
}

/** Wert einer Seite ändern. */
export function mitSeitenWert<T extends SatzWert>(set: T, seite: Seite, id: string, v: Parameters<typeof withSetValue>[2]): T {
  return seite === 'rechts' && set.rechts ? { ...set, rechts: withSetValue(set.rechts, id, v) } : withSetValue(set, id, v);
}

const nurWerte = ({ wdh, sekunden, gewicht, werte }: SatzWert): Omit<SatzWert, 'rechts'> =>
  ({ wdh, sekunden, gewicht, ...(werte && Object.keys(werte).length ? { werte } : {}) });

/** Rechte Seite dazunehmen; sie beginnt mit den Werten von links. */
export const getrennt = <T extends SatzWert>(set: T): T => (set.rechts ? set : { ...set, rechts: structuredClone(nurWerte(set)) });

/** Zum Speichern: nur die eingetragenen Werte, ohne den Stand des laufenden Trainings. */
export const zumSpeichern = (set: SatzWert): SatzWert => ({ ...nurWerte(set), ...(set.rechts ? { rechts: nurWerte(set.rechts) } : {}) });

/** Satz ändern und geänderte Werte in die folgenden, noch offenen Sätze übernehmen, jede Seite für sich. */
export function satzAendern<T extends SatzWert & { done: boolean }>(sets: T[], i: number, neu: T, params: ParamDef[]): T[] {
  const alt = sets[i];
  const seiten: Seite[] = neu.rechts ? ['links', 'rechts'] : ['links'];
  return sets.map((s, k) => {
    if (k === i) return neu;
    if (k < i || s.done) return s;
    for (const seite of seiten) for (const p of params) {
      const vorher = getSetValue(seiteVon(alt, seite), p.id);
      const jetzt = getSetValue(seiteVon(neu, seite), p.id);
      const v = getSetValue(seiteVon(s, seite), p.id);
      if (vorher !== jetzt && (v === undefined || v === vorher)) s = mitSeitenWert(s, seite, p.id, jetzt);
    }
    return s;
  });
}
