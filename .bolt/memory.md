# Project memory

## Product intent & audience

- Projekt: Website **taxlaw-pel.de** – Steuuerrecht-/Kanzlei-Auftritt (Tax Law, Kanzlei "Pel"), live unter https://www.taxlaw-pel.de.
- Zielgruppe: Klienten der Kanzlei sowie ein externer Dienstleister, der aktuell den Quellcode der Website übernehmen soll.
- Aktuelle Phase: Übergabe/Handover des produktionsreifen Stands an einen Dienstleister (ZIP mit Quellcode).

## Brand personality & voice

- Deutschsprachige, professionelle Kanzlei-Kommunikation (formelle Anrede „Sehr geehrte…", seriöser Ton).
- Nutzer (Uwe) wird unterstützend, schrittweise durch technische/organisatorische Schritte geführt.

## Visual design & UX direction

- Stack: Vite + React (TypeScript), Tailwind CSS, Lucide-Icons; Build via `npm run build`.
- Zip-Archiv enthält `src`, `public`, `package.json`, `package-lock.json`; `.env` mit Zugangsdaten wird bewusst nicht mitgeliefert (sicherer, separater Übergabeweg erforderlich).

## Decisions, constraints & rationale

- Quellcode-ZIP (`project-production-stand.zip`, ~2,8 MB) liegt temporär öffentlich unter https://www.taxlaw-pel.de/project-production-stand.zip – kein dauerhafter Zustand; Entfernung sobald der Dienstleister die Datei erhalten hat.
- Bevorzugter Übergabeweg: direkter E-Mail-Anhang statt öffentlichem Link (Sicherheit).
- Zugangsdaten nie über öffentliche Links oder Klartext; verschlüsselter Versand oder separate Übergabe vorgesehen. Keine Passwörter/Tokens im Projekt-Speicher ablegen.

## Open questions & assumptions

- Offen: In welcher Form benötigt der Dienstleister die `.env`-Konfiguration (verschlüsselter Versand? separate Übergabe?).
- Offen: Bestätigung des Dienstleisters, dass die ZIP heruntergeladen wurde – danach Entfernung von der Website.
- Annahme: E-Mail-Versand von 2,8 MB Anhang ist für den Dienstleister unproblematisch.