// Aussehen der App: Design (hell/dunkel) und Farbe. Die Farbwerte stehen in styles.css.
import type { Design, Farbe, Settings } from '../types';
import { V } from '../variant';

export const DESIGNS: { id: Design; name: string }[] = [
  { id: 'warm', name: 'Warm' },
  { id: 'schlicht', name: 'Schlicht' },
  { id: 'dunkel', name: 'Dunkel' },
  { id: 'auto', name: 'Automatisch' }
];

/** `probe` ist der Farbpunkt in den Einstellungen. */
export const FARBEN: { id: Farbe; name: string; probe: string }[] = [
  { id: 'orange', name: 'Orange', probe: '#e2550b' },
  { id: 'gruen', name: 'Grün', probe: '#2f7d4f' },
  { id: 'blau', name: 'Blau', probe: '#2563c9' },
  { id: 'violett', name: 'Violett', probe: '#7446c9' },
  { id: 'beere', name: 'Beere', probe: '#b8336f' }
];

const LEISTE: Record<Exclude<Design, 'auto'>, string> = { warm: '#FFF7EE', schlicht: '#F5F6F8', dunkel: '#161412' };

/** Was wirklich angezeigt wird: „Automatisch“ folgt dem Gerät, Unbekanntes wird zum Standard. */
export function sichtbaresAussehen(s: Pick<Settings, 'design' | 'farbe'>, geraetDunkel: boolean): { design: Exclude<Design, 'auto'>; farbe: Farbe } {
  const design = s.design === 'auto' ? (geraetDunkel ? 'dunkel' : 'warm') : s.design === 'schlicht' || s.design === 'dunkel' ? s.design : 'warm';
  return { design, farbe: FARBEN.find((f) => f.id === s.farbe)?.id ?? 'orange' };
}

/** Merkt sich die Wahl, damit index.html sie schon vor dem ersten Bild setzen kann. */
export function zeigeAussehen(s: Pick<Settings, 'design' | 'farbe'>): void {
  const { design, farbe } = sichtbaresAussehen(s, matchMedia('(prefers-color-scheme: dark)').matches);
  document.documentElement.dataset.design = design;
  document.documentElement.dataset.farbe = farbe;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', LEISTE[design]);
  localStorage.setItem(`${V.speicher}-aussehen`, JSON.stringify({ design: s.design, farbe: s.farbe }));
}
