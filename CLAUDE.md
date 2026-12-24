# BackUp

Trainings-App als PWA (Vite, React, TypeScript, Dexie/IndexedDB) für Rücken, Rumpf und Kletterkraft, mit Schmerztagebuch. Kein Server, alle Daten liegen nur auf dem Gerät.
Live: https://david18d.github.io/backup/

Die Schwester-App LOCKED liegt in `david18d/trainingsApp`. Beide haben denselben Ursprung, der Code ist aber getrennt: Änderungen gelten nur hier, außer es sind ausdrücklich beide Apps gemeint.

`SPEC.md` beschreibt Ziel und Regeln der ersten Version. Datenmodell und Kategorien darin sind teils überholt, im Zweifel gilt der Code.

## Arbeitsweise

- Antworten, UI-Texte, Kommentare und Commits auf Deutsch, kurz und einfach.
- `main` ist der aktuelle Stand. **Jeder Push auf `main` geht sofort live**, also nur auf Ansage pushen.
- Vor dem Push: `npm test` und `npm run build`. Der Build prüft auch die Typen, ungenutzte Importe sind Fehler.
- Für neue Regeln und Berechnungen einen Test ergänzen (`*.test.ts` neben dem Code).
- Das Repo ist öffentlich: keine Namen, Gesundheitsdaten oder echten Trainingsdaten in Code, Tests oder Commits.

## Aufbau

- `src/screens/`: Seiten. `src/components/`: Bausteine (Diagramm und Punkte-Chips in `Punkte.tsx`).
- `src/logic/`: Regeln ohne Oberfläche (Punkte, Level, Wochen, Serie, Pausieren, Zeitfenster).
- `src/seed.ts`, `src/seed-library.ts`: eigene Übungen und Trainings. `src/katalog/`: aus LOCKED übernommene Übungen und Trainings.
- Reiter: Start, Trainings, Übungen, Verlauf (mit Fortschritt, Schmerz, Erfolge), Einstellungen.
- `src/animationen.ts`: Haltungen der Strichfigur je Übung (nur Winkel), gezeichnet in `src/logic/figur.ts`.
- `src/logic/aussehen.ts`: Design und Farbe. Die Farbwerte stehen in `src/styles.css`, deshalb im Code nur CSS-Variablen nutzen und Neues auch in „Dunkel“ prüfen.
- `src/variants/backup.ts`: Einstellungen der App (Punkte-Arten, Erfolge, Texte).
- `src/db.ts`: Datenbank, Vorlagen anlegen und aktualisieren.

## Regeln, die bleiben müssen

- Die App wirkt **nie technisch**: „Sichern“ und „Wiederherstellen“ statt JSON, Export oder Datenbank.
- Die Serie darf nie zum Training trotz Schmerzen verleiten. Schmerzwochen sind neutral, ein Joker pro Monat.
- Ton immer freundlich: nichts Rotes und kein „verloren“, wenn eine Serie endet.
- Ruhetag und Pausieren sind Vorschläge und nie Sperren. Pausierte Übungen lassen sich jederzeit wieder aktivieren.
- Warnhinweise im Schmerztagebuch nicht entfernen oder abschwächen.
- Erfolge werden nie wieder entzogen.
- Punkte: 1 pro Satz, ohne Faktoren (die gibt es nur in LOCKED).

## Nicht kaputt machen

- Adresse `/backup/`, `dbName` und `speicher` nicht ändern, sonst sind die Daten installierter Apps weg.
- IDs von Übungen und Trainings nicht ändern, der Verlauf verweist darauf.
- Neue Datenfelder optional halten. Ändert sich das Schema, eine neue Dexie-Version in `src/db.ts` anlegen, vorhandene nie umschreiben.
- Neue Tabellen in `ALL_TABLES` eintragen, sonst fehlen sie in der Sicherung.
- Zielgerät ist das iPhone (Safari, vom Home-Bildschirm): Safe Areas beachten, große Tippflächen, kein Hover.
