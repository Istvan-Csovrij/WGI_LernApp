# WGI Lern-Coach · Projektplan & Änderungsprotokoll (`PLAN.md`)

**Live-App:** https://istvan-csovrij.github.io/WGI_LernApp/  
**GitHub-Repository:** https://github.com/Istvan-Csovrij/WGI_LernApp  
**Aktuelle Version:** `v15` (Stand: 30.11.2026)  
**Zielgruppe:** Klasse 12 (J1), Wirtschaftsgymnasium – Profil Internationale Wirtschaft (WGI), Baden-Württemberg

---

## Zuletzt aktualisiert / hinzugefügt (Changelog)

### `v15` – 30.11.2026 (Aktuell)
- **MATHE eN KOMPLETT NEU (100 % passgenau zu den offiziellen KA-Themen, genau wie PVM!):**
  - Alle bisherigen generischen Starteraufgaben & Starterklausuren (mit Produktregel, Vektoren, Stochastik) gelöscht und durch **`📐 Kapitel 1: Monotonie, Umkehrfunktion, Änderungsraten, Ableitung & Tangente`** (`status: 'active'` → **`🎯 Aktuelles Thema (KA-Fokus)`**) ersetzt (`data/mathe.js`, `data/exams-mathe.js`).
  - **Exakt nach Lehrer-Vorgabe (S. 102–103):** **OHNE Produktregel** und **OHNE h-Methode!**
  - **14 strukturierte offene Aufgaben** in 4 logischen Blöcken (Monotonie & Umkehrfunktion inkl. Einschränkung & e/ln, mittlere & momentane Änderungsrate, Ableitungsregeln inkl. Brüche/Wurzeln/Trig/Kettenregel + NEW-Regel, Tangente/Normale/Steigungswinkel & äußeres Tangentenproblem).
  - **Neuer Mathe-Spickzettel (`🗺️ Lern-Reihenfolge & Formel-Spickzettel`)** direkt im Kapitel 1.
  - **5 brandneue, 100 % passgenaue Probe-Klassenarbeiten** (`data/exams-mathe.js`, 30–40 VP, 45–60 Min., mit BW 0–15 NP Auswertung & Cloud-Sync).

### `v14` – 30.11.2026
- **NEU (Klassenarbeits-Simulation – 5 vollständige Probe-Klassenarbeiten pro Fach / pro Kapitel!):**
  - Neuer Reiter **`🎓 Klassenarbeits-Simulation (5)`** direkt in jedem Fach und in jedem Kapitel (`js/exam-engine.js`, `js/app.js`, `css/style.css`).
  - **25 komplette, 100 % offene Probe-Klassenarbeiten** mit frischen Zahlen & Fällen (kein bloßes Auswendiglernen der Übungsaufgaben!):
    - **PVM Kapitel 1 (`data/exams-pvm.js`):** 5 Klausuren (100 % echte BPE-4-Inhalte: AG/Rechte, Börse/Free Float/neues Meistausführungs-Orderbuch, Kurseinfluss/Orderzusätze, Kennzahlen/Nutzwertanalyse, Gesamt-Klausur inkl. Chartformationen).
    - **WGI (`data/exams-core.js`):** 5 C1/C1+-Klausuren (100 % Englisch + 1-Klick-DE-Hilfe: Nearshoring, Zölle/Protektionismus, ESG/CBAM, Geldpolitik/Wechselkurse, OECD-Mindeststeuer).
    - **Mathe eN, IT / WI & Biologie (`data/exams-core.js`):** jeweils 5 realistische J1-Klausuren (insgesamt 15 Klausuren).
  - **Echte Klausur-Funktionen:** Live-Countdown-Timer (Pause/Ausblenden), gesperrte Musterlösungen bis zur Abgabe, Diktierfunktion (`🎙️`), interaktive **VP-Punkte-Checkliste** im Korrekturmodus, automatische **BW-Oberstufen-Notenberechnung (0–15 Notenpunkte + Schulnote)** und automatischer **Firebase Cloud-Sync** der Bestwerte (`examResults` in `js/storage.js` & `js/cloud.js`).
- **Kapitel-Kacheln 100 % vollwertig zum Weiterüben:** Beim Öffnen einer Kapitel-Kachel (auch abgeschlossener Kapitel) bleibt der gewohnte Übungsbereich inklusive Schwierigkeitswahl, Themenfilter, Spickzettel & 5 Klassenarbeiten vollständig nutzbar.

### `v13` – 30.11.2026
- **NEU (Kapitel-Kachel-System pro Fach – kein Vermischen alter & neuer Themen!):**
  - Wiederverwendbare Kapitel-Architektur (`window.WGIData.chaptersBySubject`) in `js/app.js`, `css/style.css` & `data/subjects.js` eingeführt: Jedes Fach kann beliebig viele Kapitel-Kacheln mit **Titel, Zeitraum (`📅`) & Status (`🎯 Aktuelles Thema` vs. `✅ Abgeschlossen / Archiv`)** erhalten.
  - **Aktuelle Themen vs. Archiv strikt getrennt:** Beim Öffnen eines Faches mit Kapiteln erscheinen zuerst die **Kapitel-Kacheln** – aktuelle Kapitel stehen im Fokus oben, abgeschlossene Kapitel liegen sauber darunter im Archiv (nur bei Bedarf öffnen). Auch im **Schwächen-Radar** werden abgeschlossene Kapitel automatisch ausgeblendet und nur bei Bedarf aufklappbar angezeigt.
- **PVM Kapitel 1 abgeschlossen (`data/pvm.js`):** Alle 14 offenen Aufgaben (BPE 4 / LPE 5: Geldanlage in Aktien) inkl. Formel-Spickzettel liegen jetzt sauber in der Kachel **`📈 Kapitel 1: Geldanlage in Aktien (BPE 4 / LPE 5)`** mit Zeitraum **`25.11.2026 – 30.11.2026`** und Status **`✅ Abgeschlossen`** – bereit für Kapitel 2, sobald die neuen Themen starten!

### `v12` – 28.11.2026
- **PVM KOMPLETT NEU (100 % echte Schulmaterialien):** Alle bisherigen Internet-Starteraufgaben in `data/pvm.js` (Anleihen/ETFs/Altersvorsorge) gelöscht und durch **14 strukturierte offene Klausur- & Rechenaufgaben** auf Basis aller 45 hochgeladenen Arbeitsblätter (A1.01–A2.02, Kurseinflussfaktoren 1–2.7, Orderzusätze, Ernst Bartels, Chartformationen), Heftaufschriebe & Schulbuchseiten (**BPE 4 / LPE 5: Geldanlage in Aktien, S. 183–202**) ersetzt – in exakter didaktischer Reihenfolge (**Block 1 bis Block 4**).
- **NEU (PVM Lern-Reihenfolge & Formel-Spickzettel):** Eigener Reiter **`🗺️ Lern-Reihenfolge & Formel-Spickzettel`** direkt im Fach PVM mit den 4 Lernblöcken, allen Klausurformeln (Free-Float-Marktkapitalisierung, Dividendenrendite, KGV, Cashflow & KCV, Stückaktie, Meistausführungsprinzip) sowie Kurz-Überblick zu Orderzusätzen & Marktsegmenten (`js/app.js` generalisiert).
- **FEHLER-WARNUNGEN AUS HEFT & BUCH EINGEBAUT:** Konkrete Stolperfallen direkt in den Lösungswegen & Klausurfallen berücksichtigt (u. a. BMW-Dividendenrendite `4,98 %` statt `9,98`, Hightech AG `6.500` & `84.000`, Druckfehler-Warnung auf Schulbuch S. 200 beim inneren Wert, 2-Bankarbeitstage-Abwicklung im Crash).

### `v11` – 27.11.2026
- **UX-UPGRADE (Übersichtliche Lösung ohne Text-Wand):** Die ausführliche 4-Stufen-Lösung in `js/engine.js` & `css/style.css` wurde auf **klare, aufgeräumte Reiter (Tabs)** umgestellt:
  - Startet fokussiert nur mit **`✅ 1. Lösung`** (inkl. aufklappbarer `☑️ Punkte-Checkliste`, damit nichts überlädt).
  - Mit 1 Klick einzeln umschaltbar auf **`🧭 2. Lösungsweg`** (nummerierte Karten), **`🔗 3. Zusammenhang & C1`** und **`⚠️ 4. Klausurfalle`** – oder optional **`📑 Alle zeigen`**.

### `v10` – 27.11.2026
- **FIX (Vorlesen stoppen):** Sprachausgabe in `js/speech.js` auf eine sichere, abbrechbare Satz-für-Satz-Steuerung (inkl. Chrome/Windows-Cancel-Fix) umgestellt + global sichtbarer roter **`⏹️ Stopp`-Button** direkt in der oberen Leiste, sobald vorgelesen wird (plus Klick auf einen Satzbaustein schaltet das Vorlesen ebenfalls wieder aus).
- **FIX (Restliche Multiple-Choice-Texte bereinigt):** Letzte verbliebene MC-Formulierungen („Eliminate distractors A/C/D“, „options with extreme absolutes“) in `data/wgi.js` entfernt und die Selbstcheck-Beschriftung in `js/engine.js` klar als eigene Bewertungs-Checkliste markiert.

### `v9` – 27.11.2026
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

| Fach | Datei | Offene Übungen | Probe-Klassenarbeiten | Niveau / Besonderheit |
| :--- | :--- | :---: | :---: | :--- |
| 🌍 Internationale Wirtschaft (WGI) | `data/wgi.js` + `exams-core.js` | 12 | **5** | 100 % Englisch (C1/C1+) + 1-Klick DE-Hilfe, Signalwörter, Satz-Knacker |
| 📐 Mathematik (erhöhtes Niveau) | `data/mathe.js` + `exams-mathe.js` | 14 | **5** | Kapitel 1 (🎯 KA-Fokus): Monotonie/Umkehrfunktion, Änderungsraten, Ableitungen (ohne Produktregel/h-Methode) & Tangente |
| 💶 Privates Vermögensmanagement (PVM) | `data/pvm.js` + `exams-pvm.js` | 14 | **5** | Kapitel 1 (25.11.–30.11.2026 abgeschlossen): 100 % echte BPE-4-Inhalte + Spickzettel |
| 💻 IT / Wirtschaftsinformatik | `data/it.js` + `exams-core.js` | 3 | **5** | OOP/Java, UML, ER, Normalisierung 1.–3. NF, SQL (`JOIN`, `GROUP BY`, `HAVING`) |
| 🧬 Biologie | `data/bio.js` + `exams-core.js` | 3 | **5** | DNA/Proteinbiosynthese, Operon, PCR/Gel, Ruhe-/Aktionspotenzial, Synapsengifte |
| **Gesamt** | **5 Fächer** | **46** | **25** | **+ unbegrenzt eigene Aufgaben via 📸 Foto/Text-Generator (Firebase-Sync)** |

---

## Nächste Schritte / Roadmap (Heute Abend & danach)
- [ ] **Heute Abend (Priorität 1):** Echte geschriebene Klassenarbeiten, Arbeitsblätter & Hefte sichten (exakten Umfang, Punkteverteilung, Operatoren & Aufgabenstil analysieren).
- [ ] **Eigener Bereich „📝 Klassenarbeiten / Probe-Klausuren“ in jedem Fach:** Erst nach Sichtung der echten Arbeiten aufbauen – inkl. realistischem Umfang (Teilaufgaben a/b/c, Punkte-Schlüssel, optionaler Klausur-Timer & ausführliche Musterlösung).
- [ ] **Regelmäßiger Update-Rhythmus (ca. 2× pro Woche oder bei neuem Schulstoff):** Neue Arbeitsblätter/Themen handgeprüft einpflegen, C1-Fallen gezielt nachschärfen und per GitHub Pages aktualisieren.
- [ ] Weitere WGI-C1-Übungen zu den konkret behandelten BPE-Themen und Textsorten ergänzen.
- [ ] Bei Bedarf weitere Fächer als neue Kacheln ergänzen (z. B. Englisch, Deutsch, GGK/Geschichte, 2. Fremdsprache).
- [ ] Optional: Lern-Timer (z. B. 20 / 35 / 45 Min. Fokus-Timer) direkt im Lernplan einbauen.
