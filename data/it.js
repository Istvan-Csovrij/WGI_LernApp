/* ==========================================================================
   IT / Wirtschaftsinformatik (WG J1 / Klasse 12 BW)
   Themen laut Bildungsplan: OOP & Kapselung (Java/UML), ER-Modell,
   Normalisierung (1.–3. NF) & SQL-Abfragen.
   ========================================================================== */
window.WGIData = window.WGIData || { subjects: [], tasksBySubject: {}, guidesBySubject: {} };

window.WGIData.tasksBySubject.it = [
  {
    id: 'it-1',
    level: 'schulniveau',
    topic: 'OOP: Kapselung & Methoden (Java)',
    type: 'open',
    operator: 'Implementieren & Erklären Sie',
    title: 'Warum werden Attribute „private“ gesetzt? (Kapselung mit Setter-Prüfung)',
    code: 'public class Artikel {\n    private String bezeichnung;\n    private double preis;\n\n    public Artikel(String bezeichnung, double preis) {\n        this.bezeichnung = bezeichnung;\n        setPreis(preis);\n    }\n\n    // Aufgabe: Getter und Setter für preis mit Schutz vor negativen Preisen!\n}',
    prompt: 'Erkläre kurz das Prinzip der Datenkapselung und schreibe die Methode setPreis(double neuerPreis), sodass negative Preise abgelehnt werden.',
    solution: {
      shortAnswer: 'Datenkapselung schützt die Daten eines Objekts (Attribute = private) vor direktem, unkontrolliertem Zugriff von außen. Änderungen laufen nur über geprüfte Methoden (Setter).\n\npublic void setPreis(double neuerPreis) {\n    if (neuerPreis >= 0) {\n        this.preis = neuerPreis;\n    }\n}',
      checklist: [
        'Sichtbarkeitsmodifizierer private (Attribute) vs. public (Methoden) richtig erklärt',
        'Sinn der Kapselung genannt: Schutz vor ungültigen Zuständen (z. B. negativer Preis)',
        'Methode setPreis mit Rückgabetyp void und Parameter (double neuerPreis) korrekt formuliert',
        'if-Prüfung (neuerPreis >= 0) eingebaut und this.preis zugewiesen'
      ],
      steps: [
        'Problem ohne Kapselung: Wäre „preis“ public, könnte jede fremde Klasse einfach artikel.preis = -500 schreiben → fehlerhafte Rechnungen!',
        'Lösung: Attribute als private deklarieren (im UML-Klassendiagramm: Minuszeichen „-“).',
        'Kontrollierter Zugriff über public Methoden (im UML: Pluszeichen „+“): getPreis() liest den Wert, setPreis(...) prüft erst, ob der neue Wert sinnvoll ist.',
        'Bonus: Selbst im Konstruktor wird direkt setPreis(preis) aufgerufen, damit auch beim Erstellen kein negativer Preis durchrutscht!'
      ],
      contextAnalysis:
        'Achte auf die Verbindung zwischen Java-Code und UML-Klassendiagramm: „-“ vor einem Attribut heißt private, „+“ vor einer Methode heißt public. Diese Zuordnung wird fast in jeder J1-Informatikarbeit abgefragt.',
      examTrap:
        'Vergiss bei Setter-Methoden nicht den Rückgabetyp „void“ und verwechsle nicht „=“ (Zuweisung) mit „==“ (Vergleich)!'
    }
  },
  {
    id: 'it-2',
    level: 'schwer',
    topic: 'Datenbanken: Normalisierung (1.–3. NF)',
    type: 'mc',
    operator: 'Analysieren Sie',
    title: 'Welche Normalform ist verletzt – und welche Anomalie entsteht?',
    code: 'Tabelle BESTELLUNG:\nBestellNr (PK) | KundenNr | KundenName | KundenPLZ | KundenOrt | Gesamtbetrag\n1001           | 42       | Meier GmbH | 74321     | Bietigheim| 1.250,00 €\n1002           | 42       | Meier GmbH | 74321     | Bietigheim|   890,00 €',
    prompt: 'Welche Normalform ist in dieser Tabelle (bei einfachem Primärschlüssel BestellNr) primär verletzt – und was ist die Folge?',
    options: [
      {
        text: '1. Normalform, weil der KundenName ein Leerzeichen enthält.',
        why: 'Falsch! „Meier GmbH“ ist ein atomarer Firmenname. Die 1. NF ist hier erfüllt (keine Mehrfachwerte in einer Zelle).'
      },
      {
        text: '2. Normalform, weil BestellNr ein zusammengesetzter Schlüssel ist.',
        why: 'Falsch! BestellNr ist ein einfacher (einteiliger) Primärschlüssel – bei einteiligem PK ist die 2. NF automatisch erfüllt!'
      },
      {
        text: '3. Normalform, weil transitive Abhängigkeiten bestehen (BestellNr → KundenNr → KundenName, KundenPLZ → KundenOrt), was zu Redundanzen und Änderungsanomalien führt.',
        why: 'Volltreffer! Wenn die Meier GmbH umzieht, müsste jede einzelne Bestellung geändert werden – sonst entstehen widersprüchliche Daten.'
      },
      {
        text: 'Keine Normalform ist verletzt; die Tabelle ist optimal aufgebaut.',
        why: 'Falsch! Die Kundendaten wiederholen sich bei jeder Bestellung derselben Kundin (Redundanz!).'
      }
    ],
    correctIndex: 2,
    solution: {
      shortAnswer: 'Richtig ist C: Die 3. Normalform ist verletzt (transitive Abhängigkeiten zwischen Nicht-Schlüsselattributen). Lösung: Auslagern in eigene Tabellen KUNDE (und ggf. ORT).',
      steps: [
        '1. NF prüfen: Sind alle Felder atomar (ein Wert pro Zelle)? Ja → 1. NF erfüllt.',
        '2. NF prüfen: Ist der Primärschlüssel zusammengesetzt? Nein, BestellNr ist alleiniger PK → 2. NF automatisch erfüllt!',
        '3. NF prüfen: Hängen Nicht-Schlüsselattribute von anderen Nicht-Schlüsselattributen ab? JA! KundenName und KundenPLZ hängen von KundenNr ab (und KundenOrt sogar von KundenPLZ) → transitive Abhängigkeit!',
        'Aufteilung: BESTELLUNG(BestellNr PK, KundenNr FK, Gesamtbetrag), KUNDE(KundenNr PK, KundenName, PLZ FK), ORT(PLZ PK, Ortsname).'
      ],
      contextAnalysis:
        'Merke dir den Schnelltest für die 3. Normalform: „Hängt ein Feld wirklich vom Schlüssel (BestellNr) ab – oder eigentlich von einem anderen Feld in derselben Zeile (KundenNr)?“ Wenn letzteres gilt → eigene Tabelle mit Fremdschlüssel!',
      examTrap:
        'Viele kreuzen reflexartig „2. Normalform“ an, ohne zu prüfen, ob der Primärschlüssel überhaupt aus ZWEI Spalten besteht. Merke: Ohne zusammengesetzten Primärschlüssel kann die 2. NF nicht verletzt sein!'
    }
  },
  {
    id: 'it-3',
    level: 'meister',
    topic: 'Datenbanken: SQL (JOIN & GROUP BY)',
    type: 'open',
    operator: 'Formulieren Sie',
    title: 'Mehrere Tabellen verknüpfen & Umsatz pro Kunde auswerten',
    code: 'Tabellen:\nKUNDE(KundenNr PK, Name, Land)\nBESTELLUNG(BestellNr PK, KundenNr FK, Datum, Betrag)',
    prompt: 'Formuliere eine SQL-Abfrage, die für alle Kunden aus „Deutschland“ den Kundennamen und die gesamte Bestellsumme (als „Gesamtumsatz“) ausgibt – sortiert nach dem höchsten Gesamtumsatz zuerst.',
    solution: {
      shortAnswer:
        'SELECT k.Name, SUM(b.Betrag) AS Gesamtumsatz\nFROM KUNDE k\nINNER JOIN BESTELLUNG b ON k.KundenNr = b.KundenNr\nWHERE k.Land = \'Deutschland\'\nGROUP BY k.KundenNr, k.Name\nORDER BY Gesamtumsatz DESC;',
      checklist: [
        'SELECT mit k.Name und Aggregatfunktion SUM(b.Betrag) AS Gesamtumsatz',
        'Korrekter JOIN über Primär- und Fremdschlüssel (k.KundenNr = b.KundenNr)',
        'Filterung mit WHERE k.Land = \'Deutschland\' (in einfachen Anführungszeichen!)',
        'GROUP BY vorhanden (Pflicht bei Kombination aus normaler Spalte und SUM!)',
        'ORDER BY Gesamtumsatz DESC für absteigende Sortierung'
      ],
      steps: [
        'Welche Tabellen brauche ich? KUNDE (für Name & Land) und BESTELLUNG (für Betrag) → INNER JOIN über KundenNr.',
        'Welche Zeilen interessieren? Nur Land = \'Deutschland\' → WHERE-Klausel.',
        'Was soll berechnet werden? Summe aller Bestellungen PRO Kunde → SUM(b.Betrag) + GROUP BY k.KundenNr, k.Name.',
        'Reihenfolge festlegen: Höchster Umsatz zuerst → ORDER BY Gesamtumsatz DESC (descending).'
      ],
      contextAnalysis:
        'Die feste SQL-Reihenfolge zum Auswendig-Prüfen in der Klausur lautet immer: SELECT → FROM → JOIN → WHERE → GROUP BY → HAVING → ORDER BY. Wenn du diese Reihenfolge einhältst, vermeidest du 90 % aller Syntaxfehler.',
      examTrap:
        'Vergiss niemals GROUP BY, sobald du eine normale Spalte (Name) zusammen mit SUM(), COUNT() oder AVG() im SELECT stehen hast – sonst wirft die Datenbank einen Fehler!'
    }
  }
];
