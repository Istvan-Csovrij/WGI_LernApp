/* ==========================================================================
   International Business & Economics (WGI - Grade 12 / J1 - CEFR C1 / C1+)
   100% English by default (titles, questions, options, solutions, strategy).
   1-click toggle unlocks full German support whenever needed.
   ========================================================================== */
window.WGIData = window.WGIData || { subjects: [], tasksBySubject: {}, guidesBySubject: {} };

window.WGIData.guidesBySubject.wgi = {
  title: 'C1 / C1+ Wirtschaftstexte knacken: Kontext, Tonfall & Schachtelsätze',
  titleEn: 'Decoding C1 / C1+ Economics Texts: Context, Stance & Complex Syntax',
  intro: 'In WGI-Klausuren ab Klasse 12 bewegen sich Originaltexte (Economist, Financial Times, OECD) auf mindestens C1-Niveau. Typische Stolpersteine sind versteckte Autorenhaltung („ostensibly“, „far from“), Inversionen ohne „if“ („Were governments to…“) und dichte Nominalisierungen.',
  introEn: 'Grade 12 International Business exams draw on C1/C1+ prose (The Economist, Financial Times, OECD). Most points are lost not over single words, but over subtle author stance ("ostensibly", "far from"), if-less inversions ("Were governments to…"), and dense noun phrases.',
  strategySteps: [
    {
      title: '1. Signalwörter & Distanzmarker zuerst scannen',
      titleEn: '1. Scan Signal Words & Stance Markers First',
      detail: 'Markiere vor dem Lesen Wörter wie however, notwithstanding, ostensibly, albeit, far from, thereby. Sie zeigen sofort: Gegensatz, versteckte Kritik oder Ursache → Folge.',
      detailEn: 'Before analyzing details, spot words like however, notwithstanding, ostensibly, albeit, far from, thereby. They immediately reveal contrasts, hidden skepticism, and cause-effect chains.'
    },
    {
      title: '2. Schachtelsätze & Inversionen entknoten',
      titleEn: '2. Unpack Participles & Inversions',
      detail: 'Wandle Partizipien („Faced with…“) und Inversionen („Were central banks to…“, „Not only do…“) im Kopf sofort in klare Grundsätze um: „Because they faced…“ / „If central banks were to…“.',
      detailEn: 'Mentally rewrite openings like "Faced with…", "Were central banks to…", or "Not only do…" into plain logic: "Because they faced…" or "If central banks were to…".'
    },
    {
      title: '3. Nominalisierungen in Verben verwandeln',
      titleEn: '3. Turn Dense Nouns Back into Actions',
      detail: 'C1-Wirtschaftsenglisch stapelt Substantive („the protracted erosion of price competitiveness“). Übersetze das Kern-Substantiv als Verb: „dass die Wettbewerbsfähigkeit schwindet“.',
      detailEn: 'C1 business texts pack actions into nouns ("the protracted erosion of price competitiveness"). Ask: WHO is doing WHAT? → "price competitiveness is steadily shrinking."'
    },
    {
      title: '4. Autorenhaltung vs. fremde Meinung trennen',
      titleEn: '4. Separate Quoted Claims from Author Stance',
      detail: 'Prüfe immer: Spricht der Autor selbst – oder zitiert er nur Befürworter („Proponents contend…“, „widely touted as…“), um sie danach mit „yet / scarcely“ zu widerlegen?',
      detailEn: 'Always check: Is the author endorsing a claim, or merely quoting someone ("Proponents contend…", "widely touted as…") right before dismantling it with "yet / scarcely"?'
    }
  ],
  connectors: [
    {
      category: 'C1 Distanzierung & versteckte Kritik',
      categoryEn: 'C1 Distancing & Hidden Skepticism',
      words: 'ostensibly · widely touted as · far from · scarcely · proponents contend … yet',
      effect: 'Achtung C1-Falle! Der Autor stimmt dem ersten Teil NICHT zu – „ostensibly“ = angeblich/vordergründig, „far from“ = keineswegs.',
      effectEn: 'Major C1 trap! The author does NOT agree with the opening claim—"ostensibly" means "supposedly / on the surface", "scarcely" means "hardly at all".',
      example: 'Ostensibly designed to protect consumers, the regulation scarcely addresses the underlying market monopoly.'
    },
    {
      category: 'C1 Inversion & Bedingung ohne „if“',
      categoryEn: 'C1 Inversion & If-less Conditionals',
      words: 'Not only does … but also · Were … to … · Should … persist · Notwithstanding',
      effect: '„Were governments to cut…“ = „If governments cut…“! „Notwithstanding“ = „trotz / ungeachtet“.',
      effectEn: '"Were governments to cut…" simply means "If governments cut…"! "Notwithstanding" is formal C1 for "despite".',
      example: 'Were central banks to raise rates prematurely, they might inadvertently tip the economy into recession.'
    },
    {
      category: 'Gegensatz / Einschränkung',
      categoryEn: 'Contrast, Concession & Trade-Offs',
      words: 'whereas · however · nevertheless · albeit · at the expense of · despite',
      effect: 'Die zweite Satzhälfte dreht oder schränkt die erste ein. „albeit“ = wenn auch; „at the expense of“ = auf Kosten von.',
      effectEn: 'The second half reverses or qualifies the first. "albeit" = although/even if; "at the expense of" = harming something else in return.',
      example: 'Domestic wages rose steadily, albeit at the expense of international price competitiveness.'
    },
    {
      category: 'Ursache → Folge & Abwägung',
      categoryEn: 'Cause-Effect Chains & Balancing',
      words: 'thereby exacerbating · stems from · triggers · offset by · outweighed by · provided that',
      effect: '„thereby exacerbating“ = wodurch … verschärft wird; „offset by“ = ausgeglichen durch; „provided that“ = vorausgesetzt, dass.',
      effectEn: '"thereby exacerbating" = making a problem even worse; "offset by" = balanced out by; "provided that" = only under the condition that.',
      example: 'Supply bottlenecks persisted, thereby exacerbating inflationary pressures across downstream industries.'
    }
  ],
  operators: [
    {
      op: 'Outline / Summarize',
      meaning: 'Kernaussagen strukturiert & in eigenen Worten knapp wiedergeben (ohne eigene Meinung).',
      meaningEn: 'Present the main ideas concisely and objectively in your own words (no personal opinion, no copying sentences).'
    },
    {
      op: 'Explain',
      meaning: 'Zusammenhänge verdeutlichen: Ursache → Mechanismus → Wirkung.',
      meaningEn: 'Clarify cause-and-effect relationships clearly (use C1 connectors: stems from, triggers, thereby leading to).'
    },
    {
      op: 'Analyze / Examine',
      meaning: 'Text systematisch zerlegen: Argumentation, Autorenhaltung, wirtschaftliche/soziale Folgen.',
      meaningEn: 'Break down the text systematically: separate economic, social, and structural effects as well as the author’s stance.'
    },
    {
      op: 'Discuss / Evaluate',
      meaning: 'Pro UND Kontra differenziert abwägen + begründetes eigenes Fazit!',
      meaningEn: 'Weigh both benefits AND drawbacks with clear evidence ("While it is undeniable that…, this must be weighed against…") and end with a reasoned judgment.'
    }
  ]
};

window.WGIData.tasksBySubject.wgi = [
  {
    id: 'wgi-1',
    level: 'schulniveau',
    cefr: 'B2+/C1',
    bilingual: true,
    topic: 'BPE 7: Multinational Companies (MNCs)',
    type: 'mc',
    operator: 'Comprehension',
    title: 'Why Firms Expand Abroad: Recognizing Strategic Shifts in Context',
    titleDe: 'Warum expandieren Unternehmen ins Ausland? (Gegensatz im Satz erkennen)',
    context: {
      lang: 'en',
      passage:
        'Historically, European manufacturers moved production abroad primarily to cut labor costs. However, in recent years, many multinational companies have shifted their focus toward market-seeking investments in Asia, as saturated domestic markets leave little room for further growth.',
      signals: ['Historically', 'However', 'as'],
      phrases: [
        {
          term: 'primarily to cut labor costs',
          role: 'Ursprüngliches Motiv (Kosten)',
          roleEn: 'Former Motive (Cost-Seeking)',
          meaning: 'hauptsächlich, um Lohnkosten zu senken',
          meaningEn: 'mainly to reduce wage expenses',
          context: 'Zusammen mit „Historically“ zeigt das: Das war FRÜHER der Hauptgrund – gleich folgt ein Wandel.',
          contextEn: 'Paired with "Historically", this signals the PAST motive—expect a shift right after.'
        },
        {
          term: 'shifted their focus toward',
          role: 'Richtungswechsel',
          roleEn: 'Strategic Pivot',
          meaning: 'haben ihren Schwerpunkt verlagert hin zu',
          meaningEn: 'redirected their main priority toward',
          context: 'Die Strategie hat sich verlagert, nicht nur leicht ergänzt.',
          contextEn: 'Signals a clear strategic change in priorities.'
        },
        {
          term: 'market-seeking investments',
          role: 'WGI-Fachkonzept',
          roleEn: 'Key International Business Concept',
          meaning: 'marktorientierte Investitionen (neue Absatzmärkte)',
          meaningEn: 'FDI aimed at accessing new customers and sales growth abroad',
          context: 'Gegensatz zu kostenorientierten (efficiency-seeking) Investitionen.',
          contextEn: 'Contrasts with efficiency-seeking (low-cost) production.'
        },
        {
          term: 'saturated domestic markets',
          role: 'Ursache (hinter „as“)',
          roleEn: 'Root Cause (after "as")',
          meaning: 'gesättigte Heimatmärkte',
          meaningEn: 'home markets where demand can hardly grow anymore',
          context: 'Erklärt das WARUM: Im Heimatmarkt gibt es kaum noch Wachstum.',
          contextEn: 'Explains WHY firms look abroad: home demand is maxed out.'
        }
      ],
      sentences: [
        {
          en: 'Historically, European manufacturers moved production abroad primarily to cut labor costs.',
          logic: 'Zeit-Signal „Historically“ = Ausgangslage früher (Kostenmotiv).',
          logicEn: 'Time marker "Historically" = past baseline (cost-reduction motive).',
          de: 'Früher verlagerten europäische Hersteller ihre Produktion vor allem ins Ausland, um Lohnkosten zu sparen.',
          enParaphrase: 'In the past, European factories relocated mainly to pay lower wages.'
        },
        {
          en: 'However, in recent years, many multinational companies have shifted their focus toward market-seeking investments in Asia, as saturated domestic markets leave little room for further growth.',
          logic: '„However“ dreht die Richtung (früher vs. heute) + „as“ (= weil) nennt den konkreten Grund.',
          logicEn: '"However" introduces the present contrast + "as" (= because) gives the exact reason.',
          de: 'In den letzten Jahren verlagern viele Konzerne ihren Fokus jedoch auf marktorientierte Investitionen in Asien, weil die gesättigten Heimatmärkte kaum noch Wachstum zulassen.',
          enParaphrase: 'Today, however, MNCs target Asian customers because their home markets are already full.'
        }
      ],
      germanSummary:
        'Früher gingen europäische Firmen vor allem wegen niedriger Lohnkosten ins Ausland. Heute investieren viele Konzerne dagegen verstärkt in Asien, um neue Absatzmärkte zu gewinnen – denn die eigenen Heimatmärkte sind gesättigt und bieten kaum noch Wachstum.'
    },
    prompt: 'Which conclusion accurately reflects the logical shift described in the passage?',
    promptDe: 'Welche Schlussfolgerung gibt den genauen Zusammenhang des Textes richtig wieder?',
    options: [
      {
        text: 'European multinationals now invest in Asia exclusively because local wages have fallen further.',
        textDe: 'Europäische Konzerne investieren heute in Asien ausschließlich, weil dort die Löhne weiter gefallen sind.',
        why: 'Incorrect! This misses "However"—cutting labor costs was the historical motive, not the recent shift.',
        whyDe: 'Falsch! Das übersieht „However“ – Lohnkosten waren das Motiv „Historically“ (früher).'
      },
      {
        text: 'Because home markets offer little remaining growth, many MNCs have shifted from pure cost-cutting toward tapping new consumer markets abroad.',
        textDe: 'Weil die Heimatmärkte kaum noch wachsen, verlagert sich der Schwerpunkt vieler MNCs von reiner Kostensenkung hin zur Erschließung neuer Absatzmärkte.',
        why: 'Spot on! You captured both the contrast ("Historically … However") and the causal link ("as saturated domestic markets…").',
        whyDe: 'Genau richtig! Sowohl der Wandel („Historically … However“) als auch der Grund („as…“) sind exakt verknüpft.'
      },
      {
        text: 'European manufacturers are closing Asian plants because Asian markets have become saturated.',
        textDe: 'Europäische Hersteller schließen ihre Werke in Asien, weil der asiatische Markt inzwischen gesättigt ist.',
        why: 'Incorrect! "domestic markets" refers to European home markets, not Asian ones.',
        whyDe: 'Falsch! „domestic markets“ sind die europäischen Heimatmärkte, nicht Asien.'
      },
      {
        text: 'Multinational corporations are abandoning foreign production sites altogether.',
        textDe: 'Multinationale Unternehmen verzichten in Zukunft komplett auf ausländische Standorte.',
        why: 'Incorrect! They continue investing abroad, just with a different primary motive.',
        whyDe: 'Falsch! Sie investieren weiterhin im Ausland – nur mit anderem Hauptmotiv.'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Correct answer: B. The primary driver of foreign investment has shifted from cost reduction (past) to accessing growing markets (present) because domestic markets are saturated.',
      shortAnswerDe: 'Richtig ist B: Der Hauptgrund für Auslandsinvestitionen verschiebt sich von Kostensenkung (früher) hin zu Markterschließung (heute), weil die Heimatmärkte gesättigt sind.',
      steps: [
        'Notice the time contrast: "Historically" sets up the old strategy (cutting labor costs).',
        '"However" at the start of sentence 2 pivots to today’s strategy (market-seeking FDI in Asia).',
        'Recognize "as" (= because) introducing the cause: saturated domestic markets leave no room to grow.'
      ],
      stepsDe: [
        'Signalwort „Historically“ im 1. Satz zeigt die Vergangenheit (Lohnkosten senken).',
        '„However“ zu Beginn von Satz 2 leitet den Wandel in der Gegenwart ein.',
        '„as“ (hier = „weil“) liefert die Ursache: gesättigte Heimatmärkte.'
      ],
      contextAnalysis: 'In academic English, "as" before a clause frequently means "because" rather than "while". Always check whether "domestic" refers to the firm’s home market (here: Europe) vs. the host market (Asia).',
      contextAnalysisDe: 'Das Wort „as“ bedeutet in englischen Wirtschaftstexten extrem oft „weil / da“. Und „domestic market“ meint immer den Heimatmarkt (Europa), nicht das Zielland.',
      usefulPhrases: [
        'Historically, firms prioritized cost reduction; however, today they focus on market expansion.',
        'This strategic shift is driven by saturated domestic markets.',
        'As domestic demand stagnates, MNCs seek growth in emerging economies.'
      ],
      examTrap: 'Never confuse "domestic market" (home country) with "host/foreign market" (target country), and always test whether "as" means "because".',
      examTrapDe: 'Verwechsle „domestic market“ (Heimatmarkt) niemals mit „host market“ (Zielland) – und prüfe bei „as“ immer die Bedeutung „weil“!'
    }
  },
  {
    id: 'wgi-2',
    level: 'schulniveau',
    cefr: 'B2+/C1',
    bilingual: true,
    topic: 'BPE 6: Corporate Legal Forms (Business Entities)',
    type: 'open',
    operator: 'Justify',
    title: 'Scaling Up: General Partnership (OHG) vs. Limited Liability Company (GmbH)',
    titleDe: 'Wachsendes Start-up: OHG oder GmbH? (Haftung & Kapital im Fall)',
    context: {
      lang: 'en',
      passage:
        'Two founders in southern Germany currently operate their sustainable packaging venture as a general partnership (OHG). To fulfill a major retail contract, they must take out a €350,000 bank loan for new machinery and bring an external investor on board. Since both founders now own private family homes, protecting their personal assets from business liabilities has become their top priority.',
      signals: ['general partnership', '€350,000 bank loan', 'Since', 'protecting their personal assets'],
      phrases: [
        {
          term: 'general partnership (OHG)',
          role: 'Personengesellschaft',
          roleEn: 'Partnership Legal Form',
          meaning: 'Offene Handelsgesellschaft (unbeschränkte Haftung)',
          meaningEn: 'Commercial partnership where all partners bear unlimited personal liability',
          context: 'Alle Gesellschafter haften unmittelbar, unbeschränkt (auch mit Privatvermögen!) und gesamtschuldnerisch.',
          contextEn: 'Creditors can seize partners’ private homes if the business defaults.'
        },
        {
          term: 'protecting their personal assets from business liabilities',
          role: 'Entscheidendes Fall-Kriterium',
          roleEn: 'Decisive Case Criterion',
          meaning: 'Privatvermögen vor Geschäftsschulden schützen',
          meaningEn: 'shielding private wealth (homes) from company debts',
          context: 'Genau hier passt die OHG nicht mehr – es braucht beschränkte Haftung (GmbH)!',
          contextEn: 'Directly rules out staying in an OHG and points straight toward limited liability (GmbH).'
        }
      ],
      sentences: [
        {
          en: 'To fulfill a major retail contract, they must take out a €350,000 bank loan for new machinery and bring an external investor on board.',
          logic: 'Hohes finanzielles Risiko (350.000-€-Kredit) + externer Investor soll einsteigen.',
          logicEn: 'High financial exposure (€350k debt) + need to accommodate an external equity investor.',
          de: 'Für einen großen Handelsauftrag müssen sie einen Bankkredit über 350.000 € aufnehmen und einen externen Investor beteiligen.',
          enParaphrase: 'Expansion brings major debt risk and requires a structure open to outside investors.'
        },
        {
          en: 'Since both founders now own private family homes, protecting their personal assets from business liabilities has become their top priority.',
          logic: '„Since“ (= weil) begründet das Hauptziel: Haftungsbegrenzung zum Schutz des Privatvermögens.',
          logicEn: '"Since" (= because) establishes the overriding constraint: limiting personal liability.',
          de: 'Da beide Gründerinnen inzwischen private Häuser besitzen, hat der Schutz ihres Privatvermögens oberste Priorität.',
          enParaphrase: 'Because they own homes, capping personal financial liability is now essential.'
        }
      ],
      germanSummary:
        'Zwei Gründerinnen führen bisher eine OHG, brauchen aber 350.000 € Bankkredit für neue Maschinen und wollen einen Investor aufnehmen. Da beide inzwischen privates Wohneigentum besitzen, hat der Schutz des Privatvermögens vor geschäftlicher Haftung oberste Priorität.'
    },
    prompt: 'Recommend whether the founders should remain a general partnership (OHG) or convert into a limited liability company (GmbH). Justify your recommendation with reference to liability, capital requirements, investor entry, and bank creditworthiness.',
    promptDe: 'Empfiehl eine passende Rechtsform (GmbH oder OHG) und begründe deine Entscheidung anhand von Haftung, Stammkapital, Investoreneinstieg und Kreditwürdigkeit.',
    solution: {
      shortAnswer:
        'Recommendation: Convert into a GmbH (Limited Liability Company). Because the €350,000 loan creates substantial insolvency risk, the OHG’s unlimited personal liability directly endangers the founders’ family homes. A GmbH restricts legal liability to corporate assets (minimum share capital €25,000) and simplifies equity participation for the external investor—though banks may still request collateral or personal guarantees.',
      shortAnswerDe:
        'Empfehlung: Umwandlung in eine GmbH. Bei dem 350.000-€-Kredit gefährdet die unbeschränkte Privathaftung der OHG direkt die Wohnhäuser. Die GmbH beschränkt die Haftung grundsätzlich auf das Gesellschaftsvermögen (Stammkapital mind. 25.000 €) und erleichtert den Investoreneinstieg – allerdings verlangen Banken bei hohen Krediten oft dennoch Sicherheiten/Bürgschaften.',
      checklist: [
        'Clear recommendation to convert into a GmbH instead of remaining an OHG',
        'Liability contrast linked explicitly to the founders’ family homes (unlimited personal vs. limited corporate liability)',
        'Minimum share capital of a GmbH (€25,000) and easier investor onboarding mentioned',
        'Realistic caveat on creditworthiness: banks often demand personal guarantees despite limited liability'
      ],
      checklistDe: [
        'Klare Empfehlung für die GmbH (statt OHG) ausgesprochen',
        'Haftungsunterschied direkt auf die privaten Wohnhäuser bezogen',
        'Mindeststammkapital (25.000 €) & Investoreneinstieg erwähnt',
        'Kreditwürdigkeits-Einschränkung genannt (Banken fordern oft trotzdem Sicherheiten/Bürgschaften)'
      ],
      steps: [
        'Identify the core risk in the case: €350,000 debt + explicit goal to protect private homes.',
        'Evaluate OHG: Unlimited, direct, joint-and-several liability puts private property directly at risk → unsuitable.',
        'Evaluate GmbH: Separate legal entity; liability limited to company assets (min. €25,000 share capital); clean share transfer for external investors.',
        'Add nuanced business reality (top marks!): Limiting liability lowers statutory creditworthiness, so the bank may still ask for collateral or personal guarantees.'
      ],
      stepsDe: [
        'Kernrisiko aus dem Fall herausarbeiten: 350.000 € Kredit + Ziel „Privatvermögen schützen“.',
        'OHG prüfen: Unbeschränkte, unmittelbare und gesamtschuldnerische Haftung bedroht die Häuser → ungeeignet.',
        'GmbH prüfen: Juristische Person, Haftung auf Gesellschaftsvermögen beschränkt (mind. 25.000 € Stammkapital), einfacher Investoreneinstieg.',
        'Praxis-Einschränkung für Top-Punkte: Banken verlangen bei hohen GmbH-Krediten trotzdem oft Sicherheiten oder private Bürgschaften.'
      ],
      contextAnalysis: 'Never just recite textbook definitions of OHG/GmbH. Link every legal feature directly to a fact from the scenario ("family homes", "€350,000 loan", "external investor").',
      contextAnalysisDe: 'Definitionen allein reichen in der J1 nicht – jeder Fachbegriff muss direkt mit einem Detail aus dem Falltext verknüpft werden.',
      usefulPhrases: [
        'Given the founders’ priority of shielding personal assets, converting into a GmbH is strongly advisable.',
        'Whereas an OHG exposes partners to unlimited personal liability, a GmbH caps legal liability at corporate assets.',
        'Nevertheless, limited liability may reduce creditworthiness, prompting banks to demand additional collateral.'
      ],
      examTrap: 'Do not assume a GmbH automatically prevents banks from asking for personal guarantees on large loans—mentioning this trade-off shows real economic insight!',
      examTrapDe: 'Vergiss niemals den Hinweis auf die Bankpraxis: Eine GmbH begrenzt zwar die gesetzliche Haftung, aber bei hohen Krediten sinkt oft die Kreditwürdigkeit!'
    }
  },
  {
    id: 'wgi-3',
    level: 'schwer',
    cefr: 'C1',
    bilingual: true,
    topic: 'BPE 7: Multinational Companies (MNCs)',
    type: 'mc',
    operator: 'Analyze',
    title: 'The Host Country Dilemma: Why Job Growth Can Be Misleading',
    titleDe: 'Host Country Dilemma: Wann täuscht das positive Job-Wachstum?',
    context: {
      lang: 'en',
      passage:
        'Although foreign direct investment (FDI) by multinational corporations frequently creates thousands of factory jobs in developing host countries, the long-term economic benefit is often overestimated. A large share of the generated profits is repatriated to the home country rather than reinvested locally, while domestic small businesses struggle to survive at the expense of local market diversity.',
      signals: ['Although', 'often overestimated', 'rather than', 'while', 'at the expense of'],
      phrases: [
        {
          term: 'foreign direct investment (FDI)',
          role: 'WGI-Kernbegriff',
          roleEn: 'Core Concept',
          meaning: 'Ausländische Direktinvestitionen (z. B. Fabrikbau im Zielland)',
          meaningEn: 'Long-term business investment by an MNC in a foreign host country',
          context: 'Langfristige Beteiligung im Gastland (host country).',
          contextEn: 'Involves lasting management control, e.g., building local factories.'
        },
        {
          term: 'is often overestimated',
          role: 'Kernaussage / Bewertung',
          roleEn: 'Main Claim (Critical Stance)',
          meaning: 'wird häufig überschätzt',
          meaningEn: 'is commonly judged to be greater than it actually is',
          context: 'Der Autor warnt: Der langfristige Nutzen ist kleiner als gedacht.',
          contextEn: 'Signals the author’s central skepticism right after the concession.'
        },
        {
          term: 'profits is repatriated',
          role: 'Kritischer Mechanismus',
          roleEn: 'Key Mechanism',
          meaning: 'Gewinne werden ins Heimatland abgezogen',
          meaningEn: 'earnings are transferred back to the MNC’s home country',
          context: 'Erklärt, warum wenig Kapital im Gastland bleibt.',
          contextEn: 'Explains why generated wealth does not stay to build the local economy.'
        },
        {
          term: 'rather than reinvested locally',
          role: 'Gegensatz / Kontrast',
          roleEn: 'Missed Alternative',
          meaning: 'anstatt vor Ort wieder investiert zu werden',
          meaningEn: 'instead of being plowed back into the host economy',
          context: 'Stellt dem tatsächlichen Verhalten die bessere Alternative gegenüber.',
          contextEn: 'Contrasts actual profit outflow with the beneficial alternative.'
        },
        {
          term: 'at the expense of local market diversity',
          role: 'Negative Nebenfolge',
          roleEn: 'Negative Side Effect',
          meaning: 'auf Kosten der lokalen Marktvielfalt',
          meaningEn: 'harming the variety of independent local businesses',
          context: 'Große Konzerne verdrängen lokale Kleinbetriebe (crowding-out effect).',
          contextEn: 'Describes the crowding-out of domestic SMEs.'
        }
      ],
      sentences: [
        {
          en: 'Although foreign direct investment (FDI) by multinational corporations frequently creates thousands of factory jobs in developing host countries, the long-term economic benefit is often overestimated.',
          logic: '„Although“ = Einräumung (Jobs), ABER der Hauptsatz bringt die eigentliche Kritik („often overestimated“)!',
          logicEn: '"Although" concedes short-term jobs, while the main clause delivers the author’s actual thesis ("often overestimated").',
          de: 'Obwohl ausländische Direktinvestitionen oft tausende Fabrikjobs schaffen, wird der langfristige wirtschaftliche Nutzen häufig überschätzt.',
          enParaphrase: 'Even though MNC factories create jobs, their lasting economic payoff is frequently exaggerated.'
        },
        {
          en: 'A large share of the generated profits is repatriated to the home country rather than reinvested locally, while domestic small businesses struggle to survive at the expense of local market diversity.',
          logic: '2 Beweise für die Kritik, verbunden durch „rather than“ und „while“.',
          logicEn: 'Two concrete pieces of evidence linked by "rather than" (contrast) and "while" (simultaneous harm).',
          de: 'Ein großer Teil der Gewinne wird ins Heimatland abgezogen statt lokal reinvestiert, während heimische Kleinbetriebe verdrängt werden.',
          enParaphrase: 'Most profits flow back home instead of fueling local growth, and small local firms are crowded out.'
        }
      ],
      germanSummary:
        'Zwar schaffen Direktinvestitionen großer Konzerne im Gastland viele Arbeitsplätze, doch der langfristige Nutzen wird oft überschätzt: Ein Großteil der Gewinne fließt ins Heimatland ab, statt vor Ort zu bleiben, und gleichzeitig werden lokale Kleinunternehmen verdrängt.'
    },
    prompt: 'Why does the author evaluate the long-term impact of FDI critically despite the newly created factory jobs?',
    promptDe: 'Warum bewertet der Autor den langfristigen Nutzen von FDI im Text kritisch – trotz der neu geschaffenen Arbeitsplätze?',
    options: [
      {
        text: 'Because multinational corporations fail to create any employment in developing host countries.',
        textDe: 'Weil Konzerne im Gastland grundsätzlich gar keine Arbeitsplätze schaffen.',
        why: 'False! The "Although" clause explicitly acknowledges that thousands of factory jobs are created.',
        whyDe: 'Falsch! Im „Although“-Satz bestätigt der Text ausdrücklich tausende neue Fabrikjobs.'
      },
      {
        text: 'Because most profits flow back to the home country and local SMEs are crowded out, weakening the domestic economic base.',
        textDe: 'Weil Gewinne überwiegend ins Heimatland abfließen und lokale Kleinbetriebe verdrängt werden, was die wirtschaftliche Basis vor Ort schwächt.',
        why: 'Exactly right! Both mechanisms from sentence 2 (profit repatriation + crowding out of local small businesses) are accurately linked.',
        whyDe: 'Volltreffer! Beide Kritikpunkte aus Satz 2 sind sauber im Zusammenhang erfasst.'
      },
      {
        text: 'Because host-country governments legally forbid MNCs from reinvesting profits locally.',
        textDe: 'Weil die Regierungen der Gastländer verbieten, Gewinne vor Ort zu reinvestieren.',
        why: 'False! No government ban is mentioned—repatriation is a corporate choice.',
        whyDe: 'Falsch! Von einem staatlichen Verbot steht nichts im Text.'
      },
      {
        text: 'Because FDI pushes the MNCs’ home countries into a severe recession.',
        textDe: 'Weil die Heimatländer der Konzerne durch die Investitionen in eine Rezession rutschen.',
        why: 'False! The passage evaluates effects on developing host countries, not a home-country recession.',
        whyDe: 'Falsch! Der Text analysiert Folgen für das Gastland, nicht eine Rezession im Heimatland.'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Correct answer: B. Despite short-term job creation, profit repatriation drains capital from the host economy and crowding-out undermines domestic small businesses.',
      shortAnswerDe: 'Richtig ist B: Trotz kurzfristiger Arbeitsplätze fließen Gewinne ins Heimatland ab (Profit Repatriation) und heimische Kleinbetriebe werden verdrängt.',
      steps: [
        'Recognize the "Although A, B" pattern: A (creating jobs) is only the concession; B ("long-term benefit is often overestimated") is the author’s main claim.',
        'Sentence 2 proves B with two parallel effects: (1) profit outflow ("repatriated") and (2) crowding out of local SMEs ("struggle to survive").',
        'Eliminate distractors: A contradicts sentence 1; C and D invent claims absent from the text.'
      ],
      stepsDe: [
        'Satzbau „Although A, B“ erkennen: A (Jobs) ist nur Zugeständnis, B ist die Hauptthese!',
        'Satz 2 begründet B mit zwei parallelen Effekten: Gewinnabfluss + Verdrängung lokaler Betriebe.',
        'Fallen ausschließen: A widerspricht Satz 1; C und D sind frei erfunden.'
      ],
      contextAnalysis: 'Whenever a C1 sentence starts with "Although / While / Even though", the author’s REAL argument almost always sits AFTER the comma. Skimming only the opening clause flips the entire meaning.',
      contextAnalysisDe: 'Sobald ein Satz mit „Although / While“ beginnt, steht die eigentliche Aussage fast immer erst NACH dem Komma!',
      usefulPhrases: [
        'Although FDI generates employment, its long-term impact is limited by profit repatriation.',
        'Local SMEs are crowded out at the expense of market diversity.',
        'Consequently, the host country may become economically dependent on foreign corporations.'
      ],
      examTrap: 'Many students spot "creates thousands of jobs" and pick a purely positive summary. Rule: after "Although…", the real twist always follows the comma.',
      examTrapDe: 'Lass dich von „creates thousands of jobs“ nicht blenden – nach „Although…“ kommt immer das „Aber“!'
    }
  },
  {
    id: 'wgi-4',
    level: 'schwer',
    cefr: 'C1',
    bilingual: true,
    topic: 'BPE 8: HR Management in MNCs',
    type: 'open',
    operator: 'Explain',
    title: 'Expatriates vs. Local Managers: Corporate Control vs. Demotivation',
    titleDe: 'Expatriates vs. Local Managers: Kontrollwunsch vs. Demotivation',
    context: {
      lang: 'en',
      passage:
        'When establishing a new subsidiary in Brazil, a German automotive supplier decided to fill all senior management positions with expatriates from its headquarters. While this ethnocentric approach ensured smooth communication with headquarters and strict adherence to corporate standards, it inadvertently alienated local high-potential employees, who saw no realistic career path within the company.',
      signals: ['While', 'inadvertently', 'no realistic career path'],
      phrases: [
        {
          term: 'subsidiary',
          role: 'Unternehmensstruktur',
          roleEn: 'Corporate Structure',
          meaning: 'Tochtergesellschaft im Ausland',
          meaningEn: 'A foreign branch/company owned by the parent corporation',
          context: 'Die Niederlassung in Brasilien gehört zum deutschen Mutterkonzern.',
          contextEn: 'Controlled by the German headquarters (parent company).'
        },
        {
          term: 'ethnocentric approach',
          role: 'HR-Strategie (EPRG-Modell)',
          roleEn: 'EPRG Staffing Strategy',
          meaning: 'ethnozentrische Besetzungsstrategie',
          meaningEn: 'Filling key foreign leadership roles exclusively with home-country staff',
          context: 'Führungspositionen werden mit Entsandten (Expatriates) aus dem Heimatland besetzt.',
          contextEn: 'Prioritizes headquarters control over local autonomy.'
        },
        {
          term: 'strict adherence to corporate standards',
          role: 'Vorteil für Zentrale',
          roleEn: 'Headquarters Advantage',
          meaning: 'strikte Einhaltung der Unternehmensstandards',
          meaningEn: 'exact compliance with parent-company quality and processes',
          context: 'Warum die Zentrale Expatriates schickte: Kontrolle & Qualität.',
          contextEn: 'Explains the rational reason behind the decision.'
        },
        {
          term: 'inadvertently alienated',
          role: 'Unbeabsichtigte Folge!',
          roleEn: 'Unintended Backlash (C1)',
          meaning: 'entfremdete / vergraulte unbeabsichtigt',
          meaningEn: 'unintentionally drove away / demotivated',
          context: 'Keine böse Absicht, aber schwere Demotivation vor Ort.',
          contextEn: '"inadvertently" signals an unwanted side effect of a well-meaning policy.'
        }
      ],
      sentences: [
        {
          en: 'When establishing a new subsidiary in Brazil, a German automotive supplier decided to fill all senior management positions with expatriates from its headquarters.',
          logic: 'Ausgangslage: Alle Chefposten in Brasilien gehen an Entsandte aus Deutschland.',
          logicEn: 'Context: Every senior leadership job in Brazil is reserved for German expats.',
          de: 'Beim Aufbau einer Tochtergesellschaft in Brasilien besetzte ein deutscher Zulieferer alle oberen Führungsstellen mit Entsandten aus der Zentrale.',
          enParaphrase: 'A German supplier staffed all top positions at its new Brazilian branch with home-country managers.'
        },
        {
          en: 'While this ethnocentric approach ensured smooth communication with headquarters and strict adherence to corporate standards, it inadvertently alienated local high-potential employees, who saw no realistic career path within the company.',
          logic: '„While“ stellt Vorteil (Kontrolle) und unbeabsichtigten Nachteil (Demotivation lokaler Talente) direkt gegenüber.',
          logicEn: '"While" contrasts headquarters control with the unintended alienation of talented local employees.',
          de: 'Während dieser ethnozentrische Ansatz Kommunikation und Standards sicherte, vergraulte er unbeabsichtigt qualifizierte lokale Mitarbeiter ohne Aufstiegschancen.',
          enParaphrase: 'Although this kept HQ control tight, it unintentionally frustrated ambitious locals who hit a glass ceiling.'
        }
      ],
      germanSummary:
        'Ein deutscher Zulieferer besetzt in Brasilien alle Chefposten mit deutschen Expatriates (ethnozentrisch). Das erleichtert zwar Kontrolle und Kommunikation mit der Zentrale, demotiviert aber gute brasilianische Fachkräfte, weil für sie der Aufstieg blockiert ist.'
    },
    prompt: 'Explain the dilemma inherent in the ethnocentric staffing approach described in the text, and suggest ONE viable alternative strategy.',
    promptDe: 'Erkläre das Dilemma des ethnozentrischen Besetzungsansatzes im Text und schlage EINE realistische Alternativstrategie vor.',
    solution: {
      shortAnswer:
        'Dilemma: An ethnocentric staffing model secures headquarters alignment, communication efficiency, and consistent quality standards, yet creates a glass ceiling that demotivates local talent and drives high turnover.\n\nAlternative: Adopt a polycentric approach (hiring local managers with deep market/cultural knowledge) or a geocentric approach (selecting the best global talent regardless of nationality), or use expats strictly temporarily to mentor local successors.',
      shortAnswerDe:
        'Dilemma: Der ethnozentrische Ansatz sichert zwar Kontrolle, Standards und reibungslose Kommunikation mit der Zentrale, blockiert aber Karrierewege für lokale Talente → Demotivation & Abwanderung.\n\nAlternative: Polyzentrischer Ansatz (lokale Führungskräfte) oder geozentrischer Ansatz (weltweit beste Fachkraft unabhängig von der Nationalität) bzw. zeitlich begrenzte Einarbeitung lokaler Nachfolger.',
      checklist: [
        'Headquarters benefits identified from the text (smooth communication, adherence to standards)',
        'Causal chain of the drawback explained (blocked career path → alienation/demotivation → risk of losing local talent)',
        'Term "ethnocentric approach" applied accurately',
        'Sound alternative proposed (polycentric or geocentric staffing) with brief justification'
      ],
      checklistDe: [
        'Vorteile der Expatriate-Lösung aus dem Text genannt (Kommunikation, Standards)',
        'Nachteil / Kausalkette erklärt: fehlende Karriereperspektive → Demotivation → Risiko von Kündigungen',
        'Fachbegriff „ethnocentric approach“ richtig verwendet',
        'Sinnvolle Alternative (polyzentrisch/geozentrisch) mit Begründung vorgeschlagen'
      ],
      steps: [
        'Address the operator "Explain": trace cause → effect rather than listing isolated keywords.',
        'Side 1 (from the "While" clause): HQ control, shared corporate culture, consistent standards.',
        'Side 2 (main clause): Local high-potentials perceive a glass ceiling ("no realistic career path") → disengagement and talent loss.',
        'Resolution: Transition toward polycentric (local leaders) or geocentric (merit-based global) staffing.'
      ],
      stepsDe: [
        'Operator „Explain“: Ursache → Wirkung nachvollziehbar machen.',
        'Seite 1 („While“-Satz): Kontrolle, Standards & leichter Draht zur Zentrale.',
        'Seite 2 (Hauptsatz): Lokale Talente spüren eine „gläserne Decke“ → Demotivation & Fluktuation.',
        'Lösung: Übergang zu polyzentrischer oder geozentrischer Besetzung.'
      ],
      contextAnalysis: 'Notice the C1 adverb "inadvertently" (unintentionally): in business case studies, it signals that a logical management choice triggered an unforeseen human-resource backlash.',
      contextAnalysisDe: 'Das C1-Adverb „inadvertently“ (unbeabsichtigt) zeigt ein klassisches Spannungsfeld: Eine logische Management-Entscheidung löst eine unerwünschte Nebenwirkung aus.',
      usefulPhrases: [
        'On the one hand, deploying expatriates guarantees alignment with corporate standards.',
        'On the other hand, blocking top positions alienates local talent and increases staff turnover.',
        'To resolve this dilemma, the firm could transition toward a polycentric or geocentric staffing strategy.'
      ],
      examTrap: 'Never write simply "expatriates are bad". A dilemma always has two valid sides—both must be explained clearly.',
      examTrapDe: 'Schreibe nicht einfach „Expatriates sind schlecht“. Ein Dilemma hat immer zwei nachvollziehbare Seiten – beide müssen rein!'
    }
  },
  {
    id: 'wgi-5',
    level: 'schwer',
    cefr: 'C1',
    bilingual: true,
    topic: 'VWL: International Trade & Exchange Rates',
    type: 'mc',
    operator: 'Analyze',
    title: 'Exchange-Rate Trap: Is a “Strong Euro” Good or Bad for Exporters?',
    titleDe: 'Wechselkurs-Falle: Ein „starker Euro“ – gut oder schlecht für Exporteure?',
    context: {
      lang: 'en',
      passage:
        'A sustained appreciation of the euro against the US dollar poses a serious challenge for export-oriented German engineering firms. Because their machinery becomes noticeably more expensive for American buyers, order volumes may decline—an effect that is only partially offset by lower costs for imported raw materials priced in dollars.',
      signals: ['Because', 'only partially offset by'],
      phrases: [
        {
          term: 'sustained appreciation of the euro',
          role: 'Auslöser (Ursache)',
          roleEn: 'Trigger / Cause (C1 Economics)',
          meaning: 'anhaltende Aufwertung des Euro (Euro wird stärker/teurer)',
          meaningEn: 'lasting rise in the euro’s exchange value relative to the dollar',
          context: 'Achtung: „appreciation“ heißt in VWL AUFWERTUNG (nicht Wertschätzung)!',
          contextEn: 'In economics, "appreciation" means a currency gains value (opposite: depreciation).'
        },
        {
          term: 'poses a serious challenge',
          role: 'Bewertung der Folge',
          roleEn: 'Impact Assessment',
          meaning: 'stellt eine ernste Herausforderung dar',
          meaningEn: 'creates a major competitive difficulty',
          context: 'Sofort klar: Für den deutschen Exporteur ist die Aufwertung ein Problem.',
          contextEn: 'Signals clearly that exporters are hurt, not helped.'
        },
        {
          term: 'only partially offset by',
          role: 'Einschränkung / Saldierung',
          roleEn: 'Crucial Qualification (C1)',
          meaning: 'wird nur teilweise ausgeglichen durch',
          meaningEn: 'is merely softened, NOT fully canceled out by',
          context: 'Es gibt einen kleinen Gegeneffekt (billigere Importe), aber der Schaden überwiegt.',
          contextEn: 'Cheaper imports cushion the blow slightly, yet net harm remains.'
        }
      ],
      sentences: [
        {
          en: 'A sustained appreciation of the euro against the US dollar poses a serious challenge for export-oriented German engineering firms.',
          logic: 'Ursache (Euro-Aufwertung) → Problem für exportorientierte deutsche Maschinenbauer.',
          logicEn: 'Cause (stronger euro) → negative pressure on German export-driven firms.',
          de: 'Eine anhaltende Aufwertung des Euro gegenüber dem US-Dollar stellt für exportorientierte deutsche Maschinenbauer eine ernste Herausforderung dar.',
          enParaphrase: 'A persistently stronger euro hurts German engineering companies that rely on exports.'
        },
        {
          en: 'Because their machinery becomes noticeably more expensive for American buyers, order volumes may decline—an effect that is only partially offset by lower costs for imported raw materials priced in dollars.',
          logic: '„Because“ liefert Mechanismus (teurer in Dollar → weniger Aufträge) + Einschränkung („only partially offset by“).',
          logicEn: '"Because" gives the mechanism (higher USD prices → fewer orders) + dash adds the partial cushion (cheaper USD inputs).',
          de: 'Da ihre Maschinen für US-Käufer spürbar teurer werden, drohen Aufträge zu sinken – billigere Dollar-Rohstoffe gleichen das nur teilweise aus.',
          enParaphrase: 'US customers have to pay more dollars, reducing demand; cheaper dollar-priced raw materials only soften the blow.'
        }
      ],
      germanSummary:
        'Wenn der Euro dauerhaft gegenüber dem Dollar aufwertet, geraten deutsche Maschinenbau-Exporteure unter Druck: US-Kunden müssen mehr Dollar pro Euro zahlen, wodurch die Maschinen teurer werden und Aufträge drohen wegzubrechen. Billigere Rohstoffimporte in Dollar mildern das Problem nur teilweise ab.'
    },
    prompt: 'Which statement accurately captures the overall economic impact of the euro’s appreciation according to the text?',
    promptDe: 'Welche Aussage beschreibt die Gesamtwirkung der Euro-Aufwertung laut Text korrekt?',
    options: [
      {
        text: 'Because a strong currency signals economic health, US orders for German machinery rise sharply.',
        textDe: 'Da ein starker Euro gut für die Wirtschaft ist, steigen die US-Aufträge deutscher Maschinenbauer deutlich an.',
        why: 'Classic trap! A stronger euro makes exports MORE expensive in USD, pushing foreign orders down.',
        whyDe: 'Klassische Falle! Ein starker Euro verteuert Exporte im Ausland → Aufträge sinken eher.'
      },
      {
        text: 'Cheaper raw-material imports completely neutralize any loss in export demand.',
        textDe: 'Die sinkenden Rohstoffkosten gleichen die Exportverluste vollständig aus, sodass kein Problem entsteht.',
        why: 'False! The passage explicitly specifies "only PARTIALLY offset by".',
        whyDe: 'Falsch! Im Text steht ausdrücklich „only PARTIALLY offset by“ (nur teilweise).'
      },
      {
        text: 'German exports lose price competitiveness in the US market, and cheaper dollar-denominated imports only cushion this disadvantage partially.',
        textDe: 'Die Exporte in die USA verlieren an preislicher Wettbewerbsfähigkeit; günstigere Dollar-Importe federn diesen Nachteil nur zum Teil ab.',
        why: 'Exact match! Captures both the export-price mechanism and the "only partially offset" qualification.',
        whyDe: 'Exakt richtig! Kausalkette und Einschränkung sind präzise getroffen.'
      },
      {
        text: 'Dollar-priced raw materials become more expensive for German firms to import.',
        textDe: 'Amerikanische Rohstoffe werden durch die Euro-Aufwertung für deutsche Firmen teurer.',
        why: 'Backwards! A stronger euro buys MORE dollars, making dollar imports CHEAPER ("lower costs").',
        whyDe: 'Falsch herum! Ein stärkerer Euro kauft mehr Dollar → Dollar-Importe werden GÜNSTIGER.'
      }
    ],
    correctIndex: 2,
    solution: {
      shortAnswer: 'Correct answer: C. Euro appreciation raises the dollar price of German exports (hurting competitiveness); cheaper imported inputs priced in USD only partially soften the net loss.',
      shortAnswerDe: 'Richtig ist C: Eine Euro-Aufwertung verteuert deutsche Exporte in den USA; billigere Rohstoffimporte mildern den Schaden nur teilweise.',
      steps: [
        'Quick mental example: A €100,000 machine costs $100,000 at 1€=$1.00, but jumps to $120,000 if the euro appreciates to 1€=$1.20.',
        'Export effect: US buyers face higher prices → declining order volumes.',
        'Import effect: Dollar-priced raw materials require fewer euros → lower input costs.',
        'Net verdict ("only partially offset by"): The export hurt still outweighs the import relief.'
      ],
      stepsDe: [
        'Rechenbeispiel: Eine 100.000-€-Maschine kostet bei 1 € = 1,20 $ plötzlich 120.000 $ statt 100.000 $.',
        'Export-Folge: Teurer in den USA → weniger Aufträge.',
        'Import-Gegeneffekt: Rohstoffe in Dollar werden in Euro gerechnet günstiger.',
        'Gesamturteil („only partially offset by“): Der Nachteil überwiegt klar.'
      ],
      contextAnalysis: 'Watch for economics double-meanings: "appreciation" = currency rise (not gratitude); "only partially offset by" = cushioned, not eliminated.',
      contextAnalysisDe: 'Achte auf die VWL-Bedeutung von „appreciation“ (Aufwertung; Gegenteil: depreciation) und „only partially offset by“ (= mildert ab, hebt aber nicht auf).',
      usefulPhrases: [
        'An appreciation of the domestic currency erodes the price competitiveness of exports.',
        'Lower import costs only partially offset the decline in foreign demand.',
        'Export-oriented firms suffer when their goods become pricier in foreign-currency terms.'
      ],
      examTrap: 'Never be fooled by the positive-sounding phrase "strong currency": Appreciation = cheaper imports, pricier exports!',
      examTrapDe: 'Merksatz: Aufwertung = Importe billiger, Exporte teurer! Niemals vom Wort „stark“ täuschen lassen.'
    }
  },
  {
    id: 'wgi-6',
    level: 'meister',
    cefr: 'C1+',
    bilingual: true,
    topic: 'BPE 7: Multinational Companies (MNCs)',
    type: 'open',
    operator: 'Evaluate',
    title: '“Race to the Bottom” vs. Knowledge Spillovers (C1+ Text Evaluation)',
    titleDe: '„Race to the Bottom“ vs. Knowledge Spillovers (Meister-Textanalyse)',
    context: {
      lang: 'en',
      passage:
        'Critics argue that intense competition among emerging economies to attract multinational corporations triggers a "race to the bottom", in which governments slash corporate taxes and weaken environmental regulations to outbid rival locations. Defenders of globalization counter that MNCs transfer advanced technologies and management expertise—so-called knowledge spillovers—that elevate local productivity over time, provided that host governments invest the resulting tax revenues in education and enforce minimum standards rather than competing solely on cheap labor.',
      signals: ['Critics argue', 'Defenders counter', 'provided that', 'rather than'],
      phrases: [
        {
          term: 'triggers a "race to the bottom"',
          role: 'Kausaler Fachbegriff',
          roleEn: 'Key Economics Term',
          meaning: 'löst einen Unterbietungswettbewerb nach unten aus',
          meaningEn: 'starts a downward spiral of cutting taxes, wages, and protections',
          context: 'Staaten unterbieten sich gegenseitig bei Steuern und Umweltauflagen.',
          contextEn: 'Countries undercut each other’s standards just to win corporate investment.'
        },
        {
          term: 'outbid rival locations',
          role: 'Ziel der Regierungen',
          roleEn: 'Government Motive',
          meaning: 'konkurrierende Standorte ausstechen',
          meaningEn: 'beat competing countries offering rival factory sites',
          context: 'Erklärt, warum Staaten Steuern senken: Angst vor Abwanderung.',
          contextEn: 'Explains why governments feel pressured to cut rules.'
        },
        {
          term: 'knowledge spillovers',
          role: 'Positiver Nebeneffekt',
          roleEn: 'Positive Externality',
          meaning: 'Wissens-Übertragungseffekte auf lokale Firmen',
          meaningEn: 'diffusion of modern technology and management skills to local firms/workers',
          context: 'Lokale Zulieferer und Mitarbeiter lernen von den MNCs.',
          contextEn: 'Raises domestic productivity beyond the MNC’s own factory walls.'
        },
        {
          term: 'provided that',
          role: 'ENTSCHEIDENDE Bedingung!',
          roleEn: 'Decisive C1 Condition!',
          meaning: 'vorausgesetzt, dass / unter der Bedingung, dass',
          meaningEn: 'ONLY under the condition that',
          context: 'Selbst Befürworter knüpfen den Erfolg an klare staatliche Regeln.',
          contextEn: 'Crucial pivot: even defenders admit benefits are NOT automatic.'
        }
      ],
      sentences: [
        {
          en: 'Critics argue that intense competition among emerging economies to attract multinational corporations triggers a "race to the bottom", in which governments slash corporate taxes and weaken environmental regulations to outbid rival locations.',
          logic: 'Perspektive 1 (Kritiker): Standortwettbewerb → Staaten senken Steuern & Umweltstandards.',
          logicEn: 'View 1 (Critics): Rival countries undercut taxes & environmental rules in a downward spiral.',
          de: 'Kritiker warnen vor einer Abwärtsspirale, da Schwellenländer Steuern senken und Umweltregeln aufweichen, um Konzerne anzulocken.',
          enParaphrase: 'Critics warn that bidding wars for MNCs push governments to cut taxes and weaken green rules.'
        },
        {
          en: 'Defenders of globalization counter that MNCs transfer advanced technologies and management expertise—so-called knowledge spillovers—that elevate local productivity over time, provided that host governments invest the resulting tax revenues in education and enforce minimum standards rather than competing solely on cheap labor.',
          logic: 'Perspektive 2 (Befürworter) + Einschränkung „provided that“ (Bedingung!) + „rather than“.',
          logicEn: 'View 2 (Defenders): Tech/skill transfer boosts productivity—ONLY IF ("provided that") states fund education and enforce floors.',
          de: 'Befürworter betonen Wissens-Spillovers für die Produktivität – allerdings nur unter der Bedingung, dass Staaten Steuereinnahmen in Bildung investieren und Mindeststandards durchsetzen.',
          enParaphrase: 'Supporters argue MNCs spread know-how, provided host states reinvest tax income in schools and uphold standards.'
        }
      ],
      germanSummary:
        'Kritiker warnen vor einer Abwärtsspirale („race to the bottom“), weil Schwellenländer im Kampf um Konzerne Steuern und Umweltstandards senken. Befürworter verweisen dagegen auf Wissens- und Technologietransfer (knowledge spillovers) – allerdings nur unter der Bedingung („provided that“), dass der Staat in Bildung investiert und Mindeststandards durchsetzt.'
    },
    prompt: 'Evaluate whether multinational corporations foster sustainable development in emerging economies. Refer closely to both perspectives and the hidden tension behind the condition ("provided that") in the text.',
    promptDe: 'Beurteile, ob multinationale Konzerne nachhaltige Entwicklung in Schwellenländern fördern. Beziehe dich genau auf beide Lager und die Bedingung („provided that“) im Text.',
    solution: {
      shortAnswer:
        'Balanced C1+ Judgment: MNCs can catalyze sustainable development via technology transfer and knowledge spillovers, yet without strong institutional guardrails they risk fueling a destructive "race to the bottom". Crucially, there is a hidden contradiction: if governments "slash corporate taxes" to attract FDI, they forfeit the very tax revenues required under "provided that" to fund education. Thus, host-country governance and international minimum standards—not MNC presence alone—determine sustainability.',
      shortAnswerDe:
        'Differenziertes Urteil: MNCs können nachhaltige Entwicklung durch Wissens- und Technologietransfer fördern, führen ohne staatliche Leitplanken aber zum „race to the bottom“. Versteckter Widerspruch im Text: Wer Steuern radikal streicht, hat gar keine Steuereinnahmen mehr für Bildung! Entscheidend sind daher gute Governance und Mindeststandards.',
      checklist: [
        'Critics’ argument outlined (bidding war → tax cuts & weakened environmental regulations / race to the bottom)',
        'Defenders’ argument outlined (technology & management transfer → knowledge spillovers → productivity growth)',
        'Key condition ("provided that": investing tax revenue in education & enforcing minimum standards) integrated',
        'Hidden tension spotted (tax cuts undermine the funding needed for education) + clear, reasoned conclusion'
      ],
      checklistDe: [
        'Kritiker-Position herausgearbeitet (Steuer- & Umweltdumping / „race to the bottom“)',
        'Befürworter-Position herausgearbeitet (Technologietransfer & „knowledge spillovers“)',
        'Zentrale Bedingung hinter „provided that“ eingebaut (Bildung & Mindeststandards)',
        'Versteckter Widerspruch & abwägendes eigenes Fazit formuliert'
      ],
      steps: [
        'Map the text architecture: Camp 1 ("Critics argue") vs. Camp 2 ("Defenders counter") + decisive qualifier ("provided that").',
        'Weigh risks (environmental/fiscal erosion) against opportunities (productivity & skill upgrading).',
        'Highlight the C1+ synthesis: Slashing taxes (Sentence 1) directly sabotages funding education from tax revenues (Sentence 2)!',
        'Conclude with a justified verdict: FDI promotes sustainability only when paired with enforceable baseline rules.'
      ],
      stepsDe: [
        'Textstruktur erkennen: 2 Lager + verbindende Bedingung („provided that“).',
        'Risiken und Chancen strukturiert gegeneinander abwägen.',
        'Meister-Synthese: Steuersenkungen aus Satz 1 untergraben die Bildungsfinanzierung aus Satz 2!',
        'Klares, begründetes Schlussurteil ziehen.'
      ],
      contextAnalysis: 'Spotting the implicit contradiction between "slash corporate taxes" (Sentence 1) and "invest the resulting tax revenues in education" (Sentence 2) is classic C1+ critical reading—it earns top AFB III marks.',
      contextAnalysisDe: 'Den versteckten Widerspruch zwischen „slash corporate taxes“ (Satz 1) und „invest the resulting tax revenues“ (Satz 2) zu erkennen, bringt im Abitur sichere Top-Punkte!',
      usefulPhrases: [
        'Whether MNCs promote sustainable growth hinges on the host country’s institutional strength.',
        'While knowledge spillovers can elevate productivity, this benefit materializes only provided that minimum standards are enforced.',
        'Crucially, slashing corporate taxes undermines the very public revenues needed to invest in education.'
      ],
      examTrap: 'With "Evaluate", never stop at summarizing the two sides—without weighing them and taking a justified stance, you lose top-band marks.',
      examTrapDe: 'Bei „Evaluate“ niemals nur nacherzählen! Ohne eigene Gewichtung und begründetes Schlussurteil verlierst du automatisch AFB III.'
    }
  },
  {
    id: 'wgi-7',
    level: 'meister',
    cefr: 'C1',
    bilingual: true,
    topic: 'BPE 9/10: Market Research & Product Policy',
    type: 'mc',
    operator: 'Analyze',
    title: 'Standardization vs. Adaptation: Why the Cost-Saving Strategy Backfired',
    titleDe: 'Standardisierung vs. Anpassung: Warum scheiterte die Skalierungs-Strategie?',
    context: {
      lang: 'en',
      passage:
        'Hoping to maximize economies of scale, a European beverage brand launched its flagship product in Japan without altering either the recipe or the packaging. Despite heavy advertising expenditure, the campaign failed to resonate with local consumers, who perceived the drink as overly sweet, eventually necessitating a costly product adaptation that wiped out the anticipated cost savings.',
      signals: ['without altering', 'Despite', 'eventually necessitating', 'wiped out'],
      phrases: [
        {
          term: 'maximize economies of scale',
          role: 'Strategisches Ziel',
          roleEn: 'Strategic Goal',
          meaning: 'Größenvorteile / Stückkostendegression maximieren',
          meaningEn: 'lower unit production costs through high-volume standardized output',
          context: 'Standardisierung senkt normalerweise die Stückkosten.',
          contextEn: 'Standardizing one recipe worldwide keeps factory unit costs low.'
        },
        {
          term: 'failed to resonate with',
          role: 'Scheitern am Markt',
          roleEn: 'Market Rejection (C1)',
          meaning: 'fand keinen Anklang bei',
          meaningEn: 'did not appeal to or connect emotionally/culturally with',
          context: 'Gehobenes C1-Englisch für „kam bei den Kunden nicht an“.',
          contextEn: 'Formal business idiom meaning customers were unconvinced.'
        },
        {
          term: 'eventually necessitating',
          role: 'Erzwungene Konsequenz',
          roleEn: 'Forced Result (Participle)',
          meaning: 'was schließlich erforderlich machte',
          meaningEn: 'which in the end forced the company to carry out',
          context: 'Partizipialkonstruktion für die unvermeidbare Folge.',
          contextEn: 'Participle clause expressing an unavoidable consequence.'
        },
        {
          term: 'wiped out the anticipated cost savings',
          role: 'Endergebnis',
          roleEn: 'Bottom-Line Irony',
          meaning: 'machte die erhofften Einsparungen zunichte',
          meaningEn: 'completely erased all expected financial savings',
          context: 'Die Sparstrategie war am Ende teurer als rechtzeitige Marktforschung.',
          contextEn: 'The cost-saving shortcut ended up costing more.'
        }
      ],
      sentences: [
        {
          en: 'Hoping to maximize economies of scale, a European beverage brand launched its flagship product in Japan without altering either the recipe or the packaging.',
          logic: 'Ziel (Kostenvorteile) → Entscheidung (volle Standardisierung ohne Anpassung).',
          logicEn: 'Participle motive ("Hoping to…") → pure standardization with zero local changes.',
          de: 'In der Hoffnung auf Größenvorteile brachte eine europäische Getränkemarke ihr Hauptprodukt unverändert in Japan heraus.',
          enParaphrase: 'To save money via mass production, a European drink brand sold its exact European product in Japan.'
        },
        {
          en: 'Despite heavy advertising expenditure, the campaign failed to resonate with local consumers, who perceived the drink as overly sweet, eventually necessitating a costly product adaptation that wiped out the anticipated cost savings.',
          logic: '„Despite“ (trotz hoher Werbung) → Produkt passt geschmacklich nicht → teure Nachbesserung frisst alle Ersparnisse auf.',
          logicEn: '"Despite" shows marketing could not fix a product-market mismatch → late redesign erased all savings.',
          de: 'Trotz hoher Werbeausgaben kam das Getränk nicht an (zu süß), sodass eine teure Produktanpassung alle erhofften Einsparungen zunichtemachte.',
          enParaphrase: 'Even big ad budgets couldn’t overcome local taste preferences, forcing an expensive redesign that erased the savings.'
        }
      ],
      germanSummary:
        'Um durch Standardisierung Kosten zu sparen, verkaufte eine europäische Getränkemarke ihr Produkt unverändert in Japan. Trotz teurer Werbung kam es nicht an (zu süß). Die nachträgliche Produktanpassung war so teuer, dass sie sämtliche geplanten Einsparungen auffraß.'
    },
    prompt: 'What central international marketing lesson emerges from this case study?',
    promptDe: 'Welche zentrale Marketing-Lehre lässt sich aus dem Zusammenhang dieser Fallstudie ziehen?',
    options: [
      {
        text: 'Advertising spending was too cautious; a larger promotional budget would have rescued the standardized launch.',
        textDe: 'Werbeausgaben waren zu niedrig; mit einem größeren Werbebudget hätte die Standardisierung funktioniert.',
        why: 'False! "Despite heavy advertising expenditure" proves promotion was already high—the product itself missed local tastes.',
        whyDe: 'Falsch! „Despite heavy advertising expenditure“ zeigt, dass Werbung allein das Produktproblem nicht lösen konnte.'
      },
      {
        text: 'Pursuing pure standardization without prior local market research can ultimately cost more than early product adaptation.',
        textDe: 'Blindes Streben nach Standardisierung ohne vorherige Marktforschung kann am Ende teurer sein als eine frühzeitige Produktanpassung.',
        why: 'Spot on! That is the exact takeaway of "wiped out the anticipated cost savings".',
        whyDe: 'Perfekt erfasst! Genau das ist die Pointe von „wiped out the anticipated cost savings“.'
      },
      {
        text: 'Economies of scale are unattainable in the global beverage industry.',
        textDe: 'Economies of scale sind in der Getränkeindustrie grundsätzlich unmöglich.',
        why: 'Too extreme! Economies of scale work well when product preferences align across markets.',
        whyDe: 'Falsch! Größenvorteile sind möglich, aber nicht gegen die Kundenbedürfnisse.'
      },
      {
        text: 'Japanese consumers inherently reject European food and drink brands.',
        textDe: 'Japanische Konsumenten kaufen grundsätzlich keine europäischen Marken.',
        why: 'False! The text cites a specific product issue ("overly sweet"), not anti-European bias.',
        whyDe: 'Falsch! Der Text nennt einen konkreten Produktgrund („overly sweet“).'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Correct answer: B. Skipping local market research (BPE 9) in favor of pure standardization can backfire when costly post-launch adaptation erases anticipated economies of scale.',
      shortAnswerDe: 'Richtig ist B: Ohne lokale Marktforschung schlägt reine Standardisierung fehl, und nachträgliche Anpassungen vernichten die Kostenvorteile.',
      steps: [
        'Initial objective: Standardization → economies of scale (low unit costs).',
        'Missing step: No local market research into Japanese taste preferences.',
        'Signal word "Despite": Heavy advertising cannot compensate for poor product-market fit.',
        'Outcome: Late adaptation "wiped out" the expected cost advantage.'
      ],
      stepsDe: [
        'Ursprungsplan: Standardisierung → Economies of Scale.',
        'Fehler: Fehlende Marktforschung zu lokalen Vorlieben in Japan.',
        'Signalwort „Despite“: Hohe Werbung rettet kein unpassendes Produkt.',
        'Folge: Nachträgliche Anpassung vernichtet die Ersparnisse.'
      ],
      contextAnalysis: 'Pay close attention to C1 participle clauses ("Hoping to…" = Because they hoped; ", eventually necessitating…" = which eventually forced). Converting them mentally into cause/result clauses unlocks complex sentences fast.',
      contextAnalysisDe: 'Wandle Partizipialkonstruktionen („Hoping to…“, „eventually necessitating…“) gedanklich immer in klare „weil / wodurch“-Sätze um!',
      usefulPhrases: [
        'Standardization lowers unit costs via economies of scale, yet risks ignoring local preferences.',
        'Thorough market research prior to entry prevents costly post-launch adaptations.',
        'A "glocal" strategy (Think Global, Act Local) balances efficiency with cultural relevance.'
      ],
      examTrap: 'Do not overlook "-ing" participle phrases after a comma—they almost always carry the final cause-and-effect payoff of the sentence.',
      examTrapDe: 'Übersieh niemals -ing-Partizipien nach einem Komma – genau dort steckt oft das Endergebnis!'
    }
  },
  {
    id: 'wgi-8',
    level: 'meister',
    cefr: 'C1',
    bilingual: true,
    topic: 'VWL: Protectionism vs. Free Trade',
    type: 'open',
    operator: 'Analyze',
    title: 'Boomerang Tariffs: Unintended Consequences of Protectionism',
    titleDe: 'Schutzzölle mit Bumerang-Effekt (Unintended Consequences)',
    context: {
      lang: 'en',
      passage:
        'Tariffs on imported steel are frequently justified as a measure to shield domestic steelmakers from low-cost foreign rivals. Yet such protectionist policies can easily backfire: downstream industries—such as carmakers and machinery producers—face sharply higher input costs, while trading partners often respond with retaliatory tariffs that penalize exporters in completely unrelated sectors.',
      signals: ['Yet', 'backfire', 'while', 'retaliatory tariffs'],
      phrases: [
        {
          term: 'shield domestic steelmakers',
          role: 'Beabsichtigtes Ziel',
          roleEn: 'Intended Policy Goal',
          meaning: 'heimische Stahlhersteller abschirmen',
          meaningEn: 'protect local steel mills from foreign price competition',
          context: 'Das politische Verkaufsargument für Schutzzölle.',
          contextEn: 'The stated rationale behind protectionist tariffs.'
        },
        {
          term: 'can easily backfire',
          role: 'Wendepunkt (Bumerang!)',
          roleEn: 'Turning Point (C1 Verb)',
          meaning: 'können leicht nach hinten losgehen',
          meaningEn: 'produce the exact opposite of the intended beneficial result',
          context: 'Schlüsselverb nach „Yet“.',
          contextEn: 'Signals unintended economic damage.'
        },
        {
          term: 'downstream industries',
          role: 'Wertschöpfungskette',
          roleEn: 'Value-Chain Concept',
          meaning: 'nachgelagerte Weiterverarbeiter (Auto, Maschinenbau)',
          meaningEn: 'manufacturers further along the supply chain that buy steel as an input',
          context: 'Sie müssen nun teureren Stahl einkaufen.',
          contextEn: 'They suffer higher production costs because steel is their raw input.'
        },
        {
          term: 'retaliatory tariffs',
          role: 'Internationale Gegenreaktion',
          roleEn: 'Trade-War Escalation',
          meaning: 'Vergeltungszölle',
          meaningEn: 'counter-tariffs imposed by trading partners in response',
          context: 'Trifft plötzlich ganz andere Exportbranchen.',
          contextEn: 'Foreign governments strike back at unrelated export industries.'
        }
      ],
      sentences: [
        {
          en: 'Tariffs on imported steel are frequently justified as a measure to shield domestic steelmakers from low-cost foreign rivals.',
          logic: 'Politische Absicht: Stahlzölle sollen heimische Stahlwerke schützen.',
          logicEn: 'Stated rationale: steel tariffs aim to protect domestic steel producers.',
          de: 'Zölle auf importierten Stahl werden oft als Schutz für heimische Stahlhersteller gerechtfertigt.',
          enParaphrase: 'Governments justify steel tariffs as a way to protect local steel mills from cheap imports.'
        },
        {
          en: 'Yet such protectionist policies can easily backfire: downstream industries—such as carmakers and machinery producers—face sharply higher input costs, while trading partners often respond with retaliatory tariffs that penalize exporters in completely unrelated sectors.',
          logic: '„Yet“ + Doppelpunkt = 2 Bumerang-Effekte (inländische Weiterverarbeiter + Vergeltungszölle im Ausland).',
          logicEn: '"Yet" + colon unpacks two boomerang effects: higher domestic input costs + foreign retaliation.',
          de: 'Doch das geht oft nach hinten los: Nachgelagerte Branchen zahlen deutlich höhere Vorproduktkosten, und Handelspartner antworten mit Vergeltungszöllen gegen ganz andere Branchen.',
          enParaphrase: 'However, tariffs raise input prices for local car/machinery makers and provoke foreign counter-tariffs on other exports.'
        }
      ],
      germanSummary:
        'Stahlzölle sollen eigentlich die eigene Stahlindustrie schützen, gehen aber oft nach hinten los: Weiterverarbeitende Branchen im eigenen Land (Auto, Maschinenbau) zahlen deutlich höhere Materialkosten, und das Ausland antwortet mit Vergeltungszöllen gegen ganz andere Exportbranchen.'
    },
    prompt: 'Analyze the two unintended economic consequences of protective steel tariffs outlined in the passage and link them to the free-trade vs. protectionism debate.',
    promptDe: 'Analysiere die beiden unbeabsichtigten wirtschaftlichen Folgen von Stahlzöllen im Text und ordne sie in die Debatte Freihandel vs. Protektionismus ein.',
    solution: {
      shortAnswer:
        '1. Domestic supply-chain damage: Downstream industries (carmakers, machinery producers) pay more for steel inputs, eroding their competitiveness or raising consumer prices.\n2. International escalation: Trading partners impose retaliatory tariffs targeting unrelated domestic export sectors, risking a broader trade war.\n\nLink to debate: Protectionism yields visible short-term relief for one sheltered sector while imposing broader, often larger welfare losses across the rest of the economy.',
      shortAnswerDe:
        '1. Inländischer Kosten-Effekt: Nachgelagerte Branchen (Auto, Maschinenbau) zahlen höhere Materialkosten.\n2. Internationale Eskalation: Vergeltungszölle treffen unbeteiligte Exportbranchen.\n\nEinordnung: Protektionismus schützt sichtbar eine kleine Branche, verursacht aber breitere gesamtwirtschaftliche Wohlfahrtsverluste.',
      checklist: [
        'Stated purpose of tariffs noted (shielding domestic steelmakers)',
        'Effect 1 analyzed: higher input costs for downstream manufacturers (cars, machinery)',
        'Effect 2 analyzed: foreign retaliatory tariffs harming unrelated export sectors',
        'Connected to free trade vs. protectionism (concentrated benefit vs. dispersed economic harm)'
      ],
      checklistDe: [
        'Ursprüngliches Ziel der Zölle kurz benannt',
        'Folge 1 analysiert: höhere Vorproduktkosten für nachgelagerte Branchen',
        'Folge 2 analysiert: Vergeltungszölle gegen andere Exportbranchen',
        'Verknüpfung zu Freihandel vs. Protektionismus hergestellt'
      ],
      steps: [
        'Use the pivot "Yet" to contrast stated intention (Sentence 1) with real-world fallout (Sentence 2).',
        'Follow the colon after "backfire:" to structure your analysis cleanly into Point 1 (domestic downstream costs) and Point 2 (retaliatory tariffs).',
        'Elevate to VWL level: Explain why economists argue protectionist costs across many industries typically exceed gains in the protected sector.'
      ],
      stepsDe: [
        'Signalwort „Yet“ trennt Absicht und Nebenwirkungen.',
        'Doppelpunkt nach „backfire:“ direkt als Gliederung (Punkt 1 & Punkt 2) nutzen.',
        'VWL-Einordnung: Gesamtwirtschaftliche Wohlfahrtsverluste vs. kurzfristiger Branchenschutz.'
      ],
      contextAnalysis: 'A colon (:) after a concise claim ("can easily backfire:") is a blueprint for your exam answer—everything after it supplies the exact analytical breakdown.',
      contextAnalysisDe: 'Ein Doppelpunkt (:) nach einem kurzen Urteil („can easily backfire:“) liefert dir direkt die perfekte Gliederung für deine Klausurantwort!',
      usefulPhrases: [
        'Although tariffs aim to shield a specific domestic industry, they often trigger unintended ripple effects.',
        'Elevated input prices undermine the competitiveness of downstream manufacturers.',
        'Moreover, retaliatory measures risk escalating into a trade war that erodes overall welfare.'
      ],
      examTrap: 'Note "unrelated sectors": retaliatory tariffs rarely hit steel—they deliberately target politically sensitive exports like cars or agriculture.',
      examTrapDe: 'Achte auf „unrelated sectors“: Vergeltungszölle treffen meist gezielt ganz andere, politisch sensible Exportgüter!'
    }
  },
  {
    id: 'wgi-9',
    level: 'schwer',
    cefr: 'C1',
    bilingual: true,
    topic: 'BPE 7: CSR & Global Supply Chains (C1)',
    type: 'mc',
    operator: 'Analyze Stance & Context',
    title: 'Detecting C1 Author Stance: Supply-Chain Laws—Milestone or Bureaucracy Trap?',
    titleDe: 'C1-Autorenhaltung erkennen: ESG-Lieferkettengesetze – Fortschritt oder Bürokratie-Falle?',
    context: {
      lang: 'en',
      passage:
        'Ostensibly enacted to eradicate human-rights abuses across global supply chains, mandatory corporate due-diligence laws have been widely touted as a watershed moment for ethical globalization. Notwithstanding these noble intentions, empirical studies suggest that compliance regimes frequently degenerate into mere box-ticking exercises, disproportionately burdening medium-sized European suppliers while prompting large multinationals to divest abruptly from vulnerable developing regions rather than investing in better working conditions on the ground.',
      signals: ['Ostensibly', 'Notwithstanding', 'while', 'rather than'],
      phrases: [
        {
          term: 'Ostensibly enacted to eradicate',
          role: 'C1-Distanzierung (Skepsis!)',
          roleEn: 'C1 Distancing Marker (Skepticism!)',
          meaning: 'vordergründig / angeblich erlassen, um … auszumerzen',
          meaningEn: 'supposedly / on the surface introduced to eliminate',
          context: '„Ostensibly“ warnt sofort: Der Autor bezweifelt, dass die Praxis das Ziel wirklich erreicht.',
          contextEn: '"Ostensibly" instantly signals the author doubts the law delivers on its promise.'
        },
        {
          term: 'widely touted as a watershed moment',
          role: 'Fremde Meinung (nicht zwingend Autor!)',
          roleEn: 'Attributed Praise (Not Author’s View!)',
          meaning: 'weithin als historischer Wendepunkt angepriesen',
          meaningEn: 'heavily promoted by supporters as a historic turning point',
          context: '„touted as“ zeigt ironische Distanz – gleich folgt das „Aber“.',
          contextEn: '"touted as" carries subtle skepticism—a counterpoint is coming.'
        },
        {
          term: 'Notwithstanding these noble intentions',
          role: 'C1-Konnektor (Einschränkung)',
          roleEn: 'Formal C1 Contrast Connector',
          meaning: 'ungeachtet dieser edlen Absichten',
          meaningEn: 'despite these well-meaning goals',
          context: 'Gehobenes C1-Synonym für „Despite“ – leitet die harte Kritik ein.',
          contextEn: 'Formal equivalent of "Despite", pivoting straight to the author’s real critique.'
        },
        {
          term: 'degenerate into mere box-ticking exercises',
          role: 'Kernkritik 1 (Metapher)',
          roleEn: 'Critique 1 (Idiom)',
          meaning: 'zu bloßem bürokratischem Abhaken verkommen',
          meaningEn: 'turn into superficial paperwork without real-world impact',
          context: 'Firmen füllen nur Formulare aus, ohne vor Ort etwas zu ändern.',
          contextEn: 'Firms focus on formal compliance rather than actual worker welfare.'
        },
        {
          term: 'divest abruptly from vulnerable developing regions',
          role: 'Unbeabsichtigte Nebenwirkung!',
          roleEn: 'Counterproductive Backlash',
          meaning: 'sich abrupt aus verletzlichen Entwicklungsregionen zurückziehen',
          meaningEn: 'pull investments out suddenly from fragile poor economies',
          context: 'Statt Bedingungen zu verbessern, ziehen Konzerne ihr Geld einfach ab.',
          contextEn: 'Fearing legal liability, MNCs exit poor regions instead of upgrading conditions.'
        }
      ],
      sentences: [
        {
          en: 'Ostensibly enacted to eradicate human-rights abuses across global supply chains, mandatory corporate due-diligence laws have been widely touted as a watershed moment for ethical globalization.',
          logic: 'Distanzsignale „Ostensibly“ + „widely touted as“: Der Autor stellt die hohen Erwartungen vor, bleibt aber skeptisch.',
          logicEn: 'Distancing cues ("Ostensibly", "widely touted as") report supporters’ praise while signaling author skepticism.',
          de: 'Verbindliche Lieferkettengesetze, die vordergründig Menschenrechtsverletzungen beseitigen sollen, werden weithin als Wendepunkt angepriesen.',
          enParaphrase: 'Supporters praise supply-chain laws as a breakthrough for ethics, though the author sounds skeptical.'
        },
        {
          en: 'Notwithstanding these noble intentions, empirical studies suggest that compliance regimes frequently degenerate into mere box-ticking exercises, disproportionately burdening medium-sized European suppliers while prompting large multinationals to divest abruptly from vulnerable developing regions rather than investing in better working conditions on the ground.',
          logic: '„Notwithstanding“ dreht die Richtung → 3 Fehlentwicklungen (Bürokratie + KMU-Last + Rückzug aus armen Regionen).',
          logicEn: '"Notwithstanding" pivots to 3 concrete flaws: paperwork compliance + heavy SME burden + abrupt divestment from poor regions.',
          de: 'Ungeachtet guter Absichten verkommen die Regeln oft zu bloßem Abhaken, überlasten europäische Mittelständler und führen zum Rückzug großer Konzerne aus armen Ländern statt zu Verbesserungen vor Ort.',
          enParaphrase: 'Despite good goals, the rules often become mere paperwork, overload mid-sized European firms, and push big MNCs to abandon poor regions instead of fixing them.'
        }
      ],
      germanSummary:
        'Lieferkettengesetze wurden mit dem Ziel erlassen, Menschenrechtsverletzungen zu stoppen, und als Meilenstein gefeiert. Doch trotz guter Absicht führen sie laut Studien oft nur zu bürokratischem Abhaken, überlasten europäische Mittelständler und bringen große Konzerne dazu, sich aus Risikoregionen einfach zurückzuziehen, statt dort Missstände zu beheben.'
    },
    prompt: 'Which statement most accurately captures the author’s nuanced stance and main argument in this C1 passage?',
    promptDe: 'Welche Aussage trifft die differenzierte Haltung (stance) und Argumentation des Autors im C1-Text genau?',
    options: [
      {
        text: 'The author celebrates mandatory supply-chain laws unreservedly as a historic breakthrough that eliminates human-rights abuses.',
        textDe: 'Der Autor feiert Lieferkettengesetze uneingeschränkt als historischen Durchbruch, weil sie Menschenrechtsverletzungen beseitigen.',
        why: 'Classic C1 trap! Missing "Ostensibly" and "widely touted as" mistakes quoted praise for the author’s own opinion.',
        whyDe: 'Klassische C1-Falle! Wer „Ostensibly“ und „widely touted as“ überliest, hält die zitierte Lobeshymne für die Meinung des Autors!'
      },
      {
        text: 'While acknowledging the laws’ good intentions, the author warns that they often create superficial bureaucracy, overload European SMEs, and incentivize harmful divestment from poor regions.',
        textDe: 'Der Autor erkennt die gute Absicht an, kritisiert aber Bürokratie, Überlastung von KMU und schädlichen Rückzug aus armen Regionen.',
        why: 'Spot on! Captures both the measured tone ("noble intentions" vs. "degenerate into") and all three empirical critiques.',
        whyDe: 'Exakt getroffen! Tonfall und alle drei Kritikpunkte sind präzise erfasst.'
      },
      {
        text: 'The author argues that human rights in global supply chains should be ignored altogether because ethical business is impossible.',
        textDe: 'Der Autor fordert, Menschenrechte komplett zu ignorieren, weil ethisches Wirtschaften unmöglich sei.',
        why: 'Too extreme! The author critiques flawed implementation—not the goal of "investing in better working conditions".',
        whyDe: 'Zu extrem! Der Autor kritisiert die schlechte praktische Wirkung, nicht das Ziel besserer Arbeitsbedingungen.'
      },
      {
        text: 'According to the text, medium-sized European suppliers benefit most while large multinationals carry the heaviest burden.',
        textDe: 'Laut Text profitieren vor allem mittelständische europäische Zulieferer, während große Konzerne stark benachteiligt werden.',
        why: 'Reversed! "disproportionately burdening medium-sized European suppliers" means SMEs suffer the heaviest relative load.',
        whyDe: 'Genau falsch herum! Gerade mittelständische Zulieferer werden überproportional belastet.'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Correct answer: B. The author takes a skeptical, nuanced stance: acknowledging good intentions while criticizing box-ticking bureaucracy, disproportionate SME burdens, and counterproductive divestment.',
      shortAnswerDe: 'Richtig ist B: Der Autor würdigt die Absicht, warnt aber vor Bürokratie („box-ticking“), KMU-Überlastung und kontraproduktivem Rückzug (Divestment).',
      steps: [
        'Spot C1 distancing cues immediately: "Ostensibly" and "widely touted as" tell you the praise in sentence 1 is NOT the author’s verdict.',
        'Follow "Notwithstanding" in sentence 2 to locate the author’s real thesis.',
        'Unpack the -ing participles ("burdening…", "prompting…") to list all parallel consequences.',
        'Reject extreme distractors (A, C): C1 academic prose almost always distinguishes noble goals from flawed execution.'
      ],
      stepsDe: [
        'C1-Distanzmarker („Ostensibly“, „widely touted as“) zeigen sofort: Gleich folgt Kritik!',
        'Satz 2 nach „Notwithstanding“ liefert die eigentliche Autorenthese.',
        'Die -ing-Partizipien („burdening“, „prompting“) nennen die parallelen Folgen.',
        'Extreme Antworten (A, C) aussortieren.'
      ],
      contextAnalysis: 'Classic Economist / FT style: a single 49-word sentence packs three distinct effects! Quick decoding trick: circle every -ing participle ("burdening", "prompting", "investing")—each introduces one branch of the argument.',
      contextAnalysisDe: 'In einem 49-Wort-Satz stecken 3 Wirkungen! Trick: Suche die -ing-Verben („burdening“, „prompting“, „investing“) – jedes leitet eine Teilfolge ein.',
      usefulPhrases: [
        'Ostensibly aimed at improving labor standards, rigid due-diligence rules risk triggering unintended divestment.',
        'Notwithstanding their noble objectives, excessive reporting obligations disproportionately burden SMEs.',
        'Rather than withdrawing from vulnerable regions, MNCs should be incentivized to foster local improvements.'
      ],
      examTrap: 'In C1 reading comprehension, options with extreme absolutes ("unreservedly", "ignore altogether", "always") are almost always wrong.',
      examTrapDe: 'Antworten mit Extremen („uneingeschränkt“, „komplett ignorieren“) sind in C1-Aufgaben fast immer falsch!'
    }
  },
  {
    id: 'wgi-10',
    level: 'schwer',
    cefr: 'C1',
    bilingual: true,
    topic: 'VWL: Reshoring & Friendshoring (C1)',
    type: 'open',
    operator: 'Analyze & Explain',
    title: 'Decoding C1 Inversion: Friendshoring—Security at the Price of Inflation?',
    titleDe: 'C1-Inversion knacken: Friendshoring – mehr Sicherheit zum Preis höherer Inflation?',
    context: {
      lang: 'en',
      passage:
        'Not only has geopolitical rivalry exposed the fragility of hyper-efficient "just-in-time" supply chains, but it has also prompted Western governments to subsidize "friendshoring"—the relocation of strategic manufacturing to politically allied nations. Yet economists caution that duplicating production capacity in the name of resilience comes at a steep price: higher unit costs, reduced economies of scale, and protracted inflationary pressure that ultimately falls on households.',
      signals: ['Not only', 'but it has also', 'Yet', 'in the name of', 'ultimately'],
      phrases: [
        {
          term: 'Not only has geopolitical rivalry exposed',
          role: 'C1-Inversion (Betonung!)',
          roleEn: 'C1 Negative Inversion',
          meaning: 'Nicht nur hat geopolitische Rivalität … offengelegt',
          meaningEn: 'Emphatic C1 structure linking TWO major impacts (verb before subject!)',
          context: 'Nach „Not only“ am Satzanfang drehen sich Hilfsverb & Subjekt um – kündigt zwei verbundene Folgen an.',
          contextEn: 'Auxiliary verb ("has") moves before the subject ("geopolitical rivalry") for formal emphasis.'
        },
        {
          term: 'fragility of hyper-efficient',
          role: 'C1-Nominalisierung',
          roleEn: 'C1 Nominalization',
          meaning: 'Anfälligkeit extrem durchoptimierter …',
          meaningEn: 'vulnerability of lean, zero-buffer supply chains to shocks',
          context: 'Just-in-time spart Lagerkosten, bricht aber bei Krisen sofort zusammen.',
          contextEn: 'Means: lean supply chains break easily during geopolitical crises.'
        },
        {
          term: 'duplicating production capacity in the name of resilience',
          role: 'Kern-Mechanismus',
          roleEn: 'Core Cost Mechanism',
          meaning: 'Produktionskapazitäten doppelt aufbauen im Namen der Krisenfestigkeit',
          meaningEn: 'building parallel factories across allied regions to stay crisis-proof',
          context: 'Mehrfach-Fabriken zerstören Größenvorteile.',
          contextEn: 'Splitting production across multiple sites sacrifices volume discounts.'
        },
        {
          term: 'protracted inflationary pressure',
          role: 'Makroökonomische Folge',
          roleEn: 'Macroeconomic Fallout (C1)',
          meaning: 'lang anhaltender Inflationsdruck',
          meaningEn: 'long-lasting upward pressure on consumer prices',
          context: '„protracted“ = langwierig/anhaltend. Am Ende zahlen Haushalte.',
          contextEn: '"protracted" = drawn out over a long time; households pay the bill.'
        }
      ],
      sentences: [
        {
          en: 'Not only has geopolitical rivalry exposed the fragility of hyper-efficient "just-in-time" supply chains, but it has also prompted Western governments to subsidize "friendshoring"—the relocation of strategic manufacturing to politically allied nations.',
          logic: 'C1-Struktur „Not only A, but also B“: Krisenanfälligkeit wurde sichtbar + Staaten subventionieren Friendshoring.',
          logicEn: 'C1 "Not only A, but also B": A = fragility exposed; B = governments fund relocation to allies.',
          de: 'Geopolitische Rivalität hat nicht nur die Anfälligkeit von Just-in-time-Lieferketten offengelegt, sondern auch Subventionen für „Friendshoring“ ausgelöst.',
          enParaphrase: 'Geopolitical tension revealed how fragile lean supply chains are and pushed Western states to fund allied production.'
        },
        {
          en: 'Yet economists caution that duplicating production capacity in the name of resilience comes at a steep price: higher unit costs, reduced economies of scale, and protracted inflationary pressure that ultimately falls on households.',
          logic: '„Yet“ + Doppelpunkt = Zielkonflikt Resilienz vs. Effizienz (3 Kostenpunkte zulasten der Haushalte).',
          logicEn: '"Yet" + colon unpacks the resilience vs. efficiency trade-off: 3 cost drivers ending with households.',
          de: 'Doch Ökonomen warnen vor dem hohen Preis: höhere Stückkosten, geringere Skaleneffekte und anhaltender Inflationsdruck für Haushalte.',
          enParaphrase: 'However, economists warn that duplicate factories raise unit costs, shrink economies of scale, and drive lasting inflation for consumers.'
        }
      ],
      germanSummary:
        'Geopolitische Konflikte zeigen, wie verletzlich globale Just-in-time-Lieferketten sind, weshalb westliche Staaten „Friendshoring“ in befreundete Länder fördern. Ökonomen warnen jedoch vor dem hohen Preis dieser Sicherheit: Doppelstrukturen verringern Skaleneffekte, treiben Stückkosten hoch und sorgen für anhaltende Inflation bei Verbrauchern.'
    },
    prompt: 'Analyze the trade-off between economic efficiency and supply-chain resilience presented in the passage, and explain why private households ultimately bear the costs.',
    promptDe: 'Analysiere den Zielkonflikt zwischen Effizienz und Krisenfestigkeit im Text und erkläre, warum letztlich private Haushalte die Kosten tragen.',
    solution: {
      shortAnswer:
        'Trade-off: Global "just-in-time" supply chains maximize efficiency and economies of scale (low consumer prices), but leave economies exposed to geopolitical shocks. Friendshoring strengthens strategic resilience, yet requires subsidies and duplicate production facilities → reduced economies of scale → higher unit costs → firms pass elevated costs onto consumers via protracted inflation (eroding household purchasing power), while taxpayers also finance state subsidies.',
      shortAnswerDe:
        'Zielkonflikt: Globale Just-in-time-Ketten maximieren Effizienz und Skaleneffekte, sind aber krisenanfällig. Friendshoring erhöht Resilienz, erfordert aber teure Doppelkapazitäten und Subventionen → höhere Stückkosten → höhere Endpreise (Inflationsdruck für Haushalte).',
      checklist: [
        '"Friendshoring" defined accurately in context (relocating strategic manufacturing to politically allied nations)',
        'Efficiency vs. resilience trade-off clearly structured',
        'Causal chain traced: duplicate capacity → lost economies of scale → higher unit costs → consumer price inflation',
        'Household burden explained (higher prices + taxpayer-funded subsidies)'
      ],
      checklistDe: [
        'Begriff „Friendshoring“ im Kontext richtig erklärt',
        'Spannungsfeld Effizienz vs. Resilienz klar herausgearbeitet',
        'Kausalkette erklärt: Doppelkapazitäten → Verlust von Skaleneffekten → höhere Stückkosten → Inflation',
        'Belastung für Haushalte benannt (Preise + Subventionen)'
      ],
      steps: [
        'Unpack sentence 1 ("Not only … but also"): identify the geopolitical driver behind friendshoring.',
        'Use the colon after "steep price:" in sentence 2 to list all three economic costs.',
        'Complete the chain to households: firms pass higher unit costs into retail prices (cost-push inflation), reducing real purchasing power.'
      ],
      stepsDe: [
        'Satz 1 („Not only … but also“) entknoten: geopolitischer Auslöser für Friendshoring.',
        'Satz 2 nach „Yet“ zerlegen: 3 konkrete Kostenpunkte hinter dem Doppelpunkt.',
        'Kausalkette bis zu den Haushalten schließen (höhere Stückkosten → steigende Verbraucherpreise).'
      ],
      contextAnalysis: 'Using a C1 negative inversion yourself in an exam ("Not only does friendshoring raise unit costs, but it also erodes economies of scale") immediately upgrades your language score.',
      contextAnalysisDe: 'Die C1-Inversion „Not only does X…, but it also…“ hebt – selbst aktiv eingesetzt – deine Sprachnote sofort auf C1!',
      usefulPhrases: [
        'Not only does friendshoring raise unit production costs, but it also erodes economies of scale.',
        'Policymakers face a fundamental trade-off between cost efficiency and geopolitical resilience.',
        'Ultimately, protracted inflationary pressures erode the purchasing power of private households.'
      ],
      examTrap: 'Translate "falls on households" idiomatically as "is ultimately borne/paid by consumers"—never literally!',
      examTrapDe: '„falls on households“ bedeutet „fällt den Haushalten zur Last / sie zahlen die Zeche“ – niemals wörtlich übersetzen!'
    }
  },
  {
    id: 'wgi-11',
    level: 'meister',
    cefr: 'C1+',
    bilingual: true,
    topic: 'VWL: Monetary Policy & Business Cycles (C1+)',
    type: 'mc',
    operator: 'Infer & Analyze',
    title: 'C1+ If-less Conditionals: The Central Bank’s Balancing Act (Inflation vs. Recession)',
    titleDe: 'C1+ Bedingung ohne „if“: Der Drahtseilakt der Zentralbank (Inflation vs. Rezession)',
    context: {
      lang: 'en',
      passage:
        'Central bankers currently confront an unenviable balancing act. Were they to tighten monetary policy too aggressively in pursuit of price stability, they could inadvertently tip an already sluggish economy into a deep recession. Conversely, should they cut interest rates prematurely before core inflation is firmly anchored, inflation expectations might become unmoored—a scenario compounded by the fact that monetary adjustments take effect only after considerable and unpredictable time lags.',
      signals: ['Were they to', 'Conversely', 'should they', 'compounded by'],
      phrases: [
        {
          term: 'confront an unenviable balancing act',
          role: 'C1+-Metapher (Dilemma)',
          roleEn: 'C1+ Framing Metaphor',
          meaning: 'stehen vor einem wenig beneidenswerten Drahtseilakt',
          meaningEn: 'face an extremely tricky dilemma where both extremes carry severe risks',
          context: 'Beide möglichen Fehler (zu stark anziehen ODER zu früh senken) sind gefährlich.',
          contextEn: 'Sets up two symmetrical policy risks.'
        },
        {
          term: 'Were they to tighten monetary policy',
          role: 'C1+-Inversion (If-Satz Typ 2 ohne „if“!)',
          roleEn: 'C1+ If-less Conditional (Type 2)',
          meaning: 'Würden sie die Geldpolitik straffen (= If they were to tighten…)',
          meaningEn: 'Means "If they were to raise interest rates / restrict money supply"',
          context: '„tighten“ = Zinsen ERHÖHEN, um Inflation zu bremsen.',
          contextEn: '"Tighten" always means higher rates / tighter credit to cool inflation.'
        },
        {
          term: 'should they cut interest rates prematurely',
          role: 'C1+-Inversion (If-Satz Typ 1 ohne „if“!)',
          roleEn: 'C1+ If-less Conditional (Type 1)',
          meaning: 'Sollten sie die Zinsen verfrüht senken (= If they should cut…)',
          meaningEn: 'Means "If they lower interest rates too early"',
          context: 'Gegen-Szenario nach „Conversely“ (umgekehrt).',
          contextEn: 'Introduces the opposite risk right after "Conversely".'
        },
        {
          term: 'inflation expectations might become unmoored',
          role: 'Zentralbank-Fachbild (C1+)',
          roleEn: 'Central-Banking Metaphor (C1+)',
          meaning: 'Inflationserwartungen könnten außer Kontrolle geraten',
          meaningEn: 'public belief in stable prices could break loose (triggering wage-price spirals)',
          context: 'Verlieren Menschen das Vertrauen in stabile Preise, fordern sie höhere Löhne.',
          contextEn: 'Like a ship slipping its anchor: once expectations rise, inflation feeds itself.'
        },
        {
          term: 'compounded by the fact that',
          role: 'Verstärker (C1+)',
          roleEn: 'C1+ Escalation Phrase',
          meaning: 'noch verschärft durch die Tatsache, dass',
          meaningEn: 'made even harder / worsened by the fact that',
          context: 'Zinsänderungen wirken erst mit langer, ungewisser Zeitverzögerung (time lags)!',
          contextEn: 'Adds the third complicating factor: delayed, unpredictable transmission.'
        }
      ],
      sentences: [
        {
          en: 'Central bankers currently confront an unenviable balancing act.',
          logic: 'Kernthese: Die Zentralbank steckt in einem heiklen Zielkonflikt.',
          logicEn: 'Topic sentence: central banks face a high-stakes dilemma.',
          de: 'Zentralbanker stehen derzeit vor einem wenig beneidenswerten Drahtseilakt.',
          enParaphrase: 'Central banks have to walk a razor-thin line.'
        },
        {
          en: 'Were they to tighten monetary policy too aggressively in pursuit of price stability, they could inadvertently tip an already sluggish economy into a deep recession.',
          logic: 'Risiko 1 („Were they to…“ = If): Zu hohe Zinsen → lahme Wirtschaft rutscht in tiefe Rezession.',
          logicEn: 'Risk 1 ("Were they to…" = If): Over-tightening could push a weak economy into deep recession.',
          de: 'Würden sie die Geldpolitik zu aggressiv straffen, könnten sie eine ohnehin lahme Wirtschaft unbeabsichtigt in eine tiefe Rezession stürzen.',
          enParaphrase: 'If they raise interest rates too aggressively, they risk pushing a weak economy into recession.'
        },
        {
          en: 'Conversely, should they cut interest rates prematurely before core inflation is firmly anchored, inflation expectations might become unmoored—a scenario compounded by the fact that monetary adjustments take effect only after considerable and unpredictable time lags.',
          logic: 'Risiko 2 („Conversely“ + „should they…“): Zu frühe Zinssenkung → Inflationserwartungen laufen aus dem Ruder – verschärft durch Time Lags.',
          logicEn: 'Risk 2 ("Conversely" + "should they…"): Cutting too soon unleashes inflation—made worse by long, uncertain transmission lags.',
          de: 'Senken sie umgekehrt die Zinsen zu früh, könnten die Inflationserwartungen aus dem Ruder laufen – noch verschärft durch lange, unvorhersehbare Wirkungsverzögerungen.',
          enParaphrase: 'On the flip side, cutting rates too early could reignite inflation—and because rate changes work slowly, errors show up too late.'
        }
      ],
      germanSummary:
        'Zentralbanken stecken in einem Dilemma: Erhöhen sie die Zinsen zu stark für Preisstabilität, droht der schwachen Konjunktur eine tiefe Rezession. Senken sie die Zinsen zu früh, droht die Inflation dauerhaft aus dem Ruder zu laufen. Erschwert wird das Ganze dadurch, dass Zinsänderungen erst mit langer, ungewisser Verzögerung in der Wirtschaft ankommen.'
    },
    prompt: 'According to the passage, why do “time lags” make the central bank’s balancing act especially hazardous?',
    promptDe: 'Warum machen die „time lags“ (Zeitverzögerungen) den Drahtseilakt der Zentralbank laut Text besonders schwierig?',
    options: [
      {
        text: 'Because interest-rate changes have no measurable effect on either inflation or economic growth.',
        textDe: 'Weil Zinsänderungen überhaupt keine Wirkung auf Inflation oder Wirtschaftswachstum haben.',
        why: 'False! The text states adjustments "take effect only after considerable… time lags"—they DO work, just slowly.',
        whyDe: 'Falsch! Sie wirken durchaus, aber erst nach erheblicher Verzögerung.'
      },
      {
        text: 'Because policymakers must act today while the full impact on growth and inflation materializes much later and unpredictably, making over- or under-correction hard to detect in time.',
        textDe: 'Weil Entscheidungen heute getroffen werden müssen, ihre volle Wirkung aber erst viel später und schwer planbar eintritt.',
        why: 'Masterful inference! Exactly why "time lags" compound both risks (recession vs. resurgent inflation).',
        whyDe: 'Meisterhaft erfasst! Genau deshalb verschärfen („compounded by“) die Time Lags das Risiko beider Fehler.'
      },
      {
        text: 'Because central banks are legally required to wait until a recession begins before raising rates.',
        textDe: 'Weil die Zentralbank Zinsen immer erst nach einer Rezession erhöhen darf.',
        why: 'False! Not stated anywhere—and rates are cut, not raised, during recessions.',
        whyDe: 'Falsch! Steht nicht im Text und wäre geldpolitisch genau falsch herum.'
      },
      {
        text: 'Because households immediately mistake interest-rate cuts for higher income taxes.',
        textDe: 'Weil private Haushalte Zinssenkungen sofort mit höheren Steuern verwechseln.',
        why: 'False! Taxes are not mentioned anywhere in the passage.',
        whyDe: 'Falsch! Steuern werden im gesamten Absatz gar nicht erwähnt.'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Correct answer: B. Because monetary policy acts with "considerable and unpredictable time lags", central bankers cannot see right away whether they have over-tightened (causing recession) or loosened too soon (reigniting inflation).',
      shortAnswerDe: 'Richtig ist B: Durch lange, schwer planbare Wirkungsverzögerungen erkennen Zentralbanken erst viel zu spät, ob sie zu stark gebremst oder zu früh gelockert haben.',
      steps: [
        'Decode both C1+ if-less conditionals: "Were they to tighten…" (= If they tightened) vs. "should they cut…" (= If they cut).',
        'Note "compounded by" (= worsened by): delayed transmission turns steering the economy into piloting a supertanker in fog.',
        'Macro link (Magic Square): Classic conflict between price stability and economic growth / high employment.'
      ],
      stepsDe: [
        'Beide C1+-Inversionen entknoten („Were they to…“ und „should they…“).',
        '„compounded by“ zeigt: Time Lags machen die Steuerung extrem fehleranfällig.',
        'VWL-Bezug: Zielkonflikt Preisniveaustabilität vs. Wachstum/Beschäftigung.'
      ],
      contextAnalysis: 'Memorize these two high-frequency C1+ structures:\n• "Were [subject] to [verb]…" = If [subject] [verb]…\n• "Should [subject] [verb]…" = If [subject] should [verb]…',
      contextAnalysisDe: 'Merke dir beide C1+-Inversionen:\n• „Were [Subjekt] to [Verb]…“ = If …\n• „Should [Subjekt] [Verb]…“ = Falls …',
      usefulPhrases: [
        'Central banks face a delicate trade-off between curbing entrenched inflation and avoiding a recession.',
        'Were policymakers to cut rates prematurely, inflation expectations might become unmoored.',
        'This dilemma is compounded by the considerable time lags inherent in monetary transmission.'
      ],
      examTrap: 'Watch "sluggish" (weak/slow) and "tighten" (raise interest rates, NOT lower them!). Misreading "tighten" reverses the entire economic argument.',
      examTrapDe: 'Achte auf „sluggish“ (träge/lahm) und „tighten“ (straffen = Zinsen HOCH, nicht runter!).'
    }
  },
  {
    id: 'wgi-12',
    level: 'meister',
    cefr: 'C1+',
    bilingual: true,
    topic: 'BPE 7 / VWL: Global Minimum Tax & Tech MNCs (C1+)',
    type: 'open',
    operator: 'Evaluate',
    title: 'C1+ Essay Case: Digital Multinationals, Profit Shifting & the 15% OECD Minimum Tax',
    titleDe: 'C1+ Essay-Fallstudie: Digitale Konzerne, Gewinnverlagerung & OECD-Mindeststeuer',
    context: {
      lang: 'en',
      passage:
        'By shifting intellectual property and licensing rights to low-tax jurisdictions, digital multinationals have long been able to decouple where they generate revenues from where they declare profits, steadily eroding national tax bases. The OECD’s 15% global minimum corporate tax represents a landmark attempt to curb such profit shifting—albeit an imperfect one, as critics point to persistent loopholes, implementation delays, and fierce resistance from smaller economies that rely on competitive tax rates to attract foreign capital.',
      signals: ['By shifting', 'steadily eroding', 'albeit', 'as'],
      phrases: [
        {
          term: 'decouple where they generate revenues from where they declare profits',
          role: 'C1+-Kernmechanismus',
          roleEn: 'Core Profit-Shifting Mechanism',
          meaning: 'Ort der Umsätze vom Ort der Gewinnversteuerung entkoppeln',
          meaningEn: 'separate the countries where sales happen from where taxable profits are booked',
          context: 'Kunden kaufen in Deutschland, aber der Gewinn landet über Lizenzen in einer Steueroase.',
          contextEn: 'Sales happen in high-tax markets, while licensing fees move profits into tax havens.'
        },
        {
          term: 'steadily eroding national tax bases',
          role: 'Folge für Staaten',
          roleEn: 'Fiscal Damage',
          meaning: 'nationale Steuerbemessungsgrundlagen schrittweise aushöhlen',
          meaningEn: 'gradually shrinking the pool of corporate income countries can tax',
          context: 'Staaten verlieren Mittel für Bildung, Infrastruktur und Sozialsysteme.',
          contextEn: 'Leaves governments with less revenue for public infrastructure and schools.'
        },
        {
          term: 'curb such profit shifting—albeit an imperfect one',
          role: 'Nuancierte C1+-Bewertung',
          roleEn: 'Nuanced C1+ Thesis',
          meaning: 'Gewinnverlagerung eindämmen – wenn auch unvollkommen',
          meaningEn: 'restrain tax avoidance—even though the solution has clear flaws',
          context: '„curb“ = eindämmen; „albeit“ = obgleich/wenn auch → Vorlage für Pro & Kontra!',
          contextEn: '"curb" = restrain; "albeit" = although—signals balanced pros and cons.'
        },
        {
          term: 'rely on competitive tax rates to attract foreign capital',
          role: 'Perspektive kleiner Länder',
          roleEn: 'Counter-Perspective (Small States)',
          meaning: 'auf niedrige Steuersätze angewiesen sind, um Kapital anzuziehen',
          meaningEn: 'depend on low corporate taxes as a key tool to lure FDI',
          context: 'Erklärt den Widerstand kleinerer Staaten (z. B. Irland).',
          contextEn: 'Explains why smaller nations without huge home markets resist tax harmonization.'
        }
      ],
      sentences: [
        {
          en: 'By shifting intellectual property and licensing rights to low-tax jurisdictions, digital multinationals have long been able to decouple where they generate revenues from where they declare profits, steadily eroding national tax bases.',
          logic: 'Mittel („By shifting…“) → Mechanismus („decouple revenues from profits“) → Schaden („eroding tax bases“).',
          logicEn: 'Method ("By shifting…") → mechanism (decoupling sales from profits) → fiscal harm (eroding tax bases).',
          de: 'Indem sie Patente und Lizenzrechte in Niedrigsteuerländer verlagern, entkoppeln digitale Konzerne Umsatzort und Steuerort und höhlen nationale Steuerbasen aus.',
          enParaphrase: 'Tech giants move patents to tax havens so profits are taxed far from where customers actually pay, draining state budgets.'
        },
        {
          en: 'The OECD’s 15% global minimum corporate tax represents a landmark attempt to curb such profit shifting—albeit an imperfect one, as critics point to persistent loopholes, implementation delays, and fierce resistance from smaller economies that rely on competitive tax rates to attract foreign capital.',
          logic: 'Lösung (15 % OECD-Steuer) + Einschränkung („albeit an imperfect one“) + 3 Gründe hinter „as“ (= weil).',
          logicEn: 'Solution (15% global floor) + caveat ("albeit imperfect") + 3 reasons after "as" (= because).',
          de: 'Die 15-%-OECD-Mindeststeuer ist ein wegweisender Versuch dagegen – bleibt aber wegen Schlupflöchern, Verzögerungen und Widerstand kleinerer Staaten unvollkommen.',
          enParaphrase: 'The OECD’s 15% floor is a major step against tax avoidance, yet loopholes, delays, and pushback from smaller countries limit its reach.'
        }
      ],
      germanSummary:
        'Digitale Konzerne verlagern Patente und Lizenzrechte in Niedrigsteuerländer und trennen so den Ort ihrer Verkäufe vom Ort ihrer Steuerzahlung, was staatliche Steuereinnahmen aushöhlt. Die globale OECD-Mindeststeuer von 15 % ist ein wichtiger Schritt dagegen – bleibt aber unvollkommen wegen Schlupflöchern, verzögerter Umsetzung und Widerstand kleinerer Staaten, die niedrige Steuern als Standortvorteil nutzen.'
    },
    prompt: 'Evaluate the effectiveness and fairness of a 15% global minimum corporate tax. Structure your C1 response clearly (thesis, arguments in favor, limitations/counter-arguments, justified conclusion) referring closely to the text.',
    promptDe: 'Beurteile Wirksamkeit und Fairness einer globalen Mindeststeuer von 15 %. Gliedere klar (These, Pro, Kontra/Grenzen, begründetes Fazit) mit engem Textbezug.',
    solution: {
      shortAnswer:
        'Balanced C1+ Evaluation: The OECD’s 15% minimum tax marks a historic breakthrough against the fiscal "race to the bottom", helping level the playing field between tech multinationals and domestic SMEs while stabilizing public budgets. In practice, however, persistent loopholes, uneven enforcement, and the legitimate concern of smaller economies losing a vital FDI lever dilute its immediate impact. On balance, an imperfect global floor still far outperforms unchecked tax competition—provided loopholes are closed iteratively.',
      shortAnswerDe:
        'Differenziertes C1-Fazit: Die 15-%-OECD-Mindeststeuer ist ein wichtiger Schritt gegen Steuerdumping und schützt faire Wettbewerbsbedingungen für lokale KMU. Schlupflöcher, Verzögerungen und Standort-Interessen kleinerer Länder bremsen die Wirkung – dennoch ist eine unvollkommene Untergrenze deutlich besser als ungezügeltes Steuerdumping.',
      checklist: [
        'Profit-shifting mechanism explained accurately (IP/licensing rights → decoupling revenues from taxable profits)',
        'Strengths outlined (curbs race to the bottom, fairer competition for domestic firms, protects public budgets)',
        'Limitations & smaller-economy perspective integrated (loopholes, delays, losing tax competitiveness to attract FDI)',
        'C1 structure & formal connectors used (While…, Notwithstanding…, On balance…) leading to a reasoned verdict'
      ],
      checklistDe: [
        'Mechanismus der Gewinnverlagerung präzise erklärt (Lizenzen → Entkopplung Umsatz/Steuerort)',
        'Stärken genannt (Bremse für Steuerdumping, fairer Wettbewerb, Schutz öffentlicher Haushalte)',
        'Schwächen & Perspektive kleiner Staaten eingebaut (Schlupflöcher, Verzögerungen, Standortwettbewerb)',
        'Klare C1-Struktur & begründetes Schlussurteil formuliert'
      ],
      steps: [
        'Introduction: Frame the problem ("decoupling revenues from taxable profits") and state a nuanced guiding thesis.',
        'Paragraph 1 (Pros): Fiscal fairness, funding public goods (education/infrastructure), curbing tax havens.',
        'Paragraph 2 (Cons & Counter-Perspective): Loopholes, uneven global rollout, and why smaller economies view tax competition as a legitimate development lever.',
        'Conclusion ("Evaluate"): Weigh both sides—imperfect multilateral floor > unchecked race to the bottom.'
      ],
      stepsDe: [
        'Einleitung: Problem der Gewinnverlagerung umreißen & Leitfrage stellen.',
        'Pro: Steuergerechtigkeit, Finanzierung öffentlicher Güter, Ende extremer Steueroasen.',
        'Kontra/Grenzen: Schlupflöcher, Umsetzungslücken & Perspektive kleiner Volkswirtschaften.',
        'Schlussurteil: Abwägung und klares Fazit.'
      ],
      contextAnalysis: 'Notice the sleek C1 opening "By + -ing …, [subject] has been able to …" in sentence 1—it packs method and effect into one smooth clause. Reusing this pattern in your own essays immediately raises stylistic precision.',
      contextAnalysisDe: 'Die C1-Struktur „By + -ing …, [Subjekt] has been able to …“ verbindet Mittel und Wirkung elegant – perfekt für eigene Klausur-Einleitungen!',
      usefulPhrases: [
        'By shifting intangible assets to low-tax jurisdictions, tech giants erode domestic tax bases.',
        'While the 15% floor marks a watershed in multilateral cooperation, persistent loopholes dilute its impact.',
        'From the perspective of smaller economies, harmonizing tax rates curtails a vital lever for attracting FDI.',
        'On balance, an imperfect global minimum tax still outperforms an unchecked race to the bottom.'
      ],
      examTrap: 'Never ignore the smaller economies’ viewpoint! True C1 evaluation captures the tension between tax fairness and legitimate location competitiveness.',
      examTrapDe: 'Vergiss niemals die Perspektive kleinerer Länder! Ein echtes C1-Urteil beleuchtet den Konflikt zwischen Steuergerechtigkeit und Standortwettbewerb.'
    }
  }
];
