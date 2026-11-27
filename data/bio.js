/* ==========================================================================
   Biologie (Berufliches Gymnasium J1 / Klasse 12 BW)
   Themen laut Bildungsplan: Molekulargenetik, Proteinbiosynthese,
   Genregulation (Operon), Gentechnik (PCR), Stoffwechsel & Neurobiologie.
   ========================================================================== */
window.WGIData = window.WGIData || { subjects: [], tasksBySubject: {}, guidesBySubject: {} };

window.WGIData.tasksBySubject.bio = [
  {
    id: 'bio-1',
    level: 'schulniveau',
    topic: 'Molekulargenetik: Proteinbiosynthese',
    type: 'open',
    operator: 'Ermitteln & Erklären Sie',
    title: 'Vom DNA-Strang zur Aminosäure: Transkription & Translation',
    formula: 'Codogener DNA-Strang (3\' → 5\'):   3\'- T A C - G G A - C T T - A T T -5\'',
    prompt: 'Bestimme die komplementäre mRNA-Sequenz (inkl. Leserichtung 5\' → 3\') und erkläre kurz, warum bei einer Punktmutation nicht zwangsläufig eine andere Aminosäure eingebaut wird.',
    solution: {
      shortAnswer: 'mRNA (5\' → 3\'):  5\'- A U G - C C U - G A A - U A A -3\'\n(AUG = Startcodon Met, UAA = Stoppcodon)\n\nGrund für stille Mutation: Der genetische Code ist degeneriert (redundant) – mehrere verschiedene Basentripletts (Codons) codieren für dieselbe Aminosäure (oft unterscheidet sich nur die 3. Base).',
      checklist: [
        'Antiparallele Leserichtung korrekt umgekehrt: 5\' → 3\'',
        'Basenpaarung korrekt angewendet inkl. Uracil (U) statt Thymin (T) bei RNA (A→U, T→A, C→G, G→C)',
        'Alle vier Tripletts korrekt transkribiert: AUG - CCU - GAA - UAA',
        'Fachbegriff „degenerierter (redundanter) genetischer Code“ für die stille Mutation korrekt erklärt'
      ],
      steps: [
        'Transkriptionsregel (DNA → mRNA): Die RNA-Polymerase liest den codogenen Strang von 3\' nach 5\' ab und baut die mRNA antiparallel von 5\' nach 3\' auf.',
        'Basenpaarung anwenden: T→A, A→U (WICHTIG: kein T in RNA!), C→G, G→C.',
        'Triplett für Triplett: TAC → AUG (Start) · GGA → CCU · CTT → GAA · ATT → UAA (Stopp).',
        'Mutations-Zusammenhang: Da es 4³ = 64 mögliche Codons, aber nur 20 Aminosäuren gibt, codieren mehrere Codons für dieselbe Aminosäure (Degeneriertheit) → eine Änderung an der 3. Base bleibt oft ohne Auswirkung (stumme/stille Mutation).'
      ],
      contextAnalysis:
        'Achte in Genetik-Aufgaben immer auf die Orientierung (3\' → 5\' vs. 5\' → 3\') und ob der CODOGENE (Matrizen-)Strang oder der NICHT-codogene Strang angegeben ist!',
      examTrap:
        'Der häufigste Leichtsinnsfehler in Bio-Klausuren: Ein „T“ (Thymin) versehentlich in die mRNA schreiben! In der RNA gibt es ausschließlich A, U, C und G.'
    }
  },
  {
    id: 'bio-2',
    level: 'schwer',
    topic: 'Genregulation: Operon-Modell',
    type: 'mc',
    operator: 'Erklären Sie',
    title: 'Substratinduktion beim lac-Operon: Was passiert, wenn Laktose vorhanden ist?',
    context: {
      lang: 'de',
      passage:
        'Das Darmbakterium E. coli produziert Enzyme zum Abbau von Milchzucker (Laktose) nur dann, wenn tatsächlich Laktose in der Umgebung vorhanden ist, um Energie zu sparen.',
      signals: ['nur dann', 'um Energie zu sparen'],
      phrases: [],
      sentences: [],
      germanSummary: ''
    },
    prompt: 'Welcher molekulare Mechanismus schaltet die Strukturgene des lac-Operons EIN, sobald Laktose vorhanden ist?',
    options: [
      {
        text: 'Laktose bindet direkt an den Promotor und ersetzt die RNA-Polymerase.',
        why: 'Falsch! Die RNA-Polymerase wird immer benötigt; Laktose bindet an das Repressorprotein, nicht an den Promotor.'
      },
      {
        text: 'Laktose (Induktor) bindet an das aktive Repressorprotein, verändert dessen Raumstruktur (allosterisch), sodass es sich vom Operator löst und die RNA-Polymerase die Strukturgene ablesen kann.',
        why: 'Exakt richtig! Struktur-Funktions-Prinzip perfekt auf den Punkt gebracht.'
      },
      {
        text: 'Laktose aktiviert einen ursprünglich inaktiven Repressor, der dann den Operator blockiert.',
        why: 'Falsch! Das wäre Endproduktrepression (z. B. beim Tryptophan-Operon), die Gene ABSCHALTET – nicht einschaltet!'
      },
      {
        text: 'Das Regulatorgen wird durch Laktose zerstört.',
        why: 'Falsch! Das Regulatorgen bleibt intakt und wird weiter abgelesen.'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Richtig ist B: Laktose wirkt als Induktor, inaktiviert den Repressor durch Konformationsänderung, macht den Operator frei und ermöglicht die Transkription der Laktose-abbauenden Enzyme.',
      steps: [
        'Ohne Laktose: Regulatorgen bildet aktiven Repressor → bindet an Operator → blockiert RNA-Polymerase → keine Enzymproduktion (Energiesparen!).',
        'Mit Laktose: Laktose (genauer Allolaktose) bindet an den Repressor → räumliche Struktur ändert sich (Schlüssel-Schloss-Prinzip passt nicht mehr zum Operator).',
        'Folge: Repressor löst sich vom Operator → RNA-Polymerase liest die Strukturgene ab → Enzyme bauen Laktose ab.',
        'Sobald alle Laktose abgebaut ist, löst sich der Induktor wieder → Repressor wird wieder aktiv → System schaltet sich selbst ab (negative Rückkopplung).'
      ],
      contextAnalysis:
        'Merke dir den zentralen Unterschied der beiden Operon-Typen:\n• Substratinduktion (lac-Operon, ABBAU): Stoff DA → Gene AN!\n• Endproduktrepression (trp-Operon, AUFBAU): Stoff DA → Gene AUS!',
      examTrap:
        'In der Klausur unbedingt die Fachbegriffe „Operator“ (Bindestelle des Repressors) und „Promotor“ (Startstelle der RNA-Polymerase) sauber auseinanderhalten!'
    }
  },
  {
    id: 'bio-3',
    level: 'meister',
    topic: 'Neurobiologie: Synapsen & Gifte',
    type: 'open',
    operator: 'Analysieren & Begründen Sie',
    title: 'Wirkung von Synapsengiften: Schlaffe vs. krampfartige Lähmung',
    context: {
      lang: 'de',
      passage:
        'An einer erregenden cholinergen Synapse (z. B. zwischen Motoneuron und Skelettmuskel) wird der Neurotransmitter Acetylcholin (ACh) in den synaptischen Spalt ausgeschüttet, öffnet Na⁺-Kanäle an der postsynaptischen Membran und wird anschließend durch das Enzym Acetylcholinesterase sofort gespalten.',
      signals: ['Acetylcholin', 'Na⁺-Kanäle', 'sofort gespalten'],
      phrases: [],
      sentences: [],
      germanSummary: ''
    },
    prompt: 'Vergleiche die physiologischen Folgen zweier Gifte:\n1) Gift X blockiert die Acetylcholin-Rezeptoren an der postsynaptischen Membran (wie Curare).\n2) Gift Y hemmt das Enzym Acetylcholinesterase (wie E605).',
    solution: {
      shortAnswer: '1) Gift X (Rezeptorblocker): ACh kann nicht binden → Na⁺-Kanäle bleiben geschlossen → keine Depolarisation / kein Aktionspotential am Muskel → SCHLAFFE Lähmung (Atemstillstand).\n2) Gift Y (Enzymhemmer): ACh wird im synaptischen Spalt nicht abgebaut → bindet dauerhaft an Rezeptoren → anhaltender Na⁺-Einstrom / Dauerdepolarisation → KRAMPFARTIGE (spastische) Lähmung.',
      checklist: [
        'Normalen Ablauf der synaptischen Übertragung als Bezugspunkt genutzt',
        'Bei Gift X: Blockade der Rezeptoren → kein Na⁺-Einstrom → keine Erregung → schlaffe Lähmung',
        'Bei Gift Y: Hemmung des ACh-Abbaus → dauerhafte Rezeptoraktivierung → Dauererregung → krampfartige/starre Lähmung',
        'Lebensbedrohliche Konsequenz genannt (Lähmung der Atemmuskulatur)'
      ],
      steps: [
        'Gift X (kompetitive Hemmung am Rezeptor): ACh wird zwar ausgeschüttet, findet aber besetzte Rezeptoren vor → Natrium-Ionenkanäle öffnen sich nicht → Muskel erhält kein Signal → schlaffe Lähmung.',
        'Gift Y (Enzymhemmung im Spalt): Die „Abschaltung“ der Synapse fällt aus → ACh bleibt im Spalt und löst immer neue Öffnungen der Na⁺-Kanäle aus → Dauererregung → Muskel verkrampft (spastische Lähmung).'
      ],
      contextAnalysis:
        'Bei Neurobiologie-Aufgaben auf Meister-Niveau gilt immer das Kausalketten-Schema: Angriffsort des Gifts → Auswirkung auf Ionenkanäle / Transmitter → Folge für Membranpotential → Symptom am Muskel (schlaff vs. verkrampft).',
      examTrap:
        'Verwechsle niemals die beiden Lähmungstypen! Merkhilfe: Signal kommt NICHT an = schlaff; Signal hört NICHT mehr auf = Krampf!'
    }
  }
];
