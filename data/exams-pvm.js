/* ==========================================================================
   PVM Classroom Exam Simulations – Kapitel 1: Geldanlage in Aktien (BPE 4)
   5 vollständige, 100 % offene Probe-Klassenarbeiten (frische Fälle & Zahlen!)
   ========================================================================== */
window.WGIData = window.WGIData || { subjects: [], tasksBySubject: {}, guidesBySubject: {}, chaptersBySubject: {}, examsBySubject: {} };
window.WGIData.examsBySubject = window.WGIData.examsBySubject || {};

window.WGIData.examsBySubject.pvm = [
  /* ========================================================================
     PVM KLAUSUR 1 (Block 1: Aktie, AG, Arten, Rechte & Magisches Dreieck)
     ======================================================================== */
  {
    id: 'pvm-k1-ex1',
    chapterId: 'pvm-k1',
    level: 'schulniveau',
    durationMinutes: 45,
    title: 'Klassenarbeit 1: Grundlagen Aktie, AG, Rechte & Magisches Dreieck',
    focus: 'Block 1 (A1.01–A1.03 & Buch S. 183–188): Kapitalbeschaffung per AG, Aktienarten, Aktionärsrechte & 4 Risikoarten.',
    tasks: [
      {
        title: 'Gründung der SolarCraft AG, Anteilsberechnung & Sperrminorität',
        operator: 'Berechnen & Erläutern Sie',
        points: 10,
        data: 'Ausgangsdaten SolarCraft AG:\n• Gesamtwert der Gesellschaft (inkl. Patente): 80.000 €\n• Ausgegebene Stückaktien: 1.600 Stück\n• Gründerin Clara behält 60 % der Aktien und platziert 40 % an der Börse.',
        prompt: 'a) Berechnen Sie den rechnerischen Wert einer Aktie sowie den Eigenkapitalzufluss aus dem Verkauf der 40 %.\nb) Nennen Sie das gesetzliche Mindestgrundkapital einer AG in Deutschland, erklären Sie die „Sperrminorität“ (auch als konkrete Aktienanzahl bei der SolarCraft AG!) und nennen Sie je zwei Vor- und Nachteile der Rechtsform AG.',
        solution:
          'a) Wert je Aktie = 80.000 € / 1.600 = 50 €.\n40 % der Aktien = 640 Stück → Eigenkapitalzufluss = 640 × 50 € = 32.000 € (Clara behält 60 % = 960 Aktien = 48.000 €).\n\nb) Mindestgrundkapital einer AG: 50.000 €.\nSperrminorität: 25 % + 1 Aktie → bei 1.600 Aktien sind das 400 + 1 = 401 Aktien. Damit kann ein Aktionär wichtige Beschlüsse mit 75-%-Mehrheit (z. B. Satzungsänderungen) verhindern.\nVorteile AG: einfache Beschaffung hoher Eigenkapitalbeträge über viele kleine Anleger; Haftung auf Gesellschaftsvermögen beschränkt (Privatvermögen der Aktionäre geschützt).\nNachteile AG: aufwendige/teure Gründung (mind. 50.000 €, Notar); hoher Verwaltungsaufwand durch 3 Organe (Vorstand, Aufsichtsrat, Hauptversammlung) und strenge Publizitätspflichten.',
        rubric: [
          { points: 2, text: 'Wert je Aktie korrekt berechnet: 80.000 € / 1.600 = 50 €' },
          { points: 2, text: '40 %-Anteil (640 Aktien) und Kapitalzufluss (32.000 €) korrekt berechnet' },
          { points: 3, text: 'Mindestgrundkapital (50.000 €) und Sperrminorität (25 % + 1 Aktie = 401 Aktien → verhindert Satzungsänderungen) erklärt' },
          { points: 3, text: 'Je zwei zutreffende Vorteile und Nachteile der Rechtsform AG genannt' }
        ]
      },
      {
        title: 'Aktienarten sowie Rechte und Pflichten eines Aktionärs',
        operator: 'Unterscheiden & Nennen Sie',
        points: 10,
        prompt: 'a) Unterscheiden Sie präzise zwischen (1) Stamm- und Vorzugsaktien (inkl. Ausnahmeregelung beim Stimmrecht!) sowie (2) Namens- und vinkulierten Namensaktien (mit Praxisbeispiel und Grund).\nb) Nennen Sie vier gesetzliche Rechte und die zwei Pflichten eines Aktionärs.',
        solution:
          'a)\n(1) Stammaktie: normale Rechte inkl. Stimmrecht auf der Hauptversammlung. Vorzugsaktie: höhere bzw. bevorzugte Dividende, dafür Verzicht auf das Stimmrecht. Ausnahme: Fällt die Vorzugsdividende mindestens 2 Jahre hintereinander aus, lebt das Stimmrecht wieder auf!\n(2) Namensaktie: Aktionär wird namentlich ins Aktienregister eingetragen (Übertragung durch Umschreibung). Vinkulierte Namensaktie: Eigentumsübertragung erfordert zusätzlich die Zustimmung der AG → Schutz vor feindlichen Übernahmen oder Einhaltung gesetzlicher Quoten (Beispiel: Lufthansa AG muss >50 % in deutschem Besitz bleiben wegen internationaler Luftverkehrsrechte).\n\nb) Vier Rechte (aus 6): Dividendenrecht (§ 58 IV AktG), Teilnahme an der HV (§ 118), Stimmrecht (§ 134), Auskunftsrecht (§ 131), Bezugsrecht auf junge Aktien (§ 186), Anteil am Liquidationserlös (§ 271).\nZwei Pflichten: (1) Leistung der Einlage (Nennwert/Anteil + ggf. Agio), (2) Verlustbeteiligung (begrenzt auf den vollständigen Wertverlust der Aktien bis 0 € – keine Nachschusspflicht).',
        rubric: [
          { points: 3, text: 'Stamm- vs. Vorzugsaktie inkl. 2-Jahres-Ausnahmeregel beim Stimmrecht sauber erklärt' },
          { points: 3, text: 'Namens- vs. vinkulierte Namensaktie (Zustimmung der AG, Übernahmeschutz, z. B. Lufthansa) erklärt' },
          { points: 2, text: 'Mindestens 4 Aktionärsrechte korrekt benannt' },
          { points: 2, text: 'Beide Pflichten (Einlage inkl. ggf. Agio + begrenzte Verlustbeteiligung) genannt' }
        ]
      },
      {
        title: 'Anlageberatung nach Magischem Dreieck & Risikoanalyse',
        operator: 'Beurteilen & Begründen Sie',
        points: 10,
        data: 'Fall Familie Weber:\nFamilie Weber möchte 25.000 €, die sie in 18 Monaten sicher für einen Autokauf benötigt, komplett in die Aktie eines einzigen jungen US-Startups anlegen. Herr Weber argumentiert: „Die Firma hat letztes Jahr trotz Verlust eine Dividende gezahlt – also gibt es hier kein Dividendenrisiko!“',
        prompt: 'a) Beurteilen Sie diese geplante Anlage anhand aller drei Ziele des Magischen Dreiecks und nennen Sie alle vier relevanten Risikoarten dieser Anlage.\nb) Widerlegen Sie Herrn Webers Aussage zum Dividendenrisiko und erklären Sie, wie man das Risiko einer Aktienanlage grundsätzlich sinnvoll reduziert.',
        solution:
          'a) Magisches Dreieck:\n• Rendite: langfristig hohe Renditechance (Kursgewinne + Dividenden), aber kurzfristig extrem unsicher.\n• Sicherheit: SEHR NIEDRIG (Einzelaktie eines jungen Startups + nur 18 Monate Horizont → hohes Verlustrisiko genau zum Autokauf-Termin!).\n• Liquidität: an der Börse täglich handelbar, ABER bei Kurseinbruch nur mit hohem Verlust verkäuflich → für kurzfristig benötigtes Geld (18 Monate) ungeeignet!\nVier Risikoarten: Kursrisiko, Dividendenrisiko, Insolvenzrisiko (Totalverlust) und Währungsrisiko (da US-Aktie in USD!).\n\nb) Dividende trotz Verlust: Das Unternehmen hat die Dividende aus Rücklagen (Substanz) gezahlt, um Aktionäre bei Laune zu halten und den Kurs zu stützen. Das Dividendenrisiko entfällt dadurch NICHT – Rücklagen sind irgendwann aufgebraucht, sodass die Dividende gekürzt oder komplett gestrichen werden kann.\nRisikoreduktion: Diversifikation (Streuung über viele Aktien, Branchen und Regionen) + langfristiger Anlagehorizont (mind. 5–10 Jahre, nicht 18 Monate!).',
        rubric: [
          { points: 3, text: 'Alle 3 Ziele des Magischen Dreiecks (Rendite, Sicherheit, Liquidität) auf den 18-Monats-Fall angewendet' },
          { points: 3, text: 'Alle 4 Risikoarten korrekt genannt (Kurs-, Dividenden-, Insolvenz- und Währungsrisiko wegen US-Aktie)' },
          { points: 2, text: 'Dividende trotz Verlust (aus Rücklagen) richtig erklärt und Dividendenrisiko begründet widerlegt' },
          { points: 2, text: 'Diversifikation und langfristigen Anlagehorizont als Gegenmaßnahmen genannt' }
        ]
      }
    ]
  },

  /* ========================================================================
     PVM KLAUSUR 2 (Block 2: Börse, Segmente, Indizes & Meistausführungsprinzip)
     ======================================================================== */
  {
    id: 'pvm-k1-ex2',
    chapterId: 'pvm-k1',
    level: 'schwer',
    durationMinutes: 45,
    title: 'Klassenarbeit 2: Börse, Marktsegmente, Free Float & Einheitskurs',
    focus: 'Block 2 (A2.01, A2.02 & Buch S. 189–197): XETRA/Tradegate, BaFin, Scale/General/Prime, Free Float & Orderbuch-Kursbildung.',
    tasks: [
      {
        title: 'Börsenhandel, Rechtsgeschäfte & Insiderhandel',
        operator: 'Erklären & Abgrenzen Sie',
        points: 8,
        prompt: 'a) Unterscheiden Sie XETRA und Tradegate (je 2 Merkmale) sowie Verpflichtungs- und Erfüllungsgeschäft beim Aktienkauf (inkl. Rolle von Clearstream).\nb) Erklären Sie, was Insiderhandel ist, welche Behörde ihn in Deutschland überwacht und warum er strafbar ist.',
        solution:
          'a) XETRA vs. Tradegate:\n• XETRA: voll elektronisches Orderbuch-Handelssystem der Deutschen Börse AG, über 90 % des deutschen Aktienumsatzes, sehr enge Spreads (Handelszeit 9:00–17:30 Uhr).\n• Tradegate: auf Privatanleger spezialisiert, sehr lange Handelszeiten (8:00–22:00 Uhr), oft geringere Ordergebühren, ABER außerhalb der XETRA-Zeiten teils breitere Spreads (Limit-Order nutzen!).\nVerpflichtungsgeschäft = Abschluss des Kaufvertrags an der Börse über die Depotbanken (Einigung über Art, Menge, Preis).\nErfüllungsgeschäft = tatsächliche Lieferung der Wertpapiere gegen Kaufpreiszahlung außerhalb der Börse über die Wertpapiersammelbank (Clearstream Banking AG).\n\nb) Insiderhandel: Kauf/Verkauf von Wertpapieren unter Ausnutzung nicht öffentlich bekannter, kursrelevanter Insiderinformationen (z. B. geplante Übernahme, Gewinnwarnung). Überwachung durch die BaFin (Basis: EU-Marktmissbrauchsverordnung / MMVO). Verboten (bis 5 Jahre Freiheitsstrafe), weil er die Chancengleichheit und das Vertrauen aller Anleger in faire Kapitalmärkte zerstört.',
        rubric: [
          { points: 2, text: 'XETRA und Tradegate mit je klaren Merkmalen unterschieden' },
          { points: 3, text: 'Verpflichtungs- vs. Erfüllungsgeschäft inkl. Clearstream sauber abgegrenzt' },
          { points: 3, text: 'Insiderhandel definiert, BaFin genannt und Verbot mit Vertrauens-/Chancengleichheit begründet' }
        ]
      },
      {
        title: 'Marktsegmente & Transparenzlevels der Deutschen Börse',
        operator: 'Prüfen & Empfehlen Sie',
        points: 8,
        data: 'Fall CloudWave GmbH → AG:\n• Unternehmensalter: 2 Jahre\n• Jahresumsatz: 18 Mio. €\n• Mitarbeiterzahl: 45\n• Kumuliertes Eigenkapital vor Börsengang: 7 Mio. €',
        prompt: 'a) Prüfen Sie begründet, ob die CloudWave AG bereits im Regulierten Markt zugelassen werden kann, und empfehlen Sie das passende Segment/Transparenzlevel (mit konkreten Kennzahlen-Grenzen).\nb) Welche zusätzlichen Pflichten müsste das Unternehmen später im Prime Standard erfüllen, um für die DAX-Familie (DAX/MDAX/SDAX/TecDAX) infrage zu kommen?',
        solution:
          'a) Zulassung Regulierter Markt: NEIN! Voraussetzung für den EU-regulierten Markt sind u. a. mind. 3 Jahre Unternehmensbestand (CloudWave ist erst 2 Jahre alt!), mind. 1,25 Mio. € voraussichtlicher Kurswert und mind. 25 % Streubesitz.\nEmpfehlung: Open Market (Freiverkehr / privatregulierter Markt) → Transparenzlevel „Scale“! Alle Scale-Kriterien sind erfüllt: Umsatz > 10 Mio. € (18 Mio. € ✓), Mitarbeiter > 20 (45 ✓) und kumuliertes Eigenkapital vor Börsengang > 5 Mio. € (7 Mio. € ✓).\n\nb) Prime Standard (Voraussetzung für DAX-Indizes): Quartalsberichte / Zwischenberichte, internationale Rechnungslegung (IFRS), Ad-hoc-Mitteilungen und Geschäftsberichte auch auf Englisch, Unternehmenskalender sowie mindestens eine Analystenkonferenz pro Jahr.',
        rubric: [
          { points: 3, text: 'Regulierten Markt begründet abgelehnt (3-Jahres-Frist verfehlt; weitere Kriterien ≥1,25 Mio. € / ≥25 % genannt)' },
          { points: 3, text: 'Open Market / Scale empfohlen und alle 3 Schwellenwerte (>10 Mio. € Umsatz, >20 MA, >5 Mio. € EK) geprüft' },
          { points: 2, text: 'Zusatzpflichten des Prime Standard (Quartalsberichte, Englisch/Ad-hoc, Analystenkonferenz) benannt' }
        ]
      },
      {
        title: 'Free-Float-Marktkapitalisierung & Kurs- vs. Performanceindex',
        operator: 'Berechnen & Erklären Sie',
        points: 6,
        data: 'SüdWind AG:\n• Gesamtzahl Aktien: 600.000 Stück\n• Aktueller Börsenkurs: 25,00 €\n• Festbesitz der Gründerfamilie: 20 %',
        prompt: 'a) Berechnen Sie die Free-Float-Marktkapitalisierung der SüdWind AG.\nb) Erklären Sie den Unterschied zwischen einem Kursindex (Preisindex) und einem Performanceindex (wie dem DAX).',
        solution:
          'a) Streubesitz (Free Float) = 100 % − 20 % = 80 % → 600.000 × 0,80 = 480.000 frei handelbare Aktien.\nFree-Float-Marktkapitalisierung = 480.000 × 25,00 € = 12.000.000 € (12 Mio. €).\n\nb) Kursindex (Preisindex): bildet ausschließlich die reine Kurs-/Preisentwicklung der enthaltenen Aktien ab; Dividenden bleiben unberücksichtigt (z. B. Dow Jones, Euro STOXX 50).\nPerformanceindex: rechnet laufende Erträge wie Dividenden und Bezugsrechtserlöse mit ein (fiktive Wiederanlage), wodurch der Indexstand langfristig deutlich höher ausfällt (z. B. DAX).',
        rubric: [
          { points: 3, text: 'Festbesitz (20 %) abgezogen → 480.000 Streubesitz-Aktien × 25 € = 12.000.000 € korrekt berechnet' },
          { points: 3, text: 'Kursindex (ohne Dividenden) vs. Performanceindex (inkl. Dividenden/Bezugsrechte, z. B. DAX) sauber erklärt' }
        ]
      },
      {
        title: 'Ermittlung des Einheitskurses nach dem Meistausführungsprinzip',
        operator: 'Berechnen & Beurteilen Sie',
        points: 10,
        data: 'Orderbuch MedTech AG:\nKaufaufträge (Nachfrage):                 Verkaufsaufträge (Angebot):\n• 1.500 Stk. billigst                     • 1.000 Stk. bestens\n• 2.000 Stk. Limit 42 €                   • 1.500 Stk. Limit 39 €\n• 2.500 Stk. Limit 41 €                   • 2.500 Stk. Limit 40 €\n• 3.000 Stk. Limit 40 €                   • 2.000 Stk. Limit 41 €\n• 2.000 Stk. Limit 39 €                   • 3.000 Stk. Limit 42 €',
        prompt: 'a) Stellen Sie die kumulierte Nachfrage, das kumulierte Angebot sowie die ausführbare Stückzahl für die Kurse 42 €, 41 €, 40 € und 39 € auf.\nb) Bestimmen Sie den Einheitskurs, die gehandelte Stückzahl und den Gesamtumsatz in Euro.\nc) Prüfen Sie, ob der Markt vollständig geräumt wird (Art und Höhe eines möglichen Überhangs angeben!).',
        solution:
          'a) Kumulierungstabelle:\n• 42 €: kum. Kauf = 1.500 + 2.000 = 3.500 | kum. Verkauf = 1.000+1.500+2.500+2.000+3.000 = 10.000 → Umsatzmenge = 3.500 Stk. (147.000 €)\n• 41 €: kum. Kauf = 3.500 + 2.500 = 6.000 | kum. Verkauf = 1.000+1.500+2.500+2.000 = 7.000 → Umsatzmenge = 6.000 Stk. (246.000 €)\n• 40 €: kum. Kauf = 6.000 + 3.000 = 9.000 | kum. Verkauf = 1.000+1.500+2.500 = 5.000 → Umsatzmenge = 5.000 Stk. (200.000 €)\n• 39 €: kum. Kauf = 9.000 + 2.000 = 11.000 | kum. Verkauf = 1.000+1.500 = 2.500 → Umsatzmenge = 2.500 Stk. (97.500 €)\n\nb) Einheitskurs nach Meistausführungsprinzip = 41 € (höchste ausführbare Stückzahl = 6.000 Stück; Gesamtumsatz = 6.000 × 41 € = 246.000 €).\n\nc) Markt wird NICHT vollständig geräumt: Bei 41 € stehen 6.000 Stk. Nachfrage 7.000 Stk. Angebot gegenüber → Angebotsüberhang von 1.000 Stück (Kurszusatz „bB“ – bezahlt Brief).',
        rubric: [
          { points: 4, text: 'Kumulierte Nachfrage (3.500 / 6.000 / 9.000 / 11.000) und kumuliertes Angebot (10.000 / 7.000 / 5.000 / 2.500) korrekt' },
          { points: 2, text: 'Ausführbare Stückzahlen je Kurs korrekt bestimmt (min aus Nachfrage & Angebot)' },
          { points: 2, text: 'Einheitskurs 41 €, 6.000 Stück und Umsatz 246.000 € korrekt genannt' },
          { points: 2, text: 'Angebotsüberhang von 1.000 Stück (nicht geräumt / bB) richtig ermittelt' }
        ]
      }
    ]
  },

  /* ========================================================================
     PVM KLAUSUR 3 (Block 3: Kurseinflussfaktoren, Börsenzyklus & Orderzusätze)
     ======================================================================== */
  {
    id: 'pvm-k1-ex3',
    chapterId: 'pvm-k1',
    level: 'schwer',
    durationMinutes: 45,
    title: 'Klassenarbeit 3: Kurseinflussfaktoren, Börsenzyklus & Orderzusätze',
    focus: 'Block 3 (Blätter 1–2.7 & Orderzusätze): exD, Kapitalerhöhung/exBR, Volatilität im Crash, Börsenzyklus & Orderzusätze Kauf/Verkauf.',
    tasks: [
      {
        title: 'Dividendenabschlag (exD), Thesaurierung & Kapitalerhöhung (exBR)',
        operator: 'Berechnen & Erläutern Sie',
        points: 10,
        data: 'Die Aktie der BauSüd AG notiert am Tag der Hauptversammlung bei 64,00 €. Es wird eine Dividende von 3,20 € je Aktie beschlossen.',
        prompt: 'a) Berechnen Sie den rechnerischen Kurs am Tag nach der Hauptversammlung („exD“) und begründen Sie diesen Kursrückgang wirtschaftlich. Nennen Sie als Gegenpol die „Thesaurierung“.\nb) Erläutern Sie, wie sich eine Kapitalerhöhung (Ausgabe junger Aktien) auf den Kurs auswirkt („exBR“) und wie Altaktionäre geschützt werden.',
        solution:
          'a) Rechnerischer Kurs exD = 64,00 € − 3,20 € = 60,80 €.\nBegründung: Durch die Dividendenausschüttung fließt Eigenkapital (Substanz) aus dem Unternehmen ab; das Unternehmen ist rechnerisch genau um diesen Betrag weniger wert (oft holt der Kurs den Abschlag später wieder auf).\nGegenpol Thesaurierung: Gewinne werden nicht ausgeschüttet, sondern im Unternehmen einbehalten (Selbstfinanzierung/Wachstum → besonders typisch bei Wachstumsunternehmen).\n\nb) Kapitalerhöhung: Durch die Ausgabe neuer (junger) Aktien steigt die Aktienanzahl; der Unternehmenswert verteilt sich auf mehr Anteile (Verwässerungseffekt) und junge Aktien werden meist unter Börsenkurs ausgegeben → Kursabschlag „exBR“ (ohne Bezugsrecht).\nSchutz der Altaktionäre: Gesetzliches Bezugsrecht (14 Tage Frist) → sie können entweder junge Aktien im bisherigen Verhältnis nachkaufen (Stimmrechtsanteil bleibt gleich) ODER das Bezugsrecht an der Börse verkaufen (finanzieller Ausgleich für den Kursrückgang).',
        rubric: [
          { points: 2, text: 'exD-Kurs korrekt berechnet: 64,00 € − 3,20 € = 60,80 €' },
          { points: 3, text: 'Substanz-/Eigenkapitalabfluss begründet und Thesaurierung als Gegenpol erklärt' },
          { points: 2, text: 'Verwässerungseffekt & Kursabschlag exBR bei Kapitalerhöhung erklärt' },
          { points: 3, text: 'Schutz durch 14-tägiges Bezugsrecht (Nachkauf vs. Verkauf als Ausgleich) vollständig erläutert' }
        ]
      },
      {
        title: 'Börsenzyklus in der Rezession & Volatilität bei Crashs',
        operator: 'Erklären Sie',
        points: 10,
        prompt: 'a) Erklären Sie das scheinbare Paradoxon, warum Aktienkurse oft schon mitten in einer wirtschaftlichen Rezession wieder zu steigen beginnen (Vorlauf der Börse & Rolle der Notenbanken!).\nb) Begründen Sie, warum gerade liquide deutsche Standardwerte (DAX) in internationalen Krisen/Crashs oft unter besonders starkem Verkaufsdruck stehen.',
        solution:
          'a) Börse läuft der Realwirtschaft ca. 6–9 Monate voraus (Anleger handeln Zukunftserwartungen, nicht die Vergangenheit).\nIn einer Rezession greifen Notenbanken (z. B. EZB/Fed) ein: Sie senken die Zinsen und erhöhen die Geldmenge/Liquidität, um die Konjunktur anzukurbeln.\nFolge: Festverzinsliche Anlagen (Anleihen/Tagesgeld) werden unattraktiv → viel frisches Kapital sucht Rendite und fließt frühzeitig zurück in Aktien → Kurse drehen bereits vor dem realwirtschaftlichen Aufschwung nach oben!\n\nb) Verkaufsdruck bei deutschen Standardwerten im Crash: Internationale Großanleger benötigen in Krisen extrem schnell flüssiges Geld (Liquidität). Deutsche Standardwerte sind hoch liquide und bieten einen entscheidenden technischen Vorteil: Kauf-/Verkaufsgeschäfte werden innerhalb von nur 2 Bankarbeitstagen abgewickelt (Geld steht sofort bereit) – deshalb werden sie weltweit zuerst verkauft, was die Kurse kurzfristig stark drückt (hohe Volatilität).',
        rubric: [
          { points: 3, text: 'Vorlauf der Börse (Zukunftserwartungen, ca. 6–9 Monate vor der Konjunktur) erklärt' },
          { points: 3, text: 'Notenbank-Reaktion (Zinssenkung + Liquidität → Anleihen unattraktiv → Kapital fließt in Aktien) schlüssig dargestellt' },
          { points: 4, text: 'Crash-Verkaufsdruck bei deutschen Standardwerten über hohe Liquidität & schnelle Abwicklung in 2 Bankarbeitstagen begründet' }
        ]
      },
      {
        title: 'Praxisfälle zu Kauf- und Verkaufs-Orderzusätzen',
        operator: 'Entscheiden & Begründen Sie',
        points: 12,
        data: 'Aktueller Börsenkurs der RoboTech AG: 80,00 €.',
        prompt: 'Wählen Sie für jeden Anleger den exakt passenden Orderzusatz (mit konkretem Wert) und erklären Sie kurz die Funktionsweise:\na) Max möchte erst einsteigen, wenn die Aktie einen Aufwärtstrend bestätigt und über 86 € ausbricht – er will aber maximal 88 € zahlen.\nb) Lisa hat die Aktie bei 60 € gekauft. Sie möchte ihren Gewinn nach unten absichern, falls der Kurs auf 74 € fällt, und dann sofort zum nächstmöglichen Kurs verkaufen.\nc) Tom findet 80 € zu teuer und möchte die Aktie nur kaufen, wenn sie auf höchstens 72 € fällt.\nd) Erklären Sie das spezifische Risiko einer „Stop-Loss-Limit-Order“ im Vergleich zu einer normalen „Stop-Loss-Order“.',
        solution:
          'a) Stop-Buy-Limit-Order (Stop-Marke: 86 €, Kauf-Limit: 88 €): Erst wenn der Kurs 86 € erreicht/überschreitet, wird eine limitierte Kauforder (max. 88 €) ausgelöst.\n\nb) Stop-Loss-Order (Stop-Marke: 74 €): Fällt der Kurs auf oder unter 74 €, wird automatisch eine unlimitierte Verkaufsorder („bestens“) erzeugt → sichert Gewinn ab / begrenzt weitere Verluste.\n\nc) Limitierte Kauforder / Kauf-Limit (Limit: 72 €): Kauf erfolgt nur, wenn der Kurs 72 € oder weniger beträgt (Höchstpreis); darüber keine Ausführung.\n\nd) Stop-Loss-Limit vs. Stop-Loss: Bei Stop-Loss-Limit wird nach Auslösung ein Mindestverkaufspreis gesetzt → Vorteil: Schutz vor extrem schlechtem Tiefstkurs bei plötzlichem Kurssturz. Risiko: Springt der Kurs über Nacht (Kurslücke) direkt unter das Limit, wird die Order NICHT ausgeführt und der Anleger bleibt auf weiter fallenden Kursen sitzen!',
        rubric: [
          { points: 3, text: 'Fall a: Stop-Buy-Limit (86 € / Limit 88 €) korrekt gewählt und erklärt' },
          { points: 3, text: 'Fall b: Stop-Loss (74 € → bestens-Verkauf) korrekt gewählt und erklärt' },
          { points: 3, text: 'Fall c: Kauf-Limit-Order (72 € als Höchstpreis) korrekt gewählt und erklärt' },
          { points: 3, text: 'Fall d: Vor- und Nachteil der Stop-Loss-Limit-Order (Schutz vor Tiefstkurs vs. Risiko der Nicht-Ausführung) sauber erklärt' }
        ]
      }
    ]
  },

  /* ========================================================================
     PVM KLAUSUR 4 (Block 4: Fundamentalanalyse, Kennzahlen & Nutzwertanalyse)
     ======================================================================== */
  {
    id: 'pvm-k1-ex4',
    chapterId: 'pvm-k1',
    level: 'schwer',
    durationMinutes: 60,
    title: 'Klassenarbeit 4: Fundamentalanalyse, Kennzahlen & Nutzwertanalyse',
    focus: 'Block 4 (Buch S. 199–202 & Fall Ernst Bartels): Innerer Wert, Global-/Branchenanalyse, R_Div, KGV, Cashflow/KCV & Bewertungstabelle.',
    tasks: [
      {
        title: 'Innerer Wert, Globalanalyse & Branchenanalyse',
        operator: 'Erklären & Anwenden Sie',
        points: 8,
        prompt: 'a) Erklären Sie das Grundprinzip der Fundamentalanalyse anhand des Vergleichs von „innerem Wert“ und „aktuellem Börsenkurs“ (wann liegt eine Kauf-, wann eine Verkaufsempfehlung vor?).\nb) Nennen Sie die vier zentralen Einflussgrößen der Globalanalyse und erklären Sie den Unterschied zwischen zyklischen und nicht-zyklischen Branchen anhand je eines Beispiels.',
        solution:
          'a) Die Fundamentalanalyse ermittelt anhand betriebs- und volkswirtschaftlicher Daten den „inneren“ (fairen) Wert einer Aktie:\n• Innerer Wert > Börsenkurs → Aktie ist UNTERBEWERTET → Kaufempfehlung (Kurspotenzial nach oben).\n• Innerer Wert < Börsenkurs → Aktie ist ÜBERBEWERTET → Verkaufsempfehlung / nicht kaufen.\n\nb) Vier Einflussgrößen der Globalanalyse: Konjunkturentwicklung (BIP), Zinsniveau, Geldmenge und Preisentwicklung (Inflation).\nZyklische Branchen hängen stark von der Konjunktur ab (z. B. Automobilbau, Bau, Tourismus/Airlines wie TUI/Lufthansa – boomen im Aufschwung, brechen in der Krise ein).\nNicht-zyklische (defensive) Branchen werden auch in Krisen nachgefragt (z. B. Grundnahrungsmittel, Pharma/Gesundheit, Energieversorgung).',
        rubric: [
          { points: 3, text: 'Innerer Wert vs. Börsenkurs exakt richtig herum erklärt (Innerer Wert > Kurs = unterbewertet = Kauf; umgekehrt = überbewertet = Verkauf)' },
          { points: 2, text: 'Alle 4 Größen der Globalanalyse genannt (Konjunktur, Zinsen, Geldmenge, Preise)' },
          { points: 3, text: 'Zyklische vs. nicht-zyklische Branchen sauber unterschieden inkl. passender Beispiele' }
        ]
      },
      {
        title: 'Kennzahlen berechnen & vergleichen (AlpenVolt AG vs. NordGrid AG)',
        operator: 'Berechnen & Beurteilen Sie',
        points: 12,
        data: 'AlpenVolt AG:\n• Börsenkurs: 48,00 € | Dividende/Aktie: 1,92 € | erwarteter Gewinn/Aktie: 4,00 €\n• Cashflow-Angaben je Aktie: Gewinn nach Steuern 3,80 €, Abschreibungen 2,50 €, Zuschreibungen 0,30 €, Erhöhung langfr. Rückstellungen 0,40 €\n\nNordGrid AG:\n• Börsenkurs: 75,00 € | Dividende/Aktie: 1,50 € | erwarteter Gewinn/Aktie: 3,00 € | Cashflow/Aktie: 6,00 €\n\nBranchendurchschnitt: Dividendenrendite 2,80 % | KGV 16,0 | KCV 9,5',
        prompt: 'a) Berechnen Sie zuerst den Cashflow je Aktie der AlpenVolt AG nach dem offiziellen Schema.\nb) Berechnen Sie für beide Unternehmen Dividendenrendite, KGV und KCV (mit Formel/Rechenweg!).\nc) Beurteilen Sie beide Aktien im Vergleich zueinander und zum Branchendurchschnitt.',
        solution:
          'a) Cashflow je Aktie (AlpenVolt AG):\nGewinn nach Steuern (3,80 €) + Abschreibungen (2,50 €) − Zuschreibungen (0,30 €) + Erhöhung langfr. Rückstellungen (0,40 €) = 6,40 €.\n\nb) Kennzahlen:\nAlpenVolt AG:\n• Dividendenrendite = (1,92 × 100) / 48,00 = 4,00 %\n• KGV = 48,00 / 4,00 = 12,00\n• KCV = 48,00 / 6,40 = 7,50\n\nNordGrid AG:\n• Dividendenrendite = (1,50 × 100) / 75,00 = 2,00 %\n• KGV = 75,00 / 3,00 = 25,00\n• KCV = 75,00 / 6,00 = 12,50\n\nc) Beurteilung: Die AlpenVolt AG schneidet in ALLEN drei Kennzahlen deutlich besser ab als die NordGrid AG UND besser als der Branchendurchschnitt: deutlich höhere Verzinsung (4,00 % > 2,80 % > 2,00 %), wesentlich günstigeres KGV (12,00 < 16,0 < 25,00) und stärkeres/günstigeres KCV (7,50 < 9,5 < 12,50 → hohe Selbstfinanzierungskraft).',
        rubric: [
          { points: 3, text: 'Cashflow je Aktie der AlpenVolt AG nach Schema korrekt berechnet: 3,80 + 2,50 − 0,30 + 0,40 = 6,40 €' },
          { points: 3, text: 'AlpenVolt AG korrekt berechnet: R_Div = 4,00 %, KGV = 12,00, KCV = 7,50' },
          { points: 3, text: 'NordGrid AG korrekt berechnet: R_Div = 2,00 %, KGV = 25,00, KCV = 12,50' },
          { points: 3, text: 'Schlüssige Beurteilung beider Aktien im direkten Vergleich und zum Branchenschnitt (höhere R_Div besser; niedrigeres KGV & KCV günstiger)' }
        ]
      },
      {
        title: 'Entscheidungsbewertungstabelle (Nutzwertanalyse) & kritische Reflexion',
        operator: 'Berechnen & Reflektieren Sie',
        points: 16,
        data: 'Anlageentscheidung (3 Energie-Aktien, Gewichtung: KGV 40 %, Dividendenrendite 35 %, KCV 25 %):\n• AlpenVolt AG:  KGV = 4 Pkt. | R_Div = 5 Pkt. | KCV = 4 Pkt.\n• NordGrid AG:   KGV = 2 Pkt. | R_Div = 2 Pkt. | KCV = 2 Pkt.\n• SolarPeak AG:  KGV = 5 Pkt. | R_Div = 1 Pkt. | KCV = 4 Pkt.',
        prompt: 'a) Berechnen Sie für alle drei Aktien die gewichteten Teilpunkte sowie die Gesamtpunktzahl und erstellen Sie eine klare Rangfolge.\nb) Formulieren Sie eine begründete Empfehlung.\nc) Reflektieren Sie das Verfahren kritisch: Nennen Sie drei konkrete Grenzen der Nutzwertanalyse und ergänzen Sie zwei qualitative Faktoren, die vor dem Kauf unbedingt noch geprüft werden müssen.',
        solution:
          'a) Berechnung (Gewichtung × Punkte):\n• AlpenVolt AG:  (0,40×4) + (0,35×5) + (0,25×4) = 1,60 + 1,75 + 1,00 = 4,35 Punkte → Platz 1\n• SolarPeak AG:  (0,40×5) + (0,35×1) + (0,25×4) = 2,00 + 0,35 + 1,00 = 3,35 Punkte → Platz 2\n• NordGrid AG:   (0,40×2) + (0,35×2) + (0,25×2) = 0,80 + 0,70 + 0,50 = 2,00 Punkte → Platz 3\n\nb) Empfehlung: Auf Basis dieser Nutzwertanalyse ist die AlpenVolt AG klarer Favorit (4,35 Punkte), da sie ein sehr günstiges KGV/KCV mit der mit Abstand besten Dividendenrendite kombiniert (SolarPeak hat zwar KGV 5, schüttet aber fast keine Dividende aus).\n\nc) Kritische Reflexion (3 Grenzen):\n1. Subjektivität: Sowohl die Gewichtung (40/35/25 %) als auch die Punktevergabe (1–5) sind subjektiv und können das Ergebnis stark verzerren.\n2. Vergangenheits-/Schätzdaten: Kennzahlen basieren oft auf geschätzten Gewinnen oder Vorjahresdaten (keine Garantie für die Zukunft).\n3. Keine Diversifikation & kein Timing: Alle 3 Aktien stammen aus derselben Branche (Klumpenrisiko!) und die Tabelle sagt nicht, wann der beste Einstiegszeitpunkt ist (Chartanalyse fehlt).\nQualitative Faktoren (z. B.): Qualität des Managements, Innovationskraft/Marktstellung, politische/regulatorische Rahmenbedingungen (Energiewende), ESG-Risiken.',
        rubric: [
          { points: 6, text: 'Alle 3 Gesamtpunktzahlen korrekt berechnet (AlpenVolt 4,35 | SolarPeak 3,35 | NordGrid 2,00) + richtige Rangfolge' },
          { points: 2, text: 'Begründete Anlageempfehlung aus dem Ergebnis abgeleitet' },
          { points: 5, text: 'Mindestens 3 fundierte kritische Grenzen der Nutzwertanalyse genannt (Subjektivität, Schätzdaten, Klumpenrisiko/kein Timing)' },
          { points: 3, text: 'Mindestens 2 relevante qualitative Unternehmensfaktoren ergänzt' }
        ]
      }
    ]
  },

  /* ========================================================================
     PVM KLAUSUR 5 (Meister-Gesamt-Klausur BPE 4: Alle Blöcke 1–4 + Charts)
     ======================================================================== */
  {
    id: 'pvm-k1-ex5',
    chapterId: 'pvm-k1',
    level: 'meister',
    durationMinutes: 60,
    title: 'Klassenarbeit 5 (Gesamt-Check BPE 4): Alle Blöcke 1–4 & Chartformationen',
    focus: 'Komplette BPE-4-Abschlussklausur auf Meister-Niveau: AG-Rechte, Free Float & Segmente, Kennzahlen + Orderstrategie & Flagge/Wimpel/Keil!',
    tasks: [
      {
        title: 'Aktionärsstellung, Kapitalerhöhung & Stimmrecht',
        operator: 'Erläutern Sie',
        points: 8,
        prompt: 'Ein Großaktionär hält genau 25 % der Stammaktien einer AG. Er behauptet: „Damit habe ich eine Sperrminorität, und falls die AG neue Aktien ausgibt, kann ich nicht verwässert werden.“\nPrüfen Sie beide Teile seiner Aussage präzise (inkl. Bezugsrecht & exBR) und grenzen Sie seine Stammaktien von Vorzugsaktien ab.',
        solution:
          '1. Sperrminorität: FALSCH! Genau 25 % reichen NICHT aus, um eine 75-%-Mehrheit bei Satzungsänderungen zu blockieren – erforderlich sind 25 % + 1 Aktie (mehr als 25 %).\n2. Kapitalerhöhung / Verwässerung: Ohne Handeln würde sein Anteil durch junge Aktien verwässert und der Kurs fällt um den Bezugsrechtsabschlag (exBR). Sein gesetzliches Bezugsrecht (§ 186 AktG, 14-Tage-Frist) schützt ihn aber: Nur wenn er seine Bezugsrechte auch AUSÜBT (junge Aktien nachkauft), bleibt sein Stimmrechtsanteil konstant; verkauft er das Bezugsrecht, erhält er zwar finanziellen Ausgleich, sein prozentualer Anteil sinkt aber.\n3. Abgrenzung Vorzugsaktie: Stammaktien gewähren Stimmrecht; Vorzugsaktien bieten höhere/bevorzugte Dividende ohne Stimmrecht (Ausnahme: Stimmrecht lebt nach 2 Jahren Dividendenausfall wieder auf).',
        rubric: [
          { points: 2, text: 'Fehler bei 25 % erkannt: Sperrminorität erfordert 25 % + 1 Aktie' },
          { points: 3, text: 'Bezugsrecht (§ 186 AktG, 14 Tage, exBR) differenziert erklärt: Stimmrechtsquote bleibt nur bei Ausübung erhalten' },
          { points: 3, text: 'Stamm- vs. Vorzugsaktie inkl. 2-Jahres-Regel sauber abgegrenzt' }
        ]
      },
      {
        title: 'Börsensegmente, Free Float & Index-Typen',
        operator: 'Berechnen & Vergleichen Sie',
        points: 10,
        data: 'Die BioPulse AG (Prime Standard) hat 2.000.000 Stückaktien zu einem Kurs von 40,00 €. Ein strategischer Ankerinvestor hält dauerhaft 35 % der Anteile.',
        prompt: 'a) Berechnen Sie die Free-Float-Marktkapitalisierung der BioPulse AG.\nb) Erläutern Sie, warum die Notierung im Prime Standard für einen möglichen Aufstieg in den MDAX/DAX zwingend nötig ist (3 konkrete Pflichten nennen).\nc) Erklären Sie, warum ein Anleger den DAX (Performanceindex) nicht direkt 1:1 mit dem Euro STOXX 50 (Kursindex) vergleichen darf.',
        solution:
          'a) Free Float = 100 % − 35 % = 65 % → 2.000.000 × 0,65 = 1.300.000 Aktien.\nFree-Float-Marktkapitalisierung = 1.300.000 × 40,00 € = 52.000.000 € (52 Mio. €).\n\nb) Prime Standard ist Pflicht für die DAX-Auswahlindizes (DAX/MDAX/SDAX/TecDAX), da er höchste internationale Transparenz garantiert: (1) Quartals-/Zwischenberichte, (2) Ad-hoc-Mitteilungen & Geschäftsberichte auch auf Englisch, (3) internationale Rechnungslegung (IFRS) + mind. 1 Analystenkonferenz pro Jahr.\n\nc) Vergleich DAX vs. Euro STOXX 50: Der DAX ist ein Performanceindex (Dividenden & Bezugsrechtserlöse werden fiktiv reinvestiert und steigern den Indexstand). Der Euro STOXX 50 ist ein reiner Kursindex (Dividenden fallen beim Abschlag exD aus dem Index heraus). Daher wirkt der DAX langfristig optisch deutlich stärker, ohne dass die reinen Kursgewinne zwingend höher sein müssen.',
        rubric: [
          { points: 3, text: 'Free-Float-Marktkapitalisierung korrekt berechnet: 1.300.000 × 40 € = 52 Mio. €' },
          { points: 4, text: 'Bedeutung Prime Standard für DAX-Familie + 3 konkrete Transparenzpflichten genannt' },
          { points: 3, text: 'Verzerrung beim Vergleich Performanceindex (inkl. Dividenden) vs. Kursindex (ohne Dividenden) sauber begründet' }
        ]
      },
      {
        title: 'Fundamental-Kennzahlen & passende Order-Strategie kombinieren',
        operator: 'Berechnen & Entwickeln Sie',
        points: 12,
        data: 'Kandidat „VeloDrive AG“:\n• Aktueller Kurs: 90,00 €\n• Erwarteter Gewinn je Aktie: 6,00 €\n• Ausgeschüttete Dividende je Aktie: 3,60 €\n• Cashflow je Aktie: 9,00 €',
        prompt: 'a) Berechnen und bewerten Sie KGV, Dividendenrendite und KCV der VeloDrive AG (DAX-Schnitt R_Div ca. 2–3 %, Branchen-KGV 19, Branchen-KCV 12).\nb) Ein Anleger möchte erst kaufen, wenn die Aktie einen charttechnischen Widerstand bei 95 € nach oben durchbricht (aber nicht teurer als 97 €). Nach dem Kauf möchte er das Verlustrisiko automatisch bei 82 € nach unten begrenzen.\nEntwickeln Sie die exakte zweistufige Order-Strategie (Fachbegriffe + Funktionsweise!).',
        solution:
          'a) Kennzahlen VeloDrive AG:\n• KGV = 90,00 / 6,00 = 15,00 (günstiger als Branchen-KGV 19 ✓)\n• Dividendenrendite = (3,60 × 100) / 90,00 = 4,00 % (über DAX-Schnitt von 2–3 % ✓)\n• KCV = 90,00 / 9,00 = 10,00 (günstiger als Branchen-KCV 12 ✓)\nFazit: Fundamental attraktiv und preiswert im Branchenvergleich!\n\nb) Zweistufige Order-Strategie:\n1. Einstieg: Stop-Buy-Limit-Order (Stop-Marke 95 €, Kauf-Limit 97 €) → wird erst bei Durchbruch ≥ 95 € aktiv, schützt aber gleichzeitig vor überteuerten Kursen über 97 €.\n2. Absicherung nach Kauf: Stop-Loss-Order (Stop-Marke 82 €) → fällt der Kurs auf oder unter 82 €, wird eine unlimitierte Verkaufsorder („bestens“) ausgelöst, um weitere Verluste zuverlässig zu begrenzen.',
        rubric: [
          { points: 4, text: 'KGV (15,00), Dividendenrendite (4,00 %) und KCV (10,00) fehlerfrei berechnet' },
          { points: 2, text: 'Alle drei Kennzahlen korrekt im Branchen-/DAX-Vergleich bewertet' },
          { points: 3, text: 'Einstiegsorder korrekt als Stop-Buy-Limit (95 € / Limit 97 €) beschrieben' },
          { points: 3, text: 'Absicherungsorder korrekt als Stop-Loss (82 € → bestens) beschrieben' }
        ]
      },
      {
        title: 'Technische Analyse (Chartformationen) & Synthese beider Analyseverfahren',
        operator: 'Unterscheiden & Begründen Sie',
        points: 10,
        prompt: 'a) Unterscheiden Sie geometrisch präzise Flagge, Wimpel und Keil (jeweils im Aufwärts- und Abwärtstrend!) und erklären Sie, was alle drei Formationen für die weitere Kursrichtung aussagen.\nb) Begründen Sie abschließend, warum professionelle Anleger Fundamentalanalyse und Technische Analyse häufig kombinieren statt nur eine Methode zu nutzen.',
        solution:
          'a) Alle drei sind trendbestätigende Formationen: Sie markieren eine kurze, gesunde „Auszeit“ nach einer steilen Kursbewegung (dämpfen Überhitzung), danach setzt sich der ursprüngliche Trend fort.\nGeometrische Unterscheidung:\n• Flagge: zwei PARALLELE Linien, GEGEN die Trendrichtung geneigt (im Aufwärtstrend leicht abwärts geneigt; im Abwärtstrend leicht aufwärts geneigt).\n• Wimpel: zwei AUFEINANDER ZULAUFENDE (konvergierende) Linien – BEIDE verlaufen NICHT horizontal (kleines symmetrisches Dreieck).\n• Keil: zwei konvergierende Linien, wobei EINE Linie WAAGERECHT verläuft (im Aufwärtstrend ist die OBERE Linie waagerecht; im Abwärtstrend ist die UNTERE Linie waagerecht).\n\nb) Kombination beider Verfahren:\n• Fundamentalanalyse beantwortet das „WAS“ (welche Unternehmen sind wirtschaftlich stark, günstig bewertet und langfristig substanzstark?).\n• Technische Analyse beantwortet das „WANN“ (Timing: wann ist ein günstiger Einstiegs- oder Ausstiegspunkt im aktuellen Markttrend?). Erst zusammen entsteht eine fundierte Anlageentscheidung.',
        rubric: [
          { points: 2, text: 'Trendbestätigende Wirkung & positive Bewertung („Auszeit“ / gesunde Geschwindigkeit) erklärt' },
          { points: 5, text: 'Flagge (parallel, gegen Trend), Wimpel (konvergierend, beide nicht horizontal) & Keil (konvergierend, 1 waagerecht: oben im Aufwärts-, unten im Abwärtstrend) exakt unterschieden' },
          { points: 3, text: 'Kombination Fundamentalanalyse („Was kaufen?“) + Technische Analyse („Wann kaufen/verkaufen?“) schlüssig begründet' }
        ]
      }
    ]
  }
];
