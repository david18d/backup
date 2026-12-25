import { useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useApp } from '../app-context';
import { db, ensureSeed, werkseinstellungen, withDefaults } from '../db';
import { Icon } from '../components/Icon';
import { Segmente, Stepper, Switch } from '../components/ui';
import type { Settings } from '../types';
import { formatLong, dayKey } from '../logic/dates';
import { readBackup, restoreBackup, RestoreError, shareBackup } from '../logic/backup';
import { refresh } from '../logic/engine';
import { DESIGNS, FARBEN, zeigeAussehen } from '../logic/aussehen';
import { V } from '../variant';

const START_TEXT = {
  fokus: 'Nur der Schnellstart und dein Schmerz-Eintrag.',
  kompakt: 'Dazu deine Woche und deine Level.',
  ausfuehrlich: 'Alles auf einen Blick, mit Gesamtzahl und letztem Training.'
};

type ZahlFeld = 'wochenziel' | 'jokerProMonat' | 'schwelleRuhetag' | 'schwelleUebungPausieren' | 'anzahlSchlimmerBisPause' | 'backupErinnerungTage';

export function SettingsScreen() {
  const app = useApp();
  const settings = useLiveQuery(() => db.settings.get('main').then((s) => (s ? withDefaults(s) : undefined)), []);
  const fileRef = useRef<HTMLInputElement>(null);
  const [pending, setPending] = useState<Record<string, unknown[]> | null>(null);
  const [busy, setBusy] = useState(false);
  const [reset, setReset] = useState<0 | 1 | 2>(0);

  if (!settings) return <div className="screen" />;
  const set = async (patch: Partial<Settings>) => {
    await db.settings.update('main', patch);
    await refresh();
  };

  /** Sofort zeigen, dann speichern. */
  const aussehen = (patch: Partial<Settings>) => {
    zeigeAussehen({ ...settings, ...patch });
    return set(patch);
  };

  const row = (label: string, hint: string, key: ZahlFeld, min: number, max: number) => (
    <div className="zeile">
      <span className="grow"><span className="titel">{label}</span><span className="small muted" style={{ display: 'block', lineHeight: 1.35 }}>{hint}</span></span>
      <Stepper label={label} value={settings[key]} min={min} max={max} onChange={(v) => set({ [key]: v })} />
    </div>
  );

  const doBackup = async () => {
    setBusy(true);
    try {
      if (await shareBackup()) app.toast('Gesichert. Speichere die Datei am besten in iCloud Drive.');
    } catch {
      app.toast('Das Sichern hat nicht geklappt. Versuch es bitte noch einmal.');
    } finally {
      setBusy(false);
    }
  };

  const pickFile = async (f: File | undefined) => {
    if (!f) return;
    try {
      setPending(await readBackup(f));
    } catch (e) {
      app.toast(e instanceof RestoreError ? e.message : 'Die Datei konnte nicht gelesen werden.');
    }
    if (fileRef.current) fileRef.current.value = '';
  };

  const doRestore = async () => {
    if (!pending) return;
    setBusy(true);
    try {
      await restoreBackup(pending);
      // Ältere Sicherungen auf den heutigen Stand bringen
      await ensureSeed();
      await refresh();
      setPending(null);
      app.toast('Wiederhergestellt. Willkommen zurück!');
    } catch {
      app.toast('Das Wiederherstellen hat nicht geklappt. Deine bisherigen Daten sind unverändert.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="screen">
      <h1>Einstellungen</h1>

      <section className="stack" style={{ gap: 8 }}>
        <span className="eyebrow">Aussehen</span>
        <div className="card stack" style={{ gap: 18 }}>
          <div className="stack" style={{ gap: 8 }}>
            <span className="label">Design</span>
            <div className="grid2" role="group" aria-label="Design">
              {DESIGNS.map((d) => <button key={d.id} className="chip" aria-pressed={(settings.design ?? 'warm') === d.id} onClick={() => aussehen({ design: d.id })}>{d.name}</button>)}
            </div>
            {settings.design === 'auto' && <span className="small muted">Hell oder dunkel, so wie dein {V.geraet} gerade eingestellt ist.</span>}
          </div>
          <div className="stack" style={{ gap: 8 }}>
            <span className="label">Farbe</span>
            <div className="farben" role="group" aria-label="Farbe">
              {FARBEN.map((f) => (
                <button key={f.id} className="farbe" aria-pressed={(settings.farbe ?? 'orange') === f.id} onClick={() => aussehen({ farbe: f.id })}>
                  <span style={{ background: f.probe }}>{(settings.farbe ?? 'orange') === f.id && <Icon name="check" size={20} stroke={3} />}</span>{f.name}
                </button>
              ))}
            </div>
          </div>
          <div className="stack" style={{ gap: 8 }}>
            <span className="label">Startseite</span>
            <Segmente label="Startseite" wert={settings.startAnsicht ?? 'kompakt'} onChange={(v) => set({ startAnsicht: v })}
              optionen={[{ id: 'fokus', name: 'Fokus' }, { id: 'kompakt', name: 'Kompakt' }, { id: 'ausfuehrlich', name: 'Ausführlich' }]} />
            <span className="small muted">{START_TEXT[settings.startAnsicht ?? 'kompakt']}</span>
          </div>
        </div>
      </section>

      <section className="stack" style={{ gap: 8 }}>
        <span className="eyebrow">Training</span>
        <div className="card liste">
          {row('Wochenziel', 'Einheiten pro Woche, Montag bis Sonntag', 'wochenziel', 1, 7)}
          {row('Joker', 'Pro Monat – rettet die Serie in einer Woche ohne Ziel', 'jokerProMonat', 0, 4)}
          <div style={{ padding: '10px 0' }}>
            <Switch checked={settings.physioSchritteZeigen} onChange={(v) => set({ physioSchritteZeigen: v })} label="Physio-Übungen im Abschluss" hint="Nervengleiten und McKenzie Press-up – nur, wenn dein Physio sie dir gezeigt hat." />
          </div>
        </div>
      </section>

      <section className="stack" style={{ gap: 8 }}>
        <span className="eyebrow">Schutz bei Schmerzen</span>
        <p className="notice peach">Diese Werte bitte mit Arzt/Physio abstimmen.</p>
        <div className="card liste">
          {row('Ruhetag vorschlagen ab', 'Tagesschmerz ab diesem Wert: BackUp schlägt einen Ruhetag vor, die Woche zählt dann als Schutzwoche.', 'schwelleRuhetag', 1, 10)}
          {row('Übung pausieren ab', 'Schmerzwert nach einer Übung, ab dem sie automatisch pausiert wird', 'schwelleUebungPausieren', 1, 10)}
          {row('„Schlimmer“ in Folge', 'So oft hintereinander „schlimmer“, dann wird die Übung pausiert', 'anzahlSchlimmerBisPause', 1, 10)}
        </div>
      </section>

      <section className="stack" style={{ gap: 8 }}>
        <span className="eyebrow">Deine Daten</span>
        <div className="card stack" style={{ gap: 14 }}>
          <p className="muted" style={{ fontSize: 15, lineHeight: 1.45 }}>
            Deine Daten liegen nur auf diesem {V.geraet}. Sichere sie ab und zu und lege die Datei in iCloud Drive ab.
            {settings.letztesBackup ? ` Zuletzt gesichert: ${formatLong(dayKey(new Date(settings.letztesBackup)))}.` : ' Noch nie gesichert.'}
          </p>
          <button className="btn" disabled={busy} onClick={doBackup}><Icon name="save" size={20} /> Sichern</button>
        </div>
        <div className="card liste">
          {row('Ans Sichern erinnern', 'Nach so vielen Tagen', 'backupErinnerungTage', 7, 90)}
          <input ref={fileRef} type="file" accept=".json,application/json" style={{ display: 'none' }} onChange={(e) => pickFile(e.target.files?.[0])} />
          <button className="zeile" onClick={() => fileRef.current?.click()}><span className="grow titel">Sicherung wiederherstellen</span><Icon name="chevron" size={16} /></button>
          <button className="zeile" onClick={() => setReset(1)}><span className="grow titel">App zurücksetzen</span><Icon name="chevron" size={16} /></button>
        </div>
      </section>

      <p className="small muted" style={{ textAlign: 'center', marginTop: 8 }}>BackUp · Stark zurück. Schritt für Schritt.</p>

      {pending && (
        <Frage titel="Sicherung wiederherstellen?" text={`Alle Daten auf diesem ${V.geraet} werden durch die Sicherung ersetzt (${(pending.sessions ?? []).length} Einheiten).`}
          ja="Ja, ersetzen" busy={busy} onJa={doRestore} onNein={() => setPending(null)} />
      )}
      {reset === 1 && (
        <Frage titel="App zurücksetzen?" text="Löscht alles: Trainings im Verlauf, Schmerztagebuch, Erfolge, eigene Übungen und Trainings, Favoriten und Einstellungen. Sichere vorher, wenn du etwas behalten willst."
          ja="Weiter" onJa={() => setReset(2)} onNein={() => setReset(0)} />
      )}
      {reset === 2 && (
        <Frage titel="Wirklich alles löschen?" text="Letzte Frage: Das lässt sich nicht rückgängig machen." ja="Ja, alles löschen" busy={busy} onNein={() => setReset(0)}
          onJa={async () => {
            setBusy(true);
            await werkseinstellungen();
            window.location.replace(import.meta.env.BASE_URL);
          }} />
      )}
    </div>
  );
}

function Frage({ titel, text, ja, busy = false, onJa, onNein }: { titel: string; text: string; ja: string; busy?: boolean; onJa: () => void; onNein: () => void }) {
  return (
    <div className="celebrate-backdrop" onClick={onNein}>
      <div className="celebrate" role="dialog" aria-modal="true" aria-label={titel} onClick={(e) => e.stopPropagation()} style={{ animation: 'none' }}>
        <h2>{titel}</h2>
        <p className="muted" style={{ fontSize: 15, lineHeight: 1.45 }}>{text}</p>
        <button className="btn secondary" onClick={onNein}>Abbrechen</button>
        <button className="btn ghost" disabled={busy} onClick={onJa}>{ja}</button>
      </div>
    </div>
  );
}
