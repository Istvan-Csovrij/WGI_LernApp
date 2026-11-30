/* ==========================================================================
   Mathematik (eAN · WG12 / J1) – Kapitel 1 (Aktuelle Klassenarbeit!)
   100 % passgenau zu den offiziellen KA-Themen:
   1. Monotonie und Umkehrfunktion
   2. Mittlere und momentane Änderungsrate (OHNE h-Methode!)
   3. Ableitungsfunktion (Potenz-, Summen-, Faktor-, Trig.- & Kettenregel – OHNE Produktregel!)
   4. Tangente (inkl. Normale, parallele Tangenten & Tangentenproblem von außen)
   ========================================================================== */
window.WGIData = window.WGIData || { subjects: [], tasksBySubject: {}, guidesBySubject: {}, chaptersBySubject: {}, examsBySubject: {} };
window.WGIData.chaptersBySubject = window.WGIData.chaptersBySubject || {};

window.WGIData.guidesBySubject.mathe = {
  hasAudio: false,
  tabLabel: '🗺️ Lern-Reihenfolge & Formel-Spickzettel',
  title: 'Mathe eAN (Kapitel 1) – Deine perfekte KA-Lern-Reihenfolge',
  intro: 'Alle 4 offiziellen Themen für deine Mathe-Klassenarbeit sind hier in der optimalen Reihenfolge aufgebaut – 100 % OHNE Produktregel und OHNE h-Methode! Arbeite Block 1 bis Block 4 der Reihe nach durch und teste dich danach an den 5 realistischen Probe-Klassenarbeiten.',
  strategySteps: [
    {
      title: 'Block 1: Monotonie & Umkehrfunktion',
      detail: 'Streng monoton steigend (f\' > 0) vs. fallend (f\' < 0), Monotonieintervalle bestimmen, Zusammenhang Monotonie ↔ Umkehrbarkeit (Definitionsbereich einschränken!), Umkehrfunktion f⁻¹(x) berechnen, D/W tauschen & Spiegelung an y = x.'
    },
    {
      title: 'Block 2: Mittlere & momentane Änderungsrate',
      detail: 'Mittlere Rate = Differenzenquotient (Sekantensteigung im Intervall [x₁; x₂]) vs. momentane Rate = f\'(x₀) (Tangentensteigung an der Stelle x₀) – sicher rechnen, im Sachkontext mit Einheit deuten & am Graphen ablesen (ohne h-Methode!).'
    },
    {
      title: 'Block 3: Ableitungsfunktion & Regeln (ohne Produktregel!)',
      detail: 'Potenz-, Summen- & Faktorregel (inkl. Brüche 1/xⁿ = x⁻ⁿ & Wurzeln √x = x^(1/2)!), Trig-Karussell (sin → cos → −sin → −cos), Verkettung erkennen & Kettenregel u\'(v(x))·v\'(x) + Graphisches Ableiten (NEW-Regel)!'
    },
    {
      title: 'Block 4: Tangente, Normale & Tangentenproblem',
      detail: 'Tangente im Punkt P(x₀|f(x₀)): t(x) = f\'(x₀)·(x − x₀) + f(x₀), parallele/waagerechte Tangenten (f\'(x₀) = m), Normale (m_n = −1/m_t), Steigungswinkel tan(α) = m und Meister-Typ: Tangenten von einem äußeren Punkt Q!'
    }
  ],
  tableTitle: '🧮 Alle wichtigen Mathe-eAN-Formeln für Kapitel 1 auf einen Blick',
  tableIntro: 'Kompakt, sauber und prüfungssicher – genau der Stoff deiner Klassenarbeit (ohne Produktregel und ohne h-Methode!):',
  col1: 'Thema / Regel',
  col2: 'Formel / Merkregel',
  col3: 'Wichtige Anwendung & Klausur-Hinweis',
  connectors: [
    {
      category: 'Monotonie & Umkehrfunktion',
      words: 'f\'(x) > 0 ⇒ streng mon. steigend | D_{f⁻¹} = W_f',
      effect: 'Streng monotone Funktionen sind umkehrbar! Rezept: y = f(x) nach x auflösen → x und y vertauschen → Definitions- und Wertebereich tauschen (Graph spiegelt an y = x).'
    },
    {
      category: 'Mittlere Änderungsrate',
      words: 'm_s = (f(x₂) − f(x₁)) / (x₂ − x₁)',
      effect: 'Differenzenquotient = Steigung der Sekante im Intervall [x₁; x₂]. Immer die Einheit „y-Einheit pro x-Einheit“ (z. B. m/s, °C/h) mit angeben!'
    },
    {
      category: 'Momentane Änderungsrate',
      words: 'm_t = f\'(x₀)',
      effect: 'Lokale Änderungsrate an genau einer Stelle x₀ = Steigung der Tangente im Punkt P(x₀ | f(x₀)). Am Graphen über Tangente + großes Steigungsdreieck Δy/Δx ablesbar.'
    },
    {
      category: 'Potenz-, Bruch- & Wurzelregel',
      words: '(xⁿ)\' = n·xⁿ⁻¹ | 1/xⁿ = x⁻ⁿ | √x = x^(1/2)',
      effect: 'Brüche und Wurzeln VOR dem Ableiten immer erst als Potenz umschreiben! Summen gliedweise ableiten; konstante Faktoren bleiben stehen; einzelne Konstanten fallen weg (c\' = 0).'
    },
    {
      category: 'Trigonometrisches Karussell',
      words: 'sin(x) → cos(x) → −sin(x) → −cos(x) → sin(x)',
      effect: 'Achte bei cos(x) auf das Minuszeichen: (cos x)\' = −sin(x)! Bei verketteten Trig-Funktionen (z. B. sin(3x)) immer mit der inneren Ableitung nachdifferenzieren!'
    },
    {
      category: 'Kettenregel (Verkettung)',
      words: 'f(x) = u(v(x)) ⇒ f\'(x) = u\'(v(x)) · v\'(x)',
      effect: '„Äußere Ableitung (innere bleibt stehen!) MAL innere Ableitung“. Unverzichtbar bei (ax+b)ⁿ, √(ax+b), 1/(ax+b), e^(ax+b), sin(ax+b) & sin(x²+1)!'
    },
    {
      category: 'Tangentengleichung & Normale',
      words: 't(x) = f\'(x₀)·(x − x₀) + f(x₀) | m_n = −1 / m_t',
      effect: 'Bei äußerem Punkt Q(x_Q|y_Q) NICHT direkt einsetzen! Stattdessen allgemeinen Berührpunkt B(u|f(u)) ansetzen, t_u(x) aufstellen und erst dann Q einsetzen, um u zu berechnen!'
    }
  ],
  boxesTitle: '⚡ 4 Klassiker & Sicherheitsregeln für deine Mathe-KA',
  operators: [
    {
      op: 'NEW-Regel (Graphisches Ableiten)',
      meaning: 'f hat Extremstelle (waagerechte Tangente) → f\' hat Nullstelle mit VZW! f steigt → f\' über x-Achse (>0). f fällt → f\' unter x-Achse (<0). f hat Wendestelle → f\' hat Extremstelle!'
    },
    {
      op: 'Parabel umkehren (Einschränkung!)',
      meaning: 'Eine Parabel ist auf ganz ℝ NICHT streng monoton. Erst am Scheitel x_S einschränken (z. B. x ≥ x_S), dann erst nach x auflösen (Vorzeichen der Wurzel passend zum gewählten Ast wählen!).'
    },
    {
      op: 'Umkehrfunktion e^x ↔ ln(x)',
      meaning: 'Exponential- und Logarithmusfunktionen heben sich auf: ln(e^a) = a und e^(ln b) = b (für b > 0). Immer prüfen, dass das Argument im ln streng größer 0 ist!'
    },
    {
      op: 'Nicht verwechseln: KA-Umfang!',
      meaning: 'Laut Lehrer-Ankündigung kommen die Produktregel und die h-Methode NICHT in dieser Klassenarbeit dran – konzentriere dich zu 100 % auf Kettenregel, Grundregeln, Trig, Monotonie/Umkehrfunktion, Änderungsraten & Tangente!'
    }
  ],
  ctaLabel: '📝 Jetzt Block 1 bis Block 4 gezielt durchrechnen →'
};

window.WGIData.chaptersBySubject.mathe = [
  {
    id: 'mathe-k1',
    number: 1,
    title: 'Kapitel 1: Monotonie, Umkehrfunktion, Änderungsraten, Ableitung & Tangente',
    period: 'Aktuell · KA-Vorbereitung',
    status: 'active', // 'active' | 'completed'
    statusLabel: '🎯 Aktuelles Thema (KA-Fokus)',
    icon: '📐',
    accent: '#a78bfa',
    summary:
      'Genau der Stoff deiner Mathe-eAN-Klassenarbeit (S. 102–103, OHNE Produktregel & OHNE h-Methode): Monotonie & Umkehrfunktion, mittlere/momentane Änderungsrate, Ableitungsregeln (Potenz, Summe, Faktor, Trig, Kettenregel), graphisches Ableiten & Tangenten.',
    guide: window.WGIData.guidesBySubject.mathe
  }
];

window.WGIData.tasksBySubject.mathe = [
  /* ========================================================================
     BLOCK 1: Monotonie & Umkehrfunktion
     ======================================================================== */
  {
    id: 'mathe-1',
    level: 'schulniveau',
    topic: '1. Monotonie & Monotonieintervalle',
    type: 'open',
    operator: 'Bestimmen & Begründen Sie',
    title: 'Monotonieintervalle mithilfe der 1. Ableitung bestimmen',
    formula: 'Gegeben ist f(x) = x³ − 3x  (D = ℝ).',
    prompt: 'a) Erkläre kurz den Zusammenhang zwischen dem Vorzeichen von f\'(x) und der Monotonie von f.\nb) Berechne alle Intervalle, in denen f streng monoton steigend bzw. streng monoton fallend ist (mit sauberem Vorzeichentest!).',
    solution: {
      shortAnswer:
        'a) Gilt f\'(x) > 0 auf einem Intervall, ist f dort streng monoton steigend; gilt f\'(x) < 0, ist f dort streng monoton fallend.\n\nb) f\'(x) = 3x² − 3 = 3·(x² − 1) = 0 ⇒ x₁ = −1, x₂ = 1.\nVorzeichentest:\n• x < −1: f\'(−2) = 9 > 0 ⇒ streng monoton steigend auf (−∞; −1]\n• −1 < x < 1: f\'(0) = −3 < 0 ⇒ streng monoton fallend auf [−1; 1]\n• x > 1: f\'(2) = 9 > 0 ⇒ streng monoton steigend auf [1; +∞).',
      checklist: [
        'Zusammenhang f\'(x) > 0 (streng monoton steigend) und f\'(x) < 0 (streng monoton fallend) korrekt genannt',
        '1. Ableitung korrekt: f\'(x) = 3x² − 3',
        'Nullstellen von f\' bestimmt: x₁ = −1 und x₂ = 1',
        'Vorzeichen in allen 3 Teilintervallen getestet und alle 3 Monotonieintervalle korrekt angegeben'
      ],
      steps: [
        'Ableitung bilden: f\'(x) = 3x² − 3.',
        'Grenzen der Monotonieintervalle finden (f\'(x) = 0): 3x² − 3 = 0 ⇔ x² = 1 ⇒ x₁ = −1 und x₂ = 1.',
        'Zahlenstrahl in 3 Bereiche teilen: (−∞; −1), (−1; 1), (1; ∞) und je eine Testzahl in f\' einsetzen: f\'(−2) = 9 > 0, f\'(0) = −3 < 0, f\'(2) = 9 > 0.',
        'Ergebnis sauber formulieren: streng monoton steigend für x ≤ −1 und x ≥ 1; streng monoton fallend für −1 ≤ x ≤ 1.'
      ],
      contextAnalysis:
        'Achtung: Auf dem gesamten Definitionsbereich ℝ ist f NICHT streng monoton (es wechselt zwischen steigend und fallend) – deshalb ist f(x) = x³ − 3x auf ganz ℝ auch NICHT umkehrbar, wohl aber auf jedem einzelnen Monotonieintervall!',
      examTrap:
        'Vergiss nie, die Testwerte in f\'(x) (die ABLEITUNG!) einzusetzen – und NICHT in f(x)! Ein positives f(x) bedeutet nur „oberhalb der x-Achse“, sagt aber nichts über Steigen oder Fallen aus.'
    }
  },
  {
    id: 'mathe-2',
    level: 'schulniveau',
    topic: '2. Umkehrfunktion bestimmen (Grundlagen)',
    type: 'open',
    operator: 'Bestimmen Sie',
    title: 'Umkehrfunktion, Definitions-/Wertebereich & Spiegelung (linear & Wurzel)',
    formula: 'a) f(x) = 2x − 6  (D_f = ℝ)\nb) g(x) = √(x − 2) + 1  (D_g = [2; ∞))',
    prompt: 'Bestimme für f und g jeweils die Umkehrfunktion f⁻¹(x) bzw. g⁻¹(x) sowie deren exakten Definitions- und Wertebereich. Nenne außerdem den geometrischen Zusammenhang zwischen den Graphen von g und g⁻¹.',
    solution: {
      shortAnswer:
        'a) f⁻¹(x) = 0,5x + 3  |  D_{f⁻¹} = ℝ, W_{f⁻¹} = ℝ.\n\nb) g(x) = √(x − 2) + 1 hat D_g = [2; ∞) und W_g = [1; ∞).\nNach x auflösen: y − 1 = √(x − 2) ⇒ (y − 1)² = x − 2 ⇒ x = (y − 1)² + 2.\nVariablen tauschen: g⁻¹(x) = (x − 1)² + 2 mit D_{g⁻¹} = W_g = [1; ∞) und W_{g⁻¹} = D_g = [2; ∞).\n\nGeometrisch: Der Graph von g⁻¹ entsteht durch Spiegelung des Graphen von g an der 1. Winkelhalbierenden (Gerade y = x).',
      checklist: [
        'f⁻¹(x) = 0,5x + 3 mit D = ℝ, W = ℝ korrekt berechnet',
        'Wertebereich von g korrekt erkannt: W_g = [1; ∞)',
        'g⁻¹(x) = (x − 1)² + 2 fehlerfrei umgeformt (erst −1, dann quadrieren, dann +2!)',
        'Tauschregel angewendet: D_{g⁻¹} = [1; ∞), W_{g⁻¹} = [2; ∞)',
        'Spiegelung an der 1. Winkelhalbierenden y = x genannt'
      ],
      steps: [
        'Bei f: y = 2x − 6 ⇒ y + 6 = 2x ⇒ x = 0,5y + 3 → Variablen tauschen: f⁻¹(x) = 0,5x + 3.',
        'Bei g zuerst Wertebereich bestimmen: Da √(x − 2) ≥ 0, gilt g(x) ≥ 1 ⇒ W_g = [1; ∞).',
        'Wurzel isolieren: y − 1 = √(x − 2), dann beide Seiten quadrieren: (y − 1)² = x − 2 ⇒ x = (y − 1)² + 2.',
        'x und y tauschen: g⁻¹(x) = (x − 1)² + 2 und unbedingt D_{g⁻¹} = [1; ∞) angeben (sonst wäre es die ganze Parabel statt nur des rechten Astes!).',
        'Schnelle Probe: g(6) = √4 + 1 = 3 und g⁻¹(3) = (3 − 1)² + 2 = 6 ✓!'
      ],
      contextAnalysis:
        'Eine schnelle Zahlenprobe („g(6) = 3 ⇒ g⁻¹(3) muss wieder 6 sein!“) dauert in der Klassenarbeit nur 10 Sekunden und deckt Vorzeichen- oder Rechenfehler sofort zu 100 % auf!',
      examTrap:
        'Sehr häufiger Punktabzug: Bei g⁻¹(x) = (x − 1)² + 2 den eingeschränkten Definitionsbereich D_{g⁻¹} = [1; ∞) zu vergessen! Ohne diese Angabe ist die Umkehrfunktion mathematisch unvollständig.'
    }
  },
  {
    id: 'mathe-3',
    level: 'schwer',
    topic: '3. Umkehrbarkeit, Einschränkung & e/ln-Umkehrfunktion',
    type: 'open',
    operator: 'Begründen & Bestimmen Sie',
    title: 'Parabel durch Einschränkung umkehrbar machen + Umkehrfunktion mit e^x / ln(x)',
    formula: 'a) f(x) = (x − 2)² − 3\nb) h(x) = 2 · e^(x − 1) + 4  (D_h = ℝ)',
    prompt: 'a) Begründe, warum f auf ganz ℝ nicht umkehrbar ist. Schränke D_f so ein (größtmögliches Intervall rechts vom Scheitel), dass f umkehrbar wird, und bestimme f⁻¹(x) inkl. D_{f⁻¹} und W_{f⁻¹}.\nb) Zeige kurz über h\'(x), dass h auf ganz ℝ umkehrbar ist, und bestimme h⁻¹(x) inkl. Definitions- und Wertebereich.',
    solution: {
      shortAnswer:
        'a) f ist eine nach oben geöffnete Parabel mit Scheitel S(2 | −3): links von x = 2 fallend, rechts steigend → nicht streng monoton (Waagerechte schneidet zweimal) → auf ℝ nicht umkehrbar.\nEinschränkung rechts vom Scheitel: D_f = [2; ∞) (dort streng monoton steigend), W_f = [−3; ∞).\nUmkehrfunktion: y + 3 = (x − 2)² ⇒ x − 2 = +√(y + 3) (Plus, da x ≥ 2!) ⇒ f⁻¹(x) = √(x + 3) + 2 mit D_{f⁻¹} = [−3; ∞) und W_{f⁻¹} = [2; ∞).\n\nb) h\'(x) = 2·e^(x − 1) > 0 für alle x ∈ ℝ ⇒ h ist auf ganz ℝ streng monoton steigend ⇒ umkehrbar!\nW_h = (4; ∞) (da 2·e^(x−1) > 0).\nUmformen: (y − 4)/2 = e^(x − 1) ⇒ ln((y − 4)/2) = x − 1 ⇒ h⁻¹(x) = ln((x − 4)/2) + 1 mit D_{h⁻¹} = (4; ∞) und W_{h⁻¹} = ℝ.',
      checklist: [
        'Nicht-Umkehrbarkeit von f über fehlende strenge Monotonie / Scheitel S(2|−3) begründet',
        'Richtige Einschränkung D_f = [2; ∞) und W_f = [−3; ∞) angegeben',
        'f⁻¹(x) = √(x + 3) + 2 (mit Plus-Wurzel!) und D_{f⁻¹} = [−3; ∞), W_{f⁻¹} = [2; ∞) korrekt',
        'Umkehrbarkeit von h über h\'(x) = 2·e^(x−1) > 0 begründet',
        'h⁻¹(x) = ln((x − 4)/2) + 1 mit D_{h⁻¹} = (4; ∞) und W_{h⁻¹} = ℝ korrekt bestimmt'
      ],
      steps: [
        'Bei a): Scheitelpunkt ablesen S(2 | −3). Für x ≥ 2 steigt die Parabel streng monoton → umkehrbar! Da x ≥ 2 ist x − 2 ≥ 0, also wählen wir beim Wurzelziehen das PLUS-Zeichen.',
        'Probe a): f(5) = 3² − 3 = 6; f⁻¹(6) = √9 + 2 = 5 ✓.',
        'Bei b): Erst die +4 subtrahieren, dann durch 2 teilen, ERST DANN den ln auf beide Seiten anwenden! (Niemals ln einzeln auf eine Summe anwenden!)',
        'Probe b): h(1) = 2·e⁰ + 4 = 6; h⁻¹(6) = ln(2/2) + 1 = ln(1) + 1 = 1 ✓.'
      ],
      contextAnalysis:
        'Hättest du bei Aufgabe a) stattdessen den linken Parabelast D_f = (−∞; 2] gewählt, wäre x − 2 ≤ 0 → dann hättest du beim Wurzelziehen das MINUS-Zeichen gebraucht: f⁻¹(x) = −√(x + 3) + 2!',
      examTrap:
        'Todsünde bei Exponentialgleichungen: Niemals ln(2·e^(x−1) + 4) = ln(2·e^(x−1)) + ln(4) rechnen! Immer erst den e-Term komplett isolieren, bevor du logarithmieren darfst.'
    }
  },

  /* ========================================================================
     BLOCK 2: Mittlere & momentane Änderungsrate (OHNE h-Methode!)
     ======================================================================== */
  {
    id: 'mathe-4',
    level: 'schulniveau',
    topic: '4. Mittlere & momentane Änderungsrate (Grundlagen)',
    type: 'open',
    operator: 'Berechnen & Deuten Sie',
    title: 'Sekantensteigung vs. Tangentensteigung im Sachzusammenhang (E-Bike)',
    formula: 'Ein E-Bike beschleunigt gemäß s(t) = 0,25t² + 2t  (t in Sekunden, s(t) = zurückgelegter Weg in Metern).',
    prompt: 'a) Berechne die mittlere Änderungsrate (Durchschnittsgeschwindigkeit) im Zeitintervall [2; 6] und deute sie geometrisch.\nb) Berechne die momentane Änderungsrate (Tacho-Geschwindigkeit) zum Zeitpunkt t = 4 s und vergleiche mit a).',
    solution: {
      shortAnswer:
        'a) s(2) = 0,25·4 + 4 = 5 m | s(6) = 0,25·36 + 12 = 21 m.\nMittlere Änderungsrate = (s(6) − s(2)) / (6 − 2) = (21 − 5) / 4 = 16 / 4 = 4 m/s.\nGeometrisch: Steigung der Sekante durch die Punkte P(2|5) und Q(6|21).\n\nb) s\'(t) = 0,5t + 2 ⇒ s\'(4) = 0,5·4 + 2 = 4 m/s.\nVergleich: Genau in der Intervallmitte t = 4 s stimmt die momentane Geschwindigkeit (Tangentensteigung) mit der Durchschnittsgeschwindigkeit (Sekantensteigung) überein – Tangente und Sekante sind parallel!',
      checklist: [
        'Funktionswerte korrekt: s(2) = 5 m und s(6) = 21 m',
        'Differenzenquotient sauber aufgestellt und berechnet: 4 m/s (mit Einheit!)',
        'Geometrische Deutung: Sekantensteigung',
        'Ableitung s\'(t) = 0,5t + 2 und momentane Rate s\'(4) = 4 m/s korrekt (Tangentensteigung)'
      ],
      steps: [
        'Mittlere Änderungsrate = Differenzenquotient: (f(x₂) − f(x₁)) / (x₂ − x₁).',
        'Werte einsetzen: (21 − 5) / (6 − 2) = 16 / 4 = 4. Einheit ablesen: Meter pro Sekunde (m/s).',
        'Momentane Änderungsrate = 1. Ableitung an der Stelle t₀ = 4: s\'(t) = 0,5t + 2 ⇒ s\'(4) = 4 m/s.'
      ],
      contextAnalysis:
        'Merke dir den Unterschied wie beim Autofahren: Die mittlere Änderungsrate ist deine Durchschnittsgeschwindigkeit auf einer ganzen Strecke (Sekante zwischen 2 Punkten). Die momentane Änderungsrate ist der genaue Blick auf den Tacho in einer einzelnen Sekunde (Tangente in 1 Punkt)!',
      examTrap:
        'In Anwendungsaufgaben gibt das Fehlen der Einheit (z. B. „4“ statt „4 m/s“) fast immer 0,5 bis 1 VP Abzug! Immer „y-Einheit / x-Einheit“ hinschreiben.'
    }
  },
  {
    id: 'mathe-5',
    level: 'schwer',
    topic: '5. Änderungsraten im Sachkontext & grafisches Ablesen',
    type: 'open',
    operator: 'Berechnen & Beschreiben Sie',
    title: 'Temperaturverlauf: Mittlere Rate, momentane Rate, Nullstelle & grafische Methode',
    formula: 'Die Temperatur eines Heizkessels wird für 0 ≤ t ≤ 10 (t in Stunden, T in °C) beschrieben durch:\nT(t) = −0,5t² + 6t + 20.',
    prompt: 'a) Berechne die mittlere Temperaturänderungsrate in den ersten 4 Stunden [0; 4] sowie die momentane Änderungsrate genau nach 4 Stunden (jeweils mit Einheit und kurzer Deutung).\nb) Zu welchem Zeitpunkt ist die momentane Änderungsrate genau 0 °C/h – und was bedeutet das für den Kessel?\nc) Beschreibe präzise, wie man die momentane Änderungsrate an einer Stelle t₀ bestimmt, wenn KEINE Funktionsgleichung gegeben ist, sondern nur der gezeichnete Graph.',
    solution: {
      shortAnswer:
        'a) T(0) = 20 °C | T(4) = −0,5·16 + 24 + 20 = 36 °C.\nMittlere Rate in [0; 4]: (36 − 20) / (4 − 0) = +4 °C/h (im Schnitt stieg die Temperatur um 4 °C pro Stunde).\nMomentane Rate bei t = 4: T\'(t) = −t + 6 ⇒ T\'(4) = +2 °C/h (genau nach 4 h steigt die Temperatur aktuell nur noch mit 2 °C pro Stunde).\n\nb) T\'(t) = 0 ⇔ −t + 6 = 0 ⇒ t = 6 h. Nach 6 Stunden hört der Kessel auf, sich zu erwärmen (höchste Temperatur T(6) = 38 °C erreicht; danach kühlt er ab!).\n\nc) Grafische Bestimmung ohne Term: Im Punkt P(t₀ | T(t₀)) eine möglichst genaue Tangente mit dem Lineal an den Graphen anlegen, zwei weit auseinanderliegende, gut ablesbare Punkte der Tangente wählen und über ein großes Steigungsdreieck m_t = Δy / Δx berechnen.',
      checklist: [
        'Mittlere Rate in [0; 4] korrekt berechnet (+4 °C/h) und im Sachzusammenhang gedeutet',
        'Momentane Rate T\'(4) = +2 °C/h korrekt berechnet und gedeutet',
        't = 6 h aus T\'(t) = 0 bestimmt und als maximale Temperatur (T(6) = 38 °C) gedeutet',
        'Grafisches Vorgehen (Tangente anlegen + großes Steigungsdreieck Δy/Δx) präzise beschrieben'
      ],
      steps: [
        'Differenzenquotient für [0; 4]: (36 − 20) / 4 = 4 °C/h.',
        'Ableitung T\'(t) = −t + 6 bilden und t = 4 einsetzen → 2 °C/h.',
        'T\'(t) = 0 lösen → t = 6 h (Scheitel/Maximum der Parabel, danach ist T\'(t) < 0 → Abkühlung).',
        'Beim grafischen Ablesen immer ein GROSSES Steigungsdreieck wählen, weil das Ablesefehler drastisch verkleinert!'
      ],
      contextAnalysis:
        'Wichtige Operatoren-Sprache in BW-Matheklausuren: „mittlere Änderungsrate“ / „durchschnittlich pro Stunde“ = Differenzenquotient; „momentane Änderungsrate“ / „zu diesem Zeitpunkt“ / „wie schnell steigt … nach 4 h“ = f\'(x₀)!',
      examTrap:
        'Achte auf das Vorzeichen bei Abnahmeprozessen (z. B. −3 °C/h bedeutet: Temperatur sinkt um 3 °C pro Stunde – nicht das Minus verschlucken!).'
    }
  },
  {
    id: 'mathe-6',
    level: 'meister',
    topic: '6. Änderungsraten-Umkehrprobleme (Meister)',
    type: 'open',
    operator: 'Berechnen Sie',
    title: 'Umkehrfragen zu mittlerer & momentaner Änderungsrate (Mittelwertsatz-Idee)',
    formula: 'Gegeben ist f(x) = x³ − 4x.',
    prompt: 'a) Berechne die mittlere Änderungsrate von f im Intervall [0; 3].\nb) Bestimme die Stelle x₀ > 0, an der die momentane Änderungsrate genauso groß ist wie die mittlere Änderungsrate aus a).\nc) Bestimme b > 0 so, dass die mittlere Änderungsrate im Intervall [0; b] genau 0 beträgt, und deute dein Ergebnis geometrisch.',
    solution: {
      shortAnswer:
        'a) f(0) = 0, f(3) = 27 − 12 = 15 ⇒ m_s = (15 − 0) / (3 − 0) = 5.\n\nb) f\'(x) = 3x² − 4.\nGleichsetzen: 3x² − 4 = 5 ⇔ 3x² = 9 ⇔ x² = 3 ⇒ da x₀ > 0: x₀ = √3 ≈ 1,73.\n\nc) (f(b) − f(0)) / (b − 0) = (b³ − 4b) / b = b² − 4 = 0 ⇒ b² = 4 ⇒ da b > 0: b = 2.\nGeometrisch: Die Sekante durch P(0|0) und Q(2|0) verläuft waagerecht (auf der x-Achse), weil f(2) = f(0) = 0 ist.',
      checklist: [
        'Mittlere Änderungsrate in [0; 3] korrekt: m_s = 5',
        'Ansatz f\'(x₀) = 5 korrekt aufgestellt und x₀ = √3 ≈ 1,73 (nur positiver Wert!) bestimmt',
        'Ansatz (f(b) − f(0)) / b = 0 richtig vereinfacht zu b² − 4 = 0 ⇒ b = 2',
        'Waagerechte Sekante (gleiche y-Werte f(0) = f(2) = 0) geometrisch gedeutet'
      ],
      steps: [
        'Erst m_s auf [0; 3] ausrechnen: (15 − 0)/3 = 5.',
        'Dann f\'(x) = 3x² − 4 gleich 5 setzen → x² = 3 → positive Lösung x₀ = √3.',
        'Bei c) durch b teilen (erlaubt, da b > 0!): (b³ − 4b)/b = b² − 4 = 0 → b = 2.'
      ],
      contextAnalysis:
        'Teil b) ist eine klassische eAN-Transferaufgabe zum Mittelwertsatz der Differenzialrechnung: Zwischen zwei Punkten gibt es bei glatten Funktionen immer mindestens eine Stelle, an der die Tangente parallel zur Sekante liegt!',
      examTrap:
        'Bei b) und c) unbedingt auf die Zusatzbedingung „x₀ > 0“ bzw. „b > 0“ achten und die negativen Lösungen (−√3 bzw. −2) explizit ausschließen!'
    }
  },

  /* ========================================================================
     BLOCK 3: Ableitungsfunktion (Potenz-, Summen-, Faktor-, Trig.-, Kettenregel & Graph)
     ======================================================================== */
  {
    id: 'mathe-7',
    level: 'schulniveau',
    topic: '7. Potenz-, Summen- & Faktorregel (inkl. Brüche & Wurzeln)',
    type: 'open',
    operator: 'Bilden Sie die 1. Ableitung',
    title: 'Ableiten mit Potenz-, Summen- und Faktorregel (mit Umformungstraining)',
    formula: 'a) f(x) = 3x⁴ − 0,5x² + 7x − 9\nb) g(x) = 4/x − 3/x²\nc) h(x) = 6·√x + 2/(√x)',
    prompt: 'Schreibe b) und c) zuerst in Potenzschreibweise um und bilde dann für alle drei Funktionen sauber die 1. Ableitung (Endergebnis bei b und c gerne auch wieder als Bruch/Wurzel!).',
    solution: {
      shortAnswer:
        'a) f\'(x) = 12x³ − x + 7.\n\nb) Umformen: g(x) = 4·x⁻¹ − 3·x⁻².\nAbleiten: g\'(x) = −4·x⁻² + 6·x⁻³ = −4/x² + 6/x³.\n\nc) Umformen: h(x) = 6·x^(1/2) + 2·x^(−1/2).\nAbleiten: h\'(x) = 3·x^(−1/2) − 1·x^(−3/2) = 3/√x − 1/(x·√x).',
      checklist: [
        'f\'(x) = 12x³ − x + 7 korrekt (Konstante −9 fällt weg)',
        'g(x) korrekt umgeformt zu 4x⁻¹ − 3x⁻² und richtig abgeleitet zu −4x⁻² + 6x⁻³ (Vorzeichen +6!)',
        'h(x) korrekt umgeformt zu 6x^(1/2) + 2x^(−1/2)',
        'h\'(x) = 3x^(−1/2) − x^(−3/2) (Exponent −1/2 − 1 = −3/2!) fehlerfrei'
      ],
      steps: [
        'Potenzregel: Exponent nach vorne ziehen und Exponent um 1 VERRINGERN: (xⁿ)\' = n·xⁿ⁻¹.',
        'Bei negativen Exponenten aufpassen: −1 − 1 = −2 (NICHT 0!), und −2 − 1 = −3 (NICHT −1!).',
        'Bei gebrochenen Exponenten: 1/2 − 1 = −1/2, und −1/2 − 1 = −3/2.',
        'Vorzeichen-Check bei −3·x⁻²: (−3)·(−2) = +6!'
      ],
      contextAnalysis:
        'Dieses Umformen in Potenzen (`1/xⁿ = x⁻ⁿ` und `√x = x^(1/2)`) ist in BW-Klausuren im hilfsmittelfreien Teil A der absolute Punktegarant – weil du dafür überhaupt keine Quotientenregel brauchst!',
      examTrap:
        'Der #1-Flüchtigkeitsfehler bei negativen Exponenten: Viele machen aus x⁻² beim Ableiten versehentlich −2x⁻¹ statt −2x⁻³. Rechne im Kopf immer laut: „minus 2 minus 1 ist minus 3“!'
    }
  },
  {
    id: 'mathe-8',
    level: 'schwer',
    topic: '8. Trigonometrische Funktionen ableiten',
    type: 'open',
    operator: 'Berechnen Sie',
    title: 'Trigonometrische Funktionen (sin, cos) & Ableitungskarussell mit Verkettung',
    formula: 'a) f(x) = 3·sin(x) − 2·cos(x)\nb) g(x) = sin(4x − π)\nc) h(x) = 5·cos(2x + 1) + x³',
    prompt: 'a) Bilde f\'(x) und f\'\'(x).\nb) Bilde g\'(x) und g\'\'(x) mithilfe der Kettenregel.\nc) Bilde h\'(x) und berechne h\'(0) (exakter Term reicht!).',
    solution: {
      shortAnswer:
        'a) f\'(x) = 3·cos(x) + 2·sin(x)  |  f\'\'(x) = −3·sin(x) + 2·cos(x).\n\nb) g\'(x) = 4·cos(4x − π)  |  g\'\'(x) = −16·sin(4x − π).\n\nc) h\'(x) = −10·sin(2x + 1) + 3x².\nh\'(0) = −10·sin(1) + 0 = −10·sin(1)  (im Bogenmaß ≈ −8,41).',
      checklist: [
        'f\'(x) = 3cos(x) + 2sin(x) (Vorzeichenwechsel −2·(−sin x) = +2sin x!) und f\'\'(x) korrekt',
        'g\'(x) = 4·cos(4x − π) (innere Ableitung 4; π ist Konstante → fällt weg!)',
        'g\'\'(x) = −16·sin(4x − π) (erneut mal 4 und Minus wegen cos\' = −sin!)',
        'h\'(x) = −10·sin(2x + 1) + 3x² und h\'(0) = −10·sin(1) korrekt'
      ],
      steps: [
        'Ableitungskarussell auf den Rand schreiben: sin → cos → −sin → −cos → sin.',
        'Bei −2·cos(x): Ableitung von cos(x) ist −sin(x) ⇒ (−2)·(−sin(x)) = +2·sin(x).',
        'Bei sin(4x − π): innere Funktion v(x) = 4x − π → v\'(x) = 4 (π ist einfach eine Zahl ca. 3,14, also Ableitung 0!).',
        'Bei g\'\'(x) nochmal die Kettenregel anwenden: 4 · (−sin(4x − π)) · 4 = −16·sin(4x − π).'
      ],
      contextAnalysis:
        'Achtung für den WTR in der Klassenarbeit: Bei Ableitungen von sin(x) und cos(x) gelten die Regeln NUR im Bogenmaß (RAD), niemals im Gradmaß (DEG)! Immer oben im Taschenrechner-Display „RAD“ prüfen!',
      examTrap:
        'Zwei Klassiker-Fallen: (1) π wird manchmal fälschlich wie eine Variable behandelt – π ist eine KONSTANTE, seine Ableitung ist 0! (2) Bei g\'\' wird die zweite innere Ableitung (4·4 = 16) oft vergessen.'
    }
  },
  {
    id: 'mathe-9',
    level: 'schwer',
    topic: '9. Verkettung & Kettenregel (S. 102–103 Training)',
    type: 'open',
    operator: 'Leiten Sie ab',
    title: 'Verkettung erkennen (u und v) & Kettenregel an 5 Klausur-Funktionen anwenden',
    formula: '1) f₁(x) = (3x − 2)⁵\n2) f₂(x) = √(4x + 1)\n3) f₃(x) = 2·e^(−0,5x + 3)\n4) f₄(x) = 1 / (2x − 1)²\n5) f₅(x) = sin(x² + 3)',
    prompt: 'Benenne bei jeder Funktion kurz die innere Funktion v(x) und die äußere Funktion u(v) und bilde anschließend fehlerfrei die 1. Ableitung mit der Kettenregel.',
    solution: {
      shortAnswer:
        '1) v(x) = 3x − 2, u(v) = v⁵ ⇒ f₁\'(x) = 5·(3x − 2)⁴ · 3 = 15·(3x − 2)⁴.\n\n2) f₂(x) = (4x + 1)^(1/2) | v(x) = 4x + 1, u(v) = v^(1/2)\n⇒ f₂\'(x) = (1/2)·(4x + 1)^(−1/2) · 4 = 2 / √(4x + 1).\n\n3) v(x) = −0,5x + 3, u(v) = 2·e^v\n⇒ f₃\'(x) = 2·e^(−0,5x + 3) · (−0,5) = −e^(−0,5x + 3).\n\n4) f₄(x) = (2x − 1)⁻² | v(x) = 2x − 1, u(v) = v⁻²\n⇒ f₄\'(x) = −2·(2x − 1)⁻³ · 2 = −4 / (2x − 1)³.\n\n5) v(x) = x² + 3, u(v) = sin(v)\n⇒ f₅\'(x) = cos(x² + 3) · 2x = 2x · cos(x² + 3).',
      checklist: [
        'f₁\'(x) = 15·(3x − 2)⁴ korrekt',
        'f₂\'(x) = 2 / √(4x + 1) (Wurzel erst als Exponent 1/2!) korrekt',
        'f₃\'(x) = −e^(−0,5x + 3) (Faktor 2 · (−0,5) = −1) korrekt',
        'f₄\'(x) = −4 / (2x − 1)³ (Exponent −2 − 1 = −3 & mal 2!) korrekt',
        'f₅\'(x) = 2x · cos(x² + 3) (nicht-lineare innere Ableitung 2x!) korrekt'
      ],
      steps: [
        'Kettenregel-Formel: f\'(x) = u\'(v(x)) · v\'(x).',
        'Wichtigstes Prinzip: Beim Ableiten der äußeren Funktion bleibt die innere Klammer v(x) 100 % UNVERÄNDERT stehen!',
        'Danach erst mit der Ableitung der inneren Funktion v\'(x) multiplizieren.',
        'Zahlenfaktoren ganz nach vorne zusammenfassen (z. B. 5·3 = 15, 2·(−0,5) = −1, −2·2 = −4).'
      ],
      contextAnalysis:
        'Alle 5 Typen (Klammer-Potenz, Wurzel, e-Funktion, Bruch-Potenz, nicht-lineares Trig) sind die exakten Trainingsklassiker für S. 102–103 im eAN-Kurs – und KEINE einzige davon braucht die Produktregel!',
      examTrap:
        'Häufigster Kettenregel-Fehler: Die innere Funktion schon IM Inneren der äußeren Ableitung mit abzuleiten (z. B. fälschlich 5·(3)⁴ statt 5·(3x−2)⁴·3). Merke: „Innen stehen lassen, draußen mal innere Ableitung!“'
    }
  },
  {
    id: 'mathe-10',
    level: 'schwer',
    topic: '10. Graphisches Ableiten & NEW-Regel (f ↔ f\')',
    type: 'open',
    operator: 'Begründen & Bestimmen Sie',
    title: 'Vom Graphen von f\' sicher auf den Graphen von f schließen (NEW-Regel)',
    formula: 'Vom Graphen der ABLEITUNGSFUNKTION f\' ist bekannt:\n• f\' hat Nullstellen bei x = −2 (Vorzeichenwechsel von + nach −) und bei x = 1 (Vorzeichenwechsel von − nach +).\n• f\' liegt für x < −2 und x > 1 oberhalb der x-Achse, für −2 < x < 1 unterhalb der x-Achse.\n• f\' hat bei x = −0,5 einen Tiefpunkt.',
    prompt: 'Leite aus diesen Angaben zu f\' begründet ab:\na) Wo ist der Graph von f streng monoton steigend bzw. streng monoton fallend?\nb) An welchen Stellen hat f einen Hochpunkt bzw. einen Tiefpunkt?\nc) Was liegt beim Graphen von f an der Stelle x = −0,5 vor?',
    solution: {
      shortAnswer:
        'a) Monotonie von f:\n• Für x < −2 und x > 1 gilt f\'(x) > 0 ⇒ f ist dort streng monoton steigend.\n• Für −2 < x < 1 gilt f\'(x) < 0 ⇒ f ist dort streng monoton fallend.\n\nb) Extremstellen von f:\n• Bei x = −2 hat f\' eine Nullstelle mit VZW von + nach − ⇒ f wechselt von steigend auf fallend ⇒ HOCHPUNKT bei x = −2!\n• Bei x = 1 hat f\' eine Nullstelle mit VZW von − nach + ⇒ f wechselt von fallend auf steigend ⇒ TIEFPUNKT bei x = 1!\n\nc) Bei x = −0,5 hat f\' einen Tiefpunkt (Extremstelle von f\') ⇒ dort ist das Gefälle von f am stärksten ⇒ f hat bei x = −0,5 eine WENDESTELLE (Übergang von Rechts- zu Linkskrümmung)!',
      checklist: [
        'Monotonie von f korrekt über das Vorzeichen von f\' (> 0 steigend, < 0 fallend) begründet',
        'Hochpunkt von f bei x = −2 über Nullstelle von f\' mit VZW + → − begründet',
        'Tiefpunkt von f bei x = 1 über Nullstelle von f\' mit VZW − → + begründet',
        'Wendestelle von f bei x = −0,5 über den Tiefpunkt von f\' korrekt abgeleitet'
      ],
      steps: [
        'Immer zuerst klar notieren: „Gegeben ist f\' (die Ableitung!), gesucht sind Eigenschaften von f!“',
        'Vorzeichen von f\' ablesen → liefert sofort Steigen (+) und Fallen (−) von f.',
        'Nullstellen von f\' mit Vorzeichenwechsel prüfen: + → − = Hochpunkt von f; − → + = Tiefpunkt von f; kein VZW = Sattelpunkt von f!',
        'NEW-Regel für Wendestellen: Extremstelle bei f\' ↔ Wendestelle bei f.'
      ],
      contextAnalysis:
        'In fast jeder BW-eAN-Klassenarbeit zur Ableitungsfunktion kommt eine Aufgabe „Gegeben ist der Graph von f\' – prüfe 4 Aussagen über f auf Wahr/Falsch mit Begründung“. Mit der NEW-Regel holst du hier 100 % der Punkte!',
      examTrap:
        'Klassische Falle: Schüler lesen „f\' fällt auf (−2; −0,5)“ und schreiben fälschlich „also fällt f dort“. NEIN! Ob f fällt, entscheidet NUR, ob f\' UNTER der x-Achse liegt (f\' < 0) – nicht ob f\' fällt!'
    }
  },

  /* ========================================================================
     BLOCK 4: Tangente, Normale, Steigungswinkel & Tangentenproblem
     ======================================================================== */
  {
    id: 'mathe-11',
    level: 'schulniveau',
    topic: '11. Tangentengleichung im Punkt P(x₀ | f(x₀))',
    type: 'open',
    operator: 'Bestimmen Sie',
    title: 'Tangente an Polynom und verkettete Funktion im gegebenen Punkt aufstellen',
    formula: 'a) f(x) = x³ − 2x + 1 an der Stelle x₀ = 2\nb) g(x) = (2x − 3)³ an der Stelle x₀ = 2',
    prompt: 'Bestimme für beide Funktionen Schritt für Schritt die exakte Gleichung der Tangente t(x) an der Stelle x₀ = 2.',
    solution: {
      shortAnswer:
        'a) f(2) = 8 − 4 + 1 = 5 → P(2 | 5).\nf\'(x) = 3x² − 2 ⇒ m = f\'(2) = 12 − 2 = 10.\nt_f(x) = 10·(x − 2) + 5 = 10x − 15.\n\nb) g(2) = (4 − 3)³ = 1 → P(2 | 1).\ng\'(x) = 3·(2x − 3)² · 2 = 6·(2x − 3)² ⇒ m = g\'(2) = 6·1² = 6.\nt_g(x) = 6·(x − 2) + 1 = 6x − 11.',
      checklist: [
        'Bei f: Berührpunkt P(2|5), Steigung m = 10 und Tangente t_f(x) = 10x − 15 korrekt',
        'Bei g: Berührpunkt P(2|1) korrekt berechnet',
        'Bei g: Kettenregel korrekt angewendet: g\'(x) = 6·(2x − 3)² → m = 6',
        'Bei g: Tangente t_g(x) = 6x − 11 fehlerfrei ausmultipliziert'
      ],
      steps: [
        '4-Schritte-Rezept für jede Tangente im Punkt:',
        '1. y-Wert des Berührpunkts berechnen: y₀ = f(x₀).',
        '2. Ableitung bilden: f\'(x) (bei g mit Kettenregel!).',
        '3. Steigung berechnen: m = f\'(x₀).',
        '4. In t(x) = m·(x − x₀) + y₀ einsetzen und ausmultiplizieren. Probe: t(x₀) muss wieder y₀ ergeben!'
      ],
      contextAnalysis:
        'Die Punkt-Steigungs-Formel `t(x) = f\'(x₀)·(x − x₀) + f(x₀)` spart dir das separate Ausrechnen von `b` und minimiert Vorzeichenfehler!',
      examTrap:
        'Verwechsle niemals f\'(x) (Funktion mit x!) mit f\'(x₀) (feste Zahl = Steigung m!). In einer Tangentengleichung darf niemals x² oder x³ stehen – eine Tangente ist IMMER eine Gerade `mx + c`!'
    }
  },
  {
    id: 'mathe-12',
    level: 'schwer',
    topic: '12. Parallele & waagerechte Tangenten',
    type: 'open',
    operator: 'Berechnen & Prüfen Sie',
    title: 'Punkte mit paralleler Tangente suchen & waagerechte Tangente prüfen',
    formula: 'Gegeben ist f(x) = (1/3)x³ − 2x² + 5x − 1 sowie die Gerade g(x) = 2x + 7.',
    prompt: 'a) Bestimme alle Stellen x₀, an denen die Tangente an den Graphen von f parallel zur Geraden g verläuft, und stelle für beide Stellen die Tangentengleichungen auf.\nb) Prüfe rechnerisch, ob der Graph von f eine waagerechte Tangente besitzt, und deute dein Ergebnis für die Monotonie von f.',
    solution: {
      shortAnswer:
        'a) Parallel zu g ⇒ gleiche Steigung m = 2 ⇒ Ansatz f\'(x) = 2.\nf\'(x) = x² − 4x + 5.\nx² − 4x + 5 = 2 ⇔ x² − 4x + 3 = 0 ⇔ (x − 1)(x − 3) = 0 ⇒ x₁ = 1, x₂ = 3.\n• Für x₁ = 1: f(1) = 1/3 − 2 + 5 − 1 = 7/3 ⇒ t₁(x) = 2(x − 1) + 7/3 = 2x + 1/3.\n• Für x₂ = 3: f(3) = 9 − 18 + 15 − 1 = 5 ⇒ t₂(x) = 2(x − 3) + 5 = 2x − 1.\n\nb) Waagerechte Tangente ⇔ f\'(x) = 0 ⇔ x² − 4x + 5 = 0.\nMit pq-Formel: Diskriminante D = 4 − 5 = −1 < 0 (oder (x − 2)² + 1 = 0) ⇒ KEINE reelle Lösung!\nDeutung: f\'(x) ist überall ≥ 1 > 0 ⇒ f hat keine waagerechte Tangente und ist auf ganz ℝ streng monoton steigend (somit auch umkehrbar!).',
      checklist: [
        'Bedingung „parallel zu g“ richtig übersetzt: f\'(x) = 2',
        'Quadratische Gleichung x² − 4x + 3 = 0 gelöst: x₁ = 1 und x₂ = 3',
        'Beide Tangenten t₁(x) = 2x + 1/3 und t₂(x) = 2x − 1 fehlerfrei bestimmt',
        'f\'(x) = 0 hat keine Lösung (D < 0) sauber nachgewiesen und auf strenge Monotonie geschlossen'
      ],
      steps: [
        'Steigung der Vergleichsgeraden ablesen: g(x) = 2x + 7 ⇒ m = 2 (die +7 spielt für Parallelität keine Rolle!).',
        'f\'(x) = x² − 4x + 5 = 2 lösen → x₁ = 1, x₂ = 3.',
        'Für beide Stellen y-Wert mit f(x) berechnen und Tangentengleichung aufstellen.',
        'Bei b) f\'(x) = 0 prüfen → Diskriminante negativ → keine Lösung → f\'(x) > 0 für alle x ∈ ℝ!'
      ],
      contextAnalysis:
        'Super Querverbindung zwischen Block 1 und Block 4: Weil f\'(x) ≥ 1 > 0 für alle x ∈ ℝ gilt, ist diese kubische Funktion auf ganz ℝ streng monoton steigend und damit sogar umkehrbar!',
      examTrap:
        'Bei „parallel zu g(x) = 2x + 7“ niemals f(x) = 2x + 7 setzen! Das würde Schnittpunkte berechnen, NICHT parallele Tangenten. Für Parallelität gilt immer: f\'(x) = m_g!'
    }
  },
  {
    id: 'mathe-13',
    level: 'meister',
    topic: '13. Normale & Steigungswinkel (mit e- und Trig-Kettenregel)',
    type: 'open',
    operator: 'Berechnen Sie',
    title: 'Tangente, Normale (senkrecht) & Steigungswinkel bei e- und sin-Funktionen',
    formula: 'a) f(x) = e^(2x − 2) + 1 an der Stelle x₀ = 1\nb) g(x) = 2·sin(0,5x) an der Stelle x₀ = 0',
    prompt: 'a) Bestimme für f bei x₀ = 1 die Gleichung der Tangente t(x), die Gleichung der Normalen n(x) (senkrecht zur Tangente!) sowie den Steigungswinkel α der Tangente.\nb) Bestimme für g bei x₀ = 0 die Tangente und den exakten Steigungswinkel ohne Taschenrechner.',
    solution: {
      shortAnswer:
        'a) f(1) = e⁰ + 1 = 2 → P(1 | 2).\nf\'(x) = 2·e^(2x − 2) ⇒ m_t = f\'(1) = 2·e⁰ = 2.\n• Tangente: t(x) = 2·(x − 1) + 2 = 2x.\n• Normale (m_n = −1 / m_t = −0,5): n(x) = −0,5·(x − 1) + 2 = −0,5x + 2,5.\n• Steigungswinkel: tan(α) = 2 ⇒ α = arctan(2) ≈ 63,43°.\n\nb) g(0) = 2·sin(0) = 0 → P(0 | 0).\ng\'(x) = 2·cos(0,5x) · 0,5 = cos(0,5x) ⇒ m_t = g\'(0) = cos(0) = 1.\n• Tangente: t(x) = 1·x = x.\n• Steigungswinkel: tan(α) = 1 ⇒ α = 45° (exakt!).',
      checklist: [
        'Kettenregel bei f\'(x) = 2·e^(2x−2) korrekt → m_t = 2, P(1|2), t(x) = 2x',
        'Normalensteigung m_n = −1/2 = −0,5 korrekt und n(x) = −0,5x + 2,5 aufgestellt',
        'Steigungswinkel über tan(α) = 2 ⇒ α ≈ 63,43° berechnet',
        'Kettenregel bei g\'(x) = cos(0,5x) korrekt → m = 1, t(x) = x, Winkel = 45°'
      ],
      steps: [
        'Bei a) Kettenregel für e^(2x−2): innere Ableitung ist 2 → f\'(x) = 2·e^(2x−2). Bei x₀ = 1 wird der Exponent 0, und e⁰ = 1!',
        'Orthogonalitätsbedingung für die Normale: m_t · m_n = −1 ⇔ m_n = −1 / m_t (negativer Kehrwert!).',
        'Beide Geraden (Tangente und Normale) laufen durch denselben Punkt P(1 | 2)!',
        'Steigungswinkel: tan(α) = m_t. Für m = 1 ist der Winkel immer exakt 45° (1. Winkelhalbierende!).'
      ],
      contextAnalysis:
        'Achtung beim Taschenrechner-Modus: Für sin/cos-Ableitungen gilt RAD; wenn du den Winkel α in Grad angeben willst, rechne arctan(2) in DEG aus (oder rechne Bogenmaß × 180/π um → 63,43°)!',
      examTrap:
        'Klassiker bei der Normalen: Das Minuszeichen bei m_n = −1/m_t vergessen (also fälschlich +0,5 statt −0,5 nehmen)!'
    }
  },
  {
    id: 'mathe-14',
    level: 'meister',
    topic: '14. Das Tangentenproblem (Tangenten von einem äußeren Punkt)',
    type: 'open',
    operator: 'Bestimmen Sie',
    title: 'Meister-Klassiker: Alle Tangenten von einem äußeren Punkt Q an den Graphen',
    formula: 'Gegeben ist f(x) = x² + 2 und der Punkt Q(1 | −1).',
    prompt: 'a) Zeige kurz, dass Q NICHT auf dem Graphen von f liegt.\nb) Bestimme rechnerisch alle Tangenten an den Graphen von f, die durch den äußeren Punkt Q(1 | −1) verlaufen (inkl. exakter Berührpunkte B₁ und B₂!).',
    solution: {
      shortAnswer:
        'a) Punktprobe: f(1) = 1² + 2 = 3 ≠ −1 ⇒ Q(1 | −1) liegt NICHT auf dem Graphen von f!\n\nb) Allgemeiner Berührpunkt B(u | u² + 2), Steigung f\'(u) = 2u.\nAllgemeine Tangente an der Stelle u:\nt_u(x) = 2u·(x − u) + (u² + 2) = 2ux − u² + 2.\n\nDa Q(1 | −1) auf der Tangente liegt, setzen wir x = 1 und y = −1 ein:\n−1 = 2u·1 − u² + 2\n⇔ u² − 2u − 3 = 0\n⇔ (u − 3)(u + 1) = 0 ⇒ u₁ = 3 und u₂ = −1!\n\n• Für u₁ = 3: B₁(3 | 11), m₁ = 6 ⇒ t₁(x) = 6x − 7.\n• Für u₂ = −1: B₂(−1 | 3), m₂ = −2 ⇒ t₂(x) = −2x + 1.',
      checklist: [
        'Punktprobe korrekt: f(1) = 3 ≠ −1 (Q liegt außerhalb!)',
        'Allgemeiner Berührpunkt B(u | f(u)) und allgemeine Tangente t_u(x) = f\'(u)·(x − u) + f(u) aufgestellt',
        'Koordinaten von Q(1 | −1) korrekt für x und y (NICHT für u!) eingesetzt',
        'Quadratische Gleichung u² − 2u − 3 = 0 fehlerfrei gelöst: u₁ = 3 und u₂ = −1',
        'Beide Berührpunkte B₁(3|11), B₂(−1|3) und beide Tangenten t₁(x) = 6x − 7, t₂(x) = −2x + 1 bestimmt'
      ],
      steps: [
        'Schritt 1 (Immer zuerst prüfen!): Liegt der Punkt Q auf dem Graphen? f(1) = 3 ≠ −1 → NEIN! (Äußerer Punkt!)',
        'Schritt 2: Unbekannte Berührstelle u einführen → B(u | f(u)) = (u | u² + 2), Steigung m = f\'(u) = 2u.',
        'Schritt 3: Allgemeine Tangente aufstellen: y = f\'(u)·(x − u) + f(u).',
        'Schritt 4: Äußeren Punkt Q(x_Q | y_Q) für x und y einsetzen und nach u auflösen → u₁ = 3, u₂ = −1.',
        'Schritt 5: Jedes u zurück in t_u(x) einsetzen → fertige Tangenten + kurze Probe mit Q(1): t₁(1) = −1 ✓, t₂(1) = −1 ✓!'
      ],
      contextAnalysis:
        'Das „Tangentenproblem von einem äußeren Punkt“ ist DER berühmteste eAN-Meister-Aufgabentyp in Baden-Württemberg. Sobald du das 5-Schritte-Schema mit der Hilfsvariablen `u` einmal sicher draufhast, kannst du damit jede beliebige Funktion lösen!',
      examTrap:
        'Größter Fehler in Klausuren: Die x-Koordinate von Q (hier 1) direkt in f\'(1) einzusetzen! Das darf man NUR, wenn Q ein Berührpunkt AUF dem Graphen ist – bei einem äußeren Punkt Q ist die Berührstelle u unbekannt!'
    }
  }
].map((t) => ({ chapterId: 'mathe-k1', ...t }));
