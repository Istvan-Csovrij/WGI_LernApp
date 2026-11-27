# WGI Lern-Coach · Projektplan & Änderungsprotokoll (`PLAN.md`)

**Live-App:** https://istvan-csovrij.github.io/WGI_LernApp/  
**GitHub-Repository:** https://github.com/Istvan-Csovrij/WGI_LernApp  
**Aktuelle Version:** `v9` (Stand: 27.11.2026)  
**Zielgruppe:** Klasse 12 (J1), Wirtschaftsgymnasium – Profil Internationale Wirtschaft (WGI), Baden-Württemberg

---

## Zuletzt aktualisiert / hinzugefügt (Changelog)

### `v9` – 27.11.2026 (Aktuell)
- **NEU:** **📸 Arbeitsblatt-Foto / Text → Offene Aufgaben-Generator** direkt in der App (Button auf der Startseite und oben in jedem Fach):
  - **Kein eigenes Prompt-Schreiben nötig!** Foto direkt von Handy-Kamera/iPad-Galerie hochladen (automatische Bildkomprimierung im Browser) oder Text einfügen → Fach, Schwierigkeit & Anzahl (2–4) wählen → Gemini erstellt sofort passende **offene Klausuraufgaben** inkl. 4-Stufen-Lösung & Checkliste (bei WGI automatisch **100 % C1/C1+ Englisch + deutscher Umschalt-Hilfe**).
  - **Manueller Modus (ohne KI / ohne API-Key):** Eigene Aufgaben auch komplett manuell anlegbar.
  - **Cloud-Sync & Verwaltung:** Alle selbst erstellten Aufgaben werden unter `customTasks` gespeichert, automatisch über **Firebase** zwischen Handy, iPad & Laptop synchronisiert, mit `✨ Eigene` markiert und lassen sich einzeln löschen (`🗑️`).
- **NEU:** Diese **`PLAN.md`** als zentrales Entwicklungs- und Änderungsprotokoll angelegt (wird ab jetzt bei **jedem** Update mitgepflegt).

### `v8` – 27.11.2026
- **VERBINDUNG AKTIV:** Europäische Firebase Realtime Database (`europe-west1`) fest in `js/cloud.js` verbunden.
- Geräte-Sync mit **1× persönlichem Code pro Gerät** (SHA-256 gehasht, Code niemals im Klartext auf GitHub) getestet und live bestätigt.

### `v7` – 27.11.2026
- **NEU:** Automatische Cloud-Sync-Engine (`js/cloud.js`) mit Topbar-Status (`● ☁️ Sync aktiv`), 1-maligem Sync-Code-Modal und automatischem Hintergrundabgleich beim Öffnen/Speichern.

### `v6` – 27.11.2026
- **NEU:** Individuell bearbeitbarer Wochenplan pro Tag (`✏️ Bearbeiten`: Fächer, Minuten, eigene Themen, beliebige Blöcke hinzufügen/löschen) + **`✨ Vorschlag`-Button** an jedem Tag (automatisch nach Klausur-Countdown & Schwächen-Radar) + 1-Klick-Sync-Link.

### `v5` – 27.11.2026
- **AKTUALISIERT:** Lernplan-Umfang auf realistische J1-Blöcke umgestellt mit 3 Modi: `🌱 Kompakt (35–40 Min.)`, `🎯 Standard (50–60 Min.)`, `🔥 Klausur-Intensiv (75–90 Min.)`.

### `v4` – 27.11.2026
- **DATENSCHUTZ:** Alle Schul- und Ortsnamen komplett aus App, Code und Doku entfernt (neutral: `Klasse 12 (J1) · Wirtschaftsgymnasium`).

### `v3` – 27.11.2026
- **UMBAU:** Alle Multiple-/Single-Choice-Aufgaben entfernt → **100 % offene Klausur- & Rechenaufgaben** (27 Grundaufgaben) mit eigener Antwortbox, Spracheingabe (`🎙️`) und Klausur-Punkte-Checkliste.
- **FIX:** Service Worker (`sw.js`) auf **Network-First** + Cache-Busting umgestellt, damit Updates sofort ohne alten Cache erscheinen.

### `v2` – 27.11.2026
- **NEU:** WGI komplett auf **100 % Englisch (CEFR C1 / C1+)** als Standard umgestellt mit **1-Klick-Umschalter für deutsche Hilfe** + **Schwierigkeits-Umschalter direkt in jedem Lernfeld**.
- **NEU:** 4 anspruchsvolle C1-/C1+-Fallstudien (ESG-Lieferketten, Friendshoring, Zentralbank-Geldpolitik, OECD-Mindeststeuer) + C1-Textknacker-Strategie ergänzt.

### `v1` – 27.11.2026
- **STARTGERÜST:** Modulare App mit 6 Hauptkacheln, Dark-/Light-Mode, Web-Speech-Vorlesefunktion, 4-Stufen-Lösungen, Lernplan & Erstveröffentlichung auf GitHub Pages.

---

## Aktueller Aufgaben-Bestand (Feste Grundpakete)

| Fach | Datei | Anzahl offene Aufgaben | Niveau / Besonderheit |
| :--- | :--- | :---: | :--- |
| 🌍 Internationale Wirtschaft (WGI) | `data/wgi.js` | 12 | 100 % Englisch (C1/C1+) + 1-Klick DE-Hilfe, Signalwörter, Satz-Knacker |
| 📐 Mathematik (erhöhtes Niveau) | `data/mathe.js` | 5 | Analysis, Vektorgeometrie, Stochastik (Teil A & WTR) |
| 💶 Privates Vermögensmanagement (PVM) | `data/pvm.js` | 4 | Aktien/KGV, Anleihen/Zinsrisiko, ETFs, Altersvorsorge |
| 💻 IT / Wirtschaftsinformatik | `data/it.js` | 3 | OOP/Java, Normalisierung 1.–3. NF, SQL (`JOIN`, `GROUP BY`) |
| 🧬 Biologie | `data/bio.js` | 3 | Proteinbiosynthese, Operon-Modell, Synapsengifte |
| **Gesamt** | **5 Fächer** | **27** | **+ unbegrenzt eigene Aufgaben via 📸 Foto/Text-Generator (Firebase-Sync)** |

---

## Nächste Schritte / Roadmap (Heute Abend & danach)
- [ ] Echte geschriebene Klausuren, Arbeitsblätter & Hefte aus dem Unterricht einpflegen (genau auf ihre aktuellen Schwachstellen abgestimmt).
- [ ] Weitere WGI-C1-Übungen zu ihren konkret behandelten BPE-Themen und Textsorten ergänzen.
- [ ] Bei Bedarf weitere Fächer als neue Kacheln ergänzen (z. B. Englisch, Deutsch, GGK/Geschichte, 2. Fremdsprache).
- [ ] Optional: Lern-Timer (z. B. 20 / 35 / 45 Min. Fokus-Timer) direkt im Lernplan einbauen.
