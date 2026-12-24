import { V } from '../variant';

/** Was beim Start zu sehen ist: die App, das verpackte Geschenk oder die Hilfe zum Installieren */
export type Ansicht = 'app' | 'paket' | 'anleitung';

const SCHLUESSEL = `${V.speicher}-geschenk`;

/** `link` = über den Geschenk-Link geöffnet, `zu` = die Schleife ist noch zu */
export function ansicht(x: { installiert: boolean; link: boolean; zu: boolean }): Ansicht {
  if (x.installiert) return x.zu ? 'paket' : 'app';
  return x.link ? 'anleitung' : 'app';
}

/** Vor dem Anlegen der Vorlagen aufrufen: Nur wer die App noch nie benutzt hat, bekommt eine Schleife. */
export function startAnsicht(neu: boolean): Ansicht {
  if (neu && !localStorage.getItem(SCHLUESSEL)) localStorage.setItem(SCHLUESSEL, 'zu');
  return ansicht({
    installiert: matchMedia('(display-mode: standalone)').matches || (navigator as { standalone?: boolean }).standalone === true,
    link: new URLSearchParams(location.search).has('geschenk'),
    zu: localStorage.getItem(SCHLUESSEL) === 'zu'
  });
}

export function geschenkOffen(): void {
  localStorage.setItem(SCHLUESSEL, 'offen');
}
