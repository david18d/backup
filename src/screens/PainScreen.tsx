import { useEffect, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { useApp } from '../app-context';
import { db } from '../db';
import { Icon } from '../components/Icon';
import { EmergencyNotice, LineChart, PainSlider, ScreenHeader, Segmente, painColors } from '../components/ui';
import { ORT_NAME, type Ort, type PainLog } from '../types';
import { addDays, dayKey, formatLong, formatShort } from '../logic/dates';
import { refresh } from '../logic/engine';

const ORTE: Ort[] = ['unterer_ruecken', 'gesaess', 'bein_links', 'bein_rechts'];

export function PainScreen({ datum }: { datum: string }) {
  const app = useApp();
  const existing = useLiveQuery(() => db.painLogs.get(datum).then((p) => p ?? null), [datum]);
  const [log, setLog] = useState<PainLog | null>(null);
  const [showNote, setShowNote] = useState(false);

  useEffect(() => {
    if (existing === undefined || log) return;
    setLog(existing ?? { datum, stufe: 0, orte: [], ausstrahlung: false, taubheitKribbeln: false, notiz: '' });
    if (existing?.notiz) setShowNote(true);
  }, [existing, datum, log]);

  if (!log) return <div className="screen" />;
  const set = (patch: Partial<PainLog>) => setLog({ ...log, ...patch });
  const toggleOrt = (o: Ort) => set({ orte: log.orte.includes(o) ? log.orte.filter((x) => x !== o) : [...log.orte, o] });

  const save = async () => {
    await db.painLogs.put(log);
    const c = await refresh();
    app.celebrate(c);
    app.pop();
    app.toast('Eingetragen. Danke, dass du auf dich achtest.');
  };

  return (
    <div className="screen">
      <ScreenHeader onBack={app.pop} backLabel="Schließen" right={<span className="muted" style={{ fontSize: 14, fontWeight: 500 }}>{datum === dayKey() ? 'Heute' : formatLong(datum)}</span>} />
      <h1 style={{ fontSize: 28 }}>Wie geht’s deinem Rücken{datum === dayKey() ? ' heute' : ''}?</h1>

      <PainSlider value={log.stufe} onChange={(v) => set({ stufe: v })} />

      <section className="stack">
        <p className="label">Wo spürst du es?</p>
        <div className="grid2">
          {ORTE.map((o) => (
            <button key={o} className="chip" aria-pressed={log.orte.includes(o)} onClick={() => toggleOrt(o)}>{ORT_NAME[o]}</button>
          ))}
        </div>
      </section>

      <section className="stack">
        <p className="label">Außerdem</p>
        <div className="grid2">
          <button className="chip" aria-pressed={log.ausstrahlung} onClick={() => set({ ausstrahlung: !log.ausstrahlung })}>Zieht ins Bein</button>
          <button className="chip" aria-pressed={log.taubheitKribbeln} onClick={() => set({ taubheitKribbeln: !log.taubheitKribbeln })}>Taub / Kribbeln</button>
        </div>
        {log.taubheitKribbeln && (
          <p className="notice warn" role="status">Taubheit oder Kribbeln bitte ärztlich abklären lassen.</p>
        )}
        {showNote ? (
          <textarea className="input" aria-label="Notiz" placeholder="Notiz (optional)" value={log.notiz} onChange={(e) => set({ notiz: e.target.value })} />
        ) : (
          <button className="btn ghost" style={{ justifyContent: 'flex-start', padding: 0 }} onClick={() => setShowNote(true)}>+ Notiz hinzufügen</button>
        )}
      </section>

      <div className="stack" style={{ marginTop: 'auto' }}>
        <button className="btn" onClick={save}>Speichern</button>
        <EmergencyNotice />
      </div>
    </div>
  );
}

/** Schmerzverlauf und alle Einträge (Bereich im Verlauf). */
export function SchmerzTagebuch() {
  const app = useApp();
  const [range, setRange] = useState<'30' | '90'>('30');
  const logs = useLiveQuery(() => db.painLogs.orderBy('datum').reverse().toArray(), []);
  if (!logs) return null;
  const today = dayKey();
  const from = addDays(today, -Number(range) + 1);
  const punkte = [...logs].reverse().filter((p) => p.datum >= from).map((p) => ({ label: formatShort(p.datum), value: p.stufe, color: painColors(p.stufe).solid }));

  return (
    <>
      <EmergencyNotice />
      {!logs.some((l) => l.datum === today) && (
        <button className="btn" onClick={() => app.push({ name: 'pain', datum: today })}>Schmerz heute eintragen</button>
      )}
      <section className="card stack">
        <h2>Schmerzverlauf</h2>
        <Segmente label="Zeitraum" wert={range} onChange={setRange} optionen={[{ id: '30', name: '30 Tage' }, { id: '90', name: '90 Tage' }]} />
        <LineChart points={punkte} max={10} emptyText="Noch keine Einträge in diesem Zeitraum." color="var(--soft)" />
      </section>
      {logs.length === 0 ? <p className="muted">Noch keine Einträge. Ein Eintrag dauert nur ein paar Sekunden.</p> : (
        <div className="card liste">
          {logs.map((l) => (
            <button key={l.datum} className="zeile" onClick={() => app.push({ name: 'pain', datum: l.datum })}>
              <span className="pain-bubble" style={{ width: 40, height: 40, fontSize: 19, borderWidth: 2, background: painColors(l.stufe).bg, borderColor: painColors(l.stufe).border }}>{l.stufe}</span>
              <span className="grow">
                <span className="titel">{l.datum === today ? 'Heute' : formatLong(l.datum)}</span>
                <span className="small muted">
                  {[...l.orte.map((o) => ORT_NAME[o]), l.ausstrahlung ? 'zieht ins Bein' : '', l.taubheitKribbeln ? 'Taub/Kribbeln' : '', l.ruhetag ? 'Ruhetag' : ''].filter(Boolean).join(' · ') || 'keine Details'}
                </span>
              </span>
              <Icon name="edit" size={18} />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
