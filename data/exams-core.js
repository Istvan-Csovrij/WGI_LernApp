/* ==========================================================================
   Core Classroom Exam Simulations (5 Realistic Exams per Subject)
   - WGI (5× 100% English C1/C1+ with DE Help)
   - Mathe eN (5× Analysis, Vektorgeometrie, Stochastik)
   - IT / WI (5× OOP/Java, UML, ER, Normalisierung, SQL)
   - Biologie (5× Genetik, Gentechnik, Neurobiologie)
   ========================================================================== */
window.WGIData = window.WGIData || { subjects: [], tasksBySubject: {}, guidesBySubject: {}, chaptersBySubject: {}, examsBySubject: {} };
window.WGIData.examsBySubject = window.WGIData.examsBySubject || {};

/* ==========================================================================
   1. WGI – INTERNATIONALE WIRTSCHAFT (5× C1 / C1+ English + 1-Click DE Help)
   ========================================================================== */
window.WGIData.examsBySubject.wgi = [
  {
    id: 'wgi-ex1',
    bilingual: true,
    level: 'schulniveau',
    durationMinutes: 45,
    title: 'Exam 1 (C1): Global Value Chains, Nearshoring & Supply-Chain Resilience',
    titleDe: 'Klassenarbeit 1 (C1): Globale Wertschöpfungsketten, Nearshoring & Resilienz',
    focus: 'C1 reading comprehension, identifying stance & concessions, evaluating efficiency vs. resilience in international operations.',
    focusDe: 'C1-Textverständnis, Autorenhaltung & Einschränkungen erkennen, Abwägung Effizienz vs. Resilienz.',
    material:
      'For three decades, European manufacturers treated hyper-lean, single-source Asian supply chains as an unquestioned dogma. Yet repeated shipping bottlenecks and geopolitical friction have exposed how brittle pure cost minimization can be. While nearshoring production to Eastern Europe or North Africa undeniably raises unit labor costs in the short run, executives increasingly regard this modest margin sacrifice as an insurance premium against catastrophic factory shutdowns. Crucially, however, shifting assembly closer to home rarely eliminates strategic dependence overnight, as upstream raw materials and specialized microchips often remain heavily concentrated elsewhere.',
    materialDe:
      'Drei Jahrzehnte lang behandelten europäische Hersteller extrem schlanke asiatische Lieferketten aus einer Hand als unumstößliches Dogma. Doch wiederholte Lieferengpässe und geopolitische Spannungen zeigten, wie zerbrechlich reine Kostenminimierung sein kann. Zwar erhöht Nearshoring nach Osteuropa oder Nordafrika kurzfristig die Stücklohnkosten, doch sehen Vorstände diesen moderaten Margenverzicht zunehmend als Versicherungsprämie gegen Werkstillstände. Entscheidend ist jedoch, dass eine Verlagerung der Endmontage strategische Abhängigkeiten selten über Nacht beseitigt, da vorgelagerte Rohstoffe und Spezialchips oft weiterhin stark konzentriert bleiben.',
    tasks: [
      {
        title: 'Comprehension & Author’s Stance (C1 Signal Words)',
        titleDe: 'Textverständnis & Autorenhaltung (C1-Signalwörter)',
        operator: 'Outline & Analyze',
        points: 10,
        prompt: 'a) Outline why European manufacturers are reconsidering hyper-lean single-source supply chains.\nb) Analyze how the author qualifies the benefits of nearshoring using the concessive markers ("While ...", "Crucially, however ...").',
        promptDe: 'a) Stelle dar, warum europäische Hersteller extrem schlanke Lieferketten aus einer Hand überdenken.\nb) Analysiere, wie der Autor die Vorteile von Nearshoring mithilfe der Einschränkungs-Signale („While …“, „Crucially, however …“) differenziert.',
        solution:
          'a) Three decades of pure cost minimization ("hyper-lean, single-source") proved brittle when hit by shipping bottlenecks and geopolitical tensions, creating a severe risk of costly factory shutdowns.\nb) Two-step C1 qualification:\n1. "While nearshoring ... undeniably raises unit labor costs" concedes the short-term cost disadvantage, only to reframe it as a worthwhile "insurance premium" against shutdowns.\n2. "Crucially, however, shifting assembly ... rarely eliminates strategic dependence overnight" introduces a key limitation: even if final assembly moves closer, upstream inputs (raw materials, microchips) remain geographically concentrated. Thus, the author’s stance is cautiously supportive of resilience, yet realistic/skeptical about quick total independence.',
        solutionDe:
          'a) Reine Kostenminimierung erwies sich durch Lieferengpässe und geopolitische Spannungen als krisenanfällig (Risiko teurer Werkstillstände).\nb) Zweistufige C1-Differenzierung:\n1. „While …“ räumt höhere Stückkosten ein, deutet sie aber als sinnvolle „Versicherungsprämie“ gegen Ausfälle um.\n2. „Crucially, however …“ schränkt ein: Endmontage verlagern beseitigt vorgelagerte Abhängigkeiten (Rohstoffe, Chips) nicht über Nacht. Haltung: vorsichtig pro Resilienz, aber realistisch-kritisch.',
        rubric: [
          { points: 3, text: 'Explained vulnerability of hyper-lean single-source chains (bottlenecks, geopolitics, shutdowns)', textDe: 'Anfälligkeit schlanker Lieferketten (Engpässe, Geopolitik, Stillstände) dargestellt' },
          { points: 4, text: 'Decoded both C1 turns ("While" cost concession → insurance premium; "Crucially, however" upstream chip/raw-material dependence)', textDe: 'Beide C1-Wendungen („While“ → Versicherungsprämie; „Crucially, however“ → vorgelagerte Rohstoff-/Chipabhängigkeit) analysiert' },
          { points: 3, text: 'Precisely characterized the author’s balanced/cautious stance', textDe: 'Ausgewogene/realistische Autorenhaltung präzise benannt' }
        ]
      },
      {
        title: 'Strategic Trade-Off: Efficiency vs. Resilience',
        titleDe: 'Strategischer Zielkonflikt: Effizienz vs. Resilienz',
        operator: 'Evaluate',
        points: 12,
        prompt: 'Evaluate whether a mid-sized German automotive supplier should switch from single-sourcing in East Asia to a "China-plus-one" or nearshoring strategy. Weigh at least two arguments for and two against, and reach a substantiated conclusion.',
        promptDe: 'Bewerte, ob ein mittelständischer deutscher Automobilzulieferer von Single-Sourcing in Ostasien auf „China-plus-one“ oder Nearshoring umsteigen sollte (je mind. 2 Pro-/Kontra-Argumente + begründetes Fazit).',
        solution:
          'Arguments FOR diversification/nearshoring:\n1. Lower disruption risk: Dual sourcing protects against port closures, tariffs, and geopolitical shocks (preventing contractual penalties from OEMs).\n2. Faster lead times & lower transport emissions: Shorter routes reduce working capital tied up in transit and improve ESG compliance.\n\nArguments AGAINST:\n1. Higher unit costs & capital expenditure: Setting up new suppliers, tooling, and quality audits strains a mid-sized firm’s liquidity and reduces price competitiveness.\n2. Persistent upstream bottlenecks: Sub-tier components and rare earths may still originate from the same region, limiting true independence.\n\nConclusion: A phased "China-plus-one" strategy for critical bottleneck components (rather than an abrupt full exit) balances survival-critical resilience with manageable cost increases.',
        solutionDe:
          'Pro: (1) Geringeres Ausfallrisiko / Schutz vor Vertragsstrafen, (2) kürzere Lieferzeiten & bessere CO2-/ESG-Bilanz.\nKontra: (1) Höhere Stückkosten & Aufbauinvestitionen belasten Mittelständler, (2) vorgelagerte Vorprodukte bleiben oft abhängig.\nFazit: Schrittweises „China-plus-one“ für Engpass-Teile statt abruptem Komplettausstieg.',
        rubric: [
          { points: 4, text: 'Two well-developed arguments FOR resilience/diversification (risk mitigation, lead times/ESG)', textDe: 'Zwei fundierte Pro-Argumente (Risikoschutz, Lieferzeiten/ESG)' },
          { points: 4, text: 'Two well-developed arguments AGAINST (unit costs/capex for SMEs, upstream sub-tier bottlenecks)', textDe: 'Zwei fundierte Kontra-Argumente (Kosten/Investitionen im Mittelstand, Vorprodukt-Abhängigkeit)' },
          { points: 4, text: 'Differentiated conclusion proposing a realistic strategy (e.g. phased China-plus-one)', textDe: 'Differenziertes Fazit mit realistischer Strategie (z. B. schrittweises China-plus-one)' }
        ]
      },
      {
        title: 'Contextual Vocabulary & Precision in Business English',
        titleDe: 'Kontext-Präzision im Wirtschaftsenglisch',
        operator: 'Explain in Context',
        points: 8,
        prompt: 'Explain the exact economic meaning in this context of (1) "margin sacrifice as an insurance premium" and (2) "upstream raw materials".',
        promptDe: 'Erkläre die genaue wirtschaftliche Bedeutung im Kontext von (1) „margin sacrifice as an insurance premium“ und (2) „upstream raw materials“.',
        solution:
          '(1) "Margin sacrifice as an insurance premium": Accepting slightly lower profit per unit today (due to higher nearshoring costs) deliberately functions like paying for insurance—small predictable costs now prevent catastrophic financial losses from a total supply halt later.\n(2) "Upstream raw materials": Inputs located at the very beginning of the value chain (extraction/refining of metals, chemicals, silicon) BEFORE component manufacturing and final assembly ("downstream").',
        solutionDe:
          '(1) Bewusst etwas geringere Gewinnmarge heute in Kauf nehmen wie eine Versicherungsprämie, um katastrophale Ausfallverluste abzusichern.\n(2) Vorgelagerte Rohstoffe ganz am Anfang der Wertschöpfungskette (Gewinnung/Veredelung) vor Komponentenbau und Endmontage.',
        rubric: [
          { points: 4, text: 'Accurately explained the economic metaphor "margin sacrifice as an insurance premium"', textDe: 'Metapher „margin sacrifice as an insurance premium“ wirtschaftlich präzise erklärt' },
          { points: 4, text: 'Accurately defined "upstream" in value-chain terms (early extraction/refining vs. downstream assembly)', textDe: '„Upstream“ sauber in der Wertschöpfungskette eingeordnet (frühe Rohstoffstufe vs. nachgelagerte Montage)' }
        ]
      }
    ]
  },
  {
    id: 'wgi-ex2',
    bilingual: true,
    level: 'schwer',
    durationMinutes: 45,
    title: 'Exam 2 (C1): Protectionism, Tariffs & Comparative Advantage',
    titleDe: 'Klassenarbeit 2 (C1): Protektionismus, Zölle & komparative Kostenvorteile',
    focus: 'Analyzing tariff incidence, infant-industry arguments vs. retaliatory trade wars, and C1 economic reasoning.',
    focusDe: 'Analyse von Zollwirkungen, Erziehungszoll-Argument vs. Handelskriege und C1-Wirtschaftsargumentation.',
    material:
      'Proponents of steep import tariffs on electric vehicles claim that temporary border barriers shield domestic jobs while European automakers catch up on battery technology. Economists, however, warn that protectionism rarely operates in a vacuum: not only do tariffs inflate consumer prices—slowing the green transition—they also invite swift retaliation against Europe’s own high-margin export sectors, from machinery to pharmaceuticals. Worse still, sheltered from fierce competition, domestic incumbents may delay the very innovation tariffs were meant to foster.',
    materialDe:
      'Befürworter hoher Einfuhrzölle auf Elektroautos behaupten, vorübergehende Handelsbarrieren schützten heimische Jobs während der Aufholjagd bei Batterien. Ökonomen warnen jedoch, dass Protektionismus selten isoliert wirkt: Zölle erhöhen nicht nur die Verbraucherpreise (und bremsen die Klimawende), sondern provozieren auch rasche Vergeltungszölle gegen Europas eigene Exportbranchen (Maschinenbau, Pharma). Schlimmer noch: abgeschottet vom Wettbewerb könnten heimische Konzerne genau jene Innovationen verzögern, die Zölle eigentlich fördern sollten.',
    tasks: [
      {
        title: 'C1 Inversion & Causal Chain Analysis',
        titleDe: 'C1-Inversion & Kausalketten-Analyse',
        operator: 'Analyze',
        points: 10,
        prompt: 'a) Summarize the infant-industry rationale used by tariff proponents in the text.\nb) Analyze the three counter-mechanisms highlighted by economists (paying special attention to the emphatic inversion "not only do tariffs ..." and the paradox in the final sentence).',
        promptDe: 'a) Fasse das Erziehungszoll-Argument der Zollbefürworter zusammen.\nb) Analysiere die drei Gegenmechanismen der Ökonomen (besonders die Inversion „not only do tariffs …“ und das Paradoxon im letzten Satz).',
        solution:
          'a) Proponents argue that temporary EV tariffs give domestic carmakers breathing space to build competitive battery capabilities while preserving local industrial jobs.\nb) Three economic counter-mechanisms:\n1. Higher consumer prices ("not only do tariffs inflate consumer prices") → slows EV adoption / green transition.\n2. Retaliation ("invite swift retaliation") → trading partners hit back with tariffs on Europe’s lucrative export industries (machinery, pharma).\n3. Innovation paradox ("Worse still, sheltered from fierce competition..."): Removing competitive pressure reduces incumbents’ urgency to innovate, achieving the exact opposite of the policy’s stated goal.',
        solutionDe:
          'a) Temporärer Schutz soll heimischen Herstellern Zeit für Batterietechnik geben und Jobs sichern.\nb) Drei Gegenmechanismen: (1) Höhere Verbraucherpreise bremsen Verkehrswende, (2) Vergeltungszölle treffen Europas Export-Champions (Maschinenbau, Pharma), (3) Innovations-Paradoxon: fehlender Wettbewerbsdruck verzögert genau die Innovationen, die geschützt werden sollten.',
        rubric: [
          { points: 3, text: 'Clearly summarized the temporary protection / infant-industry argument', textDe: 'Erziehungszoll-/Schutzargument klar zusammengefasst' },
          { points: 4, text: 'Explained consumer price effect & export retaliation from the "not only ... also" structure', textDe: 'Verbraucherpreiseffekt & Vergeltungszölle aus „not only … also“ herausgearbeitet' },
          { points: 3, text: 'Precisely explained the innovation paradox in the final sentence', textDe: 'Innovations-Paradoxon im Schlusssatz präzise erklärt' }
        ]
      },
      {
        title: 'Comparative Advantage vs. Strategic Industrial Policy',
        titleDe: 'Komparativer Kostenvorteil vs. strategische Industriepolitik',
        operator: 'Discuss',
        points: 12,
        prompt: 'Discuss whether the EU should respond to heavily subsidized foreign EV imports with (a) import tariffs or (b) targeted domestic R&D subsidies and open trade. Conclude with a reasoned policy recommendation.',
        promptDe: 'Erörtere, ob die EU auf stark subventionierte ausländische E-Auto-Importe mit (a) Einfuhrzöllen oder (b) gezielten heimischen F&E-Subventionen und offenem Handel reagieren sollte. Begründe deine Empfehlung.',
        solution:
          'Option (a) Import tariffs:\n• Pro: Immediately restores a level playing field against state-subsidized competitors and generates tariff revenue.\n• Con: Hurts European consumers (higher EV prices), slows decarbonization, and triggers retaliatory tariffs harming export-dependent German industries.\n\nOption (b) Targeted R&D / infrastructure subsidies + open trade:\n• Pro: Preserves competition and affordable EVs, leverages comparative advantage, strengthens long-term innovation (battery plants, charging networks) without provoking a trade war.\n• Con: Burdens public budgets and takes longer to shield struggling domestic factories.\n\nRecommendation: Prefer targeted R&D/energy-cost relief and WTO-compliant anti-subsidy negotiations over broad punitive tariffs; if tariffs are used at all, keep them narrowly tailored and strictly time-bound.',
        solutionDe:
          'Zölle: Pro = schneller Schutz vor unfairen Subventionen; Kontra = höhere Preise, langsamere Klimawende, Vergeltungszölle.\nF&E-Förderung + offener Handel: Pro = günstiger Wettbewerb, echte Innovationskraft, kein Handelskrieg; Kontra = belastet Staatshaushalt.\nEmpfehlung: Gezielte F&E-/Standortförderung + WTO-Regeln bevorzugen; Zölle höchstens eng begrenzt und befristet.',
        rubric: [
          { points: 4, text: 'Balanced pros and cons of import tariffs', textDe: 'Ausgewogene Vor- und Nachteile von Einfuhrzöllen' },
          { points: 4, text: 'Balanced pros and cons of R&D subsidies / open trade', textDe: 'Ausgewogene Vor- und Nachteile von F&E-Subventionen / offenem Handel' },
          { points: 4, text: 'Clear, well-justified policy recommendation linking competitiveness and trade-war risk', textDe: 'Klare, begründete Empfehlung mit Blick auf Wettbewerbsfähigkeit & Handelskriegsrisiko' }
        ]
      },
      {
        title: 'Economic Welfare Effects of a Tariff',
        titleDe: 'Wohlfahrtseffekte eines Zolls',
        operator: 'Explain',
        points: 8,
        prompt: 'Explain who gains and who loses economically inside an importing country when a tariff is introduced (consumers, domestic producers, government, overall welfare).',
        promptDe: 'Erkläre, wer im Importland durch einen Einfuhrzoll wirtschaftlich gewinnt und wer verliert (Konsumenten, heimische Produzenten, Staat, Gesamtwohlfahrt).',
        solution:
          '• Consumers LOSE: Higher domestic price and lower quantity consumed (loss of consumer surplus).\n• Domestic producers GAIN: Can sell more at a higher price (gain in producer surplus).\n• Government GAINS: Collects tariff revenue (tariff rate × remaining import volume).\n• Overall welfare: NET LOSS (deadweight loss / Wohlfahrtsverlust) caused by inefficient domestic overproduction and foregone consumption that is not offset by producer gains or tax revenue.',
        solutionDe:
          '• Konsumenten verlieren (höherer Preis, geringere Menge → sinkende Konsumentenrente).\n• Heimische Produzenten gewinnen (höhere Produzentenrente).\n• Staat gewinnt Zolleinnahmen.\n• Gesamtwohlfahrt: Netto-Wohlfahrtsverlust (Deadweight Loss) durch ineffiziente Mehrproduktion und wegfallenden Konsum.',
        rubric: [
          { points: 6, text: 'Correctly identified impact on consumers (lose), domestic producers (gain), and government (tariff revenue)', textDe: 'Wirkung auf Konsumenten (Verlust), heimische Produzenten (Gewinn) und Staat (Zolleinnahmen) korrekt' },
          { points: 2, text: 'Explained overall net welfare / deadweight loss', textDe: 'Gesamtwirtschaftlichen Netto-Wohlfahrtsverlust (Deadweight Loss) erklärt' }
        ]
      }
    ]
  },
  {
    id: 'wgi-ex3',
    bilingual: true,
    level: 'schwer',
    durationMinutes: 60,
    title: 'Exam 3 (C1): ESG Regulation, Carbon Border Adjustment (CBAM) & Green Competitiveness',
    titleDe: 'Klassenarbeit 3 (C1): ESG-Regulierung, CO2-Grenzausgleich (CBAM) & Wettbewerbsfähigkeit',
    focus: 'Carbon leakage, EU CBAM mechanics, stakeholder conflicts (EU firms vs. emerging economies) & C1 policy evaluation.',
    focusDe: 'Carbon Leakage, Funktionsweise EU-CBAM, Zielkonflikte (EU-Industrie vs. Schwellenländer) & C1-Bewertung.',
    material:
      'To prevent energy-intensive firms from relocating steel and cement plants to jurisdictions with lax climate rules—a phenomenon known as carbon leakage—the European Union is phasing in its Carbon Border Adjustment Mechanism (CBAM). By charging importers the same carbon price paid by domestic producers under the EU Emissions Trading System, Brussels hopes to align climate ambition with industrial survival. Yet emerging-market exporters denounce the levy as "green protectionism", arguing that stringent reporting rules disproportionately penalize smaller suppliers lacking certified emissions-tracking infrastructure.',
    materialDe:
      'Um zu verhindern, dass energieintensive Betriebe Stahl- und Zementwerke in Länder mit laschen Klimaregeln verlagern („Carbon Leakage“), führt die EU schrittweise den CO2-Grenzausgleich (CBAM) ein. Indem Importeure denselben CO2-Preis zahlen wie heimische Hersteller im EU-Emissionshandel, will Brüssel Klimaschutz und Industriestandort vereinen. Exporteure aus Schwellenländern kritisieren die Abgabe jedoch als „grünen Protektionismus“, da strenge Nachweispflichten kleinere Zulieferer ohne zertifizierte Messsysteme überproportional treffen.',
    tasks: [
      {
        title: 'Carbon Leakage & CBAM Rationale',
        titleDe: 'Carbon Leakage & Logik von CBAM',
        operator: 'Explain',
        points: 10,
        prompt: 'a) Explain the concept of "carbon leakage" and why strict EU climate policy alone can trigger it.\nb) Explain how the EU CBAM aims to resolve this dilemma.',
        promptDe: 'a) Erkläre den Begriff „Carbon Leakage“ und warum strenge EU-Klimapolitik allein dies auslösen kann.\nb) Erkläre, wie der EU-CBAM dieses Dilemma lösen soll.',
        solution:
          'a) Carbon leakage occurs when high carbon prices inside the EU push energy-intensive companies (e.g. steel, cement) to shift production to countries with weaker environmental rules—or lose market share to cheaper, dirtier imports. Result: EU loses industrial jobs while global CO2 emissions do NOT fall (they may even rise).\nb) CBAM levels the playing field by putting a matching EU-ETS carbon price on carbon-intensive imports at the EU border. Domestic firms are no longer competitively penalized for decarbonizing, and foreign exporters gain a direct financial incentive to produce more cleanly.',
        solutionDe:
          'a) Carbon Leakage = Abwanderung energieintensiver Produktion (Stahl, Zement) wegen hoher EU-CO2-Preise in Länder mit laschen Regeln → EU verliert Jobs, globale Emissionen sinken nicht.\nb) CBAM belegt Importe an der EU-Grenze mit demselben CO2-Preis wie im EU-ETS → faire Wettbewerbsbedingungen + Anreiz für saubere Produktion weltweit.',
        rubric: [
          { points: 5, text: 'Precisely explained carbon leakage and its double damage (job loss + zero global climate gain)', textDe: 'Carbon Leakage inkl. Doppelschaden (Jobverlust + kein globaler Klimaeffekt) erklärt' },
          { points: 5, text: 'Explained CBAM border carbon pricing mechanism and its dual purpose (fair competition + global decarbonization incentive)', textDe: 'CBAM-Mechanismus (CO2-Preis an Grenze) und doppelten Zweck (faire Konkurrenz + Klimaanreiz) erklärt' }
        ]
      },
      {
        title: 'Stakeholder Conflict: "Green Protectionism"?',
        titleDe: 'Interessenkonflikt: „Grüner Protektionismus“?',
        operator: 'Assess',
        points: 14,
        prompt: 'Assess the criticism from emerging-market exporters that CBAM acts as "green protectionism". Consider both the legitimate concerns of developing-country suppliers and the EU’s defense of the policy.',
        promptDe: 'Beurteile die Kritik von Schwellenländern, CBAM sei „grüner Protektionismus“. Berücksichtige berechtigte Sorgen kleiner Zulieferer ebenso wie die Argumente der EU.',
        solution:
          'Emerging-market criticism (valid points):\n• High compliance & verification costs hit SMEs in developing nations much harder than large multinationals.\n• Historical responsibility: Industrialized nations grew rich with cheap fossil energy and now erect costly climate standards at their borders.\n\nEU defense (valid points):\n• Non-discriminatory design: CBAM charges the exact same carbon price that EU producers already pay under the EU ETS (if an exporting country has its own carbon price, it is deducted!).\n• Global climate necessity: Without border adjustment, unilateral EU decarbonization is politically and economically unsustainable.\n\nAssessment: CBAM is legally and conceptually aimed at preventing carbon leakage rather than pure protectionism, YET without technical aid, simplified SME reporting, and climate-finance recycling for developing exporters, its practical effect risks resembling a trade barrier.',
        solutionDe:
          'Kritik Schwellenländer: hohe Bürokratie-/Nachweiskosten treffen KMU hart; historische Verantwortung der Industrieländer.\nEU-Sicht: keine Diskriminierung (gleicher CO2-Preis wie EU-ETS; heimische CO2-Steuern werden angerechnet!), sonst scheitert europäischer Klimaschutz.\nBewertung: Grundidee ist kein klassischer Protektionismus, aber ohne technische Hilfe & vereinfachte Nachweise wirkt es praktisch wie eine Handelsbarriere.',
        rubric: [
          { points: 5, text: 'Explained emerging-market concerns (SME compliance costs, historical equity)', textDe: 'Sorgen der Schwellenländer (KMU-Bürokratiekosten, historische Gerechtigkeit) erläutert' },
          { points: 5, text: 'Explained EU defense (equal treatment with EU ETS, deduction of foreign carbon prices, climate necessity)', textDe: 'EU-Argumentation (Gleichbehandlung mit EU-ETS, Anrechnung eigener CO2-Preise, Klimaschutz) erläutert' },
          { points: 4, text: 'Balanced overall judgment proposing constructive remedies (technical aid / simplified SME rules)', textDe: 'Ausgewogenes Gesamturteil mit Lösungsvorschlägen (Hilfen / vereinfachte KMU-Regeln)' }
        ]
      },
      {
        title: 'ESG Impact on Corporate Financing & Strategy',
        titleDe: 'Wirkung von ESG auf Unternehmensfinanzierung & Strategie',
        operator: 'Outline',
        points: 12,
        prompt: 'Outline three concrete ways in which strict ESG criteria (Environmental, Social, Governance) affect a multinational corporation’s access to capital, brand value, and supply-chain management.',
        promptDe: 'Stelle drei konkrete Wege dar, wie strenge ESG-Kriterien Kapitalzugang, Markenwert und Lieferkettenmanagement eines internationalen Konzerns beeinflussen.',
        solution:
          '1. Access to capital: Institutional investors and banks increasingly link loans ("sustainability-linked loans") and equity investments to ESG ratings; poor ESG scores raise borrowing costs.\n2. Brand value & customer loyalty: Transparent climate and human-rights standards protect against consumer boycotts and attract talent, whereas "greenwashing" causes severe reputational damage.\n3. Supply-chain management: Laws like EU supply-chain due diligence require firms to audit sub-tier suppliers, replace non-compliant vendors, and invest in verifiable traceability.',
        solutionDe:
          '1. Kapitalzugang: Banken/Investoren koppeln Kreditzinsen und Kapital an ESG-Ratings (schlechte Werte = teurere Finanzierung).\n2. Markenwert: Glaubwürdiges ESG schützt vor Boykotten & zieht Fachkräfte an (Greenwashing schadet massiv).\n3. Lieferketten: Sorgfaltspflichtengesetze erfordern Audits, Rückverfolgbarkeit und ggf. Lieferantenwechsel.',
        rubric: [
          { points: 4, text: 'Capital access / financing costs via ESG ratings & sustainable finance clearly explained', textDe: 'Kapitalzugang / Finanzierungskosten über ESG-Ratings klar dargestellt' },
          { points: 4, text: 'Brand value / reputational risk & greenwashing clearly explained', textDe: 'Markenwert / Reputationsrisiko & Greenwashing klar dargestellt' },
          { points: 4, text: 'Supply-chain auditing & compliance impact clearly explained', textDe: 'Lieferketten-Audits & Sorgfaltspflichten klar dargestellt' }
        ]
      }
    ]
  },
  {
    id: 'wgi-ex4',
    bilingual: true,
    level: 'schwer',
    durationMinutes: 60,
    title: 'Exam 4 (C1): Monetary Policy, Inflation Persistence & Exchange Rates',
    titleDe: 'Klassenarbeit 4 (C1): Geldpolitik, Inflationsdynamik & Wechselkurse',
    focus: 'Central bank interest-rate transmission, inflation vs. growth dilemma, and exchange-rate effects on European exporters.',
    focusDe: 'Zinstransmission der Zentralbank, Zielkonflikt Inflation vs. Wachstum und Wechselkurseffekte für Exporteure.',
    material:
      'Had energy prices alone driven the recent inflation surge, the European Central Bank might have looked through the shock without tightening monetary policy. Instead, stubborn services inflation and rising wage demands forced policymakers to keep interest rates elevated well after headline inflation began to cool. Tighter credit conditions inevitably dampen corporate investment and housing demand—yet cutting rates prematurely risks unanchoring inflation expectations and weakening the euro, which in turn makes dollar-denominated energy imports even costlier.',
    materialDe:
      'Hätten allein die Energiepreise die Inflation getrieben, hätte die EZB den Schock möglicherweise ohne Zinserhöhungen aussitzen können. Stattdessen zwangen hartnäckige Dienstleistungsinflation und steigende Lohnforderungen die Notenbank dazu, die Zinsen hoch zu halten. Strengere Kreditbedingungen bremsen unweigerlich Unternehmensinvestitionen und den Wohnungsbau – doch eine verfrühte Zinssenkung riskiert entankerte Inflationserwartungen und einen schwächeren Euro, was in Dollar abgerechnete Energieimporte wieder verteuert.',
    tasks: [
      {
        title: 'C1 Conditional Inversion & Central Bank Dilemma',
        titleDe: 'C1-Konditional-Inversion & Dilemma der Zentralbank',
        operator: 'Analyze',
        points: 12,
        prompt: 'a) Explain the counterfactual meaning of the C1 opening sentence ("Had energy prices alone driven ...").\nb) Analyze the two-sided policy dilemma the ECB faces between keeping rates high and cutting rates too early.',
        promptDe: 'a) Erkläre die irreale Bedeutung des C1-Einstiegssatzes („Had energy prices alone driven …“).\nb) Analysiere das zweiseitige Dilemma der EZB zwischen hohen Zinsen und einer verfrühten Zinssenkung.',
        solution:
          'a) "Had energy prices alone driven..." = inverted Third Conditional ("If energy prices alone had driven..."). It expresses a counterfactual: in reality, inflation was NOT just a temporary energy spike; it broadened into persistent services prices and wage-price dynamics, forcing the ECB to act.\nb) Two-sided ECB dilemma:\n• Keeping rates high: Raises borrowing costs → slows corporate investment, construction/housing, and GDP growth (risk of recession).\n• Cutting rates prematurely: (1) Signals leniency → unanchors long-term inflation expectations (wage-price spiral); (2) Lowers interest-rate differential vs. the US → capital outflows weaken the euro → dollar-priced energy/raw-material imports become more expensive ("imported inflation").',
        solutionDe:
          'a) Invertierter Bedingungssatz („If energy prices alone had driven…“): Realität war nicht nur ein Energie-Schock, sondern breite Zweitrundeneffekte (Löhne/Dienstleistungen).\nb) Dilemma: Hohe Zinsen bremsen Investitionen/Wachstum (Rezessionsgefahr); verfrühte Zinssenkung entankert Inflationserwartungen UND schwächt den Euro (importierte Inflation bei Dollar-Energieimporten).',
        rubric: [
          { points: 4, text: 'Correctly decoded the inverted conditional ("Had ... driven" = "If ... had driven") and its factual contrast', textDe: 'Invertierten Konditionalsatz korrekt entschlüsselt und Realitätskontrast erklärt' },
          { points: 4, text: 'Explained real-economy costs of high interest rates (investment, housing, growth)', textDe: 'Realwirtschaftliche Kosten hoher Zinsen (Investitionen, Bau, Wachstum) erklärt' },
          { points: 4, text: 'Explained both risks of premature cuts (unanchored expectations + weaker euro → imported inflation)', textDe: 'Beide Risiken verfrühter Zinssenkung (Inflationserwartungen + schwacher Euro → importierte Inflation) erklärt' }
        ]
      },
      {
        title: 'Interest-Rate Transmission Mechanism',
        titleDe: 'Transmissionsmechanismus der Zinspolitik',
        operator: 'Explain',
        points: 12,
        prompt: 'Trace step by step how an ECB interest-rate hike transmits through commercial banks to (1) private households, (2) investing firms, and (3) overall price stability.',
        promptDe: 'Zeige Schritt für Schritt, wie eine Leitzinserhöhung der EZB über Geschäftsbanken auf (1) private Haushalte, (2) investierende Unternehmen und (3) das Preisniveau wirkt.',
        solution:
          'Step 1 (ECB → Commercial banks): Higher ECB policy rates make refinancing more expensive for commercial banks, which pass higher rates on to customers.\nStep 2 (Households): Consumer loans & mortgages become costlier while savings yield more → households save more and consume less.\nStep 3 (Firms): Higher financing costs reduce the profitability of new machinery/expansion projects → corporate investment declines.\nStep 4 (Price stability): Lower aggregate demand (C + I) cools overheated markets, easing pricing power and bringing inflation back toward the 2% target (with a time lag of several quarters).',
        solutionDe:
          '1. EZB → Banken: teurere Refinanzierung wird an Kunden weitergegeben.\n2. Haushalte: Kredite teurer, Sparen attraktiver → Konsum sinkt.\n3. Unternehmen: Finanzierung teurer → Investitionen sinken.\n4. Preisniveau: Gesamtnachfrage kühlt ab → Preisdruck sinkt Richtung 2-%-Ziel (zeitverzögert).',
        rubric: [
          { points: 3, text: 'ECB policy rate → commercial bank refinancing & lending rates', textDe: 'Leitzins → Refinanzierung & Kreditzinsen der Geschäftsbanken' },
          { points: 3, text: 'Household effect (less credit-financed consumption, more saving)', textDe: 'Haushalte (weniger Konsum, mehr Sparen)' },
          { points: 3, text: 'Firm effect (lower investment due to higher capital costs)', textDe: 'Unternehmen (sinkende Investitionen)' },
          { points: 3, text: 'Macro outcome (lower aggregate demand eases inflation with time lag)', textDe: 'Gesamtwirtschaftlicher Effekt (geringere Nachfrage dämpft Inflation zeitverzögert)' }
        ]
      },
      {
        title: 'Exchange-Rate Effects on a German Exporter',
        titleDe: 'Wechselkurseffekte für einen deutschen Exporteur',
        operator: 'Evaluate',
        points: 12,
        prompt: 'Assume the euro depreciates sharply against the US dollar (from 1.15 USD/EUR to 1.02 USD/EUR). Evaluate the ambivalent impact on a German machinery exporter that sells heavily in the USA but imports electronic components priced in USD.',
        promptDe: 'Angenommen der Euro wertet stark gegenüber dem US-Dollar ab (von 1,15 auf 1,02 USD/EUR). Bewerte die zwiespältige Wirkung auf einen deutschen Maschinenbauer, der stark in die USA exportiert, aber Elektronik in USD importiert.',
        solution:
          'Positive effect (Export revenue): A weaker euro makes euro-priced German machines cheaper for US buyers in dollar terms (or lets the German firm keep USD prices constant and convert each dollar into MORE euros), boosting export competitiveness and euro revenues.\nNegative effect (Import costs): Electronic components invoiced in USD become significantly more expensive in euro terms, squeezing profit margins on the cost side.\nOverall evaluation: The net effect depends on the firm’s net USD exposure (export share vs. USD import share) and whether it uses currency hedging (e.g. forward contracts). If USD exports clearly exceed USD imports, the depreciation is still net positive—though far less than naive headlines suggest.',
        solutionDe:
          'Positiv (Export): Schwacher Euro macht Maschinen in den USA billiger / bringt mehr Euro je verdientem Dollar.\nNegativ (Import): In USD eingekaufte Elektronik verteuert sich in Euro (drückt Marge).\nBewertung: Nettoeffekt hängt vom Verhältnis USD-Exporte zu USD-Importen sowie von Kurssicherung (Hedging) ab.',
        rubric: [
          { points: 4, text: 'Explained export advantage of a weaker euro in the US market', textDe: 'Exportvorteil des schwachen Euro am US-Markt erklärt' },
          { points: 4, text: 'Explained cost increase for USD-denominated imported components', textDe: 'Kostenanstieg für in USD importierte Vorprodukte erklärt' },
          { points: 4, text: 'Balanced net evaluation (import vs. export share / currency hedging)', textDe: 'Ausgewogene Netto-Bewertung (Export- vs. Importanteil / Währungsabsicherung)' }
        ]
      }
    ]
  },
  {
    id: 'wgi-ex5',
    bilingual: true,
    level: 'meister',
    durationMinutes: 60,
    title: 'Exam 5 (C1+ Abitur Simulation): Global Minimum Tax & Tax Sovereignty',
    titleDe: 'Klassenarbeit 5 (C1+ Abitur-Simulation): Globale Mindeststeuer & Steuersouveränität',
    focus: 'C1+ synthesis of profit shifting, OECD 15% global minimum tax, sovereignty vs. multilateral coordination & nuanced evaluation.',
    focusDe: 'C1+-Synthese zu Gewinnverlagerung, OECD-Mindeststeuer (15 %), Steuersouveränität vs. internationale Kooperation.',
    material:
      'For decades, intangible assets such as software patents and brand royalties enabled multinational tech giants to book vast profits in low-tax havens while generating their revenues in high-tax consumer markets. The OECD’s 15% global minimum tax seeks to place a floor under this fiscal race to the bottom by allowing home or host countries to collect a "top-up tax" whenever foreign subsidiaries pay less. Critics in smaller jurisdictions contend that harmonizing corporate rates strips agile economies of a legitimate tool to compensate for peripheral location disadvantages; proponents counter that without a shared baseline, public infrastructure in major economies will gradually be hollowed out by eroding tax bases.',
    materialDe:
      'Jahrzehntelang ermöglichten immaterielle Güter wie Softwarepatente und Markenlizenzen multinationalen Konzernen, hohe Gewinne in Niedrigsteuerländern zu verbuchen, obwohl die Umsätze in Hochsteuerländern entstanden. Die globale OECD-Mindeststeuer von 15 % soll diesen Steuerwettbewerb nach unten begrenzen, indem Heimat- oder Marktstaaten eine Nachsteuer („Top-up Tax“) erheben dürfen. Kritiker kleinerer Staaten beklagen den Verlust eines legitimen Standortinstruments gegen geografische Nachteile; Befürworter entgegnen, ohne gemeinsame Untergrenze höhle die schwindende Steuerbasis die öffentliche Infrastruktur großer Volkswirtschaften aus.',
    tasks: [
      {
        title: 'Profit Shifting & Top-Up Tax Mechanics',
        titleDe: 'Gewinnverlagerung & Funktionsweise der Top-up-Steuer',
        operator: 'Explain',
        points: 12,
        prompt: 'a) Explain how intangible assets facilitate profit shifting by multinational corporations.\nb) Explain how the OECD 15% "top-up tax" removes the incentive to book profits in tax havens—even if a tax haven refuses to raise its own rate.',
        promptDe: 'a) Erkläre, wie immaterielle Vermögenswerte Gewinnverlagerungen multinationaler Konzerne ermöglichen.\nb) Erkläre, wie die 15-%-„Top-up Tax“ den Anreiz für Steueroasen selbst dann nimmt, wenn diese ihren eigenen Steuersatz nicht anheben.',
        solution:
          'a) Unlike physical factories, intangible assets (patents, algorithms, brand trademarks) can easily be assigned to a subsidiary in a low-tax jurisdiction. Subsidiaries in high-tax markets then pay high royalty/licensing fees to that low-tax entity, reducing taxable profit in the high-tax market and shifting it to the low-tax haven.\nb) Top-up tax mechanism: If a subsidiary pays an effective rate of only e.g. 5% in a tax haven, the corporation’s home country (or host country) is legally entitled to levy the missing 10% "top-up tax" to reach the 15% floor. Consequently, staying at 5% brings the corporation ZERO tax advantage—and the haven might as well raise its own rate to 15% rather than hand tax revenue to another state.',
        solutionDe:
          'a) Immaterielle Werte (Patente, Marken) lassen sich leicht in Steueroasen ansiedeln; Töchter in Hochsteuerländern zahlen hohe Lizenzgebühren dorthin und drücken so ihren steuerpflichtigen Gewinn.\nb) Zahlt eine Tochter in einer Oase nur z. B. 5 %, darf der Heimatstaat die fehlenden 10 % als Nachsteuer (Top-up Tax) kassieren → Konzern spart nichts mehr, Anreiz zur Verlagerung entfällt!',
        rubric: [
          { points: 6, text: 'Accurately explained profit shifting via royalties/IP assigned to low-tax subsidiaries', textDe: 'Gewinnverlagerung über Patente/Lizenzen an Niedrigsteuer-Töchter präzise erklärt' },
          { points: 6, text: 'Accurately explained the top-up tax mechanism (collecting the gap to 15%, neutralizing tax-haven advantage)', textDe: 'Top-up-Mechanismus (Nachversteuerung der Differenz zu 15 % → Wegfall des Oasen-Vorteils) erklärt' }
        ]
      },
      {
        title: 'Normative Conflict: Tax Sovereignty vs. Fiscal Fairness',
        titleDe: 'Normativer Konflikt: Steuersouveränität vs. Steuergerechtigkeit',
        operator: 'Discuss',
        points: 16,
        prompt: 'Discuss the tension between national tax sovereignty (especially for smaller/peripheral states) and global fiscal cooperation. Weigh both viewpoints from the text and beyond, then formulate a nuanced C1+ verdict.',
        promptDe: 'Erörtere das Spannungsfeld zwischen nationaler Steuersouveränität (besonders kleinerer Staaten) und globaler Steuerkooperation und formuliere ein differenziertes C1+-Urteil.',
        solution:
          'Case for tax sovereignty / healthy competition:\n• Smaller or geographically peripheral nations (e.g. Ireland, Baltic states) lack massive domestic markets and use lower corporate taxes to attract FDI, jobs, and knowledge spillovers.\n• Tax competition can discipline bloated public spending in larger states.\n\nCase for multilateral floor (15% minimum tax):\n• Unchecked tax competition becomes a "race to the bottom" that shifts the tax burden onto immobile factors (workers/SMEs) and starves public goods (education, grids, roads) that multinationals themselves rely on.\n• Restores fairness between local SMEs (paying full domestic rates) and global giants.\n\nNuanced C1+ verdict: A 15% floor does NOT abolish tax competition—countries can still compete above 15% AND via education, digital infrastructure, legal stability, and R&D ecosystems. Limiting destructive paper profit-shifting while keeping room for real-economy location competition is a sensible compromise, provided major economies (like the US) participate consistently.',
        solutionDe:
          'Pro Steuersouveränität: kleine/periphere Staaten nutzen niedrige Steuern für Direktinvestitionen; Wettbewerb diszipliniert Staatsausgaben.\nPro Mindeststeuer: stoppt „Race to the Bottom“, schützt Infrastruktur-Finanzierung und Fairness gegenüber lokalem Mittelstand.\nUrteil: 15 % schaffen Wettbewerb nicht ab, lenken ihn aber von reinen Briefkasten-Steuertricks hin zu echter Standortqualität (Bildung, Infrastruktur, Rechtssicherheit) – Erfolg hängt aber von breiter internationaler Teilnahme ab.',
        rubric: [
          { points: 5, text: 'Articulated legitimate arguments for tax sovereignty / peripheral states', textDe: 'Argumente für Steuersouveränität / kleinere Staaten fundiert dargestellt' },
          { points: 5, text: 'Articulated arguments for multilateral minimum tax (public goods, SME fairness, stopping race to bottom)', textDe: 'Argumente für Mindeststeuer (Infrastruktur, Mittelstands-Fairness, Stopp Race-to-the-Bottom) dargestellt' },
          { points: 6, text: 'Nuanced C1+ synthesis (15% floor still allows quality-based competition; implementation risk if major players opt out)', textDe: 'Differenzierte C1+-Synthese (Wettbewerb über Standortqualität bleibt; Risiko bei Ausstieg großer Staaten)' }
        ]
      },
      {
        title: 'C1+ Synthesis: Real Economic Impact & Loopholes',
        titleDe: 'C1+-Transfer: Realwirtschaftliche Folgen & Schlupflöcher',
        operator: 'Evaluate',
        points: 12,
        prompt: 'Evaluate why critics argue that even with a 15% minimum tax, multinational corporations may still find ways to reduce effective taxes (e.g. refundable tax credits / subsidies), and suggest one measure to strengthen international compliance.',
        promptDe: 'Bewerte, warum Kritiker einwenden, dass Konzerne trotz 15-%-Mindeststeuer Wege zur Steuerreduktion finden könnten (z. B. Steuergutschriften/Subventionen), und schlage eine Maßnahme zur Stärkung der Umsetzung vor.',
        solution:
          'Evaluation of loopholes:\n• Tax competition can simply shift from statutory corporate tax rates to targeted "qualified refundable tax credits" (QRTs), direct cash subsidies, or R&D grants—which lower a firm’s net burden without triggering the 15% top-up rule.\n• Furthermore, the OECD rule only applies to very large groups (> €750m global revenue), and uneven adoption (e.g. if the US diverges) creates friction and double-taxation disputes.\n\nStrengthening measure: Mandatory public country-by-country reporting (showing real employees, revenues, and taxes paid per country) combined with unified OECD rules limiting disguised subsidy races.',
        solutionDe:
          'Schlupflöcher: Steuerwettbewerb verlagert sich von Steuersätzen auf erstattungsfähige Steuergutschriften und direkte Subventionen; zudem gilt die Regel erst ab 750 Mio. € Umsatz und hängt von einheitlicher Umsetzung (z. B. USA) ab.\nMaßnahme: Öffentliches Country-by-Country-Reporting (Mitarbeiter, Umsätze, Steuern je Land) + internationale Leitplanken gegen verdeckte Subventionswettläufe.',
        rubric: [
          { points: 6, text: 'Explained shift from rate competition to subsidies / refundable tax credits & uneven global adoption', textDe: 'Verlagerung auf Steuergutschriften/Subventionen & ungleiche globale Umsetzung erklärt' },
          { points: 6, text: 'Proposed concrete, realistic compliance measure (e.g. public country-by-country reporting / subsidy rules)', textDe: 'Konkrete, realistische Maßnahme (z. B. Country-by-Country-Reporting / Subventionsregeln) begründet' }
        ]
      }
    ]
  }
];

/* ==========================================================================
   2. MATHEMATIK (eN) – 5 VOLLSTÄNDIGE J1-KLAUSUREN (TEIL A & WTR)
   ========================================================================== */
window.WGIData.examsBySubject.mathe = [
  {
    id: 'mathe-ex1',
    level: 'schulniveau',
    durationMinutes: 45,
    title: 'Klausur 1 (Teil A – hilfsmittelfrei): Ableitungsregeln & Tangenten',
    focus: 'Produkt-, Ketten- und Quotientenregel sicher anwenden sowie Tangentengleichungen exakt aufstellen.',
    tasks: [
      {
        title: 'Produkt- und Kettenregel bei e-Funktionen + Tangente',
        operator: 'Berechnen Sie',
        points: 10,
        data: 'Gegeben ist f(x) = (2x − 1) · e^(3x).',
        prompt: 'a) Bestimmen Sie die erste Ableitung f\'(x) vollständig vereinfacht (ausgeklammert!).\nb) Stellen Sie die Gleichung der Tangente t an den Graphen von f an der Stelle x = 0 auf.',
        solution:
          'a) Produktregel (u = 2x − 1, u\' = 2; v = e^(3x), v\' = 3·e^(3x) mit Kettenregel):\nf\'(x) = 2·e^(3x) + (2x − 1)·3·e^(3x) = (2 + 6x − 3)·e^(3x) = (6x − 1)·e^(3x).\n\nb) Tangente bei x = 0:\n• Funktionswert: f(0) = (0 − 1)·e^0 = −1 → Berührpunkt B(0 | −1).\n• Steigung: m = f\'(0) = (0 − 1)·e^0 = −1.\n• Tangentengleichung: t(x) = −1·(x − 0) − 1 = −x − 1.',
        rubric: [
          { points: 3, text: 'Produktregel korrekt angesetzt inkl. innerer Ableitung 3 bei e^(3x)' },
          { points: 3, text: 'e^(3x) ausgeklammert und korrekt vereinfacht: f\'(x) = (6x − 1)·e^(3x)' },
          { points: 4, text: 'f(0) = −1, f\'(0) = −1 und Tangente t(x) = −x − 1 fehlerfrei aufgestellt' }
        ]
      },
      {
        title: 'Quotientenregel & Steigung an einer Stelle',
        operator: 'Berechnen Sie',
        points: 8,
        data: 'Gegeben ist g(x) = (x² + 1) / (x − 1)  (x ≠ 1).',
        prompt: 'a) Bilden Sie g\'(x) mithilfe der Quotientenregel und vereinfachen Sie den Zähler vollständig.\nb) Berechnen Sie die Steigung des Graphen von g an der Stelle x = 2.',
        solution:
          'a) u = x² + 1 (u\' = 2x), v = x − 1 (v\' = 1):\ng\'(x) = [2x·(x − 1) − (x² + 1)·1] / (x − 1)²\n= (2x² − 2x − x² − 1) / (x − 1)²\n= (x² − 2x − 1) / (x − 1)².\n\nb) g\'(2) = (4 − 4 − 1) / (2 − 1)² = −1 / 1 = −1.',
        rubric: [
          { points: 3, text: 'Quotientenregel mit korrekter Minusklammer im Zähler angesetzt' },
          { points: 3, text: 'Zähler korrekt vereinfacht: (x² − 2x − 1) / (x − 1)²' },
          { points: 2, text: 'Steigung g\'(2) = −1 korrekt berechnet' }
        ]
      },
      {
        title: 'Kettenregel bei verketteter Trigonometrie',
        operator: 'Bestimmen Sie',
        points: 7,
        data: 'Gegeben ist h(x) = sin(2x² + 1).',
        prompt: 'a) Bestimmen Sie h\'(x) mithilfe der Kettenregel.\nb) Geben Sie alle Stellen x an, an denen der Faktor der inneren Ableitung Null wird, und interpretieren Sie dies geometrisch für den Graphen von h.',
        solution:
          'a) Äußere Funktion sin(u) → cos(u); innere Funktion u(x) = 2x² + 1 → u\'(x) = 4x.\nh\'(x) = 4x · cos(2x² + 1).\n\nb) 4x = 0 ⇔ x = 0 → dort ist h\'(0) = 0, d. h. der Graph hat an der Stelle x = 0 eine waagerechte Tangente (mögliches Extremum / Sattelpunkt; da h achsensymmetrisch zur y-Achse ist, liegt bei x = 0 tatsächlich ein Extrempunkt!).',
        rubric: [
          { points: 4, text: 'Kettenregel fehlerfrei angewendet: h\'(x) = 4x · cos(2x² + 1)' },
          { points: 3, text: 'x = 0 gefunden und geometrisch als waagerechte Tangente (Extrempunkt-Kandidat) gedeutet' }
        ]
      }
    ]
  },
  {
    id: 'mathe-ex2',
    level: 'schwer',
    durationMinutes: 45,
    title: 'Klausur 2: Vollständige Kurvendiskussion & Wendetangente',
    focus: 'Nullstellen, Extrempunkte, Wendepunkt, Monotonie und Wendetangente sauber mit hinreichenden Kriterien nachweisen.',
    tasks: [
      {
        title: 'Nullstellen & Ableitungen',
        operator: 'Bestimmen Sie',
        points: 8,
        data: 'Gegeben ist f(x) = x³ − 3x².',
        prompt: 'a) Berechnen Sie alle Nullstellen von f und geben Sie deren Vielfachheit (Schneiden vs. Berühren) an.\nb) Bilden Sie f\'(x), f\'\'(x) und f\'\'\'(x).',
        solution:
          'a) x³ − 3x² = 0 ⇔ x²·(x − 3) = 0:\n• x₁ = 0 (doppelte Nullstelle → Graph BERÜHRT die x-Achse!)\n• x₂ = 3 (einfache Nullstelle → Graph SCHNEIDET die x-Achse).\n\nb) f\'(x) = 3x² − 6x | f\'\'(x) = 6x − 6 | f\'\'\'(x) = 6.',
        rubric: [
          { points: 4, text: 'Nullstellen x₁ = 0 (doppelt / Berühren) und x₂ = 3 (einfach / Schneiden) korrekt bestimmt' },
          { points: 4, text: 'Alle drei Ableitungen f\', f\'\', f\'\'\' fehlerfrei gebildet' }
        ]
      },
      {
        title: 'Extrempunkte & Monotonieintervalle',
        operator: 'Berechnen Sie',
        points: 10,
        prompt: 'Berechnen Sie alle Extrempunkte von f(x) = x³ − 3x² (mit notwendigem und hinreichendem Kriterium!) und geben Sie die Monotonieintervalle an.',
        solution:
          'Notwendig: f\'(x) = 0 ⇔ 3x² − 6x = 0 ⇔ 3x·(x − 2) = 0 → x₁ = 0, x₂ = 2.\nHinreichend (f\'\'(x) = 6x − 6):\n• f\'\'(0) = −6 < 0 → Hochpunkt H(0 | 0) (da f(0) = 0).\n• f\'\'(2) = +6 > 0 → Tiefpunkt T(2 | −4) (da f(2) = 8 − 12 = −4).\nMonotonie:\n• streng monoton steigend für x ∈ (−∞; 0] und [2; +∞)\n• streng monoton fallend für x ∈ [0; 2].',
        rubric: [
          { points: 3, text: 'Notwendige Bedingung f\'(x) = 0 gelöst: x = 0 und x = 2' },
          { points: 4, text: 'Hinreichende Bedingung geprüft & Punkte inkl. y-Wert korrekt: H(0|0) und T(2|−4)' },
          { points: 3, text: 'Alle Monotonieintervalle korrekt angegeben' }
        ]
      },
      {
        title: 'Wendepunkt & Gleichung der Wendetangente',
        operator: 'Berechnen Sie',
        points: 10,
        prompt: 'a) Weisen Sie den Wendepunkt W von f(x) = x³ − 3x² nach.\nb) Stellen Sie die Gleichung der Wendetangente t_W auf und erklären Sie, was die Steigung im Wendepunkt bedeutet.',
        solution:
          'a) Notwendig: f\'\'(x) = 0 ⇔ 6x − 6 = 0 ⇔ x = 1.\nHinreichend: f\'\'\'(1) = 6 ≠ 0 → Wendepunkt!\ny-Koordinate: f(1) = 1 − 3 = −2 → W(1 | −2).\n\nb) Steigung im Wendepunkt: m = f\'(1) = 3 − 6 = −3.\nWendetangente: t_W(x) = −3·(x − 1) − 2 = −3x + 1.\nBedeutung: Im Wendepunkt hat der Graph lokal das stärkste Gefälle (minimale Steigung m = −3) und wechselt von Rechts- auf Linkskrümmung.',
        rubric: [
          { points: 4, text: 'Wendepunkt W(1 | −2) mit f\'\'=0 und f\'\'\'≠0 nachgewiesen' },
          { points: 4, text: 'Wendetangente t_W(x) = −3x + 1 fehlerfrei aufgestellt' },
          { points: 2, text: 'Geometrische Bedeutung (stärkstes Gefälle / Krümmungswechsel) genannt' }
        ]
      }
    ]
  },
  {
    id: 'mathe-ex3',
    level: 'schwer',
    durationMinutes: 45,
    title: 'Klausur 3: Integralrechnung, Flächeninhalte & Steckbriefaufgaben',
    focus: 'Hauptsatz der Differenzial- und Integralrechnung, Flächenberechnung sowie Rekonstruktion einer ganzrationalen Funktion.',
    tasks: [
      {
        title: 'Flächeninhalt zwischen Graph und x-Achse',
        operator: 'Berechnen Sie',
        points: 12,
        data: 'Gegeben ist f(x) = −x² + 4.',
        prompt: 'a) Berechnen Sie die Nullstellen von f.\nb) Berechnen Sie exakt den Inhalt der Fläche, die der Graph von f mit der x-Achse einschließt.\nc) Erklären Sie, worauf man bei der Flächenberechnung achten muss, wenn ein Graph die x-Achse INNERHALB eines Intervalls schneidet.',
        solution:
          'a) −x² + 4 = 0 ⇔ x² = 4 → x₁ = −2, x₂ = 2.\n\nb) Stammfunktion F(x) = −(1/3)x³ + 4x.\nA = ∫(−2 bis 2) (−x² + 4) dx = [−(1/3)x³ + 4x]_{-2}^{2}\n= (−8/3 + 8) − (8/3 − 8) = 16/3 − (−16/3) = 32/3 ≈ 10,67 FE.\n\nc) Bei Nullstellen im Intervall muss das Integral an jeder Nullstelle in Teilintervalle zerlegt und jeweils der BETRAG der Teilintegrale addiert werden, weil sich Flächen oberhalb (+) und unterhalb (−) der x-Achse sonst gegenseitig aufheben!',
        rubric: [
          { points: 2, text: 'Nullstellen x = −2 und x = 2 korrekt bestimmt' },
          { points: 6, text: 'Stammfunktion F(x) = −(1/3)x³ + 4x und exakter Flächeninhalt A = 32/3 FE (≈ 10,67 FE) korrekt' },
          { points: 4, text: 'Aufspaltung an Nullstellen + Betragsstriche sauber begründet' }
        ]
      },
      {
        title: 'Steckbriefaufgabe (Rekonstruktion 3. Grades)',
        operator: 'Bestimmen Sie',
        points: 16,
        prompt: 'Der Graph einer ganzrationalen Funktion 3. Grades ist punktsymmetrisch zum Ursprung, verläuft durch den Punkt P(1 | −2) und besitzt an der Stelle x = 1 einen Extrempunkt.\na) Stellen Sie den allgemeinen Ansatz inkl. Ableitung auf (Symmetrie nutzen!).\nb) Übersetzen Sie alle Bedingungen in Gleichungen und bestimmen Sie die Funktionsgleichung f(x).\nc) Prüfen Sie, ob bei x = 1 ein Hoch- oder ein Tiefpunkt vorliegt.',
        solution:
          'a) Punktsymmetrie zum Ursprung → nur ungerade Exponenten:\nf(x) = a·x³ + c·x  |  f\'(x) = 3a·x² + c  |  f\'\'(x) = 6a·x.\n\nb) Bedingungen:\n(I) P(1 | −2) ⇒ f(1) = −2 ⇒ a + c = −2\n(II) Extremum bei x = 1 ⇒ f\'(1) = 0 ⇒ 3a + c = 0 ⇒ c = −3a\nEinsetzen in (I): a − 3a = −2 ⇒ −2a = −2 ⇒ a = 1.\nDamit c = −3.\nFunktionsgleichung: f(x) = x³ − 3x.\n\nc) Art des Extremums: f\'\'(1) = 6·1 = 6 > 0 → bei P(1 | −2) liegt ein Tiefpunkt vor!',
        rubric: [
          { points: 4, text: 'Punktsymmetrie richtig genutzt: f(x) = ax³ + cx und f\'(x) = 3ax² + c' },
          { points: 4, text: 'Beide Bedingungen korrekt aufgestellt: a + c = −2 und 3a + c = 0' },
          { points: 5, text: 'LGS sauber gelöst: a = 1, c = −3 → f(x) = x³ − 3x' },
          { points: 3, text: 'Mit f\'\'(1) = 6 > 0 korrekt als Tiefpunkt nachgewiesen' }
        ]
      }
    ]
  },
  {
    id: 'mathe-ex4',
    level: 'schwer',
    durationMinutes: 60,
    title: 'Klausur 4: Analytische Geometrie – Ebenen, Geraden & Winkel',
    focus: 'Koordinatenform einer Ebene aufstellen, Durchstoßpunkt Gerade/Ebene berechnen und Winkel mit dem Skalarprodukt bestimmen.',
    tasks: [
      {
        title: 'Ebenengleichung aus drei Punkten (Parameter- & Koordinatenform)',
        operator: 'Bestimmen Sie',
        points: 12,
        data: 'Gegeben sind die Punkte A(1|2|0), B(3|2|2) und C(1|4|2).',
        prompt: 'a) Zeigen Sie, dass A, B und C ein Dreieck aufspannen, und bestimmen Sie einen möglichst einfachen Normalenvektor n der Ebene E durch A, B und C.\nb) Stellen Sie die Koordinatenform der Ebene E auf.',
        solution:
          'a) Spannvektoren: AB = (2 | 0 | 2), AC = (0 | 2 | 2). Nicht kollinear (keine Vielfachen) → spannen Dreieck/Ebene auf!\nKreuzprodukt: AB × AC = (0·2−2·2 | 2·0−2·2 | 2·2−0·0) = (−4 | −4 | 4).\nGekürzt durch (−4): einfacher Normalenvektor n = (1 | 1 | −1).\n\nb) Koordinatenform: x₁ + x₂ − x₃ = d.\nPunkt A(1|2|0) einsetzen: 1 + 2 − 0 = 3 → E: x₁ + x₂ − x₃ = 3.\n(Probe B: 3+2−2=3 ✓; Probe C: 1+4−2=3 ✓).',
        rubric: [
          { points: 4, text: 'Spannvektoren AB = (2|0|2) und AC = (0|2|2) korrekt + Nicht-Kollinearität begründet' },
          { points: 4, text: 'Normalenvektor korrekt bestimmt (z. B. (−4|−4|4) oder gekürzt (1|1|−1))' },
          { points: 4, text: 'Koordinatenform E: x₁ + x₂ − x₃ = 3 fehlerfrei aufgestellt' }
        ]
      },
      {
        title: 'Lagebeziehung & Durchstoßpunkt Gerade – Ebene',
        operator: 'Untersuchen Sie',
        points: 10,
        data: 'Gegeben ist die Ebene E: x₁ + x₂ − x₃ = 3 und die Gerade g: x = (0|0|3) + t·(1|1|1).',
        prompt: 'Untersuchen Sie die gegenseitige Lage von g und E und berechnen Sie gegebenenfalls den Durchstoßpunkt S.',
        solution:
          'Gerade koordinatenweise in E einsetzen (x₁ = t, x₂ = t, x₃ = 3 + t):\nt + t − (3 + t) = 3\n⇔ t − 3 = 3\n⇔ t = 6.\nDa es genau eine Lösung gibt, schneidet g die Ebene E in genau einem Punkt!\nt = 6 in g einsetzen: S(6 | 6 | 9).\nProbe in E: 6 + 6 − 9 = 3 ✓.',
        rubric: [
          { points: 4, text: 'Koordinaten von g sauber in E eingesetzt (inkl. Minusklammer um 3+t!)' },
          { points: 3, text: 'Parameter t = 6 korrekt berechnet und Lage als Schnittpunkt gedeutet' },
          { points: 3, text: 'Durchstoßpunkt S(6 | 6 | 9) korrekt angegeben' }
        ]
      },
      {
        title: 'Seitenlänge & Innenwinkel im Dreieck ABC',
        operator: 'Berechnen Sie',
        points: 10,
        prompt: 'Berechnen Sie die Seitenlänge |AB| sowie den Innenwinkel α beim Punkt A im Dreieck ABC (A(1|2|0), B(3|2|2), C(1|4|2)).',
        solution:
          '• |AB| = √(2² + 0² + 2²) = √8 ≈ 2,83 LE.\n• |AC| = √(0² + 2² + 2²) = √8 ≈ 2,83 LE.\n• Skalarprodukt: AB · AC = 2·0 + 0·2 + 2·2 = 4.\n• cos(α) = (AB · AC) / (|AB| · |AC|) = 4 / (√8 · √8) = 4 / 8 = 0,5.\n• α = arccos(0,5) = 60° (gleichseitiges Dreieck!).',
        rubric: [
          { points: 3, text: 'Längen |AB| = √8 und |AC| = √8 korrekt berechnet' },
          { points: 3, text: 'Skalarprodukt AB · AC = 4 korrekt berechnet' },
          { points: 4, text: 'Kosinusformel korrekt angewendet: cos(α) = 0,5 → α = 60°' }
        ]
      }
    ]
  },
  {
    id: 'mathe-ex5',
    level: 'meister',
    durationMinutes: 60,
    title: 'Klausur 5 (eAN-Vollcheck): Analysis + Geometrie + Stochastik',
    focus: 'Realistischer J1-Mix über alle drei Halbjahresbereiche inkl. Binomialverteilung (Erwartungswert, Standardabweichung & Gegenereignis).',
    tasks: [
      {
        title: 'Wachstumsfunktion & maximale Änderungsrate (Analysis)',
        operator: 'Berechnen & Interpretieren Sie',
        points: 12,
        data: 'Die Nutzerzahl (in Tausend) einer App wird für t ≥ 0 beschrieben durch N(t) = 20 · (1 − e^(−0,5t)).',
        prompt: 'a) Berechnen Sie N(0) und den Grenzwert für t → ∞ (Sättigungsgrenze) und deuten Sie beides im Sachzusammenhang.\nb) Bestimmen Sie die momentane Änderungsrate N\'(t) und begründen Sie, zu welchem Zeitpunkt die App am schnellsten wächst.',
        solution:
          'a) N(0) = 20·(1 − 1) = 0 (zum Start t = 0 hat die App 0 Nutzer).\nFür t → ∞ geht e^(−0,5t) → 0, also N(t) → 20 → langfristige Sättigungsgrenze von 20.000 Nutzern.\n\nb) N\'(t) = 20 · (0 − (−0,5)·e^(−0,5t)) = 10 · e^(−0,5t).\nDa e^(−0,5t) für t ≥ 0 streng monoton fallend ist, ist N\'(t) zum Startzeitpunkt t = 0 am größten (N\'(0) = 10 → maximal 10.000 neue Nutzer pro Zeiteinheit).',
        rubric: [
          { points: 4, text: 'N(0) = 0 und Sättigungsgrenze 20 (20.000 Nutzer) korrekt bestimmt und gedeutet' },
          { points: 4, text: 'Ableitung N\'(t) = 10·e^(−0,5t) fehlerfrei gebildet' },
          { points: 4, text: 'Maximales Wachstum bei t = 0 über Monotonie von e^(−0,5t) begründet' }
        ]
      },
      {
        title: 'Orthogonalität & Abstand Punkt – Ebene (Geometrie)',
        operator: 'Prüfen & Berechnen Sie',
        points: 11,
        data: 'Gegeben sind E: 2x₁ − x₂ + 2x₃ = 6 und der Punkt P(4 | 1 | 5).',
        prompt: 'a) Stellen Sie die Lotgerade l durch P senkrecht zu E auf.\nb) Berechnen Sie den Abstand des Punktes P von der Ebene E (über Lotfußpunkt ODER Hessesche Normalenform).',
        solution:
          'a) Normalenvektor n = (2 | −1 | 2) → Lotgerade l: x = (4|1|5) + t·(2|−1|2).\n\nb) HNF: |n| = √(4 + 1 + 4) = √9 = 3.\nd(P; E) = |2·4 − 1·1 + 2·5 − 6| / 3 = |8 − 1 + 10 − 6| / 3 = 11 / 3 ≈ 3,67 LE.\n(Alternativ über Lotfußpunkt: 2(4+2t) − (1−t) + 2(5+2t) = 6 ⇒ 9t + 17 = 6 ⇒ t = −11/9 ⇒ |t·n| = (11/9)·3 = 11/3 LE ✓).',
        rubric: [
          { points: 4, text: 'Lotgerade l mit Normalenvektor n = (2|−1|2) korrekt aufgestellt' },
          { points: 3, text: 'Länge |n| = 3 korrekt bestimmt (oder Lotfußpunkt-Gleichung korrekt)' },
          { points: 4, text: 'Abstand d = 11/3 ≈ 3,67 LE fehlerfrei berechnet' }
        ]
      },
      {
        title: 'Binomialverteilung (Stochastik)',
        operator: 'Berechnen Sie',
        points: 12,
        data: 'Bei einer Qualitätsprüfung sind erfahrungsgemäß 20 % der Bauteile fehlerhaft. Es werden n = 10 Bauteile zufällig (mit Zurücklegen / unabhängig) geprüft.',
        prompt: 'a) Berechnen Sie den Erwartungswert E(X) und die Standardabweichung σ.\nb) Berechnen Sie die Wahrscheinlichkeit für (1) kein fehlerhaftes Teil, (2) mindestens ein fehlerhaftes Teil sowie (3) mindestens zwei fehlerhafte Teile.',
        solution:
          'X ~ B(10; 0,2):\na) E(X) = n·p = 10 · 0,2 = 2 fehlerhafte Teile.\nσ = √(n·p·(1−p)) = √(10 · 0,2 · 0,8) = √1,6 ≈ 1,265.\n\nb)\n(1) P(X = 0) = 0,8^10 ≈ 0,1074 (10,74 %).\n(2) P(X ≥ 1) = 1 − P(X = 0) = 1 − 0,1074 ≈ 0,8926 (89,26 %).\n(3) P(X = 1) = 10 · 0,2^1 · 0,8^9 ≈ 0,2684 (26,84 %).\nP(X ≥ 2) = 1 − P(X ≤ 1) = 1 − (0,1074 + 0,2684) ≈ 0,6242 (62,42 %).',
        rubric: [
          { points: 4, text: 'Erwartungswert E(X) = 2 und Standardabweichung σ = √1,6 ≈ 1,265 korrekt' },
          { points: 4, text: 'P(X = 0) ≈ 10,74 % und Gegenereignis P(X ≥ 1) ≈ 89,26 % korrekt' },
          { points: 4, text: 'P(X = 1) ≈ 26,84 % und P(X ≥ 2) ≈ 62,42 % sauber über Gegenereignis berechnet' }
        ]
      }
    ]
  }
];

/* ==========================================================================
   3. IT / WIRTSCHAFTSINFORMATIK – 5 VOLLSTÄNDIGE J1-KLAUSUREN
   ========================================================================== */
window.WGIData.examsBySubject.it = [
  {
    id: 'it-ex1',
    level: 'schulniveau',
    durationMinutes: 45,
    title: 'Klausur 1: OOP-Grundlagen, Kapselung & UML-Klassendiagramm',
    focus: 'Klassen, Objekte, Sichtbarkeiten (- / +), Konstruktor, Getter/Setter und Datenkapselung in Java.',
    tasks: [
      {
        title: 'Prinzip der Datenkapselung & Sichtbarkeiten',
        operator: 'Erklären Sie',
        points: 8,
        prompt: 'Erklären Sie den Unterschied zwischen einer Klasse und einem Objekt sowie den konkreten Nutzen von Datenkapselung (`private`-Attribute + `public`-Getter/Setter) am Beispiel eines Bankkontos.',
        solution:
          '• Klasse = Bauplan/Schablone (definiert Attribute & Methoden, z. B. Klasse Konto).\n• Objekt = konkrete Ausprägung/Instanz im Speicher (z. B. konto1 mit IBAN und Kontostand 500 €).\n• Datenkapselung: Attribute werden `private` gesetzt, damit von außen niemand direkt ungültige Werte eintragen kann (z. B. negativen Zinssatz oder Abhebung über Dispo). Änderungen laufen kontrolliert über `public`-Methoden (Setter/abheben()) mit Plausibilitätsprüfung.',
        rubric: [
          { points: 4, text: 'Klasse (Bauplan) vs. Objekt (Instanz) sauber unterschieden' },
          { points: 4, text: 'Datenkapselung (private + Validierung in public-Methoden) am Bankkonto erklärt' }
        ]
      },
      {
        title: 'Java-Klasse „Girokonto“ mit Validierung implementieren',
        operator: 'Implementieren Sie',
        points: 12,
        prompt: 'Schreiben Sie eine vollständige Java-Klasse `Girokonto` mit den privaten Attributen `inhaber` (String), `kontostand` (double) und `dispoLimit` (double), einem Konstruktor, einer Methode `einzahlen(double betrag)` (nur bei betrag > 0) sowie `abheben(double betrag)` (gibt `boolean` zurück: nur erfolgreich, wenn betrag > 0 und der neue Kontostand >= −dispoLimit bleibt).',
        solution:
          'public class Girokonto {\n  private String inhaber;\n  private double kontostand;\n  private double dispoLimit;\n\n  public Girokonto(String inhaber, double startSaldo, double dispoLimit) {\n    this.inhaber = inhaber;\n    this.kontostand = startSaldo;\n    this.dispoLimit = dispoLimit;\n  }\n\n  public void einzahlen(double betrag) {\n    if (betrag > 0) {\n      this.kontostand += betrag;\n    }\n  }\n\n  public boolean abheben(double betrag) {\n    if (betrag > 0 && (this.kontostand - betrag) >= -this.dispoLimit) {\n      this.kontostand -= betrag;\n      return true;\n    }\n    return false;\n  }\n}',
        rubric: [
          { points: 3, text: 'Alle 3 Attribute korrekt als private mit passenden Datentypen deklariert' },
          { points: 3, text: 'Konstruktor sauber implementiert (this-Zuordnung)' },
          { points: 6, text: 'einzahlen() (betrag > 0) und abheben() (Dispo-Prüfung + boolean-Rückgabe) logisch fehlerfrei' }
        ]
      },
      {
        title: 'UML-Notation korrekt angeben',
        operator: 'Notieren Sie',
        points: 8,
        prompt: 'Geben Sie die korrekte UML-Schreibweise (Sichtbarkeitszeichen, Name, Typ/Rückgabetyp) für die 3 Attribute und die 2 Methoden der Klasse `Girokonto` an.',
        solution:
          'Klassenname: Girokonto\nAttribute:\n- inhaber : String\n- kontostand : double\n- dispoLimit : double\nMethoden:\n+ Girokonto(inhaber : String, startSaldo : double, dispoLimit : double)\n+ einzahlen(betrag : double) : void\n+ abheben(betrag : double) : boolean',
        rubric: [
          { points: 4, text: 'Attribute mit Minuszeichen (-) und UML-Typnotation (: Typ) korrekt' },
          { points: 4, text: 'Methoden mit Pluszeichen (+), Parameterlisten und Rückgabetypen (: void / : boolean) korrekt' }
        ]
      }
    ]
  },
  {
    id: 'it-ex2',
    level: 'schwer',
    durationMinutes: 45,
    title: 'Klausur 2: Vererbung, Überschreiben & Polymorphie in Java',
    focus: 'Ober-/Unterklasse (`extends`, `super`), Methoden überschreiben (`@Override`) und Polymorphie anwenden.',
    tasks: [
      {
        title: 'Vererbung & `protected` vs. `private`',
        operator: 'Erklären Sie',
        points: 10,
        prompt: 'Erklären Sie das Konzept der Vererbung in der OOP, den Nutzen von `super(...)` im Konstruktor einer Unterklasse sowie den Unterschied zwischen `private` und `protected` bei Attributen der Oberklasse.',
        solution:
          '• Vererbung (`extends`): Eine Unterklasse übernimmt Attribute und Methoden einer Oberklasse und erweitert oder spezialisiert sie (Code-Wiederverwendung, „ist-ein“-Beziehung).\n• `super(...)`: Ruft den Konstruktor der Oberklasse auf, um geerbte Attribute korrekt zu initialisieren (muss als erste Anweisung im Unterklassen-Konstruktor stehen!).\n• `private` vs. `protected`: `private`-Attribute sind nur in der eigenen Klasse direkt sichtbar (Unterklassen brauchen Getter/Setter); `protected`-Attribute sind auch direkt in allen Unterklassen zugreifbar.',
        rubric: [
          { points: 4, text: 'Vererbung („ist-ein“, Wiederverwendung, Erweiterung) klar erklärt' },
          { points: 3, text: 'Rolle von super(...) im Konstruktor korrekt beschrieben' },
          { points: 3, text: 'Unterschied private vs. protected exakt erklärt' }
        ]
      },
      {
        title: 'Unterklasse `EAuto extends Fahrzeug` programmieren',
        operator: 'Implementieren Sie',
        points: 12,
        data: 'Oberklasse Fahrzeug hat:\n# String modell; # double tagespreis;\n+ Fahrzeug(String modell, double tagespreis)\n+ double berechneMiete(int tage) { return tagespreis * tage; }',
        prompt: 'Implementieren Sie die Unterklasse `EAuto`, die zusätzlich das Attribut `akkuKwh` (int) besitzt und `berechneMiete(int tage)` so überschreibt, dass ab 5 Tagen Miete 10 % Umwelt-Rabatt gewährt werden.',
        solution:
          'public class EAuto extends Fahrzeug {\n  private int akkuKwh;\n\n  public EAuto(String modell, double tagespreis, int akkuKwh) {\n    super(modell, tagespreis);\n    this.akkuKwh = akkuKwh;\n  }\n\n  @Override\n  public double berechneMiete(int tage) {\n    double basis = super.berechneMiete(tage);\n    if (tage >= 5) {\n      return basis * 0.90;\n    }\n    return basis;\n  }\n}',
        rubric: [
          { points: 3, text: 'Vererbung mit extends Fahrzeug + neues Attribut akkuKwh korrekt' },
          { points: 3, text: 'Konstruktor mit super(modell, tagespreis) als erster Zeile korrekt' },
          { points: 6, text: 'berechneMiete überschrieben (@Override) und 10-%-Rabatt ab 5 Tagen sauber umgesetzt' }
        ]
      },
      {
        title: 'Polymorphie in einer Schleife erklären',
        operator: 'Erläutern Sie',
        points: 8,
        prompt: 'In einem Array `Fahrzeug[] flotte` liegen sowohl normale `Fahrzeug`- als auch `EAuto`-Objekte. Erklären Sie, was beim Aufruf `f.berechneMiete(7)` in einer Schleife passiert und warum man dies als Polymorphie bezeichnet.',
        solution:
          'Obwohl die Variable `f` den statischen Typ `Fahrzeug` hat, entscheidet Java erst zur Laufzeit anhand des tatsächlichen dynamischen Objekttyps (dynamische Bindung), welche Version von `berechneMiete(7)` ausgeführt wird: Bei `Fahrzeug` wird der Normalpreis berechnet, bei `EAuto` automatisch die überschriebene Methode mit 10 % Rabatt. Diese Vielgestaltigkeit (derselbe Methodenaufruf führt je nach Objekttyp zu unterschiedlichem Verhalten) heißt Polymorphie.',
        rubric: [
          { points: 4, text: 'Laufzeit-Entscheidung (dynamische Bindung: EAuto ruft Rabatt-Methode auf) korrekt erklärt' },
          { points: 4, text: 'Begriff Polymorphie und Vorteil (einheitliche Verarbeitung verschiedener Unterklassen) erklärt' }
        ]
      }
    ]
  },
  {
    id: 'it-ex3',
    level: 'schwer',
    durationMinutes: 45,
    title: 'Klausur 3: ER-Modellierung & Überführung ins Relationenmodell',
    focus: 'Entitäten, Kardinalitäten (1:1, 1:n, n:m) bestimmen und fehlerfrei in Tabellen mit Primär-/Fremdschlüsseln überführen.',
    tasks: [
      {
        title: 'Kardinalitäten aus Fachbeschreibung ableiten',
        operator: 'Bestimmen Sie',
        points: 10,
        data: 'Szenario Online-Kurse:\n• Ein Dozent unterrichtet beliebig viele Kurse; jeder Kurs wird genau von einem Dozenten geleitet.\n• Ein Teilnehmer kann sich für mehrere Kurse anmelden; in jedem Kurs sind viele Teilnehmer eingeschrieben (mit Anmeldedatum).',
        prompt: 'Bestimmen Sie die beiden Beziehungen mit ihren exakten Kardinalitäten (Chen-Notation 1:n / n:m) und begründen Sie, wo das Attribut `Anmeldedatum` hingehört.',
        solution:
          '1. Dozent —(1 : n)— Kurs (1 Dozent leitet n Kurse; 1 Kurs hat genau 1 Dozenten).\n2. Teilnehmer —(n : m)— Kurs (viele Teilnehmer belegen viele Kurse).\n3. `Anmeldedatum` ist ein Beziehungsattribut an der n:m-Beziehung `belegt`, da es weder allein zum Teilnehmer noch allein zum Kurs gehört, sondern genau zu der konkreten Kombination (welcher Teilnehmer sich wann für welchen Kurs angemeldet hat).',
        rubric: [
          { points: 4, text: 'Beziehung Dozent–Kurs korrekt als 1:n bestimmt' },
          { points: 3, text: 'Beziehung Teilnehmer–Kurs korrekt als n:m bestimmt' },
          { points: 3, text: 'Anmeldedatum begründet der n:m-Beziehung zugeordnet' }
        ]
      },
      {
        title: 'Überführung ins Relationenmodell (Tabellenschema)',
        operator: 'Überführen Sie',
        points: 12,
        prompt: 'Überführen Sie das gesamte Szenario (Dozent, Kurs, Teilnehmer + Beziehungen) sauber ins Relationenmodell. Kennzeichnen Sie alle Primärschlüssel (PK) und Fremdschlüssel (FK)!',
        solution:
          '• Dozent (PK DozentID, Nachname, Fachgebiet)\n• Kurs (PK KursID, Titel, Preis, FK DozentID → Dozent.DozentID)\n• Teilnehmer (PK TeilnehmerID, Name, Email)\n• Anmeldung (PK/FK TeilnehmerID → Teilnehmer.TeilnehmerID, PK/FK KursID → Kurs.KursID, Anmeldedatum)\n\nMerke: Bei 1:n wandert der PK der 1-Seite als FK auf die n-Seite (DozentID in Kurs). Eine n:m-Beziehung wird IMMER zu einer eigenen Zwischentabelle (Anmeldung) mit zusammengesetztem Primärschlüssel!',
        rubric: [
          { points: 4, text: 'Tabellen Dozent, Kurs, Teilnehmer mit eindeutigen Primärschlüsseln angelegt' },
          { points: 3, text: '1:n-Beziehung korrekt aufgelöst: FK DozentID in Tabelle Kurs (nicht umgekehrt!)' },
          { points: 5, text: 'n:m-Beziehung korrekt als Zwischentabelle Anmeldung mit zusammengesetztem PK (TeilnehmerID, KursID) + Anmeldedatum aufgelöst' }
        ]
      },
      {
        title: 'Referenzielle Integrität',
        operator: 'Erklären Sie',
        points: 8,
        prompt: 'Erklären Sie, was „referenzielle Integrität“ bedeutet, und nennen Sie zwei konkrete Fehler, die durch einen Fremdschlüssel-Constraint verhindert werden.',
        solution:
          'Referenzielle Integrität stellt sicher, dass jeder Fremdschlüsselwert in einer Tabelle tatsächlich auf einen existierenden Primärschlüssel in der verknüpften Tabelle verweist (oder NULL ist, falls erlaubt).\nVerhinderte Fehler:\n1. Kein Kurs kann einer nicht existierenden DozentID (z. B. DozentID = 999) zugeordnet werden.\n2. Ein Dozent kann nicht einfach gelöscht werden, solange ihm noch Kurse zugeordnet sind (verhindert „verwaiste“ Datensätze).',
        rubric: [
          { points: 4, text: 'Begriff referenzielle Integrität präzise definiert' },
          { points: 4, text: 'Zwei konkrete verhinderte Inkonsistenzen (ungültige FK-Einfügung & unkontrolliertes Löschen) genannt' }
        ]
      }
    ]
  },
  {
    id: 'it-ex4',
    level: 'schwer',
    durationMinutes: 45,
    title: 'Klausur 4: Normalisierung (1., 2. & 3. NF) & Anomalien',
    focus: 'Redundanzen & Anomalien erkennen und eine unnormalisierte Tabelle schrittweise bis in die 3. Normalform überführen.',
    tasks: [
      {
        title: 'Redundanzen & die 3 Datenbank-Anomalien',
        operator: 'Erklären Sie',
        points: 10,
        data: 'Ausgangstabelle Bestellung_Alt:\n(BestellNr, ArtNr, Menge, KundenNr, KundenName, PLZ, Ort, ArtikelName, Einzelpreis)',
        prompt: 'Nennen und erklären Sie die drei klassischen Datenbank-Anomalien (Einfüge-, Änderungs- und Löschanomalie) jeweils an einem konkreten Beispiel aus `Bestellung_Alt`.',
        solution:
          '1. Einfügeanomalie: Man kann keinen neuen Artikel (oder neuen Kunden) speichern, ohne dass bereits eine Bestellung existiert (da BestellNr Teil des Schlüssels ist).\n2. Änderungsanomalie (Update): Ändert ein Kunde seinen Namen/Ort, muss dieser in ALLEN seinen Bestellzeilen geändert werden – wird eine Zeile vergessen, entstehen widersprüchliche Daten (Inkonsistenz).\n3. Löschanomalie: Wird die letzte Bestellung eines Kunden/Artikels gelöscht, gehen gleichzeitig alle Stammdaten dieses Kunden/Artikels unwiderruflich verloren.',
        rubric: [
          { points: 3, text: 'Einfügeanomalie am Beispiel korrekt erklärt' },
          { points: 4, text: 'Änderungsanomalie (Redundanz → Inkonsistenz) am Beispiel korrekt erklärt' },
          { points: 3, text: 'Löschanomalie (ungewollter Verlust von Stammdaten) am Beispiel korrekt erklärt' }
        ]
      },
      {
        title: 'Schrittweise Überführung in 1., 2. und 3. Normalform',
        operator: 'Normalisieren Sie',
        points: 16,
        prompt: 'Überführen Sie `Bestellung_Alt` (zusammengesetzter PK: `BestellNr, ArtNr`) nachvollziehbar in die 2. NF und anschließend in die 3. NF (inkl. Begründung der funktionalen bzw. transitiven Abhängigkeiten!).',
        solution:
          '• 1. NF: Bereits erfüllt, sofern alle Felder atomar sind (keine Mehrfachwerte in einer Zelle).\n\n• 2. NF (beseitige partielle Abhängigkeiten vom zusammengesetzten PK BestellNr + ArtNr):\n  - ArtikelName & Einzelpreis hängen nur von ArtNr ab → Tabelle Artikel.\n  - KundenNr, KundenName, PLZ, Ort hängen nur von BestellNr ab → Tabelle Bestellung.\n  - Menge hängt voll von (BestellNr, ArtNr) ab → Tabelle Bestellposition.\n  Zwischenstand 2. NF:\n  - Bestellposition (PK/FK BestellNr, PK/FK ArtNr, Menge)\n  - Artikel (PK ArtNr, ArtikelName, Einzelpreis)\n  - Bestellung (PK BestellNr, KundenNr, KundenName, PLZ, Ort)\n\n• 3. NF (beseitige transitive Abhängigkeiten zwischen Nicht-Schlüsselattributen):\n  - In Bestellung: BestellNr → KundenNr → KundenName, PLZ → Ort!\n  Endstand 3. NF:\n  - Bestellposition (PK/FK BestellNr, PK/FK ArtNr, Menge)\n  - Artikel (PK ArtNr, ArtikelName, Einzelpreis)\n  - Bestellung (PK BestellNr, FK KundenNr)\n  - Kunde (PK KundenNr, KundenName, FK PLZ)\n  - Ort (PK PLZ, Ortsname)',
        rubric: [
          { points: 2, text: '1. NF-Bedingung (Atomarität) korrekt eingeordnet' },
          { points: 7, text: '2. NF sauber begründet (partielle Abhängigkeiten) und in Bestellposition, Artikel, Bestellung zerlegt' },
          { points: 7, text: '3. NF sauber begründet (transitive Abhängigkeiten KundenNr → Name & PLZ → Ort) und in 5 Tabellen überführt' }
        ]
      },
      {
        title: 'Abwägung: Wann verzichtet man bewusst auf Normalisierung?',
        operator: 'Beurteilen Sie',
        points: 6,
        prompt: 'Warum speichern reale Webshops den `Einzelpreis` oft TROTZ 3. NF zusätzlich direkt in der Tabelle `Bestellposition`?',
        solution:
          'Fachliche Historisierung! Wenn der Artikelpreis im Katalog später erhöht wird, darf sich der Preis auf bereits geschriebenen alten Rechnungen NICHT rückwirkend verändern. Der Kaufpreis zum Bestellzeitpunkt hängt also fachlich tatsächlich von (BestellNr, ArtNr) ab und ist keine echte Redundanz!',
        rubric: [
          { points: 6, text: 'Historisierung / Schutz alter Rechnungen vor späteren Preisänderungen schlüssig begründet' }
        ]
      }
    ]
  },
  {
    id: 'it-ex5',
    level: 'meister',
    durationMinutes: 60,
    title: 'Klausur 5 (Komplett-Check): Komplexe SQL-Abfragen (JOIN, GROUP BY, HAVING)',
    focus: 'Realistische SQL-Klausur mit Filterung, INNER/LEFT JOIN, Aggregatfunktionen, GROUP BY, HAVING und Sortierung.',
    material:
      'Datenbankschema eines IT-Handels:\n• Kunde (KundenID, Name, Stadt)\n• Bestellung (BestellID, Datum, KundenID)\n• Bestellposition (BestellID, ProduktID, Menge, Verkaufspreis)\n• Produkt (ProduktID, Bezeichnung, Kategorie, Lagerbestand)',
    tasks: [
      {
        title: 'Filterung & Sortierung (`SELECT`, `WHERE`, `ORDER BY`)',
        operator: 'Formulieren Sie (SQL)',
        points: 8,
        prompt: 'Geben Sie `Bezeichnung` und `Lagerbestand` aller Produkte aus der Kategorie „Laptop“ aus, deren Lagerbestand kleiner als 10 ist – aufsteigend sortiert nach Lagerbestand.',
        solution:
          'SELECT Bezeichnung, Lagerbestand\nFROM Produkt\nWHERE Kategorie = \'Laptop\' AND Lagerbestand < 10\nORDER BY Lagerbestand ASC;',
        rubric: [
          { points: 4, text: 'SELECT und FROM Produkt korrekt' },
          { points: 4, text: 'WHERE-Bedingung (Kategorie = \'Laptop\' AND Lagerbestand < 10) + ORDER BY korrekt' }
        ]
      },
      {
        title: 'Tabellen verknüpfen (`INNER JOIN`)',
        operator: 'Formulieren Sie (SQL)',
        points: 11,
        prompt: 'Geben Sie für alle Bestellungen aus dem Jahr 2026 den Kundennamen (`Kunde.Name`), die `BestellID` und das `Datum` aus (über `INNER JOIN` verknüpft, neueste Bestellungen zuerst).',
        solution:
          'SELECT k.Name, b.BestellID, b.Datum\nFROM Kunde k\nINNER JOIN Bestellung b ON k.KundenID = b.KundenID\nWHERE b.Datum >= \'2026-01-01\' AND b.Datum <= \'2026-12-31\'\nORDER BY b.Datum DESC;\n(Alternativ: WHERE YEAR(b.Datum) = 2026 oder LIKE \'2026-%\')',
        rubric: [
          { points: 5, text: 'INNER JOIN zwischen Kunde und Bestellung über KundenID korrekt' },
          { points: 4, text: 'Jahresfilter 2026 korrekt formuliert' },
          { points: 2, text: 'Absteigende Sortierung ORDER BY Datum DESC korrekt' }
        ]
      },
      {
        title: 'Umsatzauswertung mit `GROUP BY` & `HAVING`',
        operator: 'Formulieren Sie (SQL)',
        points: 16,
        prompt: 'a) Berechnen Sie für jede `Produkt.Kategorie` den gesamten Umsatz (`SUM(Menge * Verkaufspreis)` als `Gesamtumsatz`) – zeigen Sie aber NUR Kategorien mit einem Gesamtumsatz über 5.000 € an, absteigend nach Umsatz sortiert.\nb) Erklären Sie knapp den Unterschied zwischen `WHERE` und `HAVING` in SQL.',
        solution:
          'a)\nSELECT p.Kategorie, SUM(bp.Menge * bp.Verkaufspreis) AS Gesamtumsatz\nFROM Produkt p\nINNER JOIN Bestellposition bp ON p.ProduktID = bp.ProduktID\nGROUP BY p.Kategorie\nHAVING SUM(bp.Menge * bp.Verkaufspreis) > 5000\nORDER BY Gesamtumsatz DESC;\n\nb) Unterschied WHERE vs. HAVING:\n• WHERE filtert einzelne Rohzeilen VOR der Gruppierung (darf KEINE Aggregatfunktionen wie SUM/COUNT enthalten).\n• HAVING filtert die fertigen Gruppen NACH `GROUP BY` (erlaubt Aggregatfunktionen wie `SUM(...) > 5000`).',
        rubric: [
          { points: 4, text: 'INNER JOIN Produkt ↔ Bestellposition korrekt' },
          { points: 4, text: 'SUM(Menge * Verkaufspreis) und GROUP BY p.Kategorie korrekt' },
          { points: 4, text: 'HAVING-Bedingung (> 5000) und ORDER BY DESC korrekt' },
          { points: 4, text: 'Unterschied WHERE (vor Gruppierung) vs. HAVING (nach Gruppierung / mit Aggregatfunktionen) präzise erklärt' }
        ]
      }
    ]
  }
];

/* ==========================================================================
   4. BIOLOGIE (J1) – 5 VOLLSTÄNDIGE J1-KLAUSUREN
   ========================================================================== */
window.WGIData.examsBySubject.bio = [
  {
    id: 'bio-ex1',
    level: 'schulniveau',
    durationMinutes: 45,
    title: 'Klausur 1: DNA-Replikation & Proteinbiosynthese',
    focus: 'Semikonservative Replikation, Transkription, Prozessierung (Eukaryoten) & Translation am Ribosom.',
    tasks: [
      {
        title: 'Semikonservative Replikation (Leit- vs. Folgestrang)',
        operator: 'Erklären Sie',
        points: 10,
        prompt: 'Erklären Sie, warum die DNA-Replikation als „semikonservativ“ bezeichnet wird und warum ein Strang kontinuierlich (Leitstrang), der andere jedoch diskontinuierlich in Okazaki-Fragmenten (Folgestrang) synthetisiert werden muss.',
        solution:
          '• Semikonservativ: Jedes neue DNA-Doppelmolekül besteht aus einem alten (elterlichen) Matrizenstrang und einem neu synthetisierten komplementären Tochterstrang.\n• Grund für Leit-/Folgestrang: Die beiden Stränge der DNA verlaufen antiparallel (5\'→3\' und 3\'→5\'), die DNA-Polymerase kann neue Nukleotide jedoch ausschließlich an das freie 3\'-OH-Ende anknüpfen (Syntheserichtung immer 5\'→3\'). Daher läuft sie am 3\'→5\'-Matrizenstrang kontinuierlich mit der Replikationsgabel mit (Leitstrang), muss am gegenüberliegenden Strang aber stückweise rückwärts in Okazaki-Fragmenten arbeiten (Folgestrang; anschließend durch Ligase verknüpft).',
        rubric: [
          { points: 3, text: 'Semikonservativ (1 alter + 1 neuer Strang) korrekt erklärt' },
          { points: 4, text: 'Antiparallelität + 5\'→3\'-Syntheserichtung der DNA-Polymerase als Ursache genannt' },
          { points: 3, text: 'Leitstrang (kontinuierlich) vs. Folgestrang (Okazaki-Fragmente + Ligase) sauber erläutert' }
        ]
      },
      {
        title: 'Transkription & Translation an einer Beispielsequenz',
        operator: 'Ermitteln & Erläutern Sie',
        points: 10,
        data: 'Codogener DNA-Strang (Matrizenstrang):  3\' – T A C  G G A  C T T  A T T – 5\'',
        prompt: 'a) Bilden Sie die zugehörige mRNA-Sequenz (mit 5\'- und 3\'-Enden!).\nb) Beschreiben Sie kurz die drei Schritte der Translation (Initiation, Elongation, Termination) am Ribosom und erklären Sie die Rolle der tRNA.',
        solution:
          'a) mRNA (komplementär, U statt T!):  5\' – A U G  C C U  G A A  U A A – 3\'.\n(Hinweis: AUG = Startcodon/Met, UAA = Stoppcodon!).\n\nb) Translation:\n• Initiation: Kleine Ribosomen-Untereinheit bindet an mRNA, Start-tRNA (Anticodon UAC, trägt Methionin) lagert sich ans Startcodon AUG an, große Untereinheit dockt an.\n• Elongation: Passende tRNAs binden über komplementäres Anticodon an der A-Stelle, Peptidbindung entsteht an der P-Stelle, Ribosom rückt ein Triplett weiter, leere tRNA verlässt die E-Stelle.\n• Termination: Bei einem Stoppcodon (hier UAA) bindet ein Release-Faktor statt einer tRNA → Polypeptidkette löst sich, Ribosom zerfällt.',
        rubric: [
          { points: 4, text: 'mRNA-Sequenz 5\'-AUG CCU GAA UAA-3\' inkl. Polarität und U statt T fehlerfrei' },
          { points: 6, text: 'Initiation, Elongation (A-/P-/E-Stelle, Peptidbindung), Termination (Stoppcodon) und tRNA-Rolle sauber beschrieben' }
        ]
      },
      {
        title: 'Prozessierung bei Eukaryoten',
        operator: 'Beschreiben Sie',
        points: 8,
        prompt: 'Nennen und erklären Sie die drei Schritte der mRNA-Prozessierung im Zellkern von Eukaryoten und erläutern Sie kurz das „alternative Spleißen“.',
        solution:
          '1. 5\'-Capping (Schutzkappe) & 2. 3\'-Poly-A-Schwanz: schützen die mRNA vor enzymatischem Abbau im Cytoplasma und erleichtern Export & Ribosomenbindung.\n3. Spleißen: Nicht-codierende Introns werden herausgeschnitten, codierende Exons zusammengefügt.\nAlternatives Spleißen: Exons desselben Gens können unterschiedlich kombiniert werden → aus einem einzigen Gen können mehrere verschiedene Proteine entstehen!',
        rubric: [
          { points: 5, text: 'Capping, Poly-A-Schwanz (Schutz/Export) und Spleißen (Introns raus, Exons zusammen) korrekt' },
          { points: 3, text: 'Alternatives Spleißen (verschiedene Proteine aus 1 Gen) richtig erklärt' }
        ]
      }
    ]
  },
  {
    id: 'bio-ex2',
    level: 'schwer',
    durationMinutes: 45,
    title: 'Klausur 2: Genregulation (Operon-Modell) & Punktmutationen',
    focus: 'lac-Operon (Substratinduktion) vs. trp-Operon (Endproduktrepression) und Folgen verschiedener Genmutationen.',
    tasks: [
      {
        title: 'lac-Operon: Substratinduktion bei E. coli',
        operator: 'Erklären Sie',
        points: 12,
        prompt: 'Erklären Sie die Genregulation am lac-Operon in zwei Zuständen: (1) keine Lactose im Medium und (2) Lactose im Medium vorhanden (alle Bestandteile: Regulatorgen, Promotor, Operator, Strukturgene, Repressor benennen!).',
        solution:
          '(1) Ohne Lactose: Regulatorgen bildet einen AKTIVEN Repressor → bindet an den Operator → blockiert die RNA-Polymerase am Promotor → Strukturgene für Lactose-abbauende Enzyme werden NICHT abgelesen (spart Energie!).\n(2) Mit Lactose: Lactose (Allolactose) wirkt als Induktor, bindet an den Repressor → räumliche Strukturänderung (allosterischer Effekt) → Repressor wird INAKTIV und löst sich vom Operator → RNA-Polymerase transkribiert die Strukturgene → Lactose-abbauende Enzyme werden produziert.',
        rubric: [
          { points: 6, text: 'Zustand ohne Lactose (aktiver Repressor blockiert Operator → keine Transkription → Energieersparnis) korrekt' },
          { points: 6, text: 'Zustand mit Lactose (Induktor verändert Repressor räumlich → inaktiv → Transkription läuft) korrekt' }
        ]
      },
      {
        title: 'Vergleich mit der Endproduktrepression (trp-Operon)',
        operator: 'Vergleichen Sie',
        points: 8,
        prompt: 'Worin liegt der entscheidende funktionale Unterschied zwischen Substratinduktion (lac-Operon) und Endproduktrepression (trp-Operon)?',
        solution:
          '• Substratinduktion (Abbau-Stoffwechsel / katabol): Repressor wird AKTIV gebildet → Gene standardmäßig AUS; erst das Substrat (Lactose) schaltet sie EIN.\n• Endproduktrepression (Aufbau-Stoffwechsel / anabol): Repressor wird INAKTIV gebildet → Gene standardmäßig AN (Tryptophan wird produziert); erst bei Überschuss bindet das Endprodukt Tryptophan als Corepressor → Repressor wird AKTIV → blockiert Operator → Produktion stoppt.',
        rubric: [
          { points: 4, text: 'Aktiver vs. inaktiver Repressor im Grundzustand sauber gegenübergestellt' },
          { points: 4, text: 'Biologischer Sinn (Abbau- vs. Aufbau-Stoffwechsel; Induktor vs. Corepressor) klar erklärt' }
        ]
      },
      {
        title: 'Auswirkungen von Punkt- vs. Rastermutationen',
        operator: 'Beurteilen Sie',
        points: 10,
        prompt: 'Vergleichen Sie die möglichen Folgen (1) einer stummen Mutation, (2) einer Missense-Mutation, (3) einer Nonsense-Mutation und (4) einer Rastermutation (Deletion einer Base am Genanfang) für das entstehende Protein.',
        solution:
          '1. Stumme Mutation: Basenaustausch führt wegen des degenerierten genetischen Codes zur SELBEN Aminosäure → Protein unverändert.\n2. Missense-Mutation: Einbau einer anderen Aminosäure → Protein kann unverändert, abgeschwächt oder funktionsunfähig sein (je nach Position/Eigenschaft der Aminosäure).\n3. Nonsense-Mutation: Es entsteht ein vorzeitiges Stoppcodon → stark verkürztes, meist völlig funktionsunfähiges Protein.\n4. Rastermutation (Deletion 1 Base): Verschiebt das gesamte Leseraster ab der Mutationsstelle (Frameshift) → fast alle folgenden Aminosäuren werden falsch + oft verfrühtes Stoppcodon → schwerwiegendste Folge!',
        rubric: [
          { points: 4, text: 'Stumme Mutation (degenerierter Code) und Missense-Mutation korrekt abgegrenzt' },
          { points: 3, text: 'Nonsense-Mutation (vorzeitiges Stoppcodon → verkürztes Protein) erklärt' },
          { points: 3, text: 'Rastermutation (Frameshift ab Mutationsstelle → schwerste Auswirkung) präzise begründet' }
        ]
      }
    ]
  },
  {
    id: 'bio-ex3',
    level: 'schwer',
    durationMinutes: 45,
    title: 'Klausur 3: Gentechnik – PCR, Gelelektrophorese & Genetischer Fingerabdruck',
    focus: 'Ablauf & Temperaturen der PCR, Trennungsprinzip der Gelelektrophorese und Auswertung von STR-Bandenmustern.',
    tasks: [
      {
        title: 'Polymerase-Kettenreaktion (PCR) im Detail',
        operator: 'Beschreiben & Begründen Sie',
        points: 12,
        prompt: 'a) Beschreiben Sie die drei Schritte eines PCR-Zyklus inklusive der jeweiligen ungefähren Temperaturen.\nb) Begründen Sie, warum für die PCR die hitzestabile Taq-Polymerase (statt menschlicher DNA-Polymerase) verwendet wird und welche Funktion die Primer haben.',
        solution:
          'a) Drei Schritte pro Zyklus:\n1. Denaturierung (~94–95 °C): Wasserstoffbrücken brechen auf, DNA-Doppelstrang trennt sich in Einzelstränge.\n2. Hybridisierung / Annealing (~50–65 °C): Kurze synthetische Primer lagern sich spezifisch an die komplementären Zielsequenzen der Einzelstränge an.\n3. Elongation / Polymerisation (~72 °C): Taq-Polymerase synthetisiert ausgehend vom 3\'-Ende der Primer neue komplementäre Stränge.\n\nb) Taq-Polymerase stammt aus dem hitzeliebenden Bakterium Thermus aquaticus → denaturiert bei 95 °C NICHT und muss nicht nach jedem Zyklus neu zugegeben werden.\nPrimer legen den exakten zu vervielfältigenden DNA-Abschnitt fest und liefern das freie 3\'-OH-Ende, das die DNA-Polymerase zum Start zwingend benötigt.',
        rubric: [
          { points: 6, text: 'Alle 3 Schritte (Denaturierung ~95 °C, Hybridisierung ~55–60 °C, Elongation ~72 °C) exakt beschrieben' },
          { points: 3, text: 'Hitzestabilität der Taq-Polymerase (übersteht 95 °C) begründet' },
          { points: 3, text: 'Beide Primer-Funktionen (Zielabschnitt eingrenzen + freies 3\'-Ende liefern) genannt' }
        ]
      },
      {
        title: 'Gelelektrophorese – Trennungsprinzip',
        operator: 'Erklären Sie',
        points: 10,
        prompt: 'Erklären Sie das physikalisch-chemische Prinzip der Agarose-Gelelektrophorese: In welche Richtung wandern DNA-Fragmente im elektrischen Feld (warum?) und warum trennen sie sich nach ihrer Länge?',
        solution:
          '• Wanderungsrichtung: DNA trägt durch die Phosphatgruppen im Rückgrat eine NEGATIVE Nettoladung → sie wandert im elektrischen Feld von der Kathode (−) zur Anode (+).\n• Längentrennung (Molekularsieb-Effekt): Das Gel bildet ein feinporiges Netzwerk. Kurze DNA-Fragmente schlüpfen leichter durch die Poren und wandern schneller/weiter Richtung Pluspol; lange Fragmente werden stärker gebremst und bleiben näher an den Auftragstaschen (Minuspol) zurück.',
        rubric: [
          { points: 5, text: 'Negative Ladung durch Phosphatgruppen → Wanderung zum Pluspol (Anode) erklärt' },
          { points: 5, text: 'Molekularsieb-Effekt (kurze Fragmente wandern weiter/schneller als lange) sauber erklärt' }
        ]
      },
      {
        title: 'Vaterschaftstest / Tätervergleich mittels STR-Analyse',
        operator: 'Beurteilen Sie',
        points: 8,
        prompt: 'a) Warum werden für einen genetischen Fingerabdruck nicht-codierende STR-Bereiche (Short Tandem Repeats) statt codierender Gene untersucht?\nb) Nennen Sie die entscheidende Regel zur Auswertung eines Vaterschaftstests im Gel-Bandenmuster.',
        solution:
          'a) Nicht-codierende STR-Regionen unterliegen kaum Selektionsdruck → sie weisen extrem hohe individuelle Variabilität in der Wiederholungszahl auf (jeder Mensch außer eineiigen Zwillingen hat ein einzigartiges Muster), ohne medizinische Krankheitsdaten preiszugeben.\n\nb) Auswertungsregel Vaterschaftstest: Jede Bande des Kindes muss entweder bei der Mutter ODER beim leiblichen Vater vorkommen (da jedes Chromosomenpaar je ein Allel von Mutter und Vater enthält). Alle kindlichen Banden, die NICHT von der Mutter stammen, MÜSSEN zwingend beim leiblichen Vater vorhanden sein!',
        rubric: [
          { points: 4, text: 'Hohe Variabilität nicht-codierender STRs (+ Datenschutz) erklärt' },
          { points: 4, text: 'Vererbungsregel (jede Nicht-Mutter-Bande des Kindes muss beim Vater auftreten) präzise formuliert' }
        ]
      }
    ]
  },
  {
    id: 'bio-ex4',
    level: 'schwer',
    durationMinutes: 60,
    title: 'Klausur 4: Neurobiologie – Ruhepotenzial, Aktionspotenzial & Weiterleitung',
    focus: 'Entstehung des Ruhepotenzials (inkl. Na+/K+-Pumpe), Phasen des Aktionspotenzials und kontinuierliche vs. saltatorische Erregungsleitung.',
    tasks: [
      {
        title: 'Entstehung & Aufrechterhaltung des Ruhepotenzials (−70 mV)',
        operator: 'Erklären Sie',
        points: 12,
        prompt: 'Erklären Sie ausführlich, wie das Ruhepotenzial (ca. −70 mV) an einer Nervenzelle entsteht (Ionenverteilung, selektive Permeabilität, chemischer & elektrischer Gradient) und welche Aufgabe die Natrium-Kalium-Pumpe dauerhaft erfüllt.',
        solution:
          '• Ungleiche Ionenverteilung: Innen hohe K+- und organische Anionen-Konzentration (A−); außen hohe Na+- und Cl−-Konzentration.\n• Selektive Permeabilität: Im Ruhezustand sind vor allem Kalium-Leckkanäle geöffnet. Entlang des Konzentrationsgefälles diffundieren K+-Ionen nach außen → Zellinneres wird negativ geladen (da große A−-Anionen nicht folgen können!).\n• Gleichgewicht: Die wachsende negative Ladung innen zieht K+ elektrisch zurück, bis sich chemischer und elektrischer Gradient bei ca. −70 mV die Waage halten.\n• Natrium-Kalium-Pumpe: Da ständig geringe Mengen Na+ durch Leckströme eindringen (und K+ ausströmt), pumpt die Na+/K+-ATPase unter ATP-Verbrauch aktiv 3 Na+ nach außen und 2 K+ nach innen → hält das Ruhepotenzial dauerhaft aufrecht!',
        rubric: [
          { points: 4, text: 'Ionenverteilung (innen K+/A−, außen Na+/Cl−) und selektive K+-Permeabilität genannt' },
          { points: 4, text: 'Zusammenspiel von Konzentrations- und elektrischem Gradienten zum Potenzial −70 mV erklärt' },
          { points: 4, text: 'Na+/K+-Pumpe (3 Na+ raus, 2 K+ rein unter ATP-Verbrauch gegen Leckströme) präzise erklärt' }
        ]
      },
      {
        title: 'Phasen des Aktionspotenzials & Alles-oder-Nichts-Gesetz',
        operator: 'Beschreiben Sie',
        points: 12,
        prompt: 'a) Beschreiben Sie die vier Phasen eines Aktionspotenzials (Depolarisation, Repolarisation, Hyperpolarisation, Refraktärzeit) auf Ebene der spannungsgesteuerten Ionenkanäle.\nb) Erklären Sie das Alles-oder-Nichts-Gesetz sowie die Bedeutung der Refraktärzeit für die Leitungsrichtung.',
        solution:
          'a) Phasen:\n1. Depolarisation: Bei Überschreiten des Schwellenwerts (ca. −50 mV) öffnen spannungsgesteuerte Na+-Kanäle lawinenartig → massiver Na+-Einstrom → Ladungsumkehr bis ca. +30 mV.\n2. Repolarisation: Na+-Kanäle inaktivieren, spannungsgesteuerte K+-Kanäle öffnen verzögert → K+-Ausstrom → Membranpotenzial fällt zurück Richtung −70 mV.\n3. Hyperpolarisation: K+-Kanäle schließen nur träge → kurzzeitiges Unterschwingen auf ca. −80 mV.\n4. Refraktärzeit: Solange Na+-Kanäle inaktiviert sind, ist kein neues AP auslösbar (absolute Refraktärzeit).\n\nb) Alles-oder-Nichts-Gesetz: Entweder überschreitet ein Reiz den Schwellenwert → dann entsteht ein vollständiges AP immer gleicher Amplitude (+30 mV), oder er bleibt unterschwellig → gar kein AP (Reizstärke wird über die AP-FREQUENZ codiert!).\nBedeutung Refraktärzeit: Verhindert ein Zurücklaufen der Erregung → sichert gerichtete (unidirektionale) Weiterleitung zum Endknöpfchen!',
        rubric: [
          { points: 6, text: 'Depolarisation (Na+ rein), Repolarisation (Na+ inaktiv, K+ raus), Hyperpolarisation (träge K+-Kanäle) & Refraktärzeit exakt beschrieben' },
          { points: 3, text: 'Alles-oder-Nichts-Gesetz + Frequenzcodierung erklärt' },
          { points: 3, text: 'Refraktärzeit als Grund für gerichtete Erregungsleitung erklärt' }
        ]
      },
      {
        title: 'Kontinuierliche vs. saltatorische Erregungsleitung',
        operator: 'Vergleichen Sie',
        points: 8,
        prompt: 'Vergleichen Sie kontinuierliche (marklose) und saltatorische (markhaltige / myelinisierte) Erregungsleitung hinsichtlich Mechanismus, Geschwindigkeit und Energieverbrauch (ATP).',
        solution:
          '• Kontinuierlich (marklose Axone): AP muss an jedem einzelnen Membranabschnitt neu ausgelöst werden → langsam (ca. 1–2 m/s), hoher ATP-Verbrauch für die Na+/K+-Pumpe.\n• Saltatorisch (myelinisierte Axone mit Schwannschen Zellen): Myelinscheide isoliert elektrisch → APs entstehen nur an den Ranvierschen Schnürringen („sprunghafte“ Weiterleitung) → extrem schnell (bis >100 m/s) UND deutlich geringerer ATP-Verbrauch (Pumpe nur an Schnürringen aktiv).',
        rubric: [
          { points: 4, text: 'Mechanismus (jeder Abschnitt vs. Sprung von Schnürring zu Schnürring durch Myelin-Isolation) korrekt' },
          { points: 4, text: 'Geschwindigkeit und ATP-Energieverbrauch sauber verglichen' }
        ]
      }
    ]
  },
  {
    id: 'bio-ex5',
    level: 'meister',
    durationMinutes: 60,
    title: 'Klausur 5 (Vollcheck Neuro): Chemische Synapsen, Verrechnung & Synapsengifte',
    focus: 'Vorgänge an cholinergen Synapsen, räumliche/zeitliche Summation (EPSP/IPSP) und Materialanalyse zu Nervengiften.',
    tasks: [
      {
        title: 'Erregungsübertragung an einer chemischen Synapse (Acetylcholin)',
        operator: 'Erläutern Sie',
        points: 12,
        prompt: 'Erläutern Sie lückenlos die Übertragung eines Aktionspotenzials an einer erregenden cholinergen Synapse – vom Eintreffen am Endknöpfchen bis zum Abbau des Transmitters.',
        solution:
          '1. Eintreffendes AP depolarisiert das präsynaptische Endknöpfchen → spannungsgesteuerte Ca2+-Kanäle öffnen → Ca2+-Einstrom.\n2. Ca2+ bewirkt Verschmelzung (Exocytose) der Acetylcholin-Vesikel mit der präsynaptischen Membran → ACh diffundiert durch den synaptischen Spalt.\n3. ACh bindet nach dem Schlüssel-Schloss-Prinzip an ligandengesteuerte Na+-Kanäle der postsynaptischen Membran → Na+-Einstrom → Depolarisation (EPSP).\n4. Überschreitet die Summe am Axonhügel den Schwellenwert, entsteht ein neues AP.\n5. Beendigung: Das Enzym Acetylcholinesterase (AChE) spaltet ACh in Acetat und Cholin → Na+-Kanäle schließen; Cholin wird präsynaptisch wieder aufgenommen und recycelt.',
        rubric: [
          { points: 4, text: 'Ca2+-Einstrom und Vesikel-Exocytose von Acetylcholin korrekt' },
          { points: 4, text: 'Bindung an ligandengesteuerte Na+-Kanäle → Na+-Einstrom → EPSP beschrieben' },
          { points: 4, text: 'Enzymatischer Abbau durch Acetylcholinesterase + Recycling korrekt' }
        ]
      },
      {
        title: 'EPSP, IPSP & Verrechnung am Axonhügel',
        operator: 'Erklären Sie',
        points: 10,
        prompt: 'Erklären Sie den Unterschied zwischen einem EPSP und einem IPSP (Ionenflüsse!) sowie zwischen räumlicher und zeitlicher Summation am Axonhügel.',
        solution:
          '• EPSP (erregendes postsynaptisches Potenzial): Öffnung von Na+-Kanälen → Na+-Einstrom → Depolarisation (nähert sich Schwellenwert).\n• IPSP (hemmendes postsynaptisches Potenzial): Öffnung von Cl−-Kanälen (Cl−-Einstrom) oder K+-Kanälen (K+-Ausstrom) → Hyperpolarisation (entfernt sich vom Schwellenwert).\n• Zeitliche Summation: Mehrere kurz hintereinander eintreffende Impulse derselben Synapse addieren sich.\n• Räumliche Summation: Gleichzeitig an verschiedenen Synapsen eintreffende EPSPs und IPSPs werden am Axonhügel verrechnet (nur wenn die Gesamtsumme den Schwellenwert erreicht, entsteht ein AP!).',
        rubric: [
          { points: 5, text: 'EPSP (Na+-Einstrom / Depolarisation) vs. IPSP (Cl−-Einstrom oder K+-Ausstrom / Hyperpolarisation) exakt erklärt' },
          { points: 5, text: 'Zeitliche vs. räumliche Summation inkl. Rolle des Axonhügels sauber abgegrenzt' }
        ]
      },
      {
        title: 'Materialanalyse: Zwei verschiedene Synapsengifte vergleichen',
        operator: 'Analysieren & Begründen Sie',
        points: 13,
        data: 'Wirkungsweisen zweier Gifte an der motorischen Endplatte (cholinerge Synapse):\n• Gift A (Curare): Bindet an die Acetylcholin-Rezeptoren der postsynaptischen Membran, ohne die Na+-Kanäle zu öffnen.\n• Gift B (E605 / Parathion): Hemmt irreversibel das Enzym Acetylcholinesterase im synaptischen Spalt.',
        prompt: 'Analysieren Sie für Gift A und Gift B jeweils genau die Folge an der postsynaptischen Membran sowie die resultierende Art der Lähmung (schlaffe vs. krampfartige/starre Lähmung) – und begründen Sie jeweils, warum beide Gifte tödlich sein können!',
        solution:
          '• Gift A (Curare – kompetitiver Antagonist):\n  Blockiert die ACh-Rezeptoren, ohne Na+-Kanäle zu öffnen → körpereigenes ACh kann nicht mehr binden → kein Na+-Einstrom, kein EPSP, kein Muskel-AP → SCHLAFFE Lähmung! Lebensgefahr durch Lähmung der Atemmuskulatur (Atemstillstand).\n\n• Gift B (E605 – Esterase-Hemmer):\n  Acetylcholinesterase wird blockiert → ACh im synaptischen Spalt wird NICHT abgebaut → Na+-Kanäle bleiben dauerhaft geöffnet → Dauerdepolarisation der Muskelzelle → KRAMPFARTIGE (starre) Lähmung! Lebensgefahr ebenfalls durch Verkrampfung/Ausfall der Atemmuskulatur (Erstickung).',
        rubric: [
          { points: 5, text: 'Gift A (Curare): Rezeptorblockade → kein Na+-Einstrom/EPSP → schlaffe Lähmung korrekt hergeleitet' },
          { points: 5, text: 'Gift B (E605): kein ACh-Abbau → Daueröffnung Na+-Kanäle / Dauerdepolarisation → krampfartige/starre Lähmung korrekt hergeleitet' },
          { points: 3, text: 'Todesursache (Atemlähmung / Erstickung durch Ausfall der Atemmuskulatur) für beide begründet' }
        ]
      }
    ]
  }
];
