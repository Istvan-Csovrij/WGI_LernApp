/* ==========================================================================
   PVM - Privates Vermögensmanagement (WG12 / J1)
   100 % auf Basis der echten Arbeitsblätter, Heftaufschriebe & Schulbuchseiten
   (BPE 4 / LPE 5: Geldanlage in Aktien – in exakter logischer Reihenfolge!).
   ========================================================================== */
window.WGIData = window.WGIData || { subjects: [], tasksBySubject: {}, guidesBySubject: {}, chaptersBySubject: {} };
window.WGIData.chaptersBySubject = window.WGIData.chaptersBySubject || {};

window.WGIData.guidesBySubject.pvm = {
  hasAudio: false,
  tabLabel: '🗺️ Lern-Reihenfolge & Formel-Spickzettel',
  title: 'PVM (BPE 4: Geldanlage in Aktien) – Deine perfekte Lern-Reihenfolge',
  intro: 'Alle deine Arbeitsblätter (A1.01–A2.02, Kurseinflussfaktoren, Orderzusätze, Fundamental- & Technische Analyse) sowie die Buchseiten S. 183–202 sind hier in der optimalen logischen Reihenfolge geordnet. Arbeite die 4 Blöcke Schritt für Schritt durch – Block 4 (Aktienanalyse & Kennzahlen) ist besonders klausurrelevant!',
  strategySteps: [
    {
      title: 'Block 1: Grundlagen Aktie, AG & Magisches Dreieck',
      detail: 'Starte mit A1.01–A1.03 & Buch S. 183–188: Wesen der Aktie (Grundkapital mind. 50.000 €), Vor-/Nachteile der AG, Aktienarten (Stamm/Vorzug, Inhaber/Namens/vinkuliert, Alt/Jung), alle 6 Aktionärsrechte (§§ AktG), 4 Risikoarten & Magisches Dreieck.'
    },
    {
      title: 'Block 2: Börse, Marktsegmente, Indizes & Kursbildung',
      detail: 'Danach A2.01, A2.02 & Buch S. 189–197: XETRA vs. Tradegate, Verpflichtungs- vs. Erfüllungsgeschäft, BaFin/Insiderhandel, Regulierter Markt vs. Open Market (Scale/General/Prime), DAX-Familie, Free-Float-Marktkapitalisierung & Meistausführungsprinzip!'
    },
    {
      title: 'Block 3: Kurseinflussfaktoren & Orderzusätze',
      detail: 'Blätter 1–2.7 & Orderzusätze: Unternehmensgewinne/Turnaround, Kapitalerhöhung (exBR & Bezugsrecht), Dividende (exD) vs. Thesaurierung, Trend/Technische Reaktionen, Volatilität & Börsenzyklus + Kauf-/Verkaufsorders (Billigst/Bestens, Limit, Stop-Loss/Stop-Buy).'
    },
    {
      title: 'Block 4 (Aktueller Schwerpunkt!): Fundamental- & Technische Analyse',
      detail: 'Buch S. 199–202 & Fall Ernst Bartels: Innerer Wert, Global-/Branchen-/Unternehmensanalyse, sicheres Rechnen von Dividendenrendite, KGV, Cashflow & KCV, gewichtete Bewertungstabelle sowie Flagge, Wimpel & Keil!'
    }
  ],
  tableTitle: '🧮 Alle wichtigen PVM-Formeln & Merksätze auf einen Blick',
  tableIntro: 'Diese Formeln und Grenzwerte stammen direkt aus deinen Arbeitsblättern und dem Schulbuch (S. 183–202) – sitzend für jede Klassenarbeit!',
  col1: 'Kennzahl / Thema',
  col2: 'Formel / Regel',
  col3: 'Bedeutung & Beurteilung in der Klausur',
  connectors: [
    {
      category: 'Marktkapitalisierung (Free Float)',
      words: 'Anzahl Streubesitz-Aktien × Börsenkurs',
      effect: 'Aktueller Börsenwert aller frei handelbaren Aktien einer AG (Basis für Aufnahme in DAX, MDAX, SDAX). Achtung: Großaktionärs-Anteile vorher abziehen!'
    },
    {
      category: 'Dividendenrendite (R_Div)',
      words: '(Dividende je Aktie × 100) / Börsenkurs',
      effect: 'Verzinsung durch Gewinnausschüttung in %. DAX-Schnitt ca. 2–3 %. Je HÖHER, desto besser – aber nur ausgeschütteter Gewinn zählt!'
    },
    {
      category: 'Kurs-Gewinn-Verhältnis (KGV)',
      words: 'Börsenkurs / erwarteter Gewinn je Aktie',
      effect: 'Mit dem Wievielfachen des Jahresgewinns wird die Aktie bezahlt? Niedrig (< 10) = preiswert, hoch (> 30) = teuer. Immer mit Branche vergleichen! Bei Verlust: kein KGV.'
    },
    {
      category: 'Cashflow & KCV',
      words: 'KCV = Börsenkurs / Cashflow je Aktie',
      effect: 'Cashflow = Gewinn nach Steuern + Abschreibungen (− Zuschreibungen) + Erhöhung (− Verminderung) langfristiger Rückstellungen. Zeigt Selbstfinanzierungskraft; je NIEDRIGER das KCV, desto preisgünstiger!'
    },
    {
      category: 'Rechnerischer Wert Stückaktie',
      words: 'Grundkapital / Anzahl Aktien (≥ 1 €)',
      effect: 'Mindestgrundkapital AG = 50.000 €. Sperrminorität gegen Satzungsänderungen = 25 % + 1 Aktie.'
    },
    {
      category: 'Meistausführungsprinzip',
      words: 'min(kum. Nachfrage, kum. Angebot)',
      effect: 'Der Einheitskurs wird dort festgesetzt, wo die meisten Aktien umgesetzt werden können (höchste ausführbare Stückzahl / Umsatz). Billigst zählt bei jedem Kaufkurs mit, Bestens bei jedem Verkaufskurs!'
    }
  ],
  boxesTitle: '⚡ Kurz-Überblick: Orderzusätze & Marktsegmente (Klausur-Klassiker)',
  operators: [
    {
      op: 'Billigst (Kauf) / Bestens (Verkauf)',
      meaning: 'Unlimitierte Order → sofort zum nächstmöglichen Kurs. Vorteil: schnelle Ausführung. Risiko: schlechterer Kurs als erwartet!'
    },
    {
      op: 'Limit-Order (Kauf vs. Verkauf)',
      meaning: 'Kauf-Limit = Höchstpreis (darüber kein Kauf). Verkaufs-Limit = Mindestpreis (darunter kein Verkauf). Besonders wichtig bei Tradegate!'
    },
    {
      op: 'Stop-Loss / Stop-Buy (+ Limit)',
      meaning: 'Stop-Loss (Verkauf): Kursuntergrenze erreicht → unlimitiert verkaufen (Gewinne sichern / Verluste begrenzen). Stop-Buy (Kauf): Kursobergrenze erreicht → billigst kaufen. Mit „-Limit“ wird danach eine limitierte Order erzeugt!'
    },
    {
      op: 'Scale · General · Prime Standard',
      meaning: 'Scale (Open Market): >10 Mio. € Umsatz, >20 MA, >5 Mio. € EK. General Standard (Reg. Markt): automatisch, national, IFRS/Ad-hoc. Prime Standard: Quartalsberichte, Ad-hoc auf Englisch, Analystenkonferenz → Pflicht für DAX/MDAX/SDAX/TecDAX!'
    }
  ],
  ctaLabel: '📝 Jetzt mit Block 1 bis Block 4 gezielt üben →'
};

window.WGIData.chaptersBySubject.pvm = [
  {
    id: 'pvm-k1',
    number: 1,
    title: 'Kapitel 1: Geldanlage in Aktien (BPE 4 / LPE 5)',
    period: '25.11.2026 – 30.11.2026',
    status: 'completed', // 'active' | 'completed'
    statusLabel: '✅ Abgeschlossen',
    icon: '📈',
    accent: '#34d399',
    summary:
      'Aktien & AG (A1.01–A1.03), Börse/XETRA/Segmente (A2.01–A2.02), Kurseinflussfaktoren, Orderzusätze, Fundamentalanalyse (Dividendenrendite, KGV, KCV, Ernst Bartels) & Chartformationen (Buch S. 183–202).',
    guide: window.WGIData.guidesBySubject.pvm
  }
];

window.WGIData.tasksBySubject.pvm = [
  /* ========================================================================
     BLOCK 1: Grundlagen Aktie, AG, Arten, Rechte & Magisches Dreieck
     ======================================================================== */
  {
    id: 'pvm-1',
    level: 'schulniveau',
    topic: '1. Wesen der Aktie & AG (A1.01 / S. 183)',
    type: 'open',
    operator: 'Berechnen & Erläutern Sie',
    title: 'Kapitalbeschaffung per AG, Anteilsberechnung (Zitrus AG) & Sperrminorität',
    formula: 'Fall „Michael & sein Limonadenstand (Zitrus AG)“:\n• Gesamtwert der Zitrus AG (materielle + immaterielle Güter wie Rezept/Patent): 30.000 €\n• Anzahl ausgegebener Aktien: 600 Stück\n• Michael möchte selbst größter Eigentümer (Mehrheit) bleiben.',
    prompt: 'a) Berechne den Wert einer Aktie der Zitrus AG und wie viel Kapital Michael an der Börse einnimmt, wenn er die kleinstmögliche Mehrheit (51 %) behält und 49 % verkauft.\nb) Nenne das gesetzliche Mindestgrundkapital einer echten AG in Deutschland, erkläre die „Sperrminorität“ und nenne je zwei Vor- und Nachteile der Rechtsform AG.',
    solution: {
      shortAnswer:
        'a) Wert je Aktie = 30.000 € / 600 = 50 €.\nMichael verkauft 49 % = 294 Aktien → Einnahme = 294 × 50 € = 14.700 € (er behält 51 % = 306 Aktien).\n\nb) Mindestgrundkapital einer AG: 50.000 € (Eigenkapital).\nSperrminorität: 25 % + 1 Aktie → damit kann ein Aktionär wichtige Satzungsänderungen verhindern.\nVorteile AG: leichte Aufnahme hoher Eigenkapitalbeträge (auch kleine Beteiligungen möglich), Haftung auf Gesellschaftsvermögen beschränkt (Privatvermögen geschützt).\nNachteile AG: aufwendige & teure Gründung (Notar, mind. 50.000 €), hoher Aufwand durch 3 Organe (Vorstand, Aufsichtsrat, Hauptversammlung) und strenge gesetzliche Vorschriften (AktG).',
      checklist: [
        'Aktienwert korrekt berechnet: 30.000 € / 600 = 50 €',
        '49 %-Anteil und Kapitalzufluss korrekt berechnet: 30.000 € × 0,49 = 14.700 €',
        'Mindestgrundkapital (50.000 €) und Sperrminorität (25 % + 1 Aktie → verhindert Satzungsänderungen) korrekt genannt',
        'Je zwei Vorteile und Nachteile der AG (inkl. 3 Organe & Haftungsbeschränkung) sauber aufgeführt'
      ],
      steps: [
        'Aktienwert bestimmen: Gesamtwert (30.000 €) geteilt durch 600 Aktien = 50 € je Aktie.',
        'Mehrheitsanteil sichern: 51 % behält Michael selbst, 49 % werden an der Börse platziert → 49 % von 30.000 € = 14.700 €.',
        'Rechtsform AG einordnen: Kapitalgesellschaft mit eigener Rechtspersönlichkeit (juristische Person); Grundkapital mind. 50.000 €; Aktionäre sind Miteigentümer (Teilhaberrecht), haften aber nicht mit ihrem Privatvermögen.',
        'Sperrminorität merken: Wer 25 % + 1 Aktie besitzt, kann Beschlüsse verhindern, die eine 75-%-Mehrheit erfordern (z. B. Satzungsänderungen).'
      ],
      contextAnalysis:
        'Dieses Grundlagen-Blatt (A1.01 + Exkurs AG) verknüpft direkt BWL und PVM: Eine Aktie verbrieft immer ein TEILHABERRECHT (Eigenkapital) – ganz im Gegensatz zu einem Bankkredit oder einer Anleihe (Fremdkapital)!',
      examTrap:
        'Vergiss bei der Sperrminorität niemals das „+ 1 Aktie“ (genau 25 % reichen nicht, um eine 75-%-Mehrheit zu blockieren – es müssen MEHR als 25 % sein!).'
    }
  },
  {
    id: 'pvm-2',
    level: 'schulniveau',
    topic: '2. Aktienarten & Aktionärsrechte (A1.02–A1.03 / S. 184–185)',
    type: 'open',
    operator: 'Unterscheiden & Erläutern Sie',
    title: 'Aktienarten (inkl. Vorzugs- & vinkulierte Namensaktien) sowie Rechte & Pflichten',
    prompt: 'a) Erkläre den Unterschied zwischen (1) Nennbetrags- und Stückaktien, (2) Stamm- und Vorzugsaktien (inkl. Ausnahmeregel beim Stimmrecht!) sowie (3) Inhaber-, Namens- und vinkulierten Namensaktien (mit Praxisbeispiel).\nb) Nenne vier Rechte (möglichst mit Stichwort zum Inhalt) und die beiden Pflichten eines Aktionärs.',
    solution: {
      shortAnswer:
        'a)\n(1) Nennbetragsaktie lautet auf festen Nennbetrag (mind. 1 €); Stückaktie lautet auf keinen Nennbetrag, sondern einen Bruchteil (Grundkapital / Aktienanzahl ≥ 1 €).\n(2) Stammaktie: normale Rechte inkl. Stimmrecht auf der HV. Vorzugsaktie: höhere/bevorzugte Dividende, dafür Verzicht auf Stimmrecht – Ausnahme: Fällt die Vorzugsdividende mind. 2 Jahre aus, lebt das Stimmrecht wieder auf!\n(3) Inhaberaktie: anonym, einfachste Übertragung. Namensaktie: Eintrag im Aktienregister (AG kennt ihre Aktionäre). Vinkulierte Namensaktie: Übertragung nur mit Zustimmung der AG → verhindert feindliche Übernahmen (Beispiel: Lufthansa AG muss >50 % in deutschem Besitz bleiben wegen internationaler Luftverkehrsrechte).\n\nb) Rechte (aus 6 möglichen): Dividendenrecht (§ 58 IV AktG), Recht auf Teilnahme an der HV (§ 118 AktG), Stimmrecht (§ 134 AktG), Auskunftsrecht durch Vorstand (§ 131 AktG), Bezugsrecht auf junge Aktien (§ 186 AktG), Anteil am Liquidationserlös (§ 271 AktG).\nPflichten: (1) Leistung der Einlage (Nennwert/Anteil + ggf. Agio/Aufgeld), (2) Verlustbeteiligung (begrenzt auf vollständigen Wertverlust der Aktien bis Kurs 0 €).',
      checklist: [
        'Nennbetrags- vs. Stückaktie (inkl. Mindestwert 1 €) sauber unterschieden',
        'Stamm- vs. Vorzugsaktie inkl. 2-Jahres-Wiederauflebensregel beim Stimmrecht erklärt',
        'Inhaber-, Namens- und vinkulierte Namensaktie (Zustimmung der AG / Schutz vor Übernahme / Lufthansa) erklärt',
        'Mindestens 4 Aktionärsrechte (Dividende, HV/Stimmrecht, Auskunft, Bezugsrecht, Liquidationserlös) genannt',
        'Beide Aktionärspflichten (Einlage + ggf. Agio; begrenzte Verlustbeteiligung) benannt'
      ],
      steps: [
        'Merke dir die 4 Gliederungskriterien aus A1.02: (1) Beteiligung am Grundkapital, (2) Umfang der Rechte, (3) Art der Eigentumsübertragung, (4) Ausgabezeitpunkt (alte vs. junge Aktien).',
        'Besonders klausurbeliebt ist der Tausch bei Vorzugsaktien: Höhere Dividende GEGEN Stimmrechtsverzicht (aber Schutzregel nach 2 Jahren Dividendenausfall!).',
        'Bei vinkulierten Namensaktien immer den Grund nennen: Schutz vor feindlichen Übernahmen oder gesetzliche Vorgaben (Luftfahrt/Rüstung → Lufthansa AG).'
      ],
      contextAnalysis:
        'Achte auch auf das 4. Kriterium aus A1.02 (Ausgabezeitpunkt): Alte Aktien sind vor einer Kapitalerhöhung im Umlauf (voller Dividendenanspruch), junge Aktien werden neu ausgegeben (im laufenden Jahr oft noch nicht oder nur anteilig dividendenberechtigt).',
      examTrap:
        'Bei den Pflichten des Aktionärs vergessen viele das „Agio“ (Aufgeld über dem Nennwert) und dass die Verlustbeteiligung nach unten bei 0 € begrenzt ist (keine Nachschusspflicht aus dem Privatvermögen!).'
    }
  },
  {
    id: 'pvm-3',
    level: 'schwer',
    topic: '3. Risiken & Magisches Dreieck (S. 183, 186–188)',
    type: 'open',
    operator: 'Beurteilen & Erklären Sie',
    title: 'Aktien im Magischen Dreieck, 4 Risikoarten & Dividende trotz Verlust (Fall Wespel / Miller)',
    context: {
      lang: 'de',
      passage:
        'Joachim Wespel (45) möchte 50.000 € langfristig anlegen und prüft Aktien. Er wundert sich, dass die EModernMobility AG im vergangenen Geschäftsjahr trotz eines Jahresfehlbetrags (Verlust) eine Dividende ausbezahlt hat. Gleichzeitig möchte das Ehepaar Miller wissen, warum sie nicht alles in eine einzige Aktie stecken sollten.',
      signals: ['langfristig', 'trotz eines Jahresfehlbetrags', 'Dividende ausbezahlt'],
      phrases: [],
      sentences: [],
      germanSummary: ''
    },
    prompt: 'a) Beurteile die Geldanlage in Aktien anhand der drei Kriterien des magischen Dreiecks (inkl. Zielkonflikten).\nb) Nenne und erkläre die vier zentralen Risikoarten einer Aktienanlage (S. 186).\nc) Entfällt bei EModernMobility das Dividendenrisiko – und warum zahlen AGs manchmal trotz Verlust eine Dividende? Erkläre kurz zudem den Grundsatz der Diversifikation.',
    solution: {
      shortAnswer:
        'a) Magisches Dreieck bei Aktien:\n• Rentabilität: Langfristig hoch (Ø ca. 9 % p.a. aus Kursgewinnen ~2/3 und Dividenden ~1/3).\n• Sicherheit: Gering bis mittel (Kurs-, Dividenden-, Insolvenz-, Konjunktur- und ggf. Währungsrisiko).\n• Liquidität: Grundsätzlich hoch (börsentäglich verkäuflich), ABER Zielkonflikt: Bei kurzfristigem Verkauf droht Realisierung von Kursverlusten → nur langfristig entbehrliches Kapital anlegen!\n\nb) 4 Risikoarten:\n1. Allgemeines Kursrisiko (extern, gesamter Markt fällt, z. B. Corona −12 % DAX).\n2. Unternehmerisches Risiko (Insolvenz / Totalverlust, z. B. Steinhoff Pennystock).\n3. Unternehmensspezifisches Kursrisiko (interne Negativmeldungen, z. B. VW China-Prognose).\n4. Dividendenrisiko (Kürzung oder Ausfall bei sinkendem Gewinn, z. B. Continental 2020: 0 €).\n\nc) Dividendenrisiko entfällt NICHT! Die AG kann in einem schlechten Jahr aus früheren Gewinnrücklagen (Substanz) ausschütten, um Aktionäre bei Laune zu halten und Kursstürze zu vermeiden – dauerhaft geht das ohne Gewinne aber nicht.\nDiversifikation: Kapital auf mehrere Aktien/Branchen/Länder streuen, um das unternehmensspezifische Risiko deutlich zu senken.',
      checklist: [
        'Alle 3 Ecken des magischen Dreiecks (Rentabilität, Sicherheit, Liquidität) auf Aktien angewendet + Zielkonflikt benannt',
        'Alle 4 Risikoarten sauber unterschieden (allg. Kurs-, unternehmerisches, unternehmensspezifisches, Dividendenrisiko)',
        'Richtig begründet, dass das Dividendenrisiko NICHT entfällt (Zahlung aus Rücklagen zur Vertrauenspflege ist nicht dauerhaft haltbar)',
        'Grundsatz der Diversifikation (Risikostreuung über Branchen/Unternehmen) verständlich erklärt'
      ],
      steps: [
        'Magisches Dreieck strukturieren: Hohe Renditechance (Rentabilität) erfordert Verzicht auf Sicherheit; hohe Liquidität nützt wenig, wenn man im Tiefpunkt mit Verlust verkaufen müsste.',
        'Die 4 Risiken aus S. 186 sauber abgrenzen: Extern (Gesamtmarkt) vs. Intern (einzelne AG) vs. Worst Case (Insolvenz) vs. Ausschüttung (Dividende).',
        'Transferfrage „Dividende trotz Verlust“ (Fall Wespel): AG greift auf Gewinnrücklagen aus guten Vorjahren zurück, um das Vertrauen der Anleger zu halten („Dividendenkontinuität“) – trotzdem bleibt das Dividendenrisiko bestehen!'
      ],
      contextAnalysis:
        'Verknüpfe immer S. 187–188 mit Blatt 1: Weil Kursverluste zwischendurch ausgesessen werden müssen, gilt für Aktien die goldene Regel: „Lege nur Geld an, auf das du langfristig verzichten kannst!“',
      examTrap:
        'Schreibe bei Liquidität von Aktien niemals bloß „sehr hoch“ ohne Einschränkung! Der entscheidende Zusatz für volle Punkte lautet: Zwar jederzeit verkäuflich, aber im ungünstigen Moment nur mit Kursverlust!'
    }
  },

  /* ========================================================================
     BLOCK 2: Börsenorganisation, Marktsegmente, Indizes & Kursbildung
     ======================================================================== */
  {
    id: 'pvm-4',
    level: 'schulniveau',
    topic: '4. Börse, XETRA, Tradegate & BaFin (Theke 1 / S. 189–191)',
    type: 'open',
    operator: 'Erläutern & Vergleichen Sie',
    title: 'Börsenorganisation, XETRA vs. Tradegate, Rechtsgeschäfte & Insiderhandel',
    prompt: 'a) Erkläre den Unterschied zwischen Verpflichtungs- und Erfüllungsgeschäft beim Wertpapierkauf sowie zwischen Bulle (Hausse) und Bär (Baisse).\nb) Vergleiche die Handelssysteme XETRA und Tradegate (Handelszeiten, Besonderheiten, Limit-Empfehlung) und nenne die Aufgaben von Eurex und Clearstream Banking AG.\nc) Was ist Insiderhandel, welche Behörde überwacht ihn in Deutschland und warum ist er strafbar?',
    solution: {
      shortAnswer:
        'a) Verpflichtungsgeschäft = Abschluss des Kaufvertrags an der Börse (Einigung über Art, Menge, Preis über Depotbanken). Erfüllungsgeschäft = tatsächliche Lieferung der Wertpapiere gegen Zahlung außerhalb der Börse (über Wertpapiersammelbank wie Clearstream).\nBulle (Hausse) = steigende Kurse (stößt von unten nach oben). Bär (Baisse) = fallende Kurse (schlägt Pranke von oben nach unten).\n\nb) XETRA (Deutsche Börse AG, seit 1997): >90 % des dt. Aktienhandels, 9:00–17:30 Uhr, zentrales elektronisches Orderbuch (Matching), hohe Transparenz & Liquidität, niedrige Kosten.\nTradegate: 8:00–22:00 Uhr, keine Maklergebühren, aber oft schwächere Kurse (v. a. außerhalb der XETRA-Zeiten) → unbedingt Limits setzen!\nEurex = weltweit führende Terminbörse (Optionen/Futures). Clearstream Banking AG = Verwahrung, Verwaltung & Abwicklung von Wertpapieren.\n\nc) Insiderhandel = bewusstes Ausnutzen nicht öffentlich zugänglicher, kursrelevanter Informationen für Börsengeschäfte zum eigenen Vorteil. Aufsicht: BaFin (Bundesanstalt für Finanzdienstleistungsaufsicht, Rechtsgrundlage EU-Marktmissbrauchsverordnung MMVO). Strafbar (bis 5 Jahre Freiheitsstrafe), weil er die Fairness und das Vertrauen in den Kapitalmarkt zerstört.',
      checklist: [
        'Verpflichtungsgeschäft (an der Börse) vs. Erfüllungsgeschäft (Wertpapiersammelbank) korrekt getrennt',
        'Bulle/Hausse und Bär/Baisse richtig zugeordnet',
        'XETRA (>90 %, 9–17:30 Uhr, Orderbuch/Matching) vs. Tradegate (8–22 Uhr, Limit-Pflicht wegen Kursen) verglichen',
        'Eurex (Terminmarkt) und Clearstream (Verwahrung/Abwicklung) richtig benannt',
        'Insiderhandel definiert, BaFin & MMVO genannt und Verbot begründet (Fairness / Chancengleichheit)'
      ],
      steps: [
        'Börsenaufbau in Deutschland: 7 Börsenplätze (Frankfurt als wichtigster mit Träger Deutsche Börse AG + Hamburg, München, Berlin, Stuttgart, Düsseldorf, Hannover mit IHK/Börsenvereinen als Träger).',
        'Kassamarkt (XETRA: Ausführung & Erfüllung innerhalb von 2 Börsentagen) vs. Terminmarkt (Eurex: Abschluss & Erfüllung zeitlich getrennt).',
        'Bei Tradegate immer die Klausur-Empfehlung dazuschreiben: Lange Zeiten (8–22 Uhr) sind bequem, aber außerhalb von XETRA ist die Liquidität geringer → Limit setzen!'
      ],
      contextAnalysis:
        'Auf deinen Blättern (Theke 1 + Grundlagen Börse + S. 190–191) steht derselbe Stoff aus zwei Blickwinkeln: Zusammen ergeben sie das komplette Bild von Orderaufgabe bis Verwahrung bei Clearstream.',
      examTrap:
        'Verwechsle niemals XETRA (Kassamarkt für Aktien) mit EUREX (Terminmarkt für Optionen & Futures)!'
    }
  },
  {
    id: 'pvm-5',
    level: 'schwer',
    topic: '5. Marktsegmente & Transparenzlevels (Theke 2–3 / A2.02 / S. 192–193)',
    type: 'open',
    operator: 'Vergleichen & Beraten Sie',
    title: 'Börsengang der Zitrus AG: Regulierter Markt vs. Open Market (Scale, General, Prime)',
    context: {
      lang: 'de',
      passage:
        'Michis Zitrus AG besteht seit 4 Jahren, hat 35 Mitarbeiter, erzielt 14 Mio. € Jahresumsatz und weist 6 Mio. € Eigenkapital auf. Sie möchte an der Frankfurter Wertpapierbörse gelistet werden – zunächst vor allem für deutsche Investoren, später vielleicht einmal für internationale Fonds und eine mögliche Index-Aufnahme.',
      signals: ['4 Jahren', '35 Mitarbeiter', '14 Mio. €', '6 Mio. €', 'Index-Aufnahme'],
      phrases: [],
      sentences: [],
      germanSummary: ''
    },
    prompt: 'a) Erkläre den rechtlichen Unterschied zwischen dem Regulierten Markt und dem Open Market (Freiverkehr) und nenne die drei Zulassungsvoraussetzungen für den Regulierten Markt.\nb) Grenze die drei Transparenzlevels Scale, General Standard und Prime Standard anhand konkreter Pflichten klar voneinander ab.\nc) Welches Segment empfiehlst du der Zitrus AG für den Start – und was müsste sie für eine spätere DAX-/MDAX-/SDAX-Aufnahme erfüllen?',
    solution: {
      shortAnswer:
        'a) Regulierter Markt = öffentlich-rechtlich / EU-gesetzlich geregelt (hohe Anforderungen, strenge Prüfung & Marktbreite). Open Market (Freiverkehr) = privatrechtlich (AGB der Deutsche Börse AG, geringere Transparenz, kein Zulassungsprospekt/Ad-hoc-Pflicht, streng genommen nicht „börsennotiert“).\nZulassung Regulierter Markt: (1) mind. 3 Jahre Bestehen, (2) voraussichtlicher Kurswert bzw. EK mind. 1,25 Mio. €, (3) Streubesitzanteil mind. 25 %.\n\nb) Transparenzlevels:\n• Scale (Open Market): für KMU; mind. >10 Mio. € Umsatz, >20 Mitarbeiter, >5 Mio. € kumuliertes EK vor Börsengang.\n• General Standard (Regulierter Markt): automatisch bei Zulassung, nationale Investoren; Rechnungslegung nach IFRS/IAS oder US-GAAP, Ad-hoc-Mitteilungen, Halbjahres-/Jahresfinanzbericht.\n• Prime Standard (Regulierter Markt, auf Antrag): höchstes Level für internationale Investoren; zusätzlich Quartalsberichte, Ad-hoc-Mitteilungen auch auf Englisch, mind. 1 Analystenkonferenz/Jahr.\n\nc) Empfehlung: Die Zitrus AG erfüllt sowohl Scale als auch (bei ≥25 % Streubesitz) den General Standard. Für nationale Investoren mit hoher Seriosität bietet sich der General Standard an (oder günstiger der Einstieg über Scale). Für eine spätere Aufnahme in DAX, MDAX, SDAX oder TecDAX ist zwingend der Prime Standard erforderlich!',
      checklist: [
        'Rechtlicher Unterschied genannt: EU-gesetzlich/öffentlich-rechtlich (Regulierter Markt) vs. privatrechtlich/AGB (Open Market)',
        'Alle 3 Zulassungskriterien des Regulierten Markts genannt (≥3 Jahre, ≥1,25 Mio. €, ≥25 % Streubesitz)',
        'Scale-Kriterien (>10 Mio. € Umsatz, >20 MA, >5 Mio. € EK) korrekt auf den Fall Zitrus AG geprüft',
        'General Standard vs. Prime Standard sauber abgegrenzt (Quartalsberichte, Englisch, Analystenkonferenz)',
        'Zusammenhang klar genannt: Prime Standard ist Pflichtvoraussetzung für DAX, MDAX, SDAX und TecDAX'
      ],
      steps: [
        'Systematik aus A2.02 im Kopf behalten: 2 gesetzliche Segmente (Regulierter Markt vs. Open Market) → 3 Transparenzlevels (General & Prime im Regulierten Markt; Scale im Open Market).',
        'Zahlen aus dem Fall prüfen: 4 Jahre (≥3 ✓), 6 Mio. € EK (≥1,25 Mio. & >5 Mio. ✓), 14 Mio. € Umsatz (>10 Mio. ✓), 35 MA (>20 ✓).',
        'Auf den fehlenden Wert hinweisen (gibt Extrapunkte!): Für den Regulierten Markt muss zusätzlich ein Streubesitz von mind. 25 % sichergestellt werden!'
      ],
      contextAnalysis:
        'Aus der Lerntheke (Theke 2 & 3 + A2.02 + S. 192–193) kommt fast immer genau so eine Fall-Beratungsfrage dran: Prüfe immer die 3 Zahlen für den Regulierten Markt UND die 3 Zahlen für Scale!',
      examTrap:
        'Verwechsle niemals, wo „Scale“ hingehört: Scale ist KEIN Teil des Regulierten Markts, sondern ein Qualitätssegment innerhalb des Open Market (Freiverkehr)!'
    }
  },
  {
    id: 'pvm-6',
    level: 'schwer',
    topic: '6. Börsenindizes & Marktkapitalisierung (Heft / S. 194–197)',
    type: 'open',
    operator: 'Berechnen & Erklären Sie',
    title: 'Free-Float-Marktkapitalisierung, DAX-Indexfamilie & Kurs- vs. Performanceindex',
    formula: 'Praxisaufgabe (analog „Ulmer Büromöbel AG“, S. 195):\nDie NeckarTech AG hat insgesamt 400.000 Aktien ausgegeben.\n15 % dieser Aktien befinden sich im festen Besitz von Großaktionären.\nDer aktuelle Börsenkurs beträgt 32,00 € je Aktie.',
    prompt: 'a) Berechne die Free-Float-Marktkapitalisierung der NeckarTech AG schrittweise und erkläre den Begriff „Streubesitz (Free Float)“.\nb) Beschreibe den Aufbau der DAX-Indexfamilie (DAX, MDAX, SDAX, TecDAX) und nenne vier wichtige internationale Indizes (inkl. Region & Bedeutung).\nc) Erkläre den Unterschied zwischen einem Kursindex und einem Performanceindex – und wie der DAX üblicherweise angegeben wird.',
    solution: {
      shortAnswer:
        'a) Streubesitz = Aktien, die frei an der Börse handelbar sind (nicht im Besitz von Großaktionären).\nAktien insgesamt: 400.000\n− 15 % Großaktionäre: − 60.000\n= Aktien im Streubesitz: 340.000 Stück\nFree-Float-Marktkapitalisierung = 340.000 × 32,00 € = 10.880.000 € (10,88 Mio. €).\n\nb) DAX-Indexfamilie (alle im Prime Standard): DAX (40 größte dt. AGs nach Free-Float-Marktkapitalisierung, seit 1988, Basis 1.000 Pkt.), MDAX (nächste 50), SDAX (nächste 70), TecDAX (30 größte dt. Technologiewerte).\nInternationale Indizes (z. B. 4 aus): Dow Jones (USA, 30 größte, seit 1884), S&P 500 (USA, 500 Werte), NASDAQ 100 (USA, 100 Tech-Werte), Nikkei 225 (Japan/Asien), Euro STOXX 50 (Eurozone), FTSE 100 (Großbritannien), MSCI World (weltweit >1.600 AGs aus 23 Industrieländern).\n\nc) Kursindex (Preisindex): bildet NUR die reine Kursentwicklung ab; Dividenden bleiben unberücksichtigt.\nPerformanceindex: rechnet laufende Erträge (Dividenden, Bezugsrechtserlöse) als wiederangelegt mit ein → Indexstand liegt langfristig deutlich höher. Der DAX wird standardmäßig als Performanceindex angegeben!',
      checklist: [
        'Streubesitz (Free Float) korrekt definiert und 15 % (60.000 Aktien) abgezogen → 340.000 Aktien',
        'Free-Float-Marktkapitalisierung richtig berechnet: 340.000 × 32,00 € = 10.880.000 €',
        'Alle 4 Indizes der DAX-Familie mit exakter Unternehmenszahl benannt (40 / 50 / 70 / 30)',
        'Mindestens 4 internationale Indizes mit Land/Region korrekt genannt',
        'Kursindex vs. Performanceindex sauber abgegrenzt und DAX richtig als Performanceindex eingeordnet'
      ],
      steps: [
        'Schritt 1 (Streubesitz berechnen): 15 % von 400.000 = 0,15 × 400.000 = 60.000 Aktien sind gebunden → 400.000 − 60.000 = 340.000 Aktien im Free Float (alternativ direkt 400.000 × 0,85 = 340.000).',
        'Schritt 2 (Multiplikation mit Kurs): 340.000 Aktien × 32,00 € = 10.880.000 €.',
        'Schritt 3 (Index-Unterschied): Beim Kursindex sinkt der Index am Tag der Dividendenzahlung (exD), beim Performanceindex wird die Dividende gedanklich sofort wieder reinvestiert!'
      ],
      contextAnalysis:
        'Achte auf den kleinen Unterschied zwischen dem Exkurs-Blatt (Gesamt-Marktkapitalisierung = alle Aktien × Kurs) und dem Schulbuch S. 194–195 (Free-Float-Marktkapitalisierung = nur Streubesitz-Aktien × Kurs – maßgeblich für die DAX-Aufnahme!).',
      examTrap:
        'Vergiss beim Berechnen der Free-Float-Marktkapitalisierung niemals, den Anteil der Großaktionäre zuerst abzuziehen! Wer einfach 400.000 × 32 € rechnet (12,8 Mio. €), verschenkt sofort die Hälfte der Punkte.'
    }
  },
  {
    id: 'pvm-7',
    level: 'meister',
    topic: '7. Ermittlung des Börsenkurses (A2.01 & S. 215 Nr. 49)',
    type: 'open',
    operator: 'Berechnen & Beurteilen Sie',
    title: 'Einheitskurs nach dem Meistausführungsprinzip bestimmen (Fall Hightech AG)',
    formula: 'Orderbuch der Hightech AG (wie A2.01):\nKaufaufträge:                        Verkaufsaufträge:\n• 3.000 Stück  Billigst              • 2.000 Stück  Bestens\n• 1.000 Stück  Limit 24 €            • 3.000 Stück  Limit 24 €\n• 5.000 Stück  Limit 25 €            • 4.000 Stück  Limit 25 €\n• 2.000 Stück  Limit 26 €            • 5.000 Stück  Limit 26 €\n• 1.500 Stück  Limit 27 €            • 2.000 Stück  Limit 27 €\n                                     • 2.500 Stück  Limit 28 €',
    prompt: 'a) Erstelle die Marktlagen-Tabelle für die Kurse 24 €, 25 €, 26 €, 27 € und 28 € (Spalten: kumulierte Nachfrage, kumuliertes Angebot, ausführbare Stückzahl, möglicher Umsatz in €).\nb) Welchen Einheitskurs legt der Kursmakler nach dem Meistausführungsprinzip fest?\nc) Erkläre, ob der Markt bei diesem Kurs vollständig geräumt ist und welche Kaufaufträge ausgeführt (bzw. nur teilweise ausgeführt) werden!',
    solution: {
      shortAnswer:
        'a) Marktlage:\n• 24 €: Nachfrage 12.500 | Angebot  5.000 | Umsatzmenge 5.000 | Umsatz 120.000 €\n• 25 €: Nachfrage 11.500 | Angebot  9.000 | Umsatzmenge 9.000 | Umsatz 225.000 €  ← MAXIMUM!\n• 26 €: Nachfrage  6.500 | Angebot 14.000 | Umsatzmenge 6.500 | Umsatz 169.000 €\n• 27 €: Nachfrage  4.500 | Angebot 16.500 | Umsatzmenge 4.500 | Umsatz 121.500 €\n• 28 €: Nachfrage  3.000 | Angebot 18.500 | Umsatzmenge 3.000 | Umsatz  84.000 €\n\nb) Einheitskurs = 25,00 € (Meistausführungsprinzip: höchste ausführbare Stückzahl = 9.000 Stück / höchster Umsatz = 225.000 €).\n\nc) Der Markt ist NICHT vollständig geräumt, weil bei 25 € eine Nachfragelücke (Nachfrageüberhang) von 11.500 − 9.000 = 2.500 Aktien besteht!\nAusführung bei 25 €: Alle Verkaufsaufträge (Bestens 2.000 + Limit 24: 3.000 + Limit 25: 4.000 = 9.000 Stk.) werden vollständig bedient. Bei den Käufern werden Billigst (3.000) + Limit 27 (1.500) + Limit 26 (2.000) = 6.500 vollständig bedient; für die 5.000 Stück mit Limit 25 € bleiben nur noch 2.500 Stück übrig (Teilausführung / 50 %-Zuteilung, Kurszusatz „bG“ = bezahlt Geld)!',
      checklist: [
        'Nachfrage richtig VON OBEN nach UNTEN kumuliert (wer 27 € zahlen will, kauft auch für 25 €; Billigst immer dabei!)',
        'Angebot richtig VON UNTEN nach OBEN kumuliert (wer für 24 € verkauft, verkauft auch für 25 €; Bestens immer dabei!)',
        'Ausführbare Stückzahl als Minimum aus Nachfrage und Angebot bestimmt (bei 25 €: min(11.500; 9.000) = 9.000 Stk.)',
        'Einheitskurs 25 € und Umsatz 225.000 € (9.000 × 25 €) korrekt identifiziert',
        'Nachfrageüberhang von 2.500 Stück erkannt („Markt nicht geräumt“) & Teilausführung bei Kauf-Limit 25 € erklärt'
      ],
      steps: [
        'Regel für Käufer (Nachfrage): Limit ist OBERGRENZE! Wer maximal 27 € zahlen will, kauft natürlich auch zu 26 €, 25 € und 24 €. Also von oben nach unten addieren + Billigst (3.000) immer dazuzählen:\n  28 €: 3.000 | 27 €: 3.000+1.500=4.500 | 26 €: +2.000=6.500 | 25 €: +5.000=11.500 | 24 €: +1.000=12.500.',
        'Regel für Verkäufer (Angebot): Limit ist UNTERGRENZE! Wer mindestens 24 € will, verkauft erst recht zu 25 €, 26 € usw. Also von unten nach oben addieren + Bestens (2.000) immer dazuzählen:\n  24 €: 2.000+3.000=5.000 | 25 €: +4.000=9.000 | 26 €: +5.000=14.000 | 27 €: +2.000=16.500 | 28 €: +2.500=18.500.',
        'Maximale Geschäfte pro Kurs = jeweils die KLEINERE der beiden Zahlen (Angebot oder Nachfrage).',
        'Höchste Stückzahl liegt bei 25 € (9.000 Stück × 25 € = 225.000 €) → Einheitskurs = 25 €!',
        'Rest-Aufträge prüfen: 11.500 nachgefragt vs. 9.000 angeboten → 2.500 Kaufaufträge beim Limit 25 € gehen leer aus (nur 2.500 von 5.000 bedient).'
      ],
      contextAnalysis:
        'Achte auf deinen kleinen Ziffern-Schreibfehler auf dem Blatt A2.01 bei Kurs 26 € („65.000“ statt 6.500) und bei Kurs 28 € („34.000“ statt 84.000 = 3.000 × 28)! Wenn du immer kurz kontrollierst: Umsatz = Stückzahl × Kurs, passieren dir in der Klausur null Flüchtigkeitsfehler!',
      examTrap:
        'Der häufigste Fehler beim Einheitskurs: Käufer und Verkäufer falsch herum zu kumulieren! Merke: Käufer addiert man von HOCH nach TIEF (weil hohe Zahler auch billiger kaufen), Verkäufer von TIEF nach HOCH (weil günstige Verkäufer auch teurer verkaufen)!'
    }
  },

  /* ========================================================================
     BLOCK 3: Kurseinflussfaktoren & Orderzusätze
     ======================================================================== */
  {
    id: 'pvm-8',
    level: 'schwer',
    topic: '8. Kurseinflussfaktoren: Gewinne, Kapitalerhöhung & Dividende (Blatt 1–2.3)',
    type: 'open',
    operator: 'Erklären & Beurteilen Sie',
    title: 'Kapitalerhöhung (exBR & Bezugsrecht), Dividendenabschlag (exD) & Turnaround',
    context: {
      lang: 'de',
      passage:
        'Eine Aktie notiert am Tag der Hauptversammlung bei 50,00 €. Die Hauptversammlung beschließt eine Dividende von 2,00 € je Aktie. Ein Anleger überlegt: „Ich kaufe die Aktie noch heute, kassiere morgen die 2,00 € Dividende und verkaufe sofort wieder!“ Außerdem plant die AG im nächsten Quartal eine Kapitalerhöhung durch Ausgabe junger Aktien.',
      signals: ['50,00 €', 'Dividende von 2,00 €', 'Kapitalerhöhung', 'junge Aktien'],
      phrases: [],
      sentences: [],
      germanSummary: ''
    },
    prompt: 'a) Beurteile die Idee des Anlegers (inkl. Berechnung des Kurses am Folgetag & Kurszusatz „exD“) und vergleiche Dividendenausschüttung mit Thesaurierung.\nb) Erkläre bei einer Kapitalerhöhung: Warum werden junge Aktien günstiger angeboten, wie reagiert der Aktienkurs, wozu dient das 14-tägige Bezugsrecht (exBR) und wie bewertet die Börse Kapitalerhöhungen meist?\nc) Erkläre kurz, wie sich eine einzelne Aktie in einer „Turnaround-Situation“ entgegen dem Gesamtmarkt entwickeln kann.',
    solution: {
      shortAnswer:
        'a) Die Idee ist sinnlos! Am Tag nach der Hauptversammlung (Ausschüttung) kommt es zum Dividendenabschlag: Der Kurs fällt rechnerisch um die Dividende auf 50,00 € − 2,00 € = 48,00 € (Zusatz „exD“ = ohne Dividende). Der Anleger macht also keinen risikolosen Gewinn (und zahlt sogar noch Transaktionsgebühren).\nVergleich: Dividende → Geld fließt ab, Kurs sinkt kurzfristig. Thesaurierung → Gewinn bleibt in der AG für neue Investitionen & Wachstum → tendenziell steigender Börsenkurs.\n\nb) Kapitalerhöhung: Junge Aktien werden unter dem aktuellen Kurs angeboten, um einen Kaufanreiz zu schaffen → Kurs nach Kapitalerhöhung sinkt (Verwässerung). Altaktionäre erhalten ein Bezugsrecht (14-tägige Frist), das sie ausüben oder an der Börse verkaufen können, um ihren Vermögensnachteil auszugleichen (Notierung „exBR“ = ohne Bezugsrecht). Die Börse bewertet Kapitalerhöhungen meist positiv als Zeichen von Wachstumswillen und Investitionsbereitschaft.\n\nc) Turnaround-Situation: Erreicht eine kriselnde AG durch ein Sanierungsprogramm wieder die Gewinnzone, wird sie für spekulative Anleger hochinteressant → steigende Nachfrage → außergewöhnlicher Kursanstieg (selbst bei schwachem Gesamtmarkt).',
      checklist: [
        'Dividendenabschlag korrekt berechnet (50 € − 2 € = 48 €) und Zusatz „exD“ (ohne Dividende) genannt',
        'Erklärt, warum der kurzfristige Dividenden-Trick nicht funktioniert + Vergleich mit Thesaurierung (Wachstum/Investitionen)',
        'Kapitalerhöhung komplett erklärt: Kaufanreiz durch niedrigeren Ausgabekurs → sinkender Kurs → 14-tägiges Bezugsrecht als Vermögensausgleich („exBR“)',
        'Positive Grundbewertung von Kapitalerhöhungen durch die Börse (Wachstumswille) genannt',
        'Turnaround-Situation (Sanierungsprogramm → Rückkehr in Gewinnzone → spekulative Käufer) richtig erklärt'
      ],
      steps: [
        'Dividenden-Logik (Blatt 2.3): Wenn 2 € pro Aktie das Unternehmen verlassen, ist das Unternehmen genau 2 € pro Aktie weniger wert → Kurs fällt von 50 € auf 48 € („exD“).',
        'Kapitalerhöhungs-Logik (Blatt 2.2): Mehr Aktien zu billigerem Preis drücken den Durchschnittskurs → Wert des Bezugsrechts = Differenz aus Kurs vor und nach der Kapitalerhöhung → Altaktionär wird durch Verkauf oder Ausübung entschädigt.',
        'Gewinn-Logik (Blatt 2.1): Erwartete Unternehmensgewinne spiegeln Managementqualität, Wettbewerbsfähigkeit und Krisenreaktion wider.'
      ],
      contextAnalysis:
        'Achte auf die beiden wichtigen Kurszusätze aus deinem Arbeitsblatt:\n• „exD“ = ohne Dividende (Tag nach Hauptversammlung)\n• „exBR“ = ohne Bezugsrecht (zu Beginn des Bezugsrechtshandels bei Kapitalerhöhung)!',
      examTrap:
        'Viele Schüler glauben, eine Kapitalerhöhung würde von der Börse grundsätzlich negativ gesehen, weil der Kurs rechnerisch fällt. Merke dir genau das Gegenteil aus Blatt 2.2: Die Börse bewertet sie meist POSITIV als Zeichen für Wachstumswillen!'
    }
  },
  {
    id: 'pvm-9',
    level: 'meister',
    topic: '9. Trend, Volatilität & Börsenzyklus (Blatt 2.4–2.7)',
    type: 'open',
    operator: 'Erklären & Analysieren Sie',
    title: 'Technische Reaktionen, Marktbreite/Volatilität & Vorlauf des Börsenzyklus',
    prompt: 'a) Erkläre die drei Trendrichtungen („The trend is your friend“), wer Trends maßgeblich beeinflusst (Trendsetter & Trendkipper) und wie „technische Reaktionen“ entstehen.\nb) Definiere Volatilität, erkläre den Zusammenhang zwischen Aktienumsatz (Marktbreite) und Volatilität – und begründe, welches besondere Risiko deutsche Standardaktien im Börsencrash haben!\nc) Warum beginnt der aufsteigende Ast des Börsenzyklus regelmäßig schon in der wirtschaftlichen Rezession (vor dem Konjunkturaufschwung)?',
    solution: {
      shortAnswer:
        'a) Trendrichtungen: Aufwärtstrend (Anleger kaufen), Seitwärtstrend (halten), Abwärtstrend (verkaufen) – psychologisches Trägheitsgesetz („The trend is your friend“). Trendsetter = institutionelle Anleger mit hohen Beträgen (Banken, Sparkassen, Versicherungen, Investmentfonds). Trendkipper = äußere Einflüsse (z. B. EZB-Leitzinsanhebung).\nTechnische Reaktion = vorübergehende Gegenbewegung bei intaktem Grundtrend: nach starkem Anstieg → Gewinnmitnahmen → Kurse fallen kurz; nach starkem Einbruch → günstiges Nachkaufen (Einstandspreis senken) → Kurse steigen kurz.\n\nb) Volatilität = Stärke der Kursschwankungen einer Aktie. Hoher Aktienumsatz / breiter Markt (große Publikumsgesellschaft) → geringe Volatilität, stetiger Verlauf. Enge Märkte (wenig Umsatz) → hohe Volatilität (schon ein Expertentipp bewegt den Kurs stark).\nBesonderes Risiko dt. Standardwerte im Crash: Geschäfte an deutschen Börsen werden innerhalb von nur 2 Bankarbeitstagen abgewickelt! In einer Krise verkaufen internationale Anleger daher oft zuerst deutsche Standardwerte, um besonders schnell an Bargeld zu kommen → massiver Abgabedruck!\n\nc) Vorlauf des Börsenzyklus (um einige Monate vor dem Konjunkturzyklus): Börsen handeln ZUKUNFTSERWARTUNGEN! Noch in der konjunkturellen Talsohle (Rezession) versorgen die Notenbanken die Wirtschaft mit reichlich Liquidität, und das allgemeine Zinsniveau ist niedrig. Wenn diese überschüssige Liquidität in Aktien fließt (attraktiver als niedrig verzinste Anlagen), steigen die Kurse bereits an, bevor echte gute Konjunkturzahlen kommen!',
      checklist: [
        '3 Trendrichtungen + Verhalten (kaufen/halten/verkaufen) sowie Trendsetter (institutionelle Anleger) & Trendkipper (z. B. EZB) genannt',
        'Beide Richtungen der technischen Reaktion erklärt (Gewinnmitnahmen nach starkem Anstieg; günstiges Nachkaufen nach Einbruch)',
        'Volatilität definiert und Zusammenhang zu Aktienumsatz/Marktbreite erklärt',
        'Besonderes Crash-Risiko dt. Standardaktien exakt begründet (Abwicklung in 2 Bankarbeitstagen → schneller an Geld → hoher Abgabedruck!)',
        'Vorlauf des Börsenzyklus in der Rezession begründet (Erwartungen + Notenbank-Liquidität + niedriges Zinsniveau)'
      ],
      steps: [
        'Zu b) schau unbedingt auf dein Arbeitsblatt 2.6 & Info-Text S. 3: Der entscheidende Punkt bei deutschen Standardwerten im Crash ist nicht nur „viele verkaufen“, sondern WARUM gerade deutsche Werte zuerst verkauft werden: die ultraschnelle Abwicklung in 2 Bankarbeitstagen!',
        'Zu c) merke dir die 3 Säulen für den frühen Börsenanstieg in der Rezession: (1) Zukunftserwartungen, (2) reichlich Liquidität durch Notenbanken, (3) niedriges Zinsniveau macht Aktien im Renditevergleich attraktiver.'
      ],
      contextAnalysis:
        'Genau diese beiden Punkte (2-Bankarbeitstage-Abwicklung bei 2.6 + Liquidität/Zinsniveau in der Rezession bei 2.7) waren auf deinen handgeschriebenen Blättern noch etwas knapp – wenn du sie jetzt sicher draufhast, holst du genau die schweren Transfer-Punkte in der Arbeit!',
      examTrap:
        'Verwechsle niemals eine „technische Reaktion“ (nur kurzfristige Pause/Gegenbewegung, der Haupttrend bleibt bestehen!) mit einer echten „Trendwende“ (z. B. durch Leitzinsänderung)!'
    }
  },
  {
    id: 'pvm-10',
    level: 'schwer',
    topic: '10. Orderzusätze Kauf & Verkauf (Arbeitsblätter Orderzusätze)',
    type: 'open',
    operator: 'Entscheiden & Begründen Sie',
    title: 'Kauf- und Verkaufsorders gezielt einsetzen: Limit, Stop-Loss, Stop-Buy & Limits',
    context: {
      lang: 'de',
      passage:
        'Aktueller Kurs der SolarTech AG: 80,00 €.\nFall 1: Anna besitzt die Aktie (gekauft bei 60 €) und fährt in den Urlaub. Sie möchte ihre bisherigen Gewinne absichern, falls der Kurs auf 72 € oder tiefer fällt – aber auf keinen Fall unter 70 € verkaufen.\nFall 2: Ben möchte die Aktie kaufen, aber höchstens 76 € bezahlen.\nFall 3: Carla glaubt, dass die Aktie erst dann richtig durchstartet, wenn sie die Marke von 85 € nach oben durchbricht – erst dann möchte sie automatisch einsteigen.',
      signals: ['72 € oder tiefer', 'auf keinen Fall unter 70 €', 'höchstens 76 €', '85 € nach oben durchbricht'],
      phrases: [],
      sentences: [],
      germanSummary: ''
    },
    prompt: 'Wähle für alle drei Fälle (Anna, Ben, Carla) die exakt passende Orderart aus (Billigst/Bestens, Limit, Stop-Loss, Stop-Loss-Limit, Stop-Buy, Stop-Buy-Limit) und erkläre jeweils genau, wie die Ausführung funktioniert und welches Risiko bei unlimitierten Orders (Billigst/Bestens/Stop-Loss ohne Limit) besteht!',
    solution: {
      shortAnswer:
        '• Fall 1 (Anna): Stop-Loss-Limit-Verkaufsorder (Stop-Kurs 72 €, Limit 70 €). Fällt der Kurs auf 72 €, wird automatisch eine LIMITIERTE Verkaufsorder mit Mindestpreis 70 € erzeugt – sie verkauft nicht unter 70 €! (Bei normalem Stop-Loss würde unlimitiert/bestens verkauft – Risiko eines viel tieferen Kurses bei Kurssturz!)\n• Fall 2 (Ben): Limit-Kauforder mit Limit 76 €. Er legt seinen Maximalpreis fest; solange der Kurs über 76 € liegt, wird nicht gekauft – erst bei ≤ 76 € erfolgt der Kauf.\n• Fall 3 (Carla): Stop-Buy-Kauforder bei 85 € (oder Stop-Buy-Limit, falls sie eine zusätzliche Obergrenze möchte). Erreicht der Kurs die Obergrenze 85 €, wird automatisch eine unlimitierte Kauforder („billigst“) in den Markt gegeben.\n• Risiko unlimitierter Orders: Bei Billigst (Kauf) kann deutlich teurer gekauft werden als erwartet; bei Bestens / reinem Stop-Loss (Verkauf) kann deutlich günstiger verkauft werden als erwartet.',
      checklist: [
        'Fall 1 (Anna): Stop-Loss-Limit-Order richtig gewählt (Auslösung bei 72 €, Untergrenze 70 €) und Unterschied zum normalen Stop-Loss erklärt',
        'Fall 2 (Ben): Limit-Kauforder bei 76 € (Maximalpreis) korrekt gewählt & erklärt',
        'Fall 3 (Carla): Stop-Buy-Order bei 85 € (Einstieg beim Überschreiten) korrekt gewählt & erklärt',
        'Risiko von Billigst/Bestens (unlimitierte Ausführung zum schlechteren Kurs) klar benannt'
      ],
      steps: [
        'Immer zuerst fragen: KAUF oder VERKAUF? (Kauf: Billigst / Kauf-Limit / Stop-Buy; Verkauf: Bestens / Verkaufs-Limit / Stop-Loss).',
        'Bei Kauf-Limit will man GÜNSTIGER kaufen (unter aktuellem Kurs); bei Stop-Buy will man ÜBER aktuellem Kurs einsteigen (Trendausbruch).',
        'Bei Verkaufs-Limit will man TEURER verkaufen (Mindestpreis über aktuellem Kurs); bei Stop-Loss will man sich nach UNTEN absichern.',
        'Der Zusatz „-Limit“ nach Stop-Loss / Stop-Buy verhindert, dass nach der Auslösung blind „bestens“ bzw. „billigst“ gehandelt wird!'
      ],
      contextAnalysis:
        'Achte auf die präzise Unterscheidung auf deinen beiden Lückentext-Blättern:\n• Kauf: „billigst“ (unlimitiert) ↔ Verkauf: „bestens“ (unlimitiert)!\nViele Schüler vertauschen die beiden Begriffe in der Klausur.',
      examTrap:
        'Merkhilfe für „billigst“ vs. „bestens“: Als Käufer will man es BILLIGST haben (Kauforder), als Verkäufer will man den BESTEN Erlös erzielen (Verkaufsorder)!'
    }
  },

  /* ========================================================================
     BLOCK 4: Fundamentalanalyse, Kennzahlen, Nutzwertanalyse & Chartformationen
     (AKTUELLER SCHWERPUNKT!)
     ======================================================================== */
  {
    id: 'pvm-11',
    level: 'schulniveau',
    topic: '11. Fundamentalanalyse: Global-, Branchen- & Unternehmensanalyse (S. 199–202)',
    type: 'open',
    operator: 'Erläutern & Abgrenzen Sie',
    title: 'Innerer Wert, Globalanalyse (Zinsen/Geldmenge), Branchenanalyse & Unternehmensanalyse',
    prompt: 'a) Erkläre das Ziel der Fundamentalanalyse („innerer Wert“) und wann eine Aktie als unter- bzw. überbewertet gilt.\nb) Beschreibe die vier zentralen Einflussgrößen der Globalanalyse (Konjunktur, Zinsen, Geldmenge, Rohstoff-/Energiepreise) und ihre typische Wirkung auf Aktienkurse.\nc) Erkläre die Branchenanalyse (inkl. zyklischer Branchen & Corona-Beispiel 2020) und grenze bei der Unternehmensanalyse die quantitative von der qualitativen Analyse ab.',
    solution: {
      shortAnswer:
        'a) Ziel: Anhand externer und interner Daten den „inneren / fairen Wert“ einer Aktie bestimmen und mit dem aktuellen Börsenkurs vergleichen.\n• Börsenkurs < innerer Wert → Aktie ist UNTERBEWERTET (günstig → Kaufempfehlung).\n• Börsenkurs > innerer Wert → Aktie ist ÜBERBEWERTET (zu teuer → nicht kaufen / verkaufen).\n\nb) 4 Faktoren der Globalanalyse:\n1. Konjunktur: Abschwung/Rezession → tendenziell fallende Kurse; Aufschwung/Expansion → steigende Kurse.\n2. Zinsen: Sinkende Zinsen → steigende Kurse (Kapital fließt in Aktien); steigende Zinsen → sinkende Kurse (Umschichtung in festverzinsliche Anlagen).\n3. Geldmenge: Expansive/lockere Geldpolitik (viel Liquidität) → steigende Kurse; restriktive/bremsende Geldpolitik → fallende Kurse.\n4. Preise (Rohstoffe/Energie): Steigende Kosten drücken Gewinne → fallende Kurse; sinkende Kosten → höhere Gewinne → steigende Kurse.\n\nc) Branchenanalyse: Untersucht Lage, Wettbewerbsintensität & Zukunftsaussichten einer Branche (zyklische Branchen wie Automobil/Konsum sind stark konjunkturabhängig). Beispiel Corona 2020: Verlierer Tourismus/Luftfahrt (TUI −54 %, Lufthansa −34 %) vs. Gewinner Onlinehandel/Lieferdienste (Zalando +101 %, Delivery Hero +80 %).\nUnternehmensanalyse: Quantitativ = Zahlen/Kennzahlen aus Bilanz & GuV (KGV, KCV, Dividendenrendite). Qualitativ = Einschätzung von Management, Strategien, Produktqualität & Zukunftsperspektiven.',
      checklist: [
        'Innerer Wert richtig mit aktuellem Börsenkurs verglichen (Kurs < innerer Wert = unterbewertet/kaufen; Kurs > innerer Wert = überbewertet)',
        'Alle 4 Faktoren der Globalanalyse (Konjunktur, Zinsen, expansive/restriktive Geldmenge, Rohstoffpreise) mit Richtung erklärt',
        'Branchenanalyse + Begriff „zyklische Branchen“ + konkretes Krisenbeispiel (Gewinner vs. Verlierer) erklärt',
        'Quantitative Analyse (Bilanz/GuV/Kennzahlen) vs. qualitative Analyse (Perspektiven/Management) sauber abgegrenzt'
      ],
      steps: [
        'Die 3 Schritte der Fundamentalanalyse immer von groß nach klein („Top-Down“) merken: 1. Globalanalyse (Gesamtwirtschaft) → 2. Branchenanalyse → 3. Unternehmensanalyse (quantitativ + qualitativ).',
        'Zins-Wirkung immer logisch herleiten: Steigen die Zinsen auf Anleihen/Tagesgeld, werden sichere Zinsanlagen attraktiver → Anleger ziehen Geld aus Aktien ab → Aktienkurse fallen!'
      ],
      contextAnalysis:
        'WICHTIGER HINWEIS zu deinem Schulbuch S. 200 (oben): Im Buch hat sich in den zwei Spiegelstrichen leider ein kleiner Druckfehler eingeschlichen (dort wurden „unter“ und „darüber“ vertauscht!). Ökonomisch gilt 100 % eindeutig: Wenn du eine Aktie, die eigentlich 100 € wert ist (innerer Wert), an der Börse für nur 80 € kaufen kannst (Kurs < innerer Wert), ist sie UNTERBEWERTET (Schnäppchen → kaufen)!',
      examTrap:
        'Fall bloß nicht auf den Druckfehler auf Buchseite 200 rein! Merksatz: „Innerer Wert = fairer Wert“. Zahlst du an der Börse WENIGER als den fairen Wert → unterbewertet (kaufen); zahlst du MEHR → überbewertet (zu teuer)!'
    }
  },
  {
    id: 'pvm-12',
    level: 'schwer',
    topic: '12. Kennzahlen rechnen: Dividendenrendite, KGV & KCV (S. 199, 202 & Heft)',
    type: 'open',
    operator: 'Berechnen & Beurteilen Sie',
    title: 'Dividendenrendite, KGV & KCV sicher rechnen (Fall Sarah Sauter & Ulmer Telecom AG)',
    formula: 'Fall „Sarah Sauter“ (Stromspeicher-Branche, S. 199):\n• VoltSüd AG:             Kurs 20,50 € | Gewinn 1,49 € | Cashflow 4,28 € | Dividende 1,00 €\n• Ulmer Speichertechnik:  Kurs 15,20 € | Gewinn 0,85 € | Cashflow 2,85 € | Dividende 0,65 €\n\nZusatzcheck (Heft S. 207): BMW zahlt 4,76 € Dividende bei einem Kurs von 95,60 €.',
    prompt: 'a) Berechne für VoltSüd AG und Ulmer Speichertechnik AG jeweils KGV, KCV und Dividendenrendite (auf 2 Nachkommastellen gerundet) und gib Sarah Sauter eine begründete Anlageempfehlung!\nb) Erkläre das indirekte Schema zur Cashflow-Berechnung (warum werden Abschreibungen zum Gewinn addiert?).\nc) Prüfe die Dividendenrendite von BMW (4,76 € Dividende / 95,60 € Kurs) – stimmt 9,98 % oder 4,98 %?',
    solution: {
      shortAnswer:
        'a) Ergebnisse:\n• VoltSüd AG:\n  KGV = 20,50 / 1,49 = 13,76\n  KCV = 20,50 / 4,28 = 4,79\n  R_Div = (1,00 · 100) / 20,50 = 4,88 %\n• Ulmer Speichertechnik AG:\n  KGV = 15,20 / 0,85 = 17,88\n  KCV = 15,20 / 2,85 = 5,33\n  R_Div = (0,65 · 100) / 15,20 = 4,28 %\n\nEmpfehlung: VoltSüd AG schneidet bei ALLEN drei Kennzahlen besser ab (niedrigeres KGV = günstiger im Verhältnis zum Gewinn, niedrigeres KCV = höhere Selbstfinanzierungskraft je Euro Kurs, höhere Dividendenrendite 4,88 % > 4,28 %) → klare Empfehlung für VoltSüd AG (vorbehaltlich qualitativer Analyse!).\n\nb) Cashflow-Schema:\nGewinn nach Steuern + Abschreibungen (− Zuschreibungen) + Erhöhung (− Verminderung) langfristiger Rückstellungen = Cashflow.\nGrund: Abschreibungen und Rückstellungen mindern zwar den buchhalterischen Gewinn, führen aber zu KEINEM Geldabfluss – daher werden sie wieder hinzugerechnet, um den echten Einzahlungsüberschuss (Selbstfinanzierungskraft) zu sehen.\n\nc) BMW-Check: (4,76 · 100) / 95,60 = 4,979 % ≈ 4,98 %! (NICHT 9,98 % – Überschlagsprüfung: 5 % von 100 € sind 5 €, also müssen 4,76 € bei ~96 € knapp 5 % sein!)',
      checklist: [
        'Alle 6 Kennzahlen für VoltSüd AG (13,76 / 4,79 / 4,88 %) und Ulmer Speichertechnik AG (17,88 / 5,33 / 4,28 %) exakt berechnet',
        'Richtige Bewertungsrichtung angewendet (KGV & KCV: je NIEDRIGER desto günstiger; Dividendenrendite: je HÖHER desto besser)',
        'Klare, begründete Empfehlung für VoltSüd AG formuliert',
        'Cashflow-Berechnungsschema inkl. Begründung (nicht liquiditätswirksame Aufwendungen) korrekt erklärt',
        'BMW-Überschlagsprüfung korrekt durchgeführt (4,98 %)'
      ],
      steps: [
        'VoltSüd AG: KGV = 20,50 / 1,49 = 13,758 → 13,76 | KCV = 20,50 / 4,28 = 4,789 → 4,79 | R_Div = 100 / 20,50 = 4,878 % → 4,88 %.',
        'Ulmer Speichertechnik AG: KGV = 15,20 / 0,85 = 17,882 → 17,88 | KCV = 15,20 / 2,85 = 5,333 → 5,33 | R_Div = 65 / 15,20 = 4,276 % → 4,28 %.',
        'Einheiten sauber halten: KGV und KCV haben KEINE Einheit (Verhältniszahlen); Dividendenrendite hat immer Prozent (%)!',
        'Immer kurzen Plausibilitäts-Check im Kopf machen (wie bei BMW: 4,76 / 95,60 ≈ 5 / 100 = 5 % → 4,98 %!).'
      ],
      contextAnalysis:
        'Bei deiner Heftaufgabe S. 207 stand bei BMW versehentlich „9,98“ statt „4,98 %“ (klassisches Verschreiben einer 4 als 9!). Mit dem 2-Sekunden-Überschlag im Kopf (4,76 von ~95 sind ~5 %) fängst du solche Fehler in jeder Klausur sofort ab!',
      examTrap:
        'Achte auf die gegensätzliche Bewertungsrichtung: Beim KGV und KCV ist ein NIEDRIGER Wert besser (günstiger), bei der Dividendenrendite ein HOHER Wert! Und bei 0 € Gewinn oder Verlust wird KEIN KGV angegeben.'
    }
  },
  {
    id: 'pvm-13',
    level: 'meister',
    topic: '13. Entscheidungsbewertungstabelle / Nutzwertanalyse (Fall Ernst Bartels)',
    type: 'open',
    operator: 'Berechnen, Bewerten & Reflektieren Sie',
    title: 'Komplette Aktienauswahl mit gewichteter Punktetabelle (Contra7, FB-TV & Axel-Läufer)',
    formula: 'Fall „Ernst Bartels“ (50.000 € Erbe, Medienbranche):\n• Contra7-Aktie:     Kurs 20,09 € | Gewinn 1,45 € | Dividende 0,50 € | Cashflow 5,10 €\n• FB-TV-Aktie:       Kurs  4,93 € | Gewinn 0,20 € | Dividende 0,00 € | Cashflow 0,40 €\n• Axel-Läufer-Aktie: Kurs 109,25 € | Gewinn 8,00 € | Dividende 1,70 € | Cashflow 9,00 €\n\nGewichtung: KGV 25 %, R_Div 25 %, KCV 25 %, Branchenaussichten 25 % (Summe = 100 %).\nPunkteskala: 4 = sehr positiv, 3 = positiv, 2 = durchschnittlich, 1 = negativ, 0 = sehr negativ.',
    prompt: 'a) Berechne KGV, Dividendenrendite (R_Div) und KCV für alle drei Medien-Aktien.\nb) Vergib begründete Punkte (0–4), berechne die gewichteten Punkte und ermittle die Rangfolge (1–3).\nc) Kritische Meister-Frage: Warum reicht eine rein auf diese Tabelle gestützte Entscheidung für Ernst Bartels’ Ziel („50.000 € für Spekulationsgewinne“) noch nicht aus?',
    solution: {
      shortAnswer:
        'a) Kennzahlen:\n• Contra7:     KGV = 13,86 | R_Div = 2,49 % | KCV = 3,94\n• FB-TV:       KGV = 24,65 | R_Div = 0,00 % | KCV = 12,33\n• Axel-Läufer: KGV = 13,66 | R_Div = 1,56 % | KCV = 12,14\n\nb) Beispiel-Bewertung (je 25 % Gewichtung):\n• Contra7:     KGV 3 (75) + R_Div 3 (75) + KCV 4 (100) + Branche 1 (25) = 275 Pkt. → Rang 1!\n• Axel-Läufer: KGV 3 (75) + R_Div 2 (50) + KCV 2 (50)  + Branche 2 (50) = 225 Pkt. → Rang 2!\n• FB-TV:       KGV 1 (25) + R_Div 0 (0)  + KCV 2 (50)  + Branche 1 (25) = 100 Pkt. → Rang 3!\n\nc) Kritische Reflexion:\n1. Die Gewichtung und Punktevergabe sind subjektiv (bei anderer Gewichtung kann ein anderer Sieger herauskommen).\n2. Alle drei Aktien stammen aus derselben Branche (Medien) → fehlende Diversifikation / hohes Branchenrisiko!\n3. Fundamentalanalyse allein sagt nichts über den besten Kauf-ZEITPUNKT (dafür ergänzt man die Technische Analyse / Chartanalyse) und vergangenheitsbezogene Daten garantieren keine zukünftigen Kursgewinne.',
      checklist: [
        'Alle 9 Kennzahlen exakt berechnet (Contra7: 13,86 / 2,49 % / 3,94; FB-TV: 24,65 / 0 % / 12,33; Axel-Läufer: 13,66 / 1,56 % / 12,14)',
        'Gewichtungsfaktoren ergeben zusammen exakt 100 % und gewichtete Punkte (Gewichtung × Punkte) sind fehlerfrei addiert',
        'Rangfolge klar abgeleitet (Rang 1 Contra7, Rang 2 Axel-Läufer, Rang 3 FB-TV)',
        'Mindestens 2 kritische Grenzen genannt (Subjektivität der Punkte/Gewichtung, fehlende Diversifikation in 1 Branche, kein Timing-Signal ohne Chartanalyse)'
      ],
      steps: [
        'Contra7: KGV = 20,09/1,45 = 13,855 → 13,86 | R_Div = 50/20,09 = 2,489 % → 2,49 % | KCV = 20,09/5,10 = 3,939 → 3,94.',
        'FB-TV: KGV = 4,93/0,20 = 24,65 | R_Div = 0 % | KCV = 4,93/0,40 = 12,325 → 12,33.',
        'Axel-Läufer: KGV = 109,25/8,00 = 13,656 → 13,66 | R_Div = 170/109,25 = 1,556 % → 1,56 % | KCV = 109,25/9,00 = 12,138 → 12,14.',
        'Nutzwertanalyse: Gewichtete Punkte = Gewichtung × Punkte; Summen vergleichen → Contra7 punktet massiv durch das extrem günstige KCV (3,94) und die beste Dividendenrendite (2,49 %)!',
        'Reflexion: Die 50.000 € niemals blind auf nur eine Medienaktie setzen – Diversifikation und Chart-Timing einbeziehen.'
      ],
      contextAnalysis:
        'Achte auf Rundungsgenauigkeit (z. B. Contra7 KCV = 20,09 / 5,10 = 3,939 → korrekt gerundet 3,94 statt 3,93; R_Div = 2,49 %). Und bei der Gewichtung immer kontrollieren, dass die Spalte „Gewichtung“ exakt 100 % ergibt!',
      examTrap:
        'Viele Schüler glauben, eine Nutzwertanalyse liefere eine „100 % objektive Wahrheit“. In Oberstufen-Klausuren gibt die kritische Reflexion („subjektive Gewichtung & Punktevergabe + fehlende Branchenstreuung“) die entscheidenden Meister-Punkte!'
    }
  },
  {
    id: 'pvm-14',
    level: 'schwer',
    topic: '14. Technische Analyse: Chartformationen (BPE 4 – 3. Beurteilung)',
    type: 'open',
    operator: 'Beschreiben & Unterscheiden Sie',
    title: 'Trendbestätigende Formationen: Flagge, Wimpel und Keil sicher auseinanderhalten',
    prompt: 'a) Was deuten „trendbestätigende Formationen“ in der Technischen Analyse grundsätzlich an – und warum werden sie von Analysten sogar positiv bewertet?\nb) Beschreibe und unterscheide präzise den geometrischen Aufbau von (1) Flaggenformation, (2) Wimpelformation und (3) Keilformation – jeweils im Aufwärts- und Abwärtstrend!',
    solution: {
      shortAnswer:
        'a) Trendbestätigende Formationen zeigen an, dass der bestehende Aufwärts- oder Abwärtstrend nach dem Ende der Formation fortgesetzt wird. Der Kurs nimmt sich lediglich eine kurze „Auszeit“ nach einer sehr schnellen, heißgelaufenen Bewegung. Sie gelten als positiv, weil sie dem Trend eine gesunde, vernünftige Geschwindigkeit aufzwingen.\n\nb) Geometrische Unterscheidung:\n1. Flaggenformation: Zwei PARALLELE Linien (obere & untere Kursbegrenzung), die GEGEN die eigentliche Trendrichtung geneigt sind (im Aufwärtstrend leicht abwärts geneigt; im Abwärtstrend leicht aufwärts geneigt) – vorher meist steile Bewegung.\n2. Wimpelformation: Zwei AUFEINANDER ZULAUFENDE (konvergierende) Linien nach steiler Bewegung – im Gegensatz zum Keil verlaufen BEIDE Linien NICHT horizontal (kleines symmetrisches Dreieck).\n3. Keilformation: Ebenfalls zwei konvergierende Linien, ABER eine der beiden Linien liegt WAAGERECHT – beim Aufwärtstrend ist die OBERE Linie waagerecht, beim Abwärtstrend ist die UNTERE Linie waagerecht!',
      checklist: [
        'Bedeutung trendbestätigender Formationen erklärt (Auszeit nach schneller Bewegung → ursprünglicher Trend setzt sich fort)',
        'Begründet, warum sie positiv bewertet werden (zwingen dem heißgelaufenen Trend eine vernünftige Geschwindigkeit auf)',
        'Flagge exakt beschrieben: 2 PARALLELE Linien, GEGEN die Trendrichtung geneigt',
        'Wimpel exakt beschrieben: 2 konvergierende Linien, BEIDE NICHT horizontal',
        'Keil exakt beschrieben: 2 konvergierende Linien, EINE waagerecht (Aufwärtstrend = obere waagerecht; Abwärtstrend = untere waagerecht)'
      ],
      steps: [
        'Erster Schritt (Gemeinsamkeit): Alle drei Formationen (Flagge, Wimpel, Keil) sind trendBESTÄTIGEND (Pause im Trend → danach Weiterlauf in alter Richtung).',
        'Zweiter Schritt (Parallel vs. Zulaufend): Parallel = Flagge (immer gegen den Trend geneigt!). Zulaufend = Wimpel oder Keil.',
        'Dritter Schritt (Wimpel vs. Keil): Keine Linie waagerecht = Wimpel; EINE Linie waagerecht = Keil (im Aufwärtstrend stößt der Kurs oben gegen eine waagerechte Decke, im Abwärtstrend unten auf einen waagerechten Boden).'
      ],
      contextAnalysis:
        'Super Merkbild für die Klausur:\n• Flagge = schiefes Rechteck (2 Parallelen gegen den Trend)\n• Wimpel = spitzes Fähnchen (beide Seiten schräg)\n• Keil (aufsteigendes/absteigendes Dreieck) = eine flache, waagerechte Kante (oben im Aufwärtstrend, unten im Abwärtstrend)!',
      examTrap:
        'Verwechsle niemals die Neigung der Flagge: Im Aufwärtstrend zeigt die Flagge kurz nach UNTEN (gegen den Trend!), bevor der Kurs wieder nach oben ausbricht – und nicht nach oben!'
    }
  }
].map((t) => ({ chapterId: 'pvm-k1', ...t }));
