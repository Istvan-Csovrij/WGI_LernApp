/* ==========================================================================
   Mathematik erhöhtes Anforderungsniveau (eAN - J1 / Klasse 12 BW)
   Schwerpunkte: Analysis (Ableitungsregeln, e-Funktion, Integral),
   Vektorgeometrie & Stochastik – jeweils mit ausführlichem Lösungsweg.
   ========================================================================== */
window.WGIData = window.WGIData || { subjects: [], tasksBySubject: {}, guidesBySubject: {} };

window.WGIData.tasksBySubject.mathe = [
  {
    id: 'mathe-1',
    level: 'schulniveau',
    topic: 'Analysis: Ableitungsregeln',
    type: 'open',
    operator: 'Bestimmen Sie',
    tools: 'Ohne Hilfsmittel (Teil A)',
    title: 'Produkt- und Kettenregel bei der e-Funktion sauber anwenden',
    formula: 'Gegeben:  f(x) = (2x - 1) · e^(0,5x)',
    prompt: 'Bestimme die erste Ableitung f\'(x) und vereinfache das Ergebnis so weit wie möglich durch Ausklammern von e^(0,5x).',
    solution: {
      shortAnswer: 'f\'(x) = (x + 1,5) · e^(0,5x)',
      checklist: [
        'Produktregel korrekt angesetzt: f\'(x) = u\'·v + u·v\'',
        'Innere Ableitung (Kettenregel) bei e^(0,5x) nicht vergessen: · 0,5',
        'e^(0,5x) sauber ausgeklammert',
        'Klammer korrekt zusammengefasst: 2 + (2x - 1)·0,5 = 2 + x - 0,5 = x + 1,5'
      ],
      steps: [
        'Faktoren identifizieren: u(x) = 2x - 1  und  v(x) = e^(0,5x).',
        'Einzelableitungen bilden: u\'(x) = 2  und  v\'(x) = e^(0,5x) · 0,5 (Kettenregel: äußere Ableitung e^(...) mal innere Ableitung 0,5!).',
        'In die Produktregel u\'·v + u·v\' einsetzen: f\'(x) = 2 · e^(0,5x) + (2x - 1) · 0,5 · e^(0,5x).',
        'Faktor e^(0,5x) ausklammern: f\'(x) = [2 + 0,5·(2x - 1)] · e^(0,5x).',
        'In der eckigen Klammer ausmultiplizieren & zusammenfassen: 2 + x - 0,5 = x + 1,5 → f\'(x) = (x + 1,5) · e^(0,5x).'
      ],
      contextAnalysis:
        'Warum ist das Ausklammern von e^(0,5x) in der J1 so entscheidend? Weil du direkt im nächsten Schritt oft f\'(x) = 0 für Extrempunkte lösen musst! Mit dem Satz vom Nullprodukt weißt du sofort: e^(0,5x) ist IMMER > 0, also reicht x + 1,5 = 0 → x = -1,5!',
      examTrap:
        'Der häufigste Punktabzug im hilfsmittelfreien Teil A: Die innere Ableitung (· 0,5) bei e^(0,5x) wird vergessen oder beim Ausmultiplizieren von 0,5·(2x - 1) wird die „-1“ nicht mit 0,5 multipliziert!'
    }
  },
  {
    id: 'mathe-2',
    level: 'schulniveau',
    topic: 'Vektorgeometrie: Orthogonalität',
    type: 'mc',
    operator: 'Prüfen Sie',
    tools: 'Ohne Hilfsmittel (Teil A)',
    title: 'Wann stehen zwei Vektoren im Raum senkrecht aufeinander?',
    formula: 'a = ( 2 | -3 | 4 )   und   b = ( 5 | k | 1 )',
    prompt: 'Für welchen Wert von k stehen die beiden Vektoren a und b orthogonal (im 90°-Winkel) zueinander?',
    options: [
      { text: 'k = 4', why: 'Check: 2·5 + (-3)·4 + 4·1 = 10 - 12 + 4 = 2 ≠ 0.' },
      { text: 'k = 14/3', why: 'Exakt! 2·5 + (-3)·k + 4·1 = 0 ⇒ 14 - 3k = 0 ⇒ k = 14/3.' },
      { text: 'k = -14/3', why: 'Vorzeichenfehler! Aus 14 - 3k = 0 folgt +3k = 14, also k = +14/3.' },
      { text: 'k = 2', why: 'Check: 10 - 6 + 4 = 8 ≠ 0.' }
    ],
    correctIndex: 1,
    solution: {
      shortAnswer: 'Richtig ist k = 14/3 (≈ 4,67).',
      steps: [
        'Bedingung für Orthogonalität (90°-Winkel): Das Skalarprodukt a · b muss gleich 0 sein.',
        'Skalarprodukt aufstellen: 2 · 5 + (-3) · k + 4 · 1 = 0.',
        'Zusammenfassen: 10 - 3k + 4 = 0  ⇒  14 - 3k = 0.',
        'Nach k auflösen: 3k = 14  ⇒  k = 14/3.'
      ],
      contextAnalysis:
        'Das Skalarprodukt ist das schnellste Werkzeug in der gesamten Vektorgeometrie: Immer wenn in der Aufgabe Wörter wie „senkrecht“, „orthogonal“, „rechter Winkel“ oder „Höhe im Dreieck“ auftauchen, denk sofort an a · b = 0.',
      examTrap:
        'Verwechsle das Skalarprodukt (Ergebnis ist eine einzelne ZAHL!) niemals mit einer komponentenweisen Multiplikation, bei der wieder ein Vektor herauskäme.'
    }
  },
  {
    id: 'mathe-3',
    level: 'schwer',
    topic: 'Analysis: Sachzusammenhang & Ableitung',
    type: 'open',
    operator: 'Interpretieren & Berechnen Sie',
    tools: 'WTR erlaubt (Teil B)',
    title: 'Änderungsrate vs. Bestand: Wann wächst ein Umsatz am stärksten?',
    formula: 'U(t) = -0,5t³ + 6t² + 10   (t in Monaten, 0 ≤ t ≤ 10; U(t) in Tsd. €)',
    prompt: 'Bestimme rechnerisch den Zeitpunkt t, zu dem der Monatsumsatz U(t) am stärksten ansteigt, und gib die maximale monatliche Wachstumsrate an.',
    solution: {
      shortAnswer: 'Der Umsatz steigt nach t = 4 Monaten am stärksten an. Die maximale Wachstumsrate beträgt dort U\'(4) = 24 (also +24.000 € pro Monat).',
      checklist: [
        'Signalwort „steigt am stärksten an“ richtig übersetzt als: Maximum der 1. Ableitung U\'(t) = Wendepunkt von U(t)!',
        'U\'(t) = -1,5t² + 12t  und  U\'\'(t) = -3t + 12 korrekt gebildet',
        'Notwendige Bedingung U\'\'(t) = 0 ⇒ t = 4 berechnet',
        'Hinreichende Bedingung geprüft (U\'\'\'(4) = -3 < 0 ⇒ Maximum von U\')',
        'Randwerte geprüft (U\'(0) = 0, U\'(10) = -30) und Antwortsatz mit Einheit formuliert'
      ],
      steps: [
        'Übersetzung vom Text in Mathe: „Umsatz steigt am stärksten an“ meint NICHT den höchsten Umsatz (Hochpunkt von U), sondern die größte STEIGUNG → Hochpunkt von U\'(t) (also Wendepunkt von U)!',
        'Ableitungen bilden: U\'(t) = -1,5t² + 12t,  U\'\'(t) = -3t + 12,  U\'\'\'(t) = -3.',
        'Notwendige Bedingung für Maximum von U\': U\'\'(t) = 0  ⇒  -3t + 12 = 0  ⇒  t = 4.',
        'Hinreichende Bedingung: U\'\'\'(4) = -3 < 0 ⇒ lokales Maximum der Steigung bei t = 4.',
        'Wachstumsrate berechnen: U\'(4) = -1,5·16 + 12·4 = -24 + 48 = 24 (Tsd. € pro Monat). Randwerte U\'(0)=0 und U\'(10)=-30 sind kleiner ⇒ globales Maximum.'
      ],
      contextAnalysis:
        'Im erhöhten Niveau ist die Übersetzung von Deutsch in Mathematik oft wichtiger als das Rechnen selbst:\n• „maximaler Bestand“ → Hochpunkt von f (f\' = 0)\n• „stärkster Anstieg / maximale Änderungsrate“ → Hochpunkt von f\' = Wendepunkt von f (f\'\' = 0)!',
      examTrap:
        'Viele berechnen hier versehentlich U\'(t) = 0 (t = 8) und finden damit den höchsten Umsatz statt des stärksten Anstiegs. Und vergiss im geschlossenen Intervall [0; 10] nie den kurzen Randwert-Check!'
    }
  },
  {
    id: 'mathe-4',
    level: 'schwer',
    topic: 'Stochastik: Bedingte Wahrscheinlichkeit',
    type: 'mc',
    operator: 'Ermitteln Sie',
    tools: 'WTR erlaubt',
    title: 'Vierfeldertafel & bedingte Wahrscheinlichkeit sauber unterscheiden',
    formula: 'In einer J1-Stufe wählen 60 % WGI (W), 40 % klassisches WG.\nUnter den WGI-Schülern bestehen 90 % eine Englisch-Zusatzprüfung (E).\nUnter den übrigen WG-Schülern bestehen 70 % diese Prüfung.',
    prompt: 'Wie groß ist die Wahrscheinlichkeit P_E(W), dass eine zufällig ausgewählte Person, die die Prüfung BESTANDEN hat, aus dem WGI-Profil stammt?',
    options: [
      { text: '54,0 % (0,54)', why: 'Falsch! 0,60 · 0,90 = 0,54 ist P(W ∩ E) (beides gleichzeitig), aber gefragt ist die BEDINGTE Wahrscheinlichkeit P_E(W)!' },
      { text: '90,0 % (0,90)', why: 'Falsch herum! 90 % ist P_W(E) (Wahrscheinlichkeit zu bestehen, WENN man im WGI ist) – nicht P_E(W)!' },
      { text: '65,9 % (ca. 0,6585)', why: 'Genau richtig! P(E) = 0,6·0,9 + 0,4·0,7 = 0,54 + 0,28 = 0,82 ⇒ P_E(W) = 0,54 / 0,82 ≈ 0,6585.' },
      { text: '82,0 % (0,82)', why: 'Falsch! 0,82 ist die Gesamtwahrscheinlichkeit P(E), dass überhaupt bestanden wird – das gehört in den Nenner.' }
    ],
    correctIndex: 2,
    solution: {
      shortAnswer: 'Richtig ist ca. 65,9 % (exakt 54/82 = 27/41 ≈ 0,6585).',
      steps: [
        'Gesucht ist P_E(W) = P(W ∩ E) / P(E) (Satz von Bayes / umgekehrtes Baumdiagramm).',
        'Zähler P(W ∩ E): WGI UND bestanden = 0,60 · 0,90 = 0,54.',
        'Wahrscheinlichkeit für „nicht WGI UND bestanden“: 0,40 · 0,70 = 0,28.',
        'Nenner P(E) (alle, die bestanden haben): 0,54 + 0,28 = 0,82.',
        'Quotient bilden: P_E(W) = 0,54 / 0,82 ≈ 0,6585 = 65,9 %.'
      ],
      contextAnalysis:
        'Die Formulierung „die die Prüfung BESTANDEN hat“ schränkt die Grundmenge auf alle Bestandenen (E) ein! Alles, was im Relativsatz als bereits bekannt vorausgesetzt wird, ist deine Bedingung (und steht als Index unten bzw. im Nenner).',
      examTrap:
        'P_W(E) und P_E(W) zu verwechseln ist der Klassiker Nummer 1 in der J1-Stochastik. Zeichne dir in 30 Sekunden immer eine Vierfeldertafel – dann siehst du Zähler und Nenner sofort!'
    }
  },
  {
    id: 'mathe-5',
    level: 'meister',
    topic: 'Analysis: Integral & Rekonstruktion',
    type: 'open',
    operator: 'Weisen Sie nach & Berechnen Sie',
    tools: 'WTR erlaubt (Abiturniveau)',
    title: 'Bestandsrekonstruktion & Nullstellen-Falle beim Integral',
    formula: 'Zufluss-/Abflussrate eines Wasserspeichers:\nr(t) = -t² + 4t   (t in Stunden, 0 ≤ t ≤ 6; r(t) in m³/h)\nAnfangsbestand bei t = 0:  V(0) = 12 m³',
    prompt: 'a) Berechne den Wasserbestand nach 6 Stunden.\nb) Erkläre, warum das Integral von 0 bis 6 NICHT die insgesamt geflossene Wassermenge (Flächeninhalt) angibt, und berechne den maximalen Wasserbestand im Zeitraum [0; 6].',
    solution: {
      shortAnswer: 'a) Bestand nach 6 h: V(6) = 12 + 0 = 12 m³.\nb) r(t) hat eine Nullstelle mit Vorzeichenwechsel bei t = 4 (Zufluss bis t = 4, danach Abfluss!). Maximaler Bestand bei t = 4: V(4) = 12 + 32/3 ≈ 22,67 m³.',
      checklist: [
        'Stammfunktion R(t) = -(1/3)t³ + 2t² korrekt bestimmt',
        'Integral von 0 bis 6 berechnet: R(6) - R(0) = (-72 + 72) - 0 = 0 ⇒ V(6) = 12 + 0 = 12 m³',
        'Vorzeichenwechsel von r(t) bei t = 4 erkannt (für 0 < t < 4 ist r(t) > 0 Zufluss; für 4 < t < 6 ist r(t) < 0 Abfluss)',
        'Erklärt, dass sich positive und negative Teilintegrale gegenseitig aufheben (Netto-Änderung vs. Gesamtfläche)',
        'Maximalen Bestand korrekt bei t = 4 berechnet: V(4) = 12 + [-(64/3) + 32] = 12 + 32/3 ≈ 22,67 m³'
      ],
      steps: [
        'Stammfunktion bilden: R(t) = -(1/3)t³ + 2t².',
        'Netto-Änderung über [0; 6]: ∫₀⁶ r(t) dt = R(6) - R(0) = -(1/3)·216 + 2·36 = -72 + 72 = 0 m³.',
        'Anfangsbestand addieren: V(6) = V(0) + 0 = 12 m³.',
        'Nullstellen von r(t) prüfen: -t² + 4t = t(-t + 4) = 0 ⇒ t = 0 und t = 4. Zwischen 0 und 4 fließt Wasser ZU (r > 0), zwischen 4 und 6 fließt genau dieselbe Menge wieder AB (r < 0)!',
        'Maximaler Bestand liegt am Ende der Zuflussphase (t = 4): ∫₀⁴ r(t) dt = -(64/3) + 32 = 32/3 ≈ 10,67 m³ ⇒ V_max = 12 + 10,67 = 22,67 m³.'
      ],
      contextAnalysis:
        'Das ist eine echte BW-Abitur-Lieblingsfrage: Das bestimmte Integral misst immer die ORIENTIERTE (Netto-)Änderung! Wenn genau so viel zufließt wie abfließt, ist das Integral 0 – obwohl insgesamt über 21 m³ Wasser bewegt wurden!',
      examTrap:
        'Vergiss niemals den Anfangsbestand V(0) = 12 m³ dazu zu addieren! Das Integral liefert nur die ÄNDERUNG ΔV, nicht den absoluten Bestand.'
    }
  }
];
