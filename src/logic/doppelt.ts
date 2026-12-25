import type { UnitItem } from '../types';

/**
 * Doppelte Übungen: alte ID → Übung, in der sie aufgegangen ist.
 * Die alten IDs stehen in Verläufen und Sicherungen, deshalb hier nie etwas entfernen.
 */
export const DOPPELT: Record<string, string> = {
  bulgarian_split: 'bulgarian_split_squat',
  scapula_pullups: 'schulterblatt_klimmzug',
  pike_pushup: 'pike_push_up',
  ytw: 'ytw_schraegbank',
  serratus_pushup: 'push_up_plus',
  kb_bottom_up: 'kb_bottom_up_press',
  kh_rudern: 'kh_rudern_einarmig',
  rdl_einbeinig: 'rdl_einbeinig_kh',
  fingerstrecker: 'fingerstrecker_band',
  pronation: 'unterarm_rotation',
  frog: 'frosch_dehnung',
  hueftbeuger: 'hueftbeuger_dehnung',
  hip_90_90: 'hueft_90_90',
  dislocates: 'schulter_dislocates',
  bws_rotation: 'open_book',
  thread_needle: 'thread_the_needle',
  eidechse: 'echse',
  reisbehaelter: 'reiseimer',
  rueckenstrecker: 'rueckenstrecker_45',
  knieheben_haengend: 'knieheben_hang',
  tuck_front_lever: 'fl_tuck',
  ring_rudern: 'ring_rows',
  dips_barren: 'dips',
  scheiben_pinch: 'plate_pinch'
};

const aktuell = (id: string): string => (Object.hasOwn(DOPPELT, id) ? DOPPELT[id] : id);

/** Alte IDs ersetzen. Gibt dieselbe Liste zurück, wenn nichts zu tun ist. */
export function ohneAlteIds<T extends { exerciseId: string }>(liste: T[]): T[] {
  return liste.some((x) => aktuell(x.exerciseId) !== x.exerciseId) ? liste.map((x) => ({ ...x, exerciseId: aktuell(x.exerciseId) })) : liste;
}

/** Wie oben für ein Training; standen beide Fassungen darin, bleibt die erste. */
export function trainingOhneDoppelte(items: UnitItem[]): UnitItem[] {
  const neu = ohneAlteIds(items);
  if (neu === items) return items;
  const ersetzt = new Set(items.map((x) => x.exerciseId).filter((id) => aktuell(id) !== id).map(aktuell));
  return neu.filter((x, i) => !ersetzt.has(x.exerciseId) || neu.findIndex((y) => y.exerciseId === x.exerciseId) === i);
}
