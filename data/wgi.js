/* ==========================================================================
   Internationale Wirtschaft (WGI - Klasse 12 / J1 - Bilingual)
   Schwerpunkt: Schweres englisches Textverständnis, Kontext, Signalwörter,
   Ursache-Wirkung-Ketten & typische BW-Klausur-Operatoren.
   ========================================================================== */
window.WGIData = window.WGIData || { subjects: [], tasksBySubject: {}, guidesBySubject: {} };

window.WGIData.guidesBySubject.wgi = {
  title: 'C1 / C1+ Wirtschaftstexte knacken: Kontext, Tonfall & Schachtelsätze',
  intro: 'In WGI-Klausuren ab Klasse 12 bewegen sich die Originaltexte (z. B. Economist, Financial Times, OECD) auf mindestens C1-Niveau. Typische Stolpersteine sind nicht einzelne Wörter, sondern versteckte Autorenhaltung („ostensibly“, „far from“), Inversionen ohne „if“ („Were governments to…“) und dichte Nominalisierungen. Diese Methode macht sie sofort durchschaubar.',
  strategySteps: [
    {
      title: '1. Signalwörter & Distanzmarker zuerst scannen',
      detail: 'Markiere vor dem Übersetzen Wörter wie however, notwithstanding, ostensibly, albeit, far from, thereby. Sie zeigen dir sofort: Kommt ein Gegensatz, eine versteckte Kritik des Autors oder eine Ursache-Wirkung-Kette?'
    },
    {
      title: '2. Schachtelsätze & Inversionen entknoten',
      detail: 'C1-Texte starten oft mit Partizipien („Faced with…“, „Having underestimated…“) oder Inversionen („Not only do tariffs…“, „Were central banks to…“). Wandle sie im Kopf sofort in normale Sätze um: „Because they faced…“ / „If central banks were to…“.'
    },
    {
      title: '3. Nominalisierungen wieder in Verben verwandeln',
      detail: 'C1-Wirtschaftsenglisch stapelt Substantive (z. B. „the protracted erosion of price competitiveness“). Übersetze das Haupt-Substantiv als Verb: „dass die preisliche Wettbewerbsfähigkeit immer weiter schwindet“ – sofort wird der Sinn klar!'
    },
    {
      title: '4. Autorenhaltung vs. fremde Meinung trennen',
      detail: 'Prüfe immer: Spricht der Autor selbst – oder zitiert er nur Befürworter („Proponents contend…“, „widely touted as…“), um sie im nächsten Halbsatz mit „yet / however / scarcely“ zu widerlegen?'
    }
  ],
  connectors: [
    {
      category: 'C1 Distanzierung & versteckte Kritik',
      words: 'ostensibly · widely touted as · far from · scarcely · proponents contend … yet',
      effect: 'Achtung C1-Falle! Der Autor stimmt dem ersten Teil NICHT zu – „ostensibly“ = angeblich/vordergründig, „far from“ = weit davon entfernt, „scarcely“ = kaum/keineswegs!',
      example: 'Ostensibly designed to protect consumers, the regulation scarcely addresses the underlying market monopoly.'
    },
    {
      category: 'C1 Inversion & Bedingung ohne „if“',
      words: 'Not only does … but also · Were … to … · Should … persist · Notwithstanding',
      effect: '„Were governments to cut…“ heißt schlicht „If governments cut…“! „Notwithstanding“ heißt „ungeachtet / trotz“. Sehr häufig in C1-/Abitur-Texten!',
      example: 'Were central banks to raise rates prematurely, they might inadvertently tip the economy into recession.'
    },
    {
      category: 'Gegensatz / Einschränkung (Richtungswechsel)',
      words: 'whereas · however · nevertheless · albeit · at the expense of · despite',
      effect: 'Die zweite Satzhälfte dreht oder schränkt die erste massiv ein. „albeit“ = wenn auch / obgleich; „at the expense of“ = auf Kosten von.',
      example: 'Domestic wages rose steadily, albeit at the expense of international price competitiveness.'
    },
    {
      category: 'Ursache → Folge & Abwägung',
      words: 'thereby exacerbating · stems from · triggers · offset by · outweighed by · provided that',
      effect: '„thereby exacerbating“ = wodurch … noch verschärft wird; „offset by“ = ausgeglichen durch; „provided that“ = vorausgesetzt, dass.',
      example: 'Supply bottlenecks persisted, thereby exacerbating inflationary pressures across downstream industries.'
    }
  ],
  operators: [
    { op: 'Outline / Summarize', meaning: 'Kernaussagen strukturiert & in eigenen Worten knapp wiedergeben (keine eigene Meinung, keine Zitate abschreiben).' },
    { op: 'Explain', meaning: 'Zusammenhänge verdeutlichen: Ursache → Mechanismus → Wirkung (C1-Konnektoren: stems from, triggers, thereby leading to).' },
    { op: 'Analyze / Examine', meaning: 'Text systematisch zerlegen: Argumentationsstruktur, Autorenhaltung, wirtschaftliche/soziale Folgen sauber trennen.' },
    { op: 'Discuss / Evaluate', meaning: 'Beide Seiten (Chancen UND Risiken / Pro UND Kontra) differenziert abwägen („While it is undeniable that…, this must be weighed against…“) + klares begründetes Fazit!' }
  ]
};

window.WGIData.tasksBySubject.wgi = [
  {
    id: 'wgi-1',
    level: 'schulniveau',
    cefr: 'B2+/C1',
    topic: 'BPE 7: Multinational Companies (MNCs)',
    type: 'mc',
    operator: 'Comprehension',
    title: 'Warum expandieren Unternehmen ins Ausland? (Gegensatz im Satz erkennen)',
    context: {
      lang: 'en',
      passage:
        'Historically, European manufacturers moved production abroad primarily to cut labor costs. However, in recent years, many multinational companies have shifted their focus toward market-seeking investments in Asia, as saturated domestic markets leave little room for further growth.',
      signals: ['Historically', 'However', 'as'],
      phrases: [
        {
          term: 'primarily to cut labor costs',
          role: 'Ursprüngliches Motiv (Kosten)',
          meaning: 'hauptsächlich, um Lohnkosten zu senken',
          context: 'Zusammen mit „Historically“ zeigt das: Das war FRÜHER der Hauptgrund – gleich kommt eine Veränderung!'
        },
        {
          term: 'shifted their focus toward',
          role: 'Richtungswechsel',
          meaning: 'haben ihren Schwerpunkt verlagert hin zu',
          context: 'Wichtig für den Zusammenhang: Die Strategie hat sich gewandelt, nicht einfach nur erweitert.'
        },
        {
          term: 'market-seeking investments',
          role: 'WGI-Fachkonzept',
          meaning: 'marktorientierte Investitionen (Absatzmärkte erschließen)',
          context: 'Gegensatz zu kostenorientierten (efficiency-seeking) Investitionen: Es geht um neue Kunden vor Ort.'
        },
        {
          term: 'saturated domestic markets',
          role: 'Ursache (hinter „as“)',
          meaning: 'gesättigte Heimatmärkte',
          context: 'Erklärt das WARUM: Im eigenen Land kaufen die Kunden kaum noch mehr, also braucht das Unternehmen Wachstum anderswo.'
        }
      ],
      sentences: [
        {
          en: 'Historically, European manufacturers moved production abroad primarily to cut labor costs.',
          logic: 'Zeit-Signal „Historically“ = Ausgangslage früher (Kostenmotiv).',
          de: 'Früher verlagerten europäische Hersteller ihre Produktion vor allem ins Ausland, um Lohnkosten zu sparen.'
        },
        {
          en: 'However, in recent years, many multinational companies have shifted their focus toward market-seeking investments in Asia, as saturated domestic markets leave little room for further growth.',
          logic: '„However“ dreht die Richtung (früher vs. heute) + „as“ (= weil) nennt den konkreten Grund.',
          de: 'In den letzten Jahren verlagern viele Konzerne ihren Fokus jedoch auf marktorientierte Investitionen in Asien, weil die gesättigten Heimatmärkte kaum noch Wachstum zulassen.'
        }
      ],
      germanSummary:
        'Früher gingen europäische Firmen vor allem wegen niedriger Lohnkosten ins Ausland. Heute investieren viele Konzerne dagegen verstärkt in Asien, um neue Absatzmärkte zu gewinnen – denn die eigenen Heimatmärkte sind gesättigt und bieten kaum noch Wachstum.'
    },
    prompt: 'Welche Schlussfolgerung gibt den genauen Zusammenhang des Textes richtig wieder?',
    options: [
      {
        text: 'Europäische Konzerne investieren heute in Asien ausschließlich, weil dort die Löhne weiter gefallen sind.',
        why: 'Falsch! Das übersieht das Signalwort „However“ – Lohnkosten waren das Motiv „Historically“ (früher), nicht der neue Schwerpunkt.'
      },
      {
        text: 'Weil die Heimatmärkte kaum noch wachsen, verlagert sich der Schwerpunkt vieler MNCs von reiner Kostensenkung hin zur Erschließung neuer Absatzmärkte.',
        why: 'Genau richtig! Du hast sowohl den Wandel („Historically … However“) als auch die Begründung („as saturated domestic markets…“) korrekt verknüpft.'
      },
      {
        text: 'Europäische Hersteller schließen ihre Werke in Asien, weil der asiatische Markt inzwischen gesättigt ist.',
        why: 'Falsch! „domestic markets“ sind die Heimatmärkte (Europa), nicht die asiatischen Märkte.'
      },
      {
        text: 'Multinationale Unternehmen verzichten in Zukunft komplett auf ausländische Standorte.',
        why: 'Falsch! Sie investieren weiterhin im Ausland – nur mit einem anderen Hauptmotiv.'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Richtig ist B: Der Hauptgrund für Auslandsinvestitionen verschiebt sich von Kostensenkung (früher) hin zu Markterschließung (heute), weil die Heimatmärkte gesättigt sind.',
      steps: [
        'Signalwort „Historically“ im 1. Satz zeigt: Es geht zunächst um die Vergangenheit (Lohnkosten senken).',
        'Signalwort „However“ zu Beginn des 2. Satzes kündigt den Gegensatz/Wandel in der Gegenwart an.',
        'Nach dem Komma folgt „as“ (hier = „weil“, nicht „als“!) und liefert die Ursache: gesättigte Heimatmärkte („saturated domestic markets“).'
      ],
      contextAnalysis:
        'Das kleine Wort „as“ bedeutet in englischen Wirtschaftstexten extrem oft „weil / da“ (Ursache!). Zusammen mit „However“ bildet der Text eine klassische Kontrast-Struktur: Früher (Kostenmotiv) → Heute (Marktmotiv) → Grund (gesättigter Heimatmarkt).',
      usefulPhrases: [
        'Historically, firms prioritized cost reduction; however, today they focus on…',
        'This strategic shift is driven by saturated domestic markets.',
        'As domestic demand stagnates, MNCs seek growth in emerging markets.'
      ],
      examTrap:
        'Verwechsle „domestic market“ (Heimatmarkt) niemals mit „foreign/host market“ (Auslands-/Zielmarkt) – und lies „as“ vor einem Nebensatz immer auf die Bedeutung „weil“ gegen!'
    }
  },
  {
    id: 'wgi-2',
    level: 'schulniveau',
    topic: 'BPE 6: Gesellschaftsrecht (Rechtsformen)',
    type: 'open',
    operator: 'Begründen Sie',
    title: 'Wachsendes Start-up: OHG oder GmbH? (Haftung & Kapital im Fall)',
    context: {
      lang: 'de',
      passage:
        'Die beiden Gründerinnen Lea und Mira entwickeln nachhaltige Verpackungen in Ludwigsburg. Bisher führten sie eine OHG. Nun möchte ein großer Handelskonzern einsteigen, und sie müssen eine neue Maschine für 350.000 € über einen Bankkredit finanzieren. Beide haben mittlerweile privates Wohneigentum, das sie auf keinen Fall riskieren möchten.',
      signals: ['OHG', '350.000 €', 'auf keinen Fall riskieren'],
      phrases: [
        {
          term: 'OHG',
          role: 'Personengesellschaft',
          meaning: 'Offene Handelsgesellschaft',
          context: 'Alle Gesellschafter haften unmittelbar, unbeschränkt (auch mit Privatvermögen!) und gesamtschuldnerisch.'
        },
        {
          term: 'privates Wohneigentum',
          role: 'Haftungsrisiko im Fall',
          meaning: 'Privatvermögen der Gründerinnen',
          context: 'Schlüsselhinweis im Falltext: Die unbeschränkte Haftung der OHG passt nicht mehr zum Sicherheitswunsch!'
        }
      ],
      sentences: [],
      germanSummary: ''
    },
    prompt: 'Empfiehl eine passende Rechtsform (GmbH oder Beibehaltung der OHG) und begründe deine Entscheidung anhand der Informationen aus dem Fall (Haftung, Stammkapital, Kreditwürdigkeit).',
    solution: {
      shortAnswer: 'Empfehlung: Umwandlung in eine GmbH (Gesellschaft mit beschränkter Haftung), da das private Wohneigentum bei der riskanten 350.000-€-Investition geschützt werden muss.',
      checklist: [
        'Klare Empfehlung für die GmbH (statt OHG) ausgesprochen',
        'Haftungsunterschied konkret auf das private Wohneigentum bezogen (OHG = unbeschränkt/privat vs. GmbH = auf Gesellschaftsvermögen beschränkt)',
        'Mindeststammkapital der GmbH (25.000 €) erwähnt',
        'Kreditwürdigkeit/Einschränkung angesprochen (Banken verlangen bei GmbH oft trotzdem persönliche Bürgschaften)'
      ],
      steps: [
        'Ausgangslage analysieren: Hoher Kreditbedarf (350.000 €) + klares Ziel „Privatvermögen nicht riskieren“.',
        'OHG prüfen: In der OHG haften Lea und Mira unbeschränkt (also auch mit ihren Häusern), unmittelbar und gesamtschuldnerisch → zu riskant!',
        'GmbH prüfen: Juristische Person; Haftung grundsätzlich auf das Gesellschaftsvermögen beschränkt (Stammkapital mind. 25.000 €). Zudem erleichtert eine GmbH die Beteiligung eines externen Investors.',
        'Praxis-Einschränkung (gibt Extrapunkte!): Bei 350.000 € Kredit prüft die Bank die Sicherheiten genau und könnte dennoch eine private Bürgschaft verlangen.'
      ],
      contextAnalysis:
        'In Rechtsform-Aufgaben reicht es in der J1 nicht, Definitionen herunterzuschreiben. Jeder Fachbegriff („unbeschränkte Haftung“) muss direkt mit einem Detail aus dem Falltext („privates Wohneigentum“, „350.000-€-Maschine“) verknüpft werden.',
      usefulPhrases: [],
      examTrap:
        'Vergiss niemals den Hinweis auf die Bankpraxis: Eine GmbH begrenzt zwar die gesetzliche Haftung, aber bei hohen Krediten sinkt dadurch oft die Kreditwürdigkeit im Vergleich zur OHG!'
    }
  },
  {
    id: 'wgi-3',
    level: 'schwer',
    cefr: 'C1',
    topic: 'BPE 7: Multinational Companies (MNCs)',
    type: 'mc',
    operator: 'Analyze',
    title: 'Host Country Dilemma: Wann täuscht das positive Job-Wachstum?',
    context: {
      lang: 'en',
      passage:
        'Although foreign direct investment (FDI) by multinational corporations frequently creates thousands of factory jobs in developing host countries, the long-term economic benefit is often overestimated. A large share of the generated profits is repatriated to the home country rather than reinvested locally, while domestic small businesses struggle to survive at the expense of local market diversity.',
      signals: ['Although', 'often overestimated', 'rather than', 'while', 'at the expense of'],
      phrases: [
        {
          term: 'foreign direct investment (FDI)',
          role: 'WGI-Kernbegriff',
          meaning: 'Ausländische Direktinvestitionen (z. B. Bau einer Fabrik im Zielland)',
          context: 'Langfristige Beteiligung eines Konzerns im Gastland (host country) – nicht nur kurzfristiger Aktienkauf.'
        },
        {
          term: 'is often overestimated',
          role: 'Kernaussage / Bewertung',
          meaning: 'wird häufig überschätzt',
          context: 'Der Autor warnt: Der tatsächliche langfristige Nutzen ist kleiner als viele denken!'
        },
        {
          term: 'profits is repatriated',
          role: 'Kritischer Mechanismus',
          meaning: 'Gewinne werden ins Heimatland zurückgeführt (abgezogen)',
          context: 'Erklärt, WARUM der Nutzen begrenzt bleibt: Das verdiente Geld bleibt nicht im Gastland.'
        },
        {
          term: 'rather than reinvested locally',
          role: 'Gegensatz / Kontrast',
          meaning: 'anstatt vor Ort wieder investiert zu werden',
          context: '„rather than“ stellt dem tatsächlichen Verhalten die verpasste positive Alternative gegenüber.'
        },
        {
          term: 'at the expense of local market diversity',
          role: 'Negative Nebenfolge',
          meaning: 'auf Kosten der lokalen Marktvielfalt',
          context: 'Zeigt die Kehrseite: Große MNCs verdrängen lokale Kleinbetriebe (crowding-out effect).'
        }
      ],
      sentences: [
        {
          en: 'Although foreign direct investment (FDI) by multinational corporations frequently creates thousands of factory jobs in developing host countries, the long-term economic benefit is often overestimated.',
          logic: '„Although“ = Einräumung eines Vorteils (Jobs), ABER der Hauptsatz danach bringt die eigentliche Kritik („is often overestimated“)!',
          de: 'Obwohl ausländische Direktinvestitionen von Konzernen oft tausende Fabrikarbeitsplätze in Entwicklungs-Gastländern schaffen, wird der langfristige wirtschaftliche Nutzen häufig überschätzt.'
        },
        {
          en: 'A large share of the generated profits is repatriated to the home country rather than reinvested locally, while domestic small businesses struggle to survive at the expense of local market diversity.',
          logic: 'Nennt 2 konkrete Beweise für die Kritik, verbunden durch „rather than“ (Gegensatz) und „while“ (gleichzeitiger Nachteil).',
          de: 'Ein großer Teil der erzielten Gewinne wird ins Heimatland abgezogen, statt vor Ort reinvestiert zu werden, während heimische Kleinbetriebe ums Überleben kämpfen – auf Kosten der lokalen Marktvielfalt.'
        }
      ],
      germanSummary:
        'Zwar schaffen Direktinvestitionen großer Konzerne im Gastland viele Arbeitsplätze, doch der langfristige Nutzen wird oft überschätzt: Ein Großteil der Gewinne fließt ins Heimatland ab, statt vor Ort zu bleiben, und gleichzeitig werden lokale Kleinunternehmen verdrängt.'
    },
    prompt: 'Warum bewertet der Autor den langfristigen Nutzen von FDI im Text kritisch – trotz der neu geschaffenen Arbeitsplätze?',
    options: [
      {
        text: 'Weil Konzerne im Gastland grundsätzlich gar keine Arbeitsplätze schaffen.',
        why: 'Falsch! Im „Although“-Nebensatz bestätigt der Text ausdrücklich, dass tausende Fabrikjobs entstehen.'
      },
      {
        text: 'Weil Gewinne überwiegend ins Heimatland abfließen und lokale Kleinbetriebe verdrängt werden, was die wirtschaftliche Basis vor Ort schwächt.',
        why: 'Volltreffer! Beide Kritikpunkte aus Satz 2 („repatriated“ + „domestic small businesses struggle“) sind sauber im Zusammenhang erfasst.'
      },
      {
        text: 'Weil die Regierungen der Gastländer verbieten, Gewinne vor Ort zu reinvestieren.',
        why: 'Falsch! Von einem staatlichen Verbot steht nichts im Text – es ist eine Entscheidung der Konzerne.'
      },
      {
        text: 'Weil die Heimatländer der Konzerne durch die Investitionen in eine Rezession rutschen.',
        why: 'Falsch! Der Text analysiert die Folgen für das Gastland („developing host countries“), nicht eine Rezession im Heimatland.'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Richtig ist B: Trotz kurzfristiger Arbeitsplätze fließen Gewinne ins Heimatland ab (Profit Repatriation) und heimische Kleinbetriebe werden verdrängt.',
      steps: [
        'Achte auf die Satz-Architektur mit „Although A, B“: Teil A (viele Fabrikjobs) ist nur das Zugeständnis; Teil B („long-term benefit is often overestimated“) ist die Hauptthese des Autors!',
        'Satz 2 begründet diese Hauptthese mit zwei parallelen Effekten: (1) Kapitalabfluss durch „repatriated profits“, (2) Verdrängung lokaler Konkurrenz („struggle to survive“).',
        'Ausschließen der Fallen: Antwort A widerspricht Satz 1; Antworten C und D erfinden Dinge, die nicht im Text stehen.'
      ],
      contextAnalysis:
        'Super wichtig für schwere englische Klausurtexte: Sobald ein Satz mit „Although / While / Even though“ beginnt, steht die EIGENTLICHE Aussage fast immer erst NACH dem Komma! Wer nur die erste Satzhälfte überfliegt, versteht genau das Gegenteil.',
      usefulPhrases: [
        'Although FDI generates employment, its long-term impact is limited by profit repatriation.',
        'Local SMEs are crowded out at the expense of market diversity.',
        'Consequently, the host country may become economically dependent on foreign corporations.'
      ],
      examTrap:
        'Viele Schüler sehen „creates thousands of jobs“ und kreuzen eine rein positive Deutung an. Merksatz: Nach „Although…“ kommt IMMER das „Aber“!'
    }
  },
  {
    id: 'wgi-4',
    level: 'schwer',
    cefr: 'C1',
    topic: 'BPE 8: HR Management in MNCs',
    type: 'open',
    operator: 'Explain',
    title: 'Expatriates vs. Local Managers: Kontrollwunsch vs. Demotivation',
    context: {
      lang: 'en',
      passage:
        'When establishing a new subsidiary in Brazil, a German automotive supplier decided to fill all senior management positions with expatriates from its headquarters. While this ethnocentric approach ensured smooth communication with headquarters and strict adherence to corporate standards, it inadvertently alienated local high-potential employees, who saw no realistic career path within the company.',
      signals: ['While', 'inadvertently', 'no realistic career path'],
      phrases: [
        {
          term: 'subsidiary',
          role: 'Unternehmensstruktur',
          meaning: 'Tochtergesellschaft im Ausland',
          context: 'Die neue Niederlassung in Brasilien gehört zum deutschen Mutterkonzern (headquarters).'
        },
        {
          term: 'ethnocentric approach',
          role: 'HR-Strategie (EPRG-Modell)',
          meaning: 'ethnozentrische Besetzungsstrategie',
          context: 'Schlüsselpositionen im Ausland werden mit Führungskräften aus dem Heimatland (Expatriates) besetzt.'
        },
        {
          term: 'strict adherence to corporate standards',
          role: 'Vorteil für Zentrale',
          meaning: 'strikte Einhaltung der Unternehmensstandards',
          context: 'Warum die Zentrale das überhaupt gemacht hat: Kontrolle & einheitliche Qualität.'
        },
        {
          term: 'inadvertently alienated',
          role: 'Unbeabsichtigte Folge!',
          meaning: 'entfremdete / vergraulte unbeabsichtigt',
          context: 'Sehr starkes Kontext-Verb: Es war keine böse Absicht, aber die Folge war schwere Demotivation vor Ort.'
        }
      ],
      sentences: [
        {
          en: 'When establishing a new subsidiary in Brazil, a German automotive supplier decided to fill all senior management positions with expatriates from its headquarters.',
          logic: 'Ausgangssituation: Deutsche Firma besetzt alle Führungsrollen in Brasilien mit Entsandten aus Deutschland.',
          de: 'Beim Aufbau einer neuen Tochtergesellschaft in Brasilien entschied sich ein deutscher Automobilzulieferer, alle oberen Führungspositionen mit Entsandten (Expatriates) aus der Zentrale zu besetzen.'
        },
        {
          en: 'While this ethnocentric approach ensured smooth communication with headquarters and strict adherence to corporate standards, it inadvertently alienated local high-potential employees, who saw no realistic career path within the company.',
          logic: '„While“ = Gegenüberstellung von Vorteil (für Zentrale) und unbeabsichtigtem Nachteil (für lokale Fachkräfte).',
          de: 'Während dieser ethnozentrische Ansatz zwar eine reibungslose Kommunikation mit der Zentrale und strikte Einhaltung der Konzernstandards sicherte, vergraulte er unbeabsichtigt qualifizierte lokale Mitarbeiter, die keine realistischen Aufstiegschancen im Unternehmen sahen.'
        }
      ],
      germanSummary:
        'Ein deutscher Zulieferer besetzt in Brasilien alle Chefposten mit deutschen Expatriates (ethnozentrisch). Das erleichtert zwar Kontrolle und Kommunikation mit der Zentrale, demotiviert aber gute brasilianische Fachkräfte, weil für sie der Aufstieg blockiert ist.'
    },
    prompt: 'Explain (auf Englisch oder Deutsch) the dilemma of the ethnocentric staffing approach described in the text and suggest ONE realistic alternative strategy.',
    solution: {
      shortAnswer:
        'Dilemma: Der ethnozentrische Ansatz sichert zwar Kontrolle, Qualitätsstandards und leichte Kommunikation mit der Zentrale, führt aber zu Demotivation und Abwanderung („brain drain“ / Fluktuation) lokaler Talente ohne Karriereperspektive.\n\nAlternative: Polyzentrischer Ansatz (lokale Führungskräfte einstellen) oder geozentrischer Ansatz (weltweit beste Person unabhängig von der Nationalität) – bzw. ein Stufenmodell, bei dem Expatriates lokale Nachfolger einarbeiten.',
      checklist: [
        'Vorteile der Expatriate-Lösung aus dem Text genannt (Kommunikation mit Zentrale, Unternehmensstandards)',
        'Nachteil / Kausalkette erklärt: keine Aufstiegschancen → Entfremdung/Demotivation lokaler Talente → Risiko von Kündigungen',
        'Fachbegriff „ethnocentric approach“ richtig eingeordnet',
        'Sinnvolle Alternative (polycentric oder geocentric approach) mit kurzer Begründung vorgeschlagen'
      ],
      steps: [
        'Operator „Explain“ = Ursache → Wirkung klar benennen, nicht nur Schlagwörter aufzählen.',
        'Teil 1 (Positive Seite aus dem „While“-Satz): Kontrolle über Standards + reibungsloser Draht zur Zentrale.',
        'Teil 2 (Negative Kehrseite aus dem Hauptsatz): Lokale Talente spüren eine „gläserne Decke“ („no realistic career path“) → sinkende Motivation und hohe Fluktuation.',
        'Teil 3 (Lösung): Übergang zu einem polyzentrischen (lokale Manager mit Marktkenntnis) oder geozentrischen Ansatz (kompetenzbasiert).'
      ],
      contextAnalysis:
        'Achte auf das Wort „inadvertently“ (unbeabsichtigt): In Klausuren zeigt so ein Adverb an, dass eine eigentlich logische Management-Entscheidung eine unerwünschte Nebenwirkung auslöst. Genau solche Spannungsfelder („Trade-offs“) lieben WGI-Lehrer!',
      usefulPhrases: [
        'On the one hand, deploying expatriates guarantees alignment with corporate standards.',
        'On the other hand, blocking top positions demotivates local talent and increases staff turnover.',
        'To resolve this dilemma, the company could adopt a polycentric or geocentric staffing strategy.'
      ],
      examTrap:
        'Schreibe nicht einfach „Expatriates sind schlecht“. Ein „Dilemma“ hat IMMER zwei nachvollziehbare Seiten – beide müssen genannt werden!'
    }
  },
  {
    id: 'wgi-5',
    level: 'schwer',
    cefr: 'C1',
    topic: 'VWL: Außenhandel & Wechselkurse',
    type: 'mc',
    operator: 'Analyze',
    title: 'Wechselkurs-Falle: Ein „starker Euro“ – gut oder schlecht für Exporteure?',
    context: {
      lang: 'en',
      passage:
        'A sustained appreciation of the euro against the US dollar poses a serious challenge for export-oriented German engineering firms. Because their machinery becomes noticeably more expensive for American buyers, order volumes may decline—an effect that is only partially offset by lower costs for imported raw materials priced in dollars.',
      signals: ['Because', 'only partially offset by'],
      phrases: [
        {
          term: 'sustained appreciation of the euro',
          role: 'Auslöser (Ursache)',
          meaning: 'anhaltende Aufwertung des Euro (Euro wird teurer/stärker)',
          context: 'Achtung: „appreciation“ heißt im Alltag „Wertschätzung“, in der Wirtschaft aber AUFWERTUNG einer Währung!'
        },
        {
          term: 'poses a serious challenge',
          role: 'Bewertung der Folge',
          meaning: 'stellt eine ernste Herausforderung dar',
          context: 'Sofort klar: Für den deutschen Exporteur ist der stärkere Euro hier ein PROBLEM, kein Vorteil!'
        },
        {
          term: 'only partially offset by',
          role: 'Einschränkung / Saldierung',
          meaning: 'wird nur teilweise ausgeglichen durch',
          context: 'Klassische Abitur-Formulierung! Es gibt zwar einen kleinen Gegeneffekt (billigere Importe), aber der Nachteil überwiegt eindeutig.'
        }
      ],
      sentences: [
        {
          en: 'A sustained appreciation of the euro against the US dollar poses a serious challenge for export-oriented German engineering firms.',
          logic: 'Ursache (Euro-Aufwertung) → negative Auswirkung für exportorientierte deutsche Maschinenbauer.',
          de: 'Eine anhaltende Aufwertung des Euro gegenüber dem US-Dollar stellt für exportorientierte deutsche Maschinenbauunternehmen eine ernste Herausforderung dar.'
        },
        {
          en: 'Because their machinery becomes noticeably more expensive for American buyers, order volumes may decline—an effect that is only partially offset by lower costs for imported raw materials priced in dollars.',
          logic: '„Because“ liefert den Mechanismus (Maschinen werden in Dollar teurer → weniger Aufträge) + Gedankenstrich bringt die Einschränkung („only partially offset by“).',
          de: 'Da ihre Maschinen für amerikanische Käufer spürbar teurer werden, könnten die Auftragsmengen sinken – ein Effekt, der durch günstigere Kosten für in Dollar gehandelte importierte Rohstoffe nur teilweise ausgeglichen wird.'
        }
      ],
      germanSummary:
        'Wenn der Euro dauerhaft gegenüber dem Dollar aufwertet, geraten deutsche Maschinenbau-Exporteure unter Druck: US-Kunden müssen mehr Dollar pro Euro zahlen, wodurch die Maschinen teurer werden und Aufträge drohen wegzubrechen. Billigere Rohstoffimporte in Dollar mildern das Problem nur teilweise ab.'
    },
    prompt: 'Welche Aussage beschreibt die Gesamtwirkung der Euro-Aufwertung laut Text korrekt?',
    options: [
      {
        text: 'Da ein starker Euro gut für die Wirtschaft ist, steigen die US-Aufträge deutscher Maschinenbauer deutlich an.',
        why: 'Klassische Falle! „Starker Euro“ klingt positiv, verteuert aber Exporte im Ausland → Aufträge sinken eher.'
      },
      {
        text: 'Die sinkenden Rohstoffkosten gleichen die Exportverluste vollständig aus, sodass kein Problem entsteht.',
        why: 'Falsch! Im Text steht ausdrücklich „only PARTIALLY offset by“ (nur teilweise ausgeglichen).'
      },
      {
        text: 'Die Exporte in die USA verlieren an preislicher Wettbewerbsfähigkeit; günstigere Dollar-Importe federn diesen Nachteil nur zum Teil ab.',
        why: 'Exakt richtig! Du hast sowohl die Kausalkette (Aufwertung → teurere Exporte) als auch das „only partially offset“ richtig gedeutet.'
      },
      {
        text: 'Amerikanische Rohstoffe werden durch die Euro-Aufwertung für deutsche Firmen teurer.',
        why: 'Falsch herum! Wenn der Euro stärker wird, bekommt man MEHR Dollar pro Euro → Importe in Dollar werden für deutsche Firmen GÜNSTIGER („lower costs“).'
      }
    ],
    correctIndex: 2,
    solution: {
      shortAnswer: 'Richtig ist C: Eine Euro-Aufwertung verteuert deutsche Exporte in den USA; billigere Rohstoffimporte mildern den Schaden nur teilweise.',
      steps: [
        'Rechenbeispiel zum Merken: Eine Maschine kostet 100.000 €. Steigt der Kurs von 1 € = 1,00 $ auf 1 € = 1,20 $, muss der US-Kunde plötzlich 120.000 $ statt 100.000 $ zahlen!',
        'Folge für den Export: Die Maschine wird in den USA teurer → geringere Nachfrage / Preisdruck.',
        'Gegeneffekt beim Import: Rohstoffe, die in Dollar abgerechnet werden, kosten in Euro gerechnet weniger („lower costs“).',
        'Gesamtbewertung durch das Signalwort „only partially offset by“: Unterm Strich bleibt es eine ernste Belastung.'
      ],
      contextAnalysis:
        'Achte auf die Doppelbedeutung von „appreciation“ (im Alltag: Wertschätzung; in VWL: Währungsaufwertung; Gegenteil: „depreciation“ = Abwertung) und auf das Signalwort „only partially offset by“ (= mildert ab, hebt aber nicht auf).',
      usefulPhrases: [
        'An appreciation of the domestic currency reduces the price competitiveness of exports.',
        'Lower import costs only partially offset the decline in foreign demand.',
        'Export-oriented firms suffer when their products become more expensive in foreign currency terms.'
      ],
      examTrap:
        'Merksatz für jede VWL-Klausur: Aufwertung = Importe werden billiger, Exporte werden im Ausland teurer! Niemals vom Wort „starke Währung“ täuschen lassen.'
    }
  },
  {
    id: 'wgi-6',
    level: 'meister',
    cefr: 'C1+',
    topic: 'BPE 7: Multinational Companies (MNCs)',
    type: 'open',
    operator: 'Evaluate',
    title: '„Race to the Bottom“ vs. Knowledge Spillovers (Meister-Textanalyse)',
    context: {
      lang: 'en',
      passage:
        'Critics argue that intense competition among emerging economies to attract multinational corporations triggers a "race to the bottom", in which governments slash corporate taxes and weaken environmental regulations to outbid rival locations. Defenders of globalization counter that MNCs transfer advanced technologies and management expertise—so-called knowledge spillovers—that elevate local productivity over time, provided that host governments invest the resulting tax revenues in education and enforce minimum standards rather than competing solely on cheap labor.',
      signals: ['Critics argue', 'Defenders counter', 'provided that', 'rather than'],
      phrases: [
        {
          term: 'triggers a "race to the bottom"',
          role: 'Kausaler Fachbegriff',
          meaning: 'löst einen Unterbietungswettbewerb nach unten aus',
          context: 'Länder unterbieten sich gegenseitig mit immer niedrigeren Steuern, Löhnen und Umweltauflagen.'
        },
        {
          term: 'outbid rival locations',
          role: 'Ziel der Regierungen',
          meaning: 'konkurrierende Standorte ausstechen / überbieten',
          context: 'Erklärt das Motiv hinter den Steuersenkungen: Angst, dass der Konzern ins Nachbarland geht.'
        },
        {
          term: 'knowledge spillovers',
          role: 'Positiver Nebeneffekt',
          meaning: 'Wissens-Übertragungseffekte auf die lokale Wirtschaft',
          context: 'Lokale Zulieferer und Mitarbeiter lernen moderne Technik und Management von den MNCs.'
        },
        {
          term: 'provided that',
          role: 'ENTSCHEIDENDE Bedingung!',
          meaning: 'vorausgesetzt, dass / unter der Bedingung, dass',
          context: 'Abitur-Schlüsselwort! Selbst die Befürworter sagen: Es funktioniert NUR, wenn der Staat kluge Regeln setzt.'
        }
      ],
      sentences: [
        {
          en: 'Critics argue that intense competition among emerging economies to attract multinational corporations triggers a "race to the bottom," in which governments slash corporate taxes and weaken environmental regulations to outbid rival locations.',
          logic: 'Perspektive 1 (Kritiker): Standortwettbewerb → Staaten senken Steuern & Umweltstandards (Abwärtsspirale).',
          de: 'Kritiker argumentieren, dass der harte Wettbewerb zwischen Schwellenländern um Konzerne eine Abwärtsspirale auslöst, in der Regierungen Unternehmenssteuern drastisch senken und Umweltauflagen aufweichen, um konkurrierende Standorte auszustechen.'
        },
        {
          en: 'Defenders of globalization counter that MNCs transfer advanced technologies and management expertise—so-called knowledge spillovers—that elevate local productivity over time, provided that host governments invest the resulting tax revenues in education and enforce minimum standards rather than competing solely on cheap labor.',
          logic: 'Perspektive 2 (Befürworter) + Einschränkung durch „provided that“ (Bedingung!) + „rather than“ (Gegensatz).',
          de: 'Globalisierungsbefürworter halten dagegen, dass Konzerne moderne Technologien und Managementwissen übertragen – sogenannte Wissens-Spillovers –, die die lokale Produktivität langfristig steigern, VORAUSGESETZT, dass die Gastregierungen Steuereinnahmen in Bildung investieren und Mindeststandards durchsetzen, statt allein über Billiglöhne zu konkurrieren.'
        }
      ],
      germanSummary:
        'Kritiker warnen vor einer Abwärtsspirale („race to the bottom“), weil Schwellenländer im Kampf um Konzerne Steuern und Umweltstandards senken. Befürworter verweisen dagegen auf Wissens- und Technologietransfer (knowledge spillovers) – allerdings nur unter der Bedingung („provided that“), dass der Staat in Bildung investiert und Mindeststandards durchsetzt.'
    },
    prompt: 'Evaluate whether multinational corporations foster sustainable development in emerging economies. Refer closely to the arguments and the key condition ("provided that") in the text.',
    solution: {
      shortAnswer:
        'Differenziertes Urteil: MNCs können nachhaltige Entwicklung fördern (durch Technologie- & Wissenstransfer, Produktivitätssteigerung), führen aber ohne klare staatliche Leitplanken zu einem schädlichen „race to the bottom“ (Steuerdumping, schwache Umweltstandards). Entscheidend ist nicht die Anwesenheit von MNCs allein, sondern die institutionelle Stärke und Bildungspolitik des Gastlandes.',
      checklist: [
        'Kritiker-Position herausgearbeitet (Standortwettbewerb → Steuer- & Umweltdumping / „race to the bottom“)',
        'Befürworter-Position herausgearbeitet (Technologietransfer, Management-Know-how, höhere Produktivität / „knowledge spillovers“)',
        'Die zentrale Bedingung hinter „provided that“ klar eingebaut (Bildungsinvestitionen & Durchsetzung von Mindeststandards)',
        'Eigenes, abwägendes Fazit am Ende (kein einseitiges „Ja“ oder „Nein“!)'
      ],
      steps: [
        'Textstruktur erkennen: 2 Lager („Critics argue“ vs. „Defenders counter“) + 1 verbindende Bedingung („provided that“).',
        'Einleitung: Frage aufgreifen und zeigen, dass die Wirkung von MNCs ambivalent ist.',
        'Hauptteil Pro & Kontra: Zuerst das Risiko („race to the bottom“), dann die Chance („knowledge spillovers“).',
        'Synthese & Fazit (Meister-Niveau!): Genau an „provided that“ anknüpfen – wenn ein Staat Steuern komplett streicht („slash corporate taxes“), fehlen ihm sogar die Mittel für Bildung! Daher sind internationale Mindeststandards und kluge Governance der Schlüssel.'
      ],
      contextAnalysis:
        'Warum das echtes Meister-/Abiturniveau ist: Der Satz enthält einen versteckten Widerspruch zwischen Satz 1 und Satz 2! Wenn Regierungen im „race to the bottom“ die Steuern radikal senken, können sie die Bedingung aus Satz 2 („invest the resulting tax revenues in education“) gar nicht erfüllen. Wer diesen Zusammenhang in der Klausur nennt, landet sicher im 13–15-Punkte-Bereich!',
      usefulPhrases: [
        'Whether MNCs promote sustainable growth largely depends on the host country’s governance.',
        'While knowledge spillovers can boost productivity, this benefit only materializes provided that minimum standards are enforced.',
        'In conclusion, attracting FDI solely via tax cuts is shortsighted, as it undermines public funding for education.'
      ],
      examTrap:
        'Bei „Evaluate“ niemals nur den Text nacherzählen! Ohne eigene Gewichtung und begründetes Schlussurteil verlierst du automatisch den Anforderungsbereich III (AFB III).'
    }
  },
  {
    id: 'wgi-7',
    level: 'meister',
    cefr: 'C1',
    topic: 'BPE 9/10: Market Research & Product Policy',
    type: 'mc',
    operator: 'Analyze',
    title: 'Standardisierung vs. Anpassung: Warum scheiterte die Skalierungs-Strategie?',
    context: {
      lang: 'en',
      passage:
        'Hoping to maximize economies of scale, a European beverage brand launched its flagship product in Japan without altering either the recipe or the packaging. Despite heavy advertising expenditure, the campaign failed to resonate with local consumers, who perceived the drink as overly sweet, eventually necessitating a costly product adaptation that wiped out the anticipated cost savings.',
      signals: ['without altering', 'Despite', 'eventually necessitating', 'wiped out'],
      phrases: [
        {
          term: 'maximize economies of scale',
          role: 'Strategisches Ziel',
          meaning: 'Größenvorteile / Stückkostendegression maximieren',
          context: 'Standardisierung (ein Produkt für alle Märkte) senkt normalerweise die Produktionskosten pro Stück.'
        },
        {
          term: 'failed to resonate with',
          role: 'Scheitern am Markt',
          meaning: 'fand keinen Anklang bei / erreichte nicht',
          context: 'Gehobenes Klausur-Englisch für „kam bei den Kunden nicht an“.'
        },
        {
          term: 'eventually necessitating',
          role: 'Erzwungene Konsequenz',
          meaning: 'was schließlich erforderlich machte',
          context: 'Partizipialkonstruktion! Drückt die unvermeidbare Folge des vorherigen Fehlers aus.'
        },
        {
          term: 'wiped out the anticipated cost savings',
          role: 'Endergebnis',
          meaning: 'machte die erhofften Kosteneinsparungen zunichte',
          context: 'Pointe des Textes: Die Sparstrategie war am Ende teurer als eine rechtzeitige Marktforschung!'
        }
      ],
      sentences: [
        {
          en: 'Hoping to maximize economies of scale, a European beverage brand launched its flagship product in Japan without altering either the recipe or the packaging.',
          logic: 'Ziel (Kostenvorteile) → Entscheidung (volle Standardisierung ohne Anpassung).',
          de: 'In der Hoffnung, Größenvorteile zu maximieren, brachte eine europäische Getränkemarke ihr Hauptprodukt in Japan auf den Markt, ohne Rezeptur oder Verpackung zu verändern.'
        },
        {
          en: 'Despite heavy advertising expenditure, the campaign failed to resonate with local consumers, who perceived the drink as overly sweet, eventually necessitating a costly product adaptation that wiped out the anticipated cost savings.',
          logic: '„Despite“ (trotz hoher Werbung) → Misserfolg wegen fehlender Marktforschung → teure nachträgliche Anpassung frisst alle Ersparnisse auf.',
          de: 'Trotz hoher Werbeausgaben fand die Kampagne bei lokalen Verbrauchern keinen Anklang, die das Getränk als zu süß empfanden – was schließlich eine kostspielige Produktanpassung nötig machte, die alle erhofften Kosteneinsparungen zunichtemachte.'
        }
      ],
      germanSummary:
        'Um durch Standardisierung Kosten zu sparen, verkaufte eine europäische Getränkemarke ihr Produkt unverändert in Japan. Trotz teurer Werbung kam es nicht an (zu süß). Die nachträgliche Produktanpassung war so teuer, dass sie sämtliche geplanten Einsparungen auffraß.'
    },
    prompt: 'Welche zentrale Marketing-Lehre lässt sich aus dem Zusammenhang dieser Fallstudie ziehen?',
    options: [
      {
        text: 'Werbeausgaben waren zu niedrig; mit einem größeren Werbebudget hätte die Standardisierung funktioniert.',
        why: 'Falsch! „Despite heavy advertising expenditure“ zeigt, dass die Werbung bereits hoch war – das Problem lag am Produkt selbst.'
      },
      {
        text: 'Blindes Streben nach Standardisierung ohne vorherige Marktforschung zu lokalen Kundenpräferenzen kann am Ende teurer sein als eine frühzeitige Produktanpassung.',
        why: 'Perfekt erfasst! Das genau ist die Pointe von „wiped out the anticipated cost savings“.'
      },
      {
        text: 'Economies of scale sind in der Getränkeindustrie grundsätzlich unmöglich.',
        why: 'Falsch! Größenvorteile sind grundsätzlich möglich, aber nicht, wenn das Produkt die Kundenbedürfnisse verfehlt.'
      },
      {
        text: 'Japanische Konsumenten kaufen grundsätzlich keine europäischen Marken.',
        why: 'Falsch! Der Text nennt einen konkreten Produktgrund („overly sweet“), keine generelle Ablehnung europäischer Marken.'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Richtig ist B: Ohne lokale Marktforschung (BPE 9) schlägt reine Standardisierung fehl, und nachträgliche Produktanpassungen zerstören die erhofften Kostenvorteile.',
      steps: [
        'Ursprungsplan: Standardisierung → Economies of Scale (niedrige Stückkosten).',
        'Fehlender Schritt: Keine Primär-/Sekundärmarktforschung zu lokalen Geschmackspräferenzen in Japan.',
        'Signalwort „Despite“ zeigt: Hohe Werbung kann ein unpassendes Produkt nicht retten.',
        'Konsequenz: Nachträgliche Differenzierung/Adaptation → „wiped out“ (vernichtet) den Kostenvorteil.'
      ],
      contextAnalysis:
        'Achte auf englische Partizipialkonstruktionen am Satzanfang („Hoping to…“) und nach einem Komma („eventually necessitating…“). Sie ersetzen ganze Nebensätze („Because they hoped…“ / „which eventually made it necessary…“). Wenn du sie gedanklich in „weil / wodurch“-Sätze umwandelst, wird der Zusammenhang sofort kristallklar!',
      usefulPhrases: [
        'Standardization reduces unit costs through economies of scale, yet risks ignoring local preferences.',
        'Thorough market research prior to market entry prevents costly post-launch adaptations.',
        'A "glocal" strategy (Think Global, Act Local) balances efficiency with cultural relevance.'
      ],
      examTrap:
        'Lass dich von Partizipien (-ing-Formen wie „Hoping to…“, „necessitating…“) nicht verwirren – übersetze sie gedanklich immer als klaren Grund („da sie hofften…“) oder als Folge („sodass schließlich… nötig wurde“).'
    }
  },
  {
    id: 'wgi-8',
    level: 'meister',
    cefr: 'C1',
    topic: 'VWL: Protektionismus vs. Freihandel',
    type: 'open',
    operator: 'Analyze',
    title: 'Schutzzölle mit Bumerang-Effekt (Unintended Consequences)',
    context: {
      lang: 'en',
      passage:
        'Tariffs on imported steel are frequently justified as a measure to shield domestic steelmakers from low-cost foreign rivals. Yet such protectionist policies can easily backfire: downstream industries—such as carmakers and machinery producers—face sharply higher input costs, while trading partners often respond with retaliatory tariffs that penalize exporters in completely unrelated sectors.',
      signals: ['Yet', 'backfire', 'while', 'retaliatory tariffs'],
      phrases: [
        {
          term: 'shield domestic steelmakers',
          role: 'Beabsichtigtes Ziel',
          meaning: 'heimische Stahlhersteller abschirmen / schützen',
          context: 'Das politische Verkaufsargument für Zölle (Protektionismus).'
        },
        {
          term: 'can easily backfire',
          role: 'Wendepunkt (Bumerang!)',
          meaning: 'können leicht nach hinten losgehen',
          context: 'Schlüsselverb nach „Yet“: Das Gegenteil der guten Absicht tritt ein.'
        },
        {
          term: 'downstream industries',
          role: 'Wertschöpfungskette',
          meaning: 'nachgelagerte Branchen (Weiterverarbeiter)',
          context: 'Unternehmen, die Stahl als Vorprodukt kaufen (Auto- & Maschinenbau) – sie leiden unter höheren Einkaufspreisen!'
        },
        {
          term: 'retaliatory tariffs',
          role: 'Internationale Gegenreaktion',
          meaning: 'Vergeltungszölle',
          context: 'Das Ausland schlägt zurück und trifft plötzlich ganz andere Exportbranchen.'
        }
      ],
      sentences: [
        {
          en: 'Tariffs on imported steel are frequently justified as a measure to shield domestic steelmakers from low-cost foreign rivals.',
          logic: 'Ausgangsthese / politische Begründung: Stahlzölle sollen heimische Stahlwerke schützen.',
          de: 'Zölle auf importierten Stahl werden oft als Maßnahme gerechtfertigt, um heimische Stahlhersteller vor günstiger ausländischer Konkurrenz zu schützen.'
        },
        {
          en: 'Yet such protectionist policies can easily backfire: downstream industries—such as carmakers and machinery producers—face sharply higher input costs, while trading partners often respond with retaliatory tariffs that penalize exporters in completely unrelated sectors.',
          logic: '„Yet“ + Doppelpunkt = 2 konkrete Bumerang-Effekte (1. im Inland für Weiterverarbeiter, 2. im Ausland durch Vergeltungszölle).',
          de: 'Doch eine solche protektionistische Politik kann leicht nach hinten losgehen: Nachgelagerte Branchen wie Auto- und Maschinenbauer stehen vor stark steigenden Vorproduktkosten, während Handelspartner oft mit Vergeltungszöllen reagieren, die Exporteure in völlig anderen Branchen bestrafen.'
        }
      ],
      germanSummary:
        'Stahlzölle sollen eigentlich die eigene Stahlindustrie schützen, gehen aber oft nach hinten los: Weiterverarbeitende Branchen im eigenen Land (Auto, Maschinenbau) zahlen deutlich höhere Materialkosten, und das Ausland antwortet mit Vergeltungszöllen gegen ganz andere Exportbranchen.'
    },
    prompt: 'Analyze the two unintended economic consequences of protective steel tariffs explained in the text and relate them to the debate between free trade and protectionism.',
    solution: {
      shortAnswer:
        '1. Inländischer Kosten-Effekt: Nachgelagerte Branchen („downstream industries“ wie Auto- und Maschinenbau) müssen teureren Stahl einkaufen, verlieren Wettbewerbsfähigkeit oder geben Preise an Verbraucher weiter.\n2. Internationaler Eskalations-Effekt: Handelspartner verhängen Vergeltungszölle („retaliatory tariffs“), die unbeteiligte Exportbranchen treffen und einen Handelskonflikt auslösen können.',
      checklist: [
        'Ursprüngliches Ziel der Zölle kurz benannt (Schutz heimischer Stahlproduzenten)',
        'Folge 1 erklärt: Höhere Vorproduktkosten für nachgelagerte Industrien (Auto-/Maschinenbau)',
        'Folge 2 erklärt: Vergeltungszölle der Handelspartner treffen andere Exportsektoren',
        'Einordnung in Freihandel vs. Protektionismus (kurzfristiger Schutz einzelner Branchen vs. gesamtwirtschaftliche Wohlfahrtsverluste)'
      ],
      steps: [
        'Signalwort „Yet“ trennt Absicht (Satz 1) und Realität/Nebenwirkungen (Satz 2).',
        'Der Doppelpunkt nach „backfire“ kündigt direkt die zwei Beweise an – sauber als Punkt 1 und Punkt 2 gliedern!',
        'Verknüpfung mit VWL-Wissen: Protektionismus schützt oft eine kleine Branche sichtbar, verursacht aber größere, verteilte Kosten für viele andere Branchen und Konsumenten.'
      ],
      contextAnalysis:
        'Ein Doppelpunkt (:) nach einem kurzen Urteil („can easily backfire:“) ist im Englischen wie ein Geschenk für dich: Alles danach erklärt exakt, WARUM das Urteil stimmt. Du kannst deine Klausurantwort direkt an dieser Zweiteilung entlang strukturieren.',
      usefulPhrases: [
        'Although tariffs aim to protect a specific domestic industry, they often create unintended ripple effects.',
        'Higher input prices undermine the competitiveness of downstream manufacturers.',
        'Moreover, retaliatory measures risk escalating into a trade war that harms overall welfare.'
      ],
      examTrap:
        'Achte auf „unrelated sectors“: Vergeltungszölle treffen selten dieselbe Ware (Stahl), sondern oft gezielt politisch sensible Exportgüter des anderen Landes (z. B. Autos oder Agrarprodukte)!'
    }
  },
  {
    id: 'wgi-9',
    level: 'schwer',
    cefr: 'C1',
    topic: 'BPE 7: CSR & Globale Lieferketten (C1)',
    type: 'mc',
    operator: 'Analyze Stance & Context',
    title: 'C1-Autorenhaltung erkennen: ESG-Lieferkettengesetze – Fortschritt oder Bürokratie-Falle?',
    context: {
      lang: 'en',
      passage:
        'Ostensibly enacted to eradicate human-rights abuses across global supply chains, mandatory corporate due-diligence laws have been widely touted as a watershed moment for ethical globalization. Notwithstanding these noble intentions, empirical studies suggest that compliance regimes frequently degenerate into mere box-ticking exercises, disproportionately burdening medium-sized European suppliers while prompting large multinationals to divest abruptly from vulnerable developing regions rather than investing in better working conditions on the ground.',
      signals: ['Ostensibly', 'Notwithstanding', 'while', 'rather than'],
      phrases: [
        {
          term: 'Ostensibly enacted to eradicate',
          role: 'C1-Distanzierung (Skepsis!)',
          meaning: 'vordergründig / angeblich erlassen, um … auszumerzen',
          context: 'Achtung! „Ostensibly“ signalisiert sofort: Der Autor zweifelt daran, ob die Praxis wirklich dieses edle Ziel erreicht.'
        },
        {
          term: 'widely touted as a watershed moment',
          role: 'Fremde Meinung (nicht zwingend Autor!)',
          meaning: 'weithin als historischer Wendepunkt angepriesen',
          context: '„touted as“ (= angepriesen als) zeigt Ironie/Distanz – gleich kommt das „Aber“!'
        },
        {
          term: 'Notwithstanding these noble intentions',
          role: 'C1-Konnektor (Einschränkung)',
          meaning: 'ungeachtet dieser edlen Absichten',
          context: 'Gehobenes C1-Synonym für „Despite“ – leitet die harte empirische Kritik ein.'
        },
        {
          term: 'degenerate into mere box-ticking exercises',
          role: 'Kernkritik 1 (Metapher)',
          meaning: 'zu bloßem bürokratischem Abhaken verkommen',
          context: 'Firmen füllen nur noch Formulare aus, ohne vor Ort wirklich etwas zu verbessern.'
        },
        {
          term: 'divest abruptly from vulnerable developing regions',
          role: 'Unbeabsichtigte Nebenwirkung!',
          meaning: 'sich abrupt aus verletzlichen Entwicklungsregionen zurückziehen',
          context: 'Statt Arbeitsbedingungen zu verbessern, ziehen Konzerne ihr Geld aus Angst vor Strafen einfach ab – was den ärmsten Ländern sogar schadet!'
        }
      ],
      sentences: [
        {
          en: 'Ostensibly enacted to eradicate human-rights abuses across global supply chains, mandatory corporate due-diligence laws have been widely touted as a watershed moment for ethical globalization.',
          logic: 'Partizip-Einstieg mit Distanzsignal „Ostensibly“ + „widely touted as“ = Der Autor stellt die hohen Erwartungen vor, distanziert sich aber bereits subtil.',
          de: 'Verbindliche Lieferkettengesetze, die vordergründig zur Beseitigung von Menschenrechtsverletzungen in globalen Lieferketten erlassen wurden, werden weithin als Wendepunkt für eine ethische Globalisierung angepriesen.'
        },
        {
          en: 'Notwithstanding these noble intentions, empirical studies suggest that compliance regimes frequently degenerate into mere box-ticking exercises, disproportionately burdening medium-sized European suppliers while prompting large multinationals to divest abruptly from vulnerable developing regions rather than investing in better working conditions on the ground.',
          logic: '„Notwithstanding“ dreht die Richtung → 3 konkrete Fehlentwicklungen (Bürokratie-Abhaken + Belastung für europäische KMU + Rückzug großer MNCs aus armen Ländern statt Verbesserung vor Ort).',
          de: 'Ungeachtet dieser edlen Absichten deuten empirische Studien darauf hin, dass die Prüfpflichten häufig zu bloßem Abhaken verkommen, mittelständische europäische Zulieferer unverhältnismäßig stark belasten und große Konzerne dazu verleiten, sich abrupt aus verletzlichen Entwicklungsregionen zurückzuziehen, statt vor Ort in bessere Arbeitsbedingungen zu investieren.'
        }
      ],
      germanSummary:
        'Lieferkettengesetze wurden mit dem Ziel erlassen, Menschenrechtsverletzungen zu stoppen, und als Meilenstein gefeiert. Doch trotz guter Absicht führen sie laut Studien oft nur zu bürokratischem Abhaken, überlasten europäische Mittelständler und bringen große Konzerne dazu, sich aus Risikoregionen einfach zurückzuziehen, statt dort Missstände zu beheben.'
    },
    prompt: 'Welche Aussage trifft die differenzierte Haltung (stance) und Argumentation des Autors im C1-Text genau?',
    options: [
      {
        text: 'Der Autor feiert Lieferkettengesetze uneingeschränkt als historischen Durchbruch, weil sie Menschenrechtsverletzungen vollständig beseitigen.',
        why: 'Klassische C1-Falle! Wer „Ostensibly“ und „widely touted as“ überliest, hält die zitierte Lobeshymne für die Meinung des Autors!'
      },
      {
        text: 'Der Autor erkennt die gute Absicht der Gesetze an, kritisiert aber, dass sie in der Praxis oft bloße Bürokratie erzeugen, Mittelständler überlasten und zum schädlichen Rückzug aus armen Regionen führen können.',
        why: 'Exakt getroffen! Sowohl der Tonfall („noble intentions“ vs. „degenerate into“) als auch alle drei Kritikpunkte sind präzise erfasst.'
      },
      {
        text: 'Der Autor fordert, Menschenrechte in globalen Lieferketten komplett zu ignorieren, weil ethisches Wirtschaften unmöglich sei.',
        why: 'Zu extrem! Der Autor kritisiert die schlechte praktische Wirkung der Regulierung, nicht das Ziel besserer Arbeitsbedingungen („rather than investing in better working conditions“).'
      },
      {
        text: 'Laut Text profitieren vor allem mittelständische europäische Zulieferer, während große Konzerne stark benachteiligt werden.',
        why: 'Genau falsch herum! „disproportionately burdening medium-sized European suppliers“ heißt, dass gerade der Mittelstand überproportional belastet wird.'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Richtig ist B: Der Autor steht den Gesetzen kritisch-skeptisch gegenüber – er würdigt die Absicht, warnt aber vor Bürokratie („box-ticking“), KMU-Überlastung und kontraproduktivem Rückzug (Divestment) aus Entwicklungsländern.',
      steps: [
        'C1-Signalwörter für Distanzierung erkennen: „Ostensibly“ (angeblich) und „widely touted as“ (weithin angepriesen) verraten schon im 1. Satz, dass gleich Kritik folgt!',
        'Satz 2 mit „Notwithstanding“ (ungeachtet/trotz) liefert die eigentliche These des Autors.',
        'Die beiden Partizipien „burdening…“ und „prompting…“ nach dem Komma nennen zwei parallele Nebenfolgen.',
        'Falle C aussortieren: C1-Autoren argumentieren fast immer differenziert („noble intentions, yet unintended harm“), niemals platt-extrem.'
      ],
      contextAnalysis:
        'Typisch C1 (The Economist / Financial Times Stil): In einem einzigen Satz von 49 Wörtern stecken 3 verschiedene Wirkungen! Methode zum Knacken: Suche die -ing-Verben („burdening“, „prompting“, „investing“) – jedes leitet eine eigene Teilfolge ein.',
      usefulPhrases: [
        'Ostensibly aimed at improving labor standards, strict due-diligence rules risk triggering unintended divestment.',
        'Notwithstanding their noble objectives, excessive reporting obligations disproportionately burden SMEs.',
        'Rather than withdrawing from vulnerable regions, MNCs should be incentivized to foster local improvements.'
      ],
      examTrap:
        'In C1-Multiple-Choice- und Analyseaufgaben sind Antworten mit extremen Wörtern („uneingeschränkt“, „komplett ignorieren“, „immer“) fast immer falsch. Suche die nuancierte Antwort!'
    }
  },
  {
    id: 'wgi-10',
    level: 'schwer',
    cefr: 'C1',
    topic: 'VWL: Reshoring & Friendshoring (C1)',
    type: 'open',
    operator: 'Analyze & Explain',
    title: 'C1-Inversion knacken: Friendshoring – mehr Sicherheit zum Preis höherer Inflation?',
    context: {
      lang: 'en',
      passage:
        'Not only has geopolitical rivalry exposed the fragility of hyper-efficient "just-in-time" supply chains, but it has also prompted Western governments to subsidize "friendshoring"—the relocation of strategic manufacturing to politically allied nations. Yet economists caution that duplicating production capacity in the name of resilience comes at a steep price: higher unit costs, reduced economies of scale, and protracted inflationary pressure that ultimately falls on households.',
      signals: ['Not only', 'but it has also', 'Yet', 'in the name of', 'ultimately'],
      phrases: [
        {
          term: 'Not only has geopolitical rivalry exposed',
          role: 'C1-Inversion (Betonung!)',
          meaning: 'Nicht nur hat geopolitische Rivalität … offengelegt',
          context: 'Wenn „Not only“ am Satzanfang steht, drehen sich Hilfsverb und Subjekt um („has rivalry exposed“ statt „rivalry has exposed“) – kündigt ZWEI verbundene Folgen an!'
        },
        {
          term: 'fragility of hyper-efficient',
          role: 'C1-Nominalisierung',
          meaning: 'Anfälligkeit/Zerbrechlichkeit extrem durchoptimierter …',
          context: 'Just-in-time spart Lagerkosten, bricht aber bei Krisen (Krieg, Blockaden) sofort zusammen.'
        },
        {
          term: 'duplicating production capacity in the name of resilience',
          role: 'Kern-Mechanismus',
          meaning: 'Produktionskapazitäten doppelt aufbauen im Namen der Krisenfestigkeit',
          context: 'Wenn man Fabriken nicht mehr nur am billigsten Ort, sondern mehrfach in befreundeten Ländern baut, verliert man Größenvorteile.'
        },
        {
          term: 'protracted inflationary pressure',
          role: 'Makroökonomische Folge',
          meaning: 'lang anhaltender Inflationsdruck (dauerhaft steigende Preise)',
          context: '„protracted“ (C1) = langwierig/anhaltend. Am Ende zahlen die Verbraucher („falls on households“).'
        }
      ],
      sentences: [
        {
          en: 'Not only has geopolitical rivalry exposed the fragility of hyper-efficient "just-in-time" supply chains, but it has also prompted Western governments to subsidize "friendshoring"—the relocation of strategic manufacturing to politically allied nations.',
          logic: 'C1-Struktur „Not only A, but also B“: A = Krisenanfälligkeit wurde sichtbar; B = Staaten subventionieren nun Verlagerung zu politischen Verbündeten (Friendshoring).',
          de: 'Geopolitische Rivalität hat nicht nur die Anfälligkeit extrem effizienter Just-in-time-Lieferketten offengelegt, sondern westliche Regierungen auch dazu veranlasst, „Friendshoring“ – die Verlagerung strategischer Produktion in politisch verbündete Staaten – zu subventionieren.'
        },
        {
          en: 'Yet economists caution that duplicating production capacity in the name of resilience comes at a steep price: higher unit costs, reduced economies of scale, and protracted inflationary pressure that ultimately falls on households.',
          logic: '„Yet“ + Doppelpunkt = Der ökonomische Zielkonflikt (Resilienz vs. Effizienz): 3 Kostenpunkte, die am Ende bei privaten Haushalten landen.',
          de: 'Doch Ökonomen warnen, dass der doppelte Aufbau von Produktionskapazitäten im Namen der Krisenfestigkeit einen hohen Preis hat: höhere Stückkosten, geringere Größenvorteile und anhaltenden Inflationsdruck, der letztlich die privaten Haushalte trifft.'
        }
      ],
      germanSummary:
        'Geopolitische Konflikte zeigen, wie verletzlich globale Just-in-time-Lieferketten sind, weshalb westliche Staaten „Friendshoring“ in befreundete Länder fördern. Ökonomen warnen jedoch vor dem hohen Preis dieser Sicherheit: Doppelstrukturen verringern Skaleneffekte, treiben Stückkosten hoch und sorgen für anhaltende Inflation bei Verbrauchern.'
    },
    prompt: 'Analyze the trade-off between economic efficiency and supply-chain resilience presented in the passage, and explain why private households end up bearing the costs.',
    solution: {
      shortAnswer:
        'Zielkonflikt (Trade-off): Globale Just-in-time-Ketten maximieren Effizienz und Skaleneffekte (niedrige Preise), sind aber geopolitisch extrem krisenanfällig. Friendshoring erhöht zwar die Versorgungssicherheit (Resilienz), erfordert aber teure Doppelkapazitäten und Subventionen → höhere Stückkosten → Unternehmen geben diese Kosten über höhere Endpreise weiter (anhaltender Inflationsdruck für Haushalte).',
      checklist: [
        'Begriff „Friendshoring“ im Kontext richtig erklärt (Verlagerung strategischer Produktion in politisch verbündete Länder)',
        'Spannungsfeld Effizienz vs. Resilienz klar herausgearbeitet',
        'Ökonomische Kausalkette erklärt: Doppelte Kapazitäten → Verlust von Economies of Scale → höhere Stückkosten → höhere Verbraucherpreise (Inflation)',
        'Steuerzahler-/Haushaltsbelastung benannt (Preise + staatliche Subventionen)'
      ],
      steps: [
        'Satz 1 entknoten („Not only … but also“): Zeigt die politische Motivation für Friendshoring (weg von verletzlicher Abhängigkeit).',
        'Satz 2 nach „Yet“ zerlegen: Zeigt die wirtschaftliche Kehrseite – der Doppelpunkt liefert dir 3 konkrete Argumente frei Haus!',
        'Kausalkette bis zu den Haushalten schließen: Wenn Firmen teurer produzieren (weniger Skaleneffekte, teurere Standorte), schlagen sie die Mehrkosten auf die Verkaufspreise auf → Kaufkraftverlust der Haushalte.'
      ],
      contextAnalysis:
        'Die C1-Inversion „Not only has X done A, but it has also done B“ wirkt im ersten Moment kompliziert, ist aber ein fantastisches Struktur-Werkzeug – wenn du sie selbst in deiner Klausur benutzt, hebt das deine Sprachnote (Language / Expression) sofort auf C1!',
      usefulPhrases: [
        'Not only does friendshoring raise unit production costs, but it also erodes economies of scale.',
        'Policymakers face a fundamental trade-off between cost efficiency and geopolitical resilience.',
        'Ultimately, protracted inflationary pressures reduce the purchasing power of private households.'
      ],
      examTrap:
        'Achte auf die Phrase „falls on households“ (= fällt letztlich den Haushalten zur Last / sie zahlen die Zeche) – nicht wörtlich mit „fällt auf Häuser“ übersetzen!'
    }
  },
  {
    id: 'wgi-11',
    level: 'meister',
    cefr: 'C1+',
    topic: 'VWL: Geldpolitik & Konjunktur (C1+)',
    type: 'mc',
    operator: 'Infer & Analyze',
    title: 'C1+ Bedingung ohne „if“: Der Drahtseilakt der Zentralbank (Inflation vs. Rezession)',
    context: {
      lang: 'en',
      passage:
        'Central bankers currently confront an unenviable balancing act. Were they to tighten monetary policy too aggressively in pursuit of price stability, they could inadvertently tip an already sluggish economy into a deep recession. Conversely, should they cut interest rates prematurely before core inflation is firmly anchored, inflation expectations might become unmoored—a scenario compounded by the fact that monetary adjustments take effect only after considerable and unpredictable time lags.',
      signals: ['Were they to', 'Conversely', 'should they', 'compounded by'],
      phrases: [
        {
          term: 'confront an unenviable balancing act',
          role: 'C1+-Metapher (Dilemma)',
          meaning: 'stehen vor einem wenig beneidenswerten Drahtseilakt',
          context: 'Zeigt sofort: Beide möglichen Fehler (zu stark anziehen ODER zu früh senken) haben schwere Konsequenzen.'
        },
        {
          term: 'Were they to tighten monetary policy',
          role: 'C1+-Inversion (If-Satz Typ 2 ohne „if“!)',
          meaning: 'Würden sie die Geldpolitik straffen (= If they were to tighten…)',
          context: '„tighten monetary policy“ = Zinsen erhöhen / Geldmenge verknappen, um Inflation zu bremsen.'
        },
        {
          term: 'should they cut interest rates prematurely',
          role: 'C1+-Inversion (If-Satz Typ 1 ohne „if“!)',
          meaning: 'Sollten sie die Zinsen verfrüht senken (= If they should cut…)',
          context: 'Gegen-Szenario nach „Conversely“ (umgekehrt): Zinsen zu früh runter!'
        },
        {
          term: 'inflation expectations might become unmoored',
          role: 'Zentralbank-Fachbild (C1+)',
          meaning: 'Inflationserwartungen könnten „aus dem Ruder laufen / sich lösen“',
          context: 'Wenn Menschen nicht mehr an stabile Preise glauben, fordern sie höhere Löhne → Lohn-Preis-Spirale!'
        },
        {
          term: 'compounded by the fact that',
          role: 'Verstärker (C1+)',
          meaning: 'noch verschärft durch die Tatsache, dass',
          context: 'Zeigt die dritte Schwierigkeit: Geldpolitik wirkt erst mit langer, schwer planbarer Zeitverzögerung (time lags)!'
        }
      ],
      sentences: [
        {
          en: 'Central bankers currently confront an unenviable balancing act.',
          logic: 'Kernthese: Die Zentralbank steckt in einem extrem heiklen Zielkonflikt.',
          de: 'Zentralbanker stehen derzeit vor einem wenig beneidenswerten Drahtseilakt.'
        },
        {
          en: 'Were they to tighten monetary policy too aggressively in pursuit of price stability, they could inadvertently tip an already sluggish economy into a deep recession.',
          logic: 'Risiko 1 (If-Satz ohne „if“: „Were they to…“): Zu hohe Zinsen → lahme Wirtschaft rutscht in tiefe Rezession.',
          de: 'Würden sie die Geldpolitik im Streben nach Preisstabilität zu aggressiv straffen, könnten sie eine ohnehin lahme Wirtschaft unbeabsichtigt in eine tiefe Rezession stürzen.'
        },
        {
          en: 'Conversely, should they cut interest rates prematurely before core inflation is firmly anchored, inflation expectations might become unmoored—a scenario compounded by the fact that monetary adjustments take effect only after considerable and unpredictable time lags.',
          logic: 'Risiko 2 („Conversely“ + „should they…“): Zu frühe Zinssenkung → Inflationserwartungen geraten außer Kontrolle – noch verschärft durch Wirkungsverzögerungen („time lags“).',
          de: 'Sollten sie umgekehrt die Zinsen verfrüht senken, bevor die Kerninflation fest verankert ist, könnten die Inflationserwartungen aus dem Ruder laufen – ein Szenario, das noch dadurch verschärft wird, dass geldpolitische Maßnahmen erst nach erheblichen und unvorhersehbaren Zeitverzögerungen wirken.'
        }
      ],
      germanSummary:
        'Zentralbanken stecken in einem Dilemma: Erhöhen sie die Zinsen zu stark für Preisstabilität, droht der schwachen Konjunktur eine tiefe Rezession. Senken sie die Zinsen zu früh, droht die Inflation dauerhaft aus dem Ruder zu laufen. Erschwert wird das Ganze dadurch, dass Zinsänderungen erst mit langer, ungewisser Verzögerung in der Wirtschaft ankommen.'
    },
    prompt: 'Warum machen die „time lags“ (Zeitverzögerungen) den Drahtseilakt der Zentralbank laut Text besonders schwierig?',
    options: [
      {
        text: 'Weil Zinsänderungen überhaupt keine Wirkung auf Inflation oder Wirtschaftswachstum haben.',
        why: 'Falsch! Im Text steht „take effect ONLY AFTER considerable … time lags“ – sie wirken also durchaus, aber zeitlich stark verzögert.'
      },
      {
        text: 'Weil Zentralbanken heute Entscheidungen treffen müssen, deren volle Wirkung auf Konjunktur und Inflation erst deutlich später sichtbar wird – wodurch Über- oder Untersteuerung kaum rechtzeitig erkennbar ist.',
        why: 'Meisterhaft erfasst! Genau deshalb verstärken („compounded by“) die Time Lags das Risiko beider Fehler (Rezession vs. erneute Inflation).'
      },
      {
        text: 'Weil die Zentralbank Zinsen immer erst nach einer bereits eingetretenen Rezession erhöhen darf.',
        why: 'Falsch! Davon steht nichts im Text, und in einer Rezession senkt man Zinsen eher, statt sie zu erhöhen.'
      },
      {
        text: 'Weil private Haushalte Zinssenkungen sofort mit höheren Steuern verwechseln.',
        why: 'Falsch! Steuern werden im gesamten Absatz gar nicht erwähnt.'
      }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Richtig ist B: Da geldpolitische Maßnahmen erst verzögert und schwer vorhersehbar wirken („considerable and unpredictable time lags“), wissen Zentralbanken erst viel zu spät, ob sie zu stark gebremst oder zu früh gelockert haben.',
      steps: [
        'Beide C1+-Inversionen entknoten: „Were they to tighten…“ = Falls sie zu stark straffen (Risiko Rezession). „Should they cut…“ = Falls sie zu früh senken (Risiko entgleisender Inflationserwartungen).',
        'Signalwort „compounded by“ (= zusätzlich verschärft durch) zeigt: Die Time Lags sind der Grund, warum das Steuern wie das Fahren eines riesigen Tankers im Nebel ist.',
        'VWL-Verknüpfung (Magisches Viereck): Klassischer Zielkonflikt zwischen Preisniveaustabilität und angemessenem Wirtschaftswachstum / hohem Beschäftigungsstand.'
      ],
      contextAnalysis:
        'Merke dir diese beiden C1+-Inversionen auswendig – sie kommen in anspruchsvollen Klausurtexten ständig vor:\n• „Were [Subjekt] to [Verb]…“ = If [Subjekt] [Verb]… (hypothetisch)\n• „Should [Subjekt] [Verb]…“ = If [Subjekt] should [Verb]… (falls)',
      usefulPhrases: [
        'Central banks face a delicate trade-off between curbing entrenched inflation and avoiding a recession.',
        'Were policymakers to cut rates prematurely, inflation expectations might become unmoored.',
        'This dilemma is compounded by the considerable time lags inherent in monetary transmission.'
      ],
      examTrap:
        'Achte auf das Wort „sluggish“ (träge/lahm) und „tighten“ (straffen = Zinsen HOCH, nicht runter!). Wer „tighten“ falsch herum deutet, dreht die ganze VWL-Logik um.'
    }
  },
  {
    id: 'wgi-12',
    level: 'meister',
    cefr: 'C1+',
    topic: 'BPE 7 / VWL: Globale Mindeststeuer & Tech-MNCs (C1+)',
    type: 'open',
    operator: 'Evaluate',
    title: 'C1+ Essay-Fallstudie: Digitale Konzerne, Gewinnverlagerung & OECD-Mindeststeuer',
    context: {
      lang: 'en',
      passage:
        'By shifting intellectual property and licensing rights to low-tax jurisdictions, digital multinationals have long been able to decouple where they generate revenues from where they declare profits, steadily eroding national tax bases. The OECD’s 15% global minimum corporate tax represents a landmark attempt to curb such profit shifting—albeit an imperfect one, as critics point to persistent loopholes, implementation delays, and fierce resistance from smaller economies that rely on competitive tax rates to attract foreign capital.',
      signals: ['By shifting', 'steadily eroding', 'albeit', 'as'],
      phrases: [
        {
          term: 'decouple where they generate revenues from where they declare profits',
          role: 'C1+-Kernmechanismus',
          meaning: 'den Ort der Umsätze vom Ort der Gewinnversteuerung entkoppeln',
          context: 'Genau das ist Profit Shifting: Kunden kaufen in Deutschland, aber der Gewinn landet über Lizenzgebühren in einer Steueroase.'
        },
        {
          term: 'steadily eroding national tax bases',
          role: 'Folge für Staaten',
          meaning: 'die nationalen Steuerbemessungsgrundlagen schrittweise aushöhlen',
          context: 'Staaten verlieren Steuereinnahmen, die für Infrastruktur, Bildung und Sozialsysteme fehlen.'
        },
        {
          term: 'curb such profit shifting—albeit an imperfect one',
          role: 'Nuancierte C1+-Bewertung',
          meaning: 'diese Gewinnverlagerung eindämmen – wenn auch nur unvollkommen',
          context: '„curb“ = eindämmen/zügeln; „albeit“ = obgleich/wenn auch → perfekte Vorlage für Pro & Kontra!'
        },
        {
          term: 'rely on competitive tax rates to attract foreign capital',
          role: 'Perspektive kleiner Länder',
          meaning: 'auf wettbewerbsfähige Steuersätze angewiesen sind, um ausländisches Kapital anzuziehen',
          context: 'Erklärt, warum kleinere Staaten (z. B. Irland) Widerstand leisten: Niedrige Steuern sind ihr wichtigster Standortvorteil.'
        }
      ],
      sentences: [
        {
          en: 'By shifting intellectual property and licensing rights to low-tax jurisdictions, digital multinationals have long been able to decouple where they generate revenues from where they declare profits, steadily eroding national tax bases.',
          logic: 'Ursache („By shifting…“) → Mechanismus („decouple revenues from profits“) → Schaden („eroding national tax bases“).',
          de: 'Indem sie geistiges Eigentum und Lizenzrechte in Niedrigsteuerländer verlagern, konnten digitale Konzerne lange Zeit den Ort ihrer Umsätze vom Ort ihrer Gewinnversteuerung entkoppeln und so die nationalen Steuerbasen stetig aushöhlen.'
        },
        {
          en: 'The OECD’s 15% global minimum corporate tax represents a landmark attempt to curb such profit shifting—albeit an imperfect one, as critics point to persistent loopholes, implementation delays, and fierce resistance from smaller economies that rely on competitive tax rates to attract foreign capital.',
          logic: 'Lösungsansatz (15 % OECD-Mindeststeuer als Meilenstein) + Einschränkung („albeit an imperfect one“) + 3 Gründe hinter „as“ (= weil).',
          de: 'Die globale OECD-Mindeststeuer von 15 % stellt einen wegweisenden Versuch dar, diese Gewinnverlagerung einzudämmen – wenn auch einen unvollkommenen, da Kritiker auf fortbestehende Schlupflöcher, Verzögerungen bei der Umsetzung und heftigen Widerstand kleinerer Volkswirtschaften verweisen, die auf niedrige Steuersätze angewiesen sind, um ausländisches Kapital anzuziehen.'
        }
      ],
      germanSummary:
        'Digitale Konzerne verlagern Patente und Lizenzrechte in Niedrigsteuerländer und trennen so den Ort ihrer Verkäufe vom Ort ihrer Steuerzahlung, was staatliche Steuereinnahmen aushöhlt. Die globale OECD-Mindeststeuer von 15 % ist ein wichtiger Schritt dagegen – bleibt aber unvollkommen wegen Schlupflöchern, verzögerter Umsetzung und Widerstand kleinerer Staaten, die niedrige Steuern als Standortvorteil nutzen.'
    },
    prompt: 'Evaluate the effectiveness and fairness of a 15% global minimum corporate tax. Use clear C1 structure (thesis, pros, cons/limitations, justified conclusion) referring to the text.',
    solution: {
      shortAnswer:
        'Differenziertes C1-Fazit: Die 15-%-OECD-Mindeststeuer ist ein historisch wichtiger Schritt gegen das „race to the bottom“ und sichert faire Wettbewerbsbedingungen gegenüber heimischen KMU. Kurzfristig bleibt ihre Wirkung jedoch durch Schlupflöcher, Umsetzungslücken und Interessenkonflikte kleinerer Staaten begrenzt – dennoch ist eine unvollkommene globale Untergrenze weit besser als ungezügeltes Steuerdumping.',
      checklist: [
        'Mechanismus der Gewinnverlagerung präzise erklärt (Lizenzrechte/Patente → Entkopplung von Umsatzort und Steuerort)',
        'Stärken der Mindeststeuer genannt (Bremse für Steuerdumping/Race to the Bottom, fairerer Wettbewerb für lokale Unternehmen, Schutz nationaler Budgets)',
        'Schwächen & Gegenperspektive aus dem Text eingebaut (Schlupflöcher, Verzögerungen, legitime Standort-Interessen kleinerer Staaten)',
        'C1-Struktur & Konnektoren genutzt (While…, Notwithstanding…, Ultimately…) und klares, begründetes Schlussurteil formuliert'
      ],
      steps: [
        'Einleitung (C1): Problem der Gewinnverlagerung digitaler MNCs präzise umreißen („decoupling revenues from taxable profits“) und Leitfrage einführen.',
        'Pro-Absatz: Fairness & Finanzierbarkeit öffentlicher Güter (Bildung, Infrastruktur), Ende extremer Steueroasen.',
        'Kontra-/Grenzen-Absatz: Schlupflöcher („loopholes“), uneinheitliche Umsetzung (z. B. politische Blockaden), Verlust eines Standortinstruments für kleinere/aufholende Volkswirtschaften.',
        'Schlussurteil („Evaluate“): Abwägung – trotz Schwächen setzt das Abkommen erstmals eine verbindliche Untergrenze, die schrittweise nachgeschärft werden muss.'
      ],
      contextAnalysis:
        'Achte auf die elegante C1-Struktur „By + -ing …, [Subjekt] has been able to …“ am Anfang von Satz 1. Sie erklärt das „WIE“ (Mittel → Wirkung). Nutze genau solche Satzanfänge in deiner eigenen Antwort für ein souveränes C1-Sprachniveau!',
      usefulPhrases: [
        'By shifting intangible assets to low-tax jurisdictions, tech giants erode domestic tax bases.',
        'While the 15% floor marks a watershed in multilateral cooperation, persistent loopholes dilute its impact.',
        'From the perspective of smaller economies, harmonizing tax rates curtails a vital lever for attracting FDI.',
        'On balance, an imperfect global minimum tax still outperforms an unchecked race to the bottom.'
      ],
      examTrap:
        'Vergiss bei internationalen Steuer-Themen niemals die Perspektive der kleineren Länder! Ein echtes C1-Urteil zeigt, dass du den Zielkonflikt zwischen „Steuergerechtigkeit“ und „Standortwettbewerb“ verstanden hast.'
    }
  }
];
