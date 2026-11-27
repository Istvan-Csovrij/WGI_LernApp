# WGI Lern-Coach · Klasse 12 (J1)

Strukturierte, modular erweiterbare Lern-App für das **Wirtschaftsgymnasium – Profil Internationale Wirtschaft (WGI)** (Baden-Württemberg, BSZ Bietigheim-Bissingen / Ellental).

## Schwerpunkte
- **🌍 Internationale Wirtschaft (Bilingual / Schwerpunkt):** Kein reines Vokabelpauken, sondern gezieltes Training für **schweres englisches Textverständnis, Kontext, logische Signalwörter, Satz-für-Satz-Aufschlüsselung** und BW-Operatoren.
- **3 wählbare Niveaustufen:** `🟢 Schulniveau` · `🟡 Schwer (Klausur)` · `🔴 Meister (Abitur)`.
- **Ausführliche 4-Stufen-Lösungsbeschreibung:** Ergebnis + Punkte-Checkliste, Schritt-für-Schritt-Lösungsweg, Textzusammenhang/Sprachhilfe und typische Klausurfalle.
- **Sprachmodul:** Kostenlose Browser-Sprachausgabe (Vorlesen in 3 Tempi) & Spracherkennung (Aussprache/Diktat) + optionaler KI-Tutor (mit eigenem Gemini API-Key in den Einstellungen).
- **Fächer zum Start:** Internationale Wirtschaft, Mathematik (erhöhtes Niveau), PVM, IT/Wirtschaftsinformatik, Biologie + **Strukturierter Lernplan & Klausur-Countdown**.

## Einfach auf GitHub Pages veröffentlichen
1. Neues Repository auf GitHub anlegen (z. B. `WGI_Lern_App`).
2. Alle Dateien aus diesem Ordner hochladen/pushen.
3. Auf GitHub unter **Settings → Pages → Source: Deploy from a branch → `main` / `/ (root)`** aktivieren.
4. Die App ist danach unter `https://<dein-username>.github.io/<repo-name>/` auf Handy, Tablet und Laptop erreichbar (und über den Browser als PWA installierbar).

## Neues Fach oder neue Klausur-Aufgaben hinzufügen
- **Neue Aufgaben in bestehendem Fach:** einfach ein weiteres Objekt in `data/wgi.js`, `data/mathe.js`, `data/pvm.js`, `data/it.js` oder `data/bio.js` anhängen.
- **Neues Fach:** neue Datei `data/<fach>.js` anlegen, in `index.html` einbinden und in `data/subjects.js` registrieren.
