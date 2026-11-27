/* ==========================================================================
   PVM - Privates Vermögensmanagement (Wahlfach WG J1 / Klasse 12 BW)
   Themen laut Bildungsplan: Aktien, Anleihen, Investmentfonds/ETFs, Altersvorsorge
   ========================================================================== */
window.WGIData = window.WGIData || { subjects: [], tasksBySubject: {}, guidesBySubject: {} };

window.WGIData.tasksBySubject.pvm = [
  {
    id: 'pvm-1',
    level: 'schulniveau',
    topic: 'BPE 4: Geldanlage in Aktien',
    type: 'open',
    operator: 'Berechnen & Bewerten Sie',
    title: 'KGV & Dividendenrendite richtig berechnen und einordnen',
    formula: 'Aktie A: Kurs = 120 €, Gewinn je Aktie = 8 €, Dividende = 3,60 €\nAktie B: Kurs = 90 €,  Gewinn je Aktie = 3 €, Dividende = 1,80 €',
    prompt: 'Berechne für beide Aktien das Kurs-Gewinn-Verhältnis (KGV) und die Dividendenrendite. Welche Aktie ist anhand dieser Kennzahlen günstiger bewertet?',
    solution: {
      shortAnswer: 'Aktie A: KGV = 15 · Dividendenrendite = 3,0 %\nAktie B: KGV = 30 · Dividendenrendite = 2,0 %\nAnhand beider Kennzahlen ist Aktie A aktuell günstiger bewertet und schüttet relativ mehr aus.',
      checklist: [
        'Formel KGV = Kurs / Gewinn je Aktie korrekt angewendet (A: 120/8 = 15; B: 90/3 = 30)',
        'Formel Dividendenrendite = (Dividende / Kurs) · 100 % korrekt angewendet (A: 3,0 %; B: 2,0 %)',
        'Bedeutung des KGV erklärt (niedrigeres KGV = günstiger im Verhältnis zum aktuellen Gewinn)',
        'Einschränkung erwähnt: Ein hohes KGV (wie bei B) kann auch auf hohe erwartete zukünftige Gewinne (Wachstumsaktie) hindeuten'
      ],
      steps: [
        'KGV berechnen: KGV_A = 120 € / 8 € = 15 (man zahlt das 15-fache des Jahresgewinns). KGV_B = 90 € / 3 € = 30.',
        'Dividendenrendite berechnen: Rendite_A = (3,60 / 120) · 100 % = 3,0 %. Rendite_B = (1,80 / 90) · 100 % = 2,0 %.',
        'Vergleich: Aktie A ist trotz höherem absolutem Kurs (120 € > 90 €!) deutlich günstiger bewertet und bietet eine höhere laufende Ausschüttung.'
      ],
      contextAnalysis:
        'Super wichtiger PVM-Zusammenhang: Der absolute Aktienkurs allein (120 € vs. 90 €) sagt NICHTS darüber aus, ob eine Aktie „teuer“ oder „billig“ ist! Erst das Verhältnis zum Gewinn (KGV) macht Aktien vergleichbar.',
      examTrap:
        'Achte auf die Einheiten: Das KGV ist eine dimensionslose Zahl (ohne € und ohne %), während die Dividendenrendite in Prozent (%) angegeben wird!'
    }
  },
  {
    id: 'pvm-2',
    level: 'schwer',
    topic: 'BPE 5: Geldanlage in Anleihen',
    type: 'mc',
    operator: 'Begründen Sie',
    title: 'Zinsänderungsrisiko: Was passiert mit dem Anleihekurs, wenn die Marktzinsen steigen?',
    context: {
      lang: 'de',
      passage:
        'Du besitzt eine festverzinsliche Bundesanleihe mit 2 % Nominalzins (Kupon) und noch 8 Jahren Restlaufzeit. Plötzlich hebt die EZB die Leitzinsen an, sodass neu ausgegebene Staatsanleihen vergleichbarer Laufzeit nun 4 % Zinsen pro Jahr bieten.',
      signals: ['2 % Nominalzins', '8 Jahren Restlaufzeit', 'nun 4 % Zinsen'],
      phrases: [],
      sentences: [],
      germanSummary: ''
    },
    prompt: 'Wie reagiert der Börsenkurs deiner bestehenden 2-%-Anleihe – und warum?',
    options: [
      {
        text: 'Der Kurs deiner Anleihe steigt, weil Zinsen generell gut für Anleihen sind.',
        why: 'Falsch! Warum sollte jemand mehr für 2 % zahlen, wenn es neu 4 % gibt?'
      },
      {
        text: 'Der Kurs deiner Anleihe sinkt deutlich, weil sie im Vergleich zu neuen 4-%-Anleihen unattraktiv ist und nur über einen Preisabschlag (Kurs unter 100 %) verkäuflich bleibt.',
        why: 'Exakt richtig! Steigende Marktzinsen → fallende Anleihekurse (Schaukel-Effekt!).'
      },
      {
        text: 'Der Kurs bleibt immer exakt bei 100 %, weil die Rückzahlung am Ende garantiert ist.',
        why: 'Falsch! Die Rückzahlung zu 100 % gilt erst am ENDE der Laufzeit (in 8 Jahren) – zwischendurch schwankt der Börsenkurs stark!'
      },
      {
        text: 'Der Nominalzins deiner Anleihe wird automatisch auf 4 % erhöht.',
        why: 'Falsch! Bei einer festverzinslichen Anleihe bleibt der Kupon (2 %) über die gesamte Laufzeit fest.'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Richtig ist B: Steigen die Marktzinsen, FALLEN die Kurse bestehender festverzinslicher Anleihen (Zinsänderungsrisiko).',
      steps: [
        'Vergleich aus Sicht eines Käufers: Neue Anleihen zahlen 4 % Zins, deine alte zahlt nur 2 % (also 2 Prozentpunkte weniger pro Jahr, 8 Jahre lang!).',
        'Damit dir überhaupt jemand deine alte Anleihe abkauft, muss ihr Preis (Kurs) so weit unter 100 % fallen, dass der spätere Kursgewinn bis zur Rückzahlung zu 100 % den Zinsnachteil ausgleicht.',
        'Wichtig: Hältst du die Anleihe bis zum Laufzeitende (und der Emittent bleibt zahlungsfähig), bekommst du am Ende trotzdem 100 % Nennwert zurück – der Kursverlust ist nur bei vorzeitigem Verkauf real.'
      ],
      contextAnalysis:
        'Merke dir das „Zins-Kurs-Wippen-Prinzip“: Marktzins ↑ ⇔ Anleihekurs ↓ (und umgekehrt: Marktzins ↓ ⇔ Anleihekurs ↑). Je länger die Restlaufzeit, desto stärker schlägt die Wippe aus!',
      examTrap:
        'Viele Schüler glauben, Staatsanleihen hätten „kein Kursrisiko“. Das stimmt nur, wenn man sie bis zur Endfälligkeit hält – bei vorzeitigem Verkauf drohen durch das Zinsänderungsrisiko empfindliche Verluste!'
    }
  },
  {
    id: 'pvm-3',
    level: 'schwer',
    topic: 'BPE 6: Investmentfonds & ETFs',
    type: 'open',
    operator: 'Vergleichen Sie',
    title: 'Aktiver Aktienfonds vs. passiver Welt-ETF (Kosten, Risiko & Rendite)',
    formula: 'Anlagebetrag: 10.000 € über 15 Jahre (angenommene Marktrendite vor Kosten: 7 % p.a.)\n• Aktiver Fonds: 5 % Ausgabeaufschlag + 1,8 % laufende Kosten (TER) p.a.\n• Welt-ETF:      0 % Ausgabeaufschlag + 0,2 % laufende Kosten (TER) p.a.',
    prompt: 'Erkläre den grundlegenden Unterschied zwischen einem aktiv gemanagten Fonds und einem passiven ETF (inkl. Risikostreuung und Kostenwirkung über lange Zeiträume).',
    solution: {
      shortAnswer: 'Beide streuen das Risiko breit (Diversifikation) und gelten als geschütztes Sondervermögen. Ein aktiver Fonds versucht durch Fondsmanager den Markt zu schlagen (hohe Gebühren: Ausgabeaufschlag + hohe TER). Ein passiver ETF bildet einfach einen Index (z. B. MSCI World) nach – extrem niedrige Kosten, wodurch langfristig durch den Zinseszinseffekt tausende Euro mehr Vermögen übrig bleiben.',
      checklist: [
        'Gemeinsamkeit genannt: Risikostreuung (Diversifikation) & rechtlicher Schutz als Sondervermögen',
        'Aktiver Fonds erklärt: Fondsmanager wählt Titel aktiv aus (Ziel: Outperformance) → hohe Kosten (Ausgabeaufschlag + TER)',
        'Passiver ETF erklärt: automatische Nachbildung eines Index → sehr geringe laufende Kosten (TER ~ 0,2 %)',
        'Langfristige Kostenwirkung bewertet: 1,6 % Gebührenunterschied pro Jahr wirken über 15 Jahre wie ein negativer Zinseszins'
      ],
      steps: [
        'Prinzip beider Anlageformen: Statt auf eine einzelne Aktie zu setzen, wird das Geld auf hunderte Unternehmen verteilt (Reduktion des unsystematischen Einzelrisikos).',
        'Rechtlicher Schutz: Fondsvermögen ist Sondervermögen (bei Bankinsolvenz geschützt).',
        'Kostenvergleich am Beispiel: Beim aktiven Fonds starten wegen 5 % Ausgabeaufschlag sofort nur ~9.524 € (statt 10.000 €), und jedes Jahr werden 1,8 % statt 0,2 % abgezogen.',
        'Fazit: Historisch schaffen es nur wenige aktive Fonds dauerhaft, nach ihren hohen Gebühren besser zu sein als der Vergleichsindex.'
      ],
      contextAnalysis:
        'In PVM-Klausuren wird oft das magische Dreieck der Geldanlage (Rendite – Sicherheit – Liquidität) mit Kosten verknüpft: Kosten sind die EINZIGE Größe an der Börse, die man vorher zu 100 % sicher kennt und selbst steuern kann!',
      examTrap:
        'Verwechsle NICHT „Sondervermögen“ mit „Kapitalgarantie“: Sondervermögen schützt nur vor der Pleite der Fondsgesellschaft – nicht vor fallenden Börsenkursen!'
    }
  },
  {
    id: 'pvm-4',
    level: 'meister',
    topic: 'BPE 7: Altersvorsorge',
    type: 'open',
    operator: 'Beurteilen Sie',
    title: 'Rentenlücke & Drei-Säulen-Modell: Warum reicht die gesetzliche Rente nicht?',
    prompt: 'Erkläre anhand des Umlageverfahrens und des demografischen Wandels, warum private Vorsorge notwendig ist, und ordne das 3-Säulen-Modell der Altersvorsorge in Deutschland systematisch ein.',
    solution: {
      shortAnswer: 'Die gesetzliche Rentenversicherung arbeitet nach dem Umlageverfahren (heutige Beitragszahler finanzieren heutige Rentner). Durch demografischen Wandel (höhere Lebenserwartung, weniger Geburten) zahlen immer weniger Erwerbstätige für immer mehr Rentner → sinkendes Rentenniveau → Versorgungslücke. Deshalb kombiniert das 3-Säulen-Modell: (1) Gesetzliche Basisversorgung, (2) Betriebliche Altersvorsorge (bAV), (3) Private Vorsorge (z. B. ETF-Sparplan, Riester, Wohneigentum).',
      checklist: [
        'Umlageverfahren (Generationenvertrag) korrekt erklärt',
        'Demografischen Wandel als Ursache der Rentenlücke benannt (Verhältnis Beitragszahler zu Rentnern verschlechtert sich)',
        'Alle 3 Säulen korrekt benannt (gesetzlich, betrieblich, privat) + je ein konkretes Beispiel',
        'Vorteil des frühen Beginns (Zinseszinseffekt & längerer Anlagehorizont zum Aussitzen von Kursschwankungen) herausgestellt'
      ],
      steps: [
        'Mechanismus der 1. Säule erklären: Beiträge werden nicht für einen selbst angespart, sondern sofort an aktuelle Rentner ausgezahlt (Umlageverfahren).',
        'Problem ableiten: Wenn das Verhältnis von Beitragszahlern zu Rentnern sinkt, drohen höhere Beiträge, höheres Renteneintrittsalter oder geringeres Rentenniveau.',
        'Lösung über das 3-Säulen-Modell (Säule 1: gesetzliche Rente / Basisrente; Säule 2: bAV / Direktversicherung mit Arbeitgeberzuschuss; Säule 3: private kapitalgedeckte Vorsorge wie ETF-Sparpläne, Immobilien).',
        'Bewertung für junge Menschen: Wer früh startet, profitiert massiv vom Zinseszinseffekt und kann höhere Renditechancen am Aktienmarkt nutzen.'
      ],
      contextAnalysis:
        'In PVM-Meisteraufgaben zählt der Unterschied zwischen „Umlageverfahren“ (Säule 1, demografieabhängig) und „Kapitaldeckungsverfahren“ (Säule 2 & 3, kapitalmarkt- und zinsabhängig). Beide zusammen streuen auch das Systemrisiko!',
      examTrap:
        'Vergiss bei der Bewertung nicht die Inflation: Wer sein Geld über 35 Jahre nur auf einem kaum verzinsten Girokonto liegen lässt, verliert real massiv an Kaufkraft.'
    }
  }
];
