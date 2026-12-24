import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useApp } from '../app-context';
import { db, withDefaults } from '../db';
import { Icon } from '../components/Icon';
import { Ring, painColors } from '../components/ui';
import { LevelKarten } from '../components/Punkte';
import { dayKey, daysBetween, formatLong, formatMinuten, formatShort, weekStart } from '../logic/dates';
import { computeStreak, jokerAvailable, schnellstart, sessionDay, sessionsInWeek } from '../logic/rules';
import { shareBackup } from '../logic/backup';
import { refresh } from '../logic/engine';
import { fingerWarnung } from '../logic/plan';
import { fmtPunkte, gesamtPunkte, sessionPunkte, summe, wochenPunkte } from '../logic/points';
import { clearDraft, freiesTraining, FREI, offenerDraft } from './training-draft';

/** Start: zuerst ein offenes Training, der Schnellstart und der Schmerz-Eintrag. Wie viel danach kommt, legt die Ansicht fest. */
export function StartScreen() {
  const app = useApp();
  const today = dayKey();
  const [verwerfen, setVerwerfen] = useState(false);
  const data = useLiveQuery(async () => {
    const [settings, stats, sessions, units, weeks, painToday, exercises] = await Promise.all([
      db.settings.get('main'), db.stats.get('main'), db.sessions.toArray(), db.units.toArray(), db.weekStatus.toArray(), db.painLogs.get(today), db.exercises.toArray()
    ]);
    return { settings: withDefaults(settings), stats, sessions, units, weeks, painToday, exercises };
  }, [today]);
  if (!data) return <div className="screen" />;
  const { settings, stats, sessions, units, weeks, painToday, exercises } = data;
  const ansicht = settings.startAnsicht ?? 'kompakt';

  const thisWeek = sessionsInWeek(sessions, weekStart(today));
  const reached = thisWeek >= settings.wochenziel;
  const fehlend = settings.wochenziel - thisWeek;
  const streak = computeStreak(weeks, reached);
  const beste = Math.max(stats?.besteSerie ?? 0, streak.beste);
  const joker = jokerAvailable(weeks, settings, today);
  const schnell = schnellstart(units, sessions);
  const finger = fingerWarnung(units, sessions).text;
  const draft = offenerDraft();
  const offen = draft ? (draft.unitId === FREI ? freiesTraining() : units.find((u) => u.id === draft.unitId)) : undefined;
  const restSuggested = painToday && painToday.stufe >= settings.schwelleRuhetag;
  const backupDue = settings.letztesBackup
    ? daysBetween(dayKey(new Date(settings.letztesBackup)), today) >= settings.backupErinnerungTage
    : sessions.length > 0 && daysBetween(settings.startDatum, today) >= settings.backupErinnerungTage;
  const letztes = [...sessions].sort((a, b) => b.datum.localeCompare(a.datum))[0];

  const takeRestDay = async () => {
    await db.painLogs.update(today, { ruhetag: true });
    await refresh();
    app.toast('Ruhetag eingetragen. Gute Entscheidung – deine Serie ist geschützt.');
  };

  const auswahl = (
    <div className="grid2">
      <button className="btn small secondary voll" onClick={() => app.push({ name: 'training', unitId: FREI })}>Freies Training</button>
      <button className="btn small secondary voll" onClick={() => app.setTab('einheiten')}>Alle Trainings</button>
    </div>
  );

  const offenKarte = offen && (
    <section className="card stack" aria-label="Offenes Training">
      <p className="eyebrow" style={{ color: 'var(--orange-dark)' }}>Noch offen</p>
      <h2 className="gross">{offen.name}</h2>
      <button className="btn" onClick={() => app.push({ name: 'training', unitId: offen.id })}>Weitermachen</button>
      {verwerfen ? (
        <div className="grid2">
          <button className="btn small secondary voll" onClick={() => setVerwerfen(false)}>Behalten</button>
          <button className="btn small dark voll" onClick={() => { clearDraft(); setVerwerfen(false); app.toast('Offenes Training verworfen.'); }}>Ja, verwerfen</button>
        </div>
      ) : (
        <button className="btn ghost" style={{ marginBottom: -10 }} onClick={() => setVerwerfen(true)}>Verwerfen</button>
      )}
    </section>
  );

  const schnellKarten = schnell.length > 0 ? (
    <section className="stack" style={{ gap: 10 }} aria-label="Schnellstart">
      <p className="eyebrow">Schnellstart</p>
      <div className="wischen">
        {schnell.map((u) => {
          const anzahl = u.items.filter((v) => !exercises.find((e) => e.id === v.exerciseId)?.pausiert).length;
          const zuletzt = sessions.filter((x) => x.unitId === u.id).map(sessionDay).sort().at(-1);
          return (
            <article key={u.id} className="card stack">
              <div>
                <h2 className="gross">{u.name}</h2>
                <p className="small muted" style={{ marginTop: 4 }}>{anzahl} {anzahl === 1 ? 'Übung' : 'Übungen'}{u.dauerMin ? ` · ca. ${u.dauerMin} min` : ''}{zuletzt ? ` · zuletzt ${zuletzt === today ? 'heute' : formatShort(zuletzt)}` : ''}</p>
              </div>
              {u.fingerEinheit && finger && <p className="notice warn small">{finger}</p>}
              <button className="btn" style={{ marginTop: 'auto' }} aria-label={`${u.name} starten`} onClick={() => app.push({ name: 'training', unitId: u.id })}>Los geht’s <Icon name="arrow" size={20} stroke={2.5} /></button>
            </article>
          );
        })}
      </div>
      {auswahl}
    </section>
  ) : (
    <section className="card stack">
      <h2 className="gross">Wähl deine Favoriten</h2>
      <p className="muted" style={{ fontSize: 15, lineHeight: 1.45 }}>Markier Trainings mit dem Stern, dann findest du sie hier zum schnellen Starten.</p>
      {auswahl}
    </section>
  );

  const schmerz = painToday ? (
    <button className="link-row" onClick={() => app.push({ name: 'pain', datum: today })}>
      <span className="pain-bubble" style={{ width: 36, height: 36, fontSize: 18, borderWidth: 2, background: painColors(painToday.stufe).bg, borderColor: painColors(painToday.stufe).border }}>{painToday.stufe}</span>
      <span className="grow">Schmerz heute eingetragen</span>
      <span className="small" style={{ color: 'var(--orange-dark)' }}>Ändern</span>
    </button>
  ) : (
    <button className="link-row" style={{ border: '2px dashed var(--peach-line)', background: 'transparent' }} onClick={() => app.push({ name: 'pain', datum: today })}>
      <span style={{ color: 'var(--orange-dark)', display: 'flex' }}><Icon name="heart" /></span>
      <span className="grow">Schmerz heute eintragen</span>
      <span className="small" style={{ color: 'var(--orange-dark)' }}>10 Sek.</span>
    </button>
  );

  return (
    <div className="screen">
      <div>
        <p className="muted" style={{ fontSize: 15 }}>{formatLong(today)}</p>
        <h1 style={{ marginTop: 2 }}>{sessions.length === 0 ? 'Willkommen bei BackUp' : 'Schön, dass du da bist'}</h1>
      </div>

      {restSuggested && (
        <section className="card stack" style={{ background: 'var(--green-soft)' }}>
          <div className="row">
            <Icon name="moon" />
            <h3>Heute lieber Ruhetag?</h3>
          </div>
          {painToday?.ruhetag ? (
            <p style={{ fontSize: 15, lineHeight: 1.45 }}>Ruhetag ist eingetragen. Erholung ist auch Training – deine Serie ist geschützt.</p>
          ) : (
            <>
              <p style={{ fontSize: 15, lineHeight: 1.45 }}>Dein Rücken meldet sich heute deutlich. Ein Ruhetag ist völlig okay und schützt deine Serie. Trainieren kannst du trotzdem, wenn es sich gut anfühlt.</p>
              <button className="btn dark" onClick={takeRestDay}>Ja, Ruhetag nehmen</button>
            </>
          )}
        </section>
      )}

      {ansicht === 'ausfuehrlich' && (
        <section className="hero">
          <svg className="deco" aria-hidden="true" width="150" height="110" viewBox="0 0 190 140"><path d="M0 140 L60 50 L95 90 L135 20 L190 100 L190 140 Z" fill="currentColor" /></svg>
          <p style={{ fontSize: 15, fontWeight: 600 }}>Deine Einheiten insgesamt</p>
          <p className="big">{sessions.length}</p>
          <p style={{ fontSize: 15, fontWeight: 500, marginTop: 8, position: 'relative' }}>
            {sessions.length === 0 ? 'Die erste ist die wichtigste. Los geht’s!' : 'Jede Einheit zählt. Diese Zahl wächst nur.'}
          </p>
        </section>
      )}

      {offenKarte}
      {schnellKarten}
      {schmerz}

      {ansicht === 'fokus' ? (
        <p className="small muted" style={{ textAlign: 'center' }}>Diese Woche {thisWeek} von {settings.wochenziel} Trainings</p>
      ) : (
        <>
          <section className="card row" style={{ gap: 18, padding: '16px 18px' }}>
            <Ring value={thisWeek} max={settings.wochenziel} label={`${thisWeek} von ${settings.wochenziel} Einheiten diese Woche`}>
              <span className="display" style={{ fontWeight: 700, fontSize: 24, lineHeight: 1 }}>{thisWeek}/{settings.wochenziel}</span>
              <span className="small muted">Woche</span>
            </Ring>
            <div className="stack" style={{ gap: 8, flex: 1 }}>
              <p style={{ fontWeight: 600, fontSize: 16 }}>
                {reached ? 'Wochenziel geschafft!' : `Noch ${fehlend} ${fehlend === 1 ? 'Einheit' : 'Einheiten'} bis zum Wochenziel`}
              </p>
              <div className="row small muted" style={{ gap: 12, flexWrap: 'wrap' }}>
                <span><b style={{ color: 'var(--ink)', fontSize: 15 }}>{streak.aktuell}</b> Wo. Serie</span>
                <span><b style={{ color: 'var(--ink)', fontSize: 15 }}>{beste}</b> beste</span>
                <span><b style={{ color: 'var(--ink)', fontSize: 15 }}>{joker}</b> Joker</span>
              </div>
            </div>
          </section>

          {streak.aktuell === 0 && streak.gebrochen && beste > 0 && (
            <p className="notice peach">Neue Serie startet – deine beste bleibt {beste} {beste === 1 ? 'Woche' : 'Wochen'}.</p>
          )}

          <LevelKarten gesamt={gesamtPunkte(sessions, exercises)} woche={wochenPunkte(sessions, exercises, weekStart(today))} onOpen={(art) => app.push({ name: 'kategorie', art })} />
        </>
      )}

      {ansicht === 'ausfuehrlich' && letztes && (
        <div className="card liste">
          <button className="zeile" onClick={() => app.setTab('verlauf')}>
            <span className="grow">
              <span className="small muted">Letztes Training · {formatShort(sessionDay(letztes))} · {formatMinuten(letztes.dauer)}</span>
              <span className="titel">{units.find((u) => u.id === letztes.unitId)?.name ?? letztes.unitName ?? 'Training'}</span>
            </span>
            <b className="wert">+{fmtPunkte(summe(sessionPunkte(letztes, exercises)))}</b><Icon name="chevron" size={16} />
          </button>
        </div>
      )}

      {backupDue && (
        <div className="card tight spread">
          <p style={{ fontSize: 15 }}>Zeit, deine Daten zu sichern?</p>
          <button className="btn small secondary" onClick={() => shareBackup().then((ok) => ok && app.toast('Gesichert. Danke!')).catch(() => app.toast('Das hat nicht geklappt. Versuch es noch einmal.'))}>Sichern</button>
        </div>
      )}
    </div>
  );
}
