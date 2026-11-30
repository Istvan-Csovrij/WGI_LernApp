/* ==========================================================================
   Mathe (eAN · WG12) Classroom Exam Simulations – Kapitel 1 (Aktuelle KA!)
   5 vollständige, 100 % offene Probe-Klassenarbeiten:
   • Monotonie & Umkehrfunktion
   • Mittlere & momentane Änderungsrate (OHNE h-Methode!)
   • Ableitungsfunktion (Potenz-, Summen-, Faktor-, Trig.- & Kettenregel – OHNE Produktregel!)
   • Tangente, Normale, Steigungswinkel & Tangentenproblem
   ========================================================================== */
window.WGIData = window.WGIData || { subjects: [], tasksBySubject: {}, guidesBySubject: {}, chaptersBySubject: {}, examsBySubject: {} };
window.WGIData.examsBySubject = window.WGIData.examsBySubject || {};

window.WGIData.examsBySubject.mathe = [
  /* ========================================================================
     MATHE KLAUSUR 1 (Basis-Check: Alle 4 Themen sicher auf Schulniveau)
     ======================================================================== */
  {
    id: 'mathe-k1-ex1',
    chapterId: 'mathe-k1',
    level: 'schulniveau',
    durationMinutes: 45,
    title: 'Klassenarbeit 1 (Basis-Check): Monotonie, Umkehrfunktion, Änderungsraten & Grundregeln',
    focus: 'Solider Grundlagencheck über alle 4 KA-Themen (ohne Produktregel, ohne h-Methode) – ideal zum Einstieg!',
    tasks: [
      {
        title: 'Monotonie & Umkehrfunktion bestimmen (linear & Wurzel)',
        operator: 'Begründen & Bestimmen Sie',
        points: 10,
        data: 'a) f(x) = 3x + 9  (D_f = ℝ)\nb) g(x) = √(x + 4) − 2  (D_g = [−4; ∞))',
        prompt: 'a) Zeigen Sie über f\'(x), dass f umkehrbar ist, und bestimmen Sie f⁻¹(x) inkl. Definitions- und Wertebereich.\nb) Bestimmen Sie die Umkehrfunktion g⁻¹(x) inkl. exaktem Definitions- und Wertebereich (W_g zuerst angeben!).',
        solution:
          'a) f\'(x) = 3 > 0 für alle x ∈ ℝ ⇒ f ist streng monoton steigend ⇒ umkehrbar.\ny = 3x + 9 ⇒ y − 9 = 3x ⇒ x = (1/3)y − 3 ⇒ f⁻¹(x) = (1/3)x − 3 mit D_{f⁻¹} = ℝ und W_{f⁻¹} = ℝ.\n\nb) Wertebereich von g: Da √(x + 4) ≥ 0, ist W_g = [−2; ∞).\nUmformen: y = √(x + 4) − 2 ⇒ y + 2 = √(x + 4) ⇒ (y + 2)² = x + 4 ⇒ x = (y + 2)² − 4.\nVariablen tauschen: g⁻¹(x) = (x + 2)² − 4 mit D_{g⁻¹} = W_g = [−2; ∞) und W_{g⁻¹} = D_g = [−4; ∞).\n(Probe: g(5) = 3 − 2 = 1; g⁻¹(1) = 3² − 4 = 5 ✓).',
        rubric: [
          { points: 2, text: 'Umkehrbarkeit von f über f\'(x) = 3 > 0 (streng monoton steigend) begründet' },
          { points: 2, text: 'f⁻¹(x) = (1/3)x − 3 mit D = ℝ, W = ℝ korrekt' },
          { points: 3, text: 'g⁻¹(x) = (x + 2)² − 4 fehlerfrei umgeformt' },
          { points: 3, text: 'W_g = [−2; ∞) erkannt und D_{g⁻¹} = [−2; ∞), W_{g⁻¹} = [−4; ∞) korrekt angegeben' }
        ]
      },
      {
        title: 'Mittlere & momentane Änderungsrate im Sachkontext (Drohne)',
        operator: 'Berechnen & Deuten Sie',
        points: 10,
        data: 'Die Flughöhe einer Drohne (in Metern) nach t Sekunden wird beschrieben durch h(t) = 0,5t² + t + 3.',
        prompt: 'a) Berechnen Sie die mittlere Steiggeschwindigkeit der Drohne im Zeitintervall [2; 6] (mit Einheit!) und nennen Sie die geometrische Bedeutung.\nb) Berechnen Sie die momentane Steiggeschwindigkeit nach genau 4 Sekunden und vergleichen Sie beide Ergebnisse.',
        solution:
          'a) h(2) = 0,5·4 + 2 + 3 = 7 m | h(6) = 0,5·36 + 6 + 3 = 27 m.\nMittlere Änderungsrate = (h(6) − h(2)) / (6 − 2) = (27 − 7) / 4 = 20 / 4 = 5 m/s.\nGeometrisch: Steigung der Sekante durch P(2|7) und Q(6|27).\n\nb) h\'(t) = t + 1 ⇒ h\'(4) = 4 + 1 = 5 m/s.\nVergleich: Die momentane Steiggeschwindigkeit bei t = 4 s (Tangentensteigung) ist genauso groß wie die Durchschnittsgeschwindigkeit in [2; 6] (Sekante und Tangente sind parallel!).',
        rubric: [
          { points: 3, text: 'Funktionswerte h(2) = 7 m und h(6) = 27 m korrekt berechnet' },
          { points: 3, text: 'Differenzenquotient = 5 m/s (mit Einheit!) + Sekantensteigung genannt' },
          { points: 4, text: 'Ableitung h\'(t) = t + 1, momentane Rate h\'(4) = 5 m/s und Vergleich (parallel / Tangentensteigung) korrekt' }
        ]
      },
      {
        title: 'Ableiten mit Potenz-, Summen-, Faktor- & Trig-Regel',
        operator: 'Bestimmen Sie die 1. Ableitung',
        points: 10,
        data: 'a) f₁(x) = 2x⁵ − 4x³ + 5x − 11\nb) f₂(x) = 3/x + 4·√x\nc) f₃(x) = 2·sin(x) + 4·cos(x)',
        prompt: 'Bilden Sie für alle drei Funktionen sauber die 1. Ableitung (b bitte zuerst in Potenzschreibweise umformen!).',
        solution:
          'a) f₁\'(x) = 10x⁴ − 12x² + 5.\n\nb) Umformen: f₂(x) = 3·x⁻¹ + 4·x^(1/2).\nAbleiten: f₂\'(x) = −3·x⁻² + 2·x^(−1/2) = −3/x² + 2/√x.\n\nc) f₃\'(x) = 2·cos(x) − 4·sin(x).',
        rubric: [
          { points: 3, text: 'f₁\'(x) = 10x⁴ − 12x² + 5 fehlerfrei' },
          { points: 4, text: 'f₂ korrekt umgeformt (3x⁻¹ + 4x^(1/2)) und abgeleitet: −3/x² + 2/√x' },
          { points: 3, text: 'f₃\'(x) = 2·cos(x) − 4·sin(x) (Minus bei cos\'!) korrekt' }
        ]
      }
    ]
  },

  /* ========================================================================
     MATHE KLAUSUR 2 (Ableitungsfunktion, Kettenregel & Graphisches Ableiten)
     ======================================================================== */
  {
    id: 'mathe-k1-ex2',
    chapterId: 'mathe-k1',
    level: 'schwer',
    durationMinutes: 45,
    title: 'Klassenarbeit 2: Ableitungsfunktion, Kettenregel (S. 102–103) & NEW-Regel',
    focus: 'Gezieltes Klausurtraining für Ableitungen (Potenz, Bruch, Wurzel, Trig, e-Funktion, Kettenregel – OHNE Produktregel!) & graphisches Ableiten.',
    tasks: [
      {
        title: 'Kettenregel sicher anwenden (4 typische Klausurfunktionen)',
        operator: 'Leiten Sie ab',
        points: 12,
        data: 'a) f₁(x) = (4x + 1)⁴\nb) f₂(x) = √(6x − 2)\nc) f₃(x) = 3·cos(2x − π)\nd) f₄(x) = 5·e^(−2x + 1) + 2 / (3x − 1)',
        prompt: 'Bilden Sie zu allen vier Funktionen die 1. Ableitung mithilfe der Kettenregel (Zwischenschritte bzw. Potenzumformung angeben!).',
        solution:
          'a) f₁\'(x) = 4·(4x + 1)³ · 4 = 16·(4x + 1)³.\n\nb) f₂(x) = (6x − 2)^(1/2) ⇒ f₂\'(x) = (1/2)·(6x − 2)^(−1/2) · 6 = 3 / √(6x − 2).\n\nc) f₃\'(x) = 3·(−sin(2x − π)) · 2 = −6·sin(2x − π).\n\nd) f₄(x) = 5·e^(−2x + 1) + 2·(3x − 1)⁻¹\n⇒ f₄\'(x) = 5·e^(−2x + 1)·(−2) + 2·(−1)·(3x − 1)⁻² · 3\n= −10·e^(−2x + 1) − 6 / (3x − 1)².',
        rubric: [
          { points: 2, text: 'f₁\'(x) = 16·(4x + 1)³ korrekt' },
          { points: 3, text: 'f₂\'(x) = 3 / √(6x − 2) korrekt' },
          { points: 3, text: 'f₃\'(x) = −6·sin(2x − π) (Minuszeichen + Faktor 2; π fällt weg) korrekt' },
          { points: 4, text: 'f₄\'(x) = −10·e^(−2x+1) − 6/(3x−1)² beide Summanden fehlerfrei' }
        ]
      },
      {
        title: 'Verkettung zerlegen & nicht-lineare innere Funktionen ableiten',
        operator: 'Zerlegen & Leiten Sie ab',
        points: 10,
        data: 'a) g(x) = sin(3x² − 1)\nb) h(x) = (x² − 4x)³',
        prompt: 'Benennen Sie jeweils die innere Funktion v(x) und die äußere Funktion u(v), bilden Sie g\'(x) und h\'(x) und berechnen Sie anschließend h\'(2).',
        solution:
          'a) v(x) = 3x² − 1 (v\'(x) = 6x), u(v) = sin(v) (u\'(v) = cos(v)).\n⇒ g\'(x) = cos(3x² − 1) · 6x = 6x · cos(3x² − 1).\n\nb) v(x) = x² − 4x (v\'(x) = 2x − 4), u(v) = v³ (u\'(v) = 3v²).\n⇒ h\'(x) = 3·(x² − 4x)² · (2x − 4).\nEinsetzen x = 2: h\'(2) = 3·(4 − 8)² · (4 − 4) = 3·16·0 = 0 (waagerechte Tangente bei x = 2!).',
        rubric: [
          { points: 4, text: 'g(x) sauber in u und v zerlegt und korrekt abgeleitet: g\'(x) = 6x·cos(3x² − 1)' },
          { points: 4, text: 'h(x) zerlegt und korrekt abgeleitet: h\'(x) = 3·(x² − 4x)² · (2x − 4) (Klammer um 2x − 4!)' },
          { points: 2, text: 'h\'(2) = 0 korrekt berechnet' }
        ]
      },
      {
        title: 'Graphisches Ableiten: Vom Graphen von f\' auf f schließen',
        operator: 'Begründen Sie',
        points: 10,
        data: 'Vom Graphen der 1. Ableitung f\' einer ganzrationalen Funktion f ist bekannt:\n• f\' schneidet die x-Achse bei x = −1 (Vorzeichenwechsel von − nach +) und bei x = 3 (Vorzeichenwechsel von + nach −).\n• Dazwischen (für −1 < x < 3) liegt der Graph von f\' oberhalb der x-Achse und hat bei x = 1 einen Hochpunkt.',
        prompt: 'Bestimmen Sie mit klarer mathematischer Begründung:\na) alle Monotonieintervalle von f,\nb) die Stellen aller Hoch- und Tiefpunkte von f,\nc) welche besondere Eigenschaft der Graph von f an der Stelle x = 1 besitzt.',
        solution:
          'a) Monotonie von f:\n• Für x < −1 und x > 3 gilt f\'(x) < 0 ⇒ f ist dort streng monoton fallend.\n• Für −1 < x < 3 gilt f\'(x) > 0 ⇒ f ist auf [−1; 3] streng monoton steigend.\n\nb) Extremstellen von f:\n• Bei x = −1 hat f\' eine Nullstelle mit VZW von − nach + ⇒ f hat bei x = −1 einen TIEFPUNKT.\n• Bei x = 3 hat f\' eine Nullstelle mit VZW von + nach − ⇒ f hat bei x = 3 einen HOCHPUNKT.\n\nc) Bei x = 1 hat f\' einen Hochpunkt (maximale Steigung!) ⇒ f besitzt bei x = 1 eine WENDESTELLE mit der maximalen positiven Steigung (Übergang von Links- zu Rechtskrümmung).',
        rubric: [
          { points: 4, text: 'Alle Monotonieintervalle von f korrekt über das Vorzeichen von f\' begründet' },
          { points: 4, text: 'Tiefpunkt (x = −1, VZW − → +) und Hochpunkt (x = 3, VZW + → −) richtig begründet' },
          { points: 2, text: 'Wendestelle / stärkster Anstieg von f bei x = 1 (Hochpunkt von f\') richtig erkannt' }
        ]
      }
    ]
  },

  /* ========================================================================
     MATHE KLAUSUR 3 (Tangenten, parallele Tangenten, Normale & Winkel)
     ======================================================================== */
  {
    id: 'mathe-k1-ex3',
    chapterId: 'mathe-k1',
    level: 'schwer',
    durationMinutes: 45,
    title: 'Klassenarbeit 3: Tangenten, parallele Tangenten, Normale & Steigungswinkel',
    focus: 'Rundum-Training zum KA-Schwerpunkt Tangente (Polynome, e- & Trig-Funktionen, Parallelität, Orthogonalität & Winkel).',
    tasks: [
      {
        title: 'Tangentengleichungen an Polynom & verketteter e-Funktion',
        operator: 'Bestimmen Sie',
        points: 10,
        data: 'a) f(x) = 0,5x³ − 3x + 2 an der Stelle x₀ = 2\nb) g(x) = e^(3x − 6) + 2 an der Stelle x₀ = 2',
        prompt: 'Stellen Sie für beide Funktionen die exakte Gleichung der Tangente an der Stelle x₀ = 2 auf.',
        solution:
          'a) f(2) = 0,5·8 − 6 + 2 = 0 → P(2 | 0).\nf\'(x) = 1,5x² − 3 ⇒ m = f\'(2) = 6 − 3 = 3.\nt_f(x) = 3·(x − 2) + 0 = 3x − 6.\n\nb) g(2) = e⁰ + 2 = 3 → P(2 | 3).\ng\'(x) = 3·e^(3x − 6) ⇒ m = g\'(2) = 3·e⁰ = 3.\nt_g(x) = 3·(x − 2) + 3 = 3x − 3.',
        rubric: [
          { points: 5, text: 'Bei f: P(2|0), f\'(x) = 1,5x² − 3, m = 3 und t_f(x) = 3x − 6 korrekt' },
          { points: 5, text: 'Bei g: P(2|3), Kettenregel g\'(x) = 3·e^(3x−6), m = 3 und t_g(x) = 3x − 3 korrekt' }
        ]
      },
      {
        title: 'Parallele und waagerechte Tangenten berechnen',
        operator: 'Berechnen Sie',
        points: 12,
        data: 'Gegeben ist f(x) = (1/3)x³ − x² − 3x + 4 sowie die Gerade h(x) = 5x − 9.',
        prompt: 'a) Bestimmen Sie alle Stellen x₀, an denen die Tangente an den Graphen von f parallel zur Geraden h verläuft, und geben Sie die beiden Tangentengleichungen an.\nb) Berechnen Sie zusätzlich alle Stellen, an denen der Graph von f eine waagerechte Tangente besitzt.',
        solution:
          'f\'(x) = x² − 2x − 3.\n\na) Parallel zu h ⇒ m = 5 ⇒ x² − 2x − 3 = 5 ⇔ x² − 2x − 8 = 0 ⇔ (x − 4)(x + 2) = 0 ⇒ x₁ = 4, x₂ = −2.\n• Für x₁ = 4: f(4) = 64/3 − 16 − 12 + 4 = −8/3 ⇒ t₁(x) = 5(x − 4) − 8/3 = 5x − 68/3.\n• Für x₂ = −2: f(−2) = −8/3 − 4 + 6 + 4 = 10/3 ⇒ t₂(x) = 5(x + 2) + 10/3 = 5x + 40/3.\n\nb) Waagerechte Tangente ⇔ f\'(x) = 0 ⇔ x² − 2x − 3 = 0 ⇔ (x − 3)(x + 1) = 0 ⇒ x = 3 und x = −1.',
        rubric: [
          { points: 4, text: 'Ansatz f\'(x) = 5 richtig aufgestellt und x₁ = 4, x₂ = −2 gelöst' },
          { points: 4, text: 'Beide Tangentengleichungen t₁(x) = 5x − 68/3 und t₂(x) = 5x + 40/3 korrekt' },
          { points: 4, text: 'Waagerechte Tangenten aus f\'(x) = 0 korrekt bestimmt: x = 3 und x = −1' }
        ]
      },
      {
        title: 'Tangente, Normale & Steigungswinkel bei einer Sinusfunktion',
        operator: 'Berechnen Sie',
        points: 10,
        data: 'Gegeben ist k(x) = 4 · sin(0,5x).',
        prompt: 'a) Bestimmen Sie im Ursprung P(0 | 0) die Gleichung der Tangente t(x), die Gleichung der Normalen n(x) sowie den Steigungswinkel α der Tangente (in Grad, auf 2 Nachkommastellen gerundet).\nb) Bestimmen Sie die kleinste positive Stelle x₁ > 0, an der der Graph von k eine waagerechte Tangente besitzt.',
        solution:
          'a) k\'(x) = 4·cos(0,5x) · 0,5 = 2·cos(0,5x).\nBei x₀ = 0: k(0) = 0, m_t = k\'(0) = 2·cos(0) = 2.\n• Tangente: t(x) = 2x.\n• Normale (m_n = −1 / 2 = −0,5): n(x) = −0,5x.\n• Steigungswinkel: tan(α) = 2 ⇒ α = arctan(2) ≈ 63,43°.\n\nb) Waagerechte Tangente ⇔ 2·cos(0,5x) = 0 ⇔ cos(0,5x) = 0.\nKleinste positive Nullstelle von cos ist π/2 ⇒ 0,5x₁ = π/2 ⇒ x₁ = π (≈ 3,14).',
        rubric: [
          { points: 3, text: 'Kettenregel k\'(x) = 2·cos(0,5x) korrekt und Tangente t(x) = 2x bestimmt' },
          { points: 4, text: 'Normale n(x) = −0,5x und Steigungswinkel α ≈ 63,43° korrekt' },
          { points: 3, text: 'Kleinste positive waagerechte Tangente bei x₁ = π sauber berechnet' }
        ]
      }
    ]
  },

  /* ========================================================================
     MATHE KLAUSUR 4 (Umkehrfunktion mit Einschränkung & e/ln + Sachkontext)
     ======================================================================== */
  {
    id: 'mathe-k1-ex4',
    chapterId: 'mathe-k1',
    level: 'schwer',
    durationMinutes: 60,
    title: 'Klassenarbeit 4: Umkehrfunktion (Parabel & e/ln), Sachkontext & Kettenregel',
    focus: 'Typische 60-Minuten-J1-Klausur: Parabel einschränken, e/ln-Umkehrfunktion, Wasserbecken-Änderungsraten & Monotonie-Nachweis.',
    tasks: [
      {
        title: 'Parabel-Einschränkung & e/ln-Umkehrfunktion',
        operator: 'Begründen & Bestimmen Sie',
        points: 12,
        data: 'a) f(x) = (x + 1)² − 4\nb) g(x) = 3 · e^(2x) − 5  (D_g = ℝ)',
        prompt: 'a) Schränken Sie den Definitionsbereich von f rechts vom Scheitel maximal ein, sodass f umkehrbar wird, und bestimmen Sie f⁻¹(x) inkl. D_{f⁻¹} und W_{f⁻¹}.\nb) Zeigen Sie über g\'(x), dass g auf ganz ℝ umkehrbar ist, und bestimmen Sie g⁻¹(x) inkl. D_{g⁻¹} und W_{g⁻¹}.',
        solution:
          'a) Scheitel S(−1 | −4) ⇒ größtmögliches Intervall rechts vom Scheitel: D_f = [−1; ∞), W_f = [−4; ∞).\nUmformen: y + 4 = (x + 1)² ⇒ x + 1 = +√(y + 4) (Plus, da x ≥ −1!) ⇒ f⁻¹(x) = √(x + 4) − 1.\nD_{f⁻¹} = [−4; ∞), W_{f⁻¹} = [−1; ∞). (Probe: f(2) = 5; f⁻¹(5) = 3 − 1 = 2 ✓).\n\nb) g\'(x) = 6·e^(2x) > 0 für alle x ∈ ℝ ⇒ streng monoton steigend ⇒ umkehrbar!\nW_g = (−5; ∞).\nUmformen: y + 5 = 3·e^(2x) ⇒ (y + 5)/3 = e^(2x) ⇒ 2x = ln((y + 5)/3) ⇒ x = 0,5·ln((y + 5)/3).\ng⁻¹(x) = 0,5 · ln((x + 5) / 3) mit D_{g⁻¹} = (−5; ∞) und W_{g⁻¹} = ℝ. (Probe: g(0) = −2; g⁻¹(−2) = 0,5·ln(1) = 0 ✓).',
        rubric: [
          { points: 6, text: 'a) D_f = [−1; ∞), f⁻¹(x) = √(x + 4) − 1 und D_{f⁻¹} = [−4; ∞), W_{f⁻¹} = [−1; ∞) fehlerfrei' },
          { points: 2, text: 'b) Umkehrbarkeit über g\'(x) = 6·e^(2x) > 0 nachgewiesen' },
          { points: 4, text: 'b) g⁻¹(x) = 0,5·ln((x + 5)/3) und D_{g⁻¹} = (−5; ∞), W_{g⁻¹} = ℝ fehlerfrei' }
        ]
      },
      {
        title: 'Anwendungsaufgabe: Wassermenge in einem Speicherbecken',
        operator: 'Berechnen & Interpretieren Sie',
        points: 12,
        data: 'Die Wassermenge in einem Becken (in Litern) wird für 0 ≤ t ≤ 10 (t in Minuten) beschrieben durch:\nV(t) = −2t² + 24t + 10.',
        prompt: 'a) Berechnen Sie die mittlere Änderungsrate der Wassermenge in den ersten 4 Minuten [0; 4] (mit Einheit & Deutung).\nb) Berechnen Sie die momentane Änderungsrate bei t = 4 min und bei t = 8 min und deuten Sie das unterschiedliche Vorzeichen.\nc) Zu welchem Zeitpunkt ist die Wassermenge im Becken am größten (Nachweis über V\'(t) = 0) und wie viel Liter befinden sich dann darin?',
        solution:
          'a) V(0) = 10 L | V(4) = −2·16 + 96 + 10 = 74 L.\nMittlere Rate in [0; 4]: (74 − 10) / (4 − 0) = 64 / 4 = +16 L/min (im Schnitt flossen 16 Liter pro Minute zu).\n\nb) V\'(t) = −4t + 24:\n• V\'(4) = −16 + 24 = +8 L/min → bei t = 4 min fließt Wasser ZU (8 Liter pro Minute).\n• V\'(8) = −32 + 24 = −8 L/min → bei t = 8 min fließt Wasser AB (8 Liter pro Minute, Minuszeichen = Abnahme!).\n\nc) V\'(t) = 0 ⇔ −4t + 24 = 0 ⇒ t = 6 min (vorher V\' > 0, danach V\' < 0 ⇒ Maximum!).\nMaximale Wassermenge: V(6) = −2·36 + 144 + 10 = 82 Liter.',
        rubric: [
          { points: 4, text: 'Mittlere Änderungsrate +16 L/min (mit Einheit & Deutung) korrekt' },
          { points: 4, text: 'Momentane Raten V\'(4) = +8 L/min (Zufluss) und V\'(8) = −8 L/min (Abfluss) korrekt berechnet & gedeutet' },
          { points: 4, text: 't = 6 min aus V\'(t) = 0 begründet und maximale Menge V(6) = 82 L berechnet' }
        ]
      },
      {
        title: 'Monotonie & Tangente bei einer verketteten kubischen Funktion',
        operator: 'Nachweisen & Berechnen Sie',
        points: 12,
        data: 'Gegeben ist h(x) = (2x − 4)³ + 1.',
        prompt: 'a) Bilden Sie h\'(x) mithilfe der Kettenregel und weisen Sie nach, dass h auf ganz ℝ monoton steigend (sogar streng monoton steigend!) ist.\nb) Bestimmen Sie die Gleichung der Tangente an den Graphen von h an der Stelle x₀ = 3.',
        solution:
          'a) h\'(x) = 3·(2x − 4)² · 2 = 6·(2x − 4)².\nDa ein Quadrat niemals negativ ist, gilt 6·(2x − 4)² ≥ 0 für alle x ∈ ℝ. Nur an der einzelnen Stelle x = 2 ist h\'(2) = 0 (ohne Vorzeichenwechsel → Sattelpunkt!). Somit ist h auf ganz ℝ streng monoton steigend (und sogar umkehrbar!).\n\nb) Bei x₀ = 3:\n• h(3) = (6 − 4)³ + 1 = 8 + 1 = 9 → P(3 | 9).\n• m = h\'(3) = 6·(6 − 4)² = 6·4 = 24.\n• Tangente: t(x) = 24·(x − 3) + 9 = 24x − 63.',
        rubric: [
          { points: 4, text: 'Kettenregel fehlerfrei: h\'(x) = 6·(2x − 4)²' },
          { points: 3, text: 'Quadrat ≥ 0 (nur isolierte Nullstelle bei x = 2) sauber als Nachweis für Monotonie genutzt' },
          { points: 5, text: 'P(3|9), m = 24 und Tangente t(x) = 24x − 63 fehlerfrei berechnet' }
        ]
      }
    ]
  },

  /* ========================================================================
     MATHE KLAUSUR 5 (Meister-KA: Alle 4 Blöcke + Tangentenproblem von außen!)
     ======================================================================== */
  {
    id: 'mathe-k1-ex5',
    chapterId: 'mathe-k1',
    level: 'meister',
    durationMinutes: 60,
    title: 'Klassenarbeit 5 (Meister-Simulation): Komplette eAN-KA inkl. Tangentenproblem',
    focus: 'Vollanspruch über alle 4 KA-Themen (linker Parabelast, Änderungsraten-Umkehrfrage, anspruchsvolle Kettenregel & äußeres Tangentenproblem!).',
    tasks: [
      {
        title: 'Monotonie & Umkehrfunktion am linken Parabelast (Vorzeichenfalle!)',
        operator: 'Nachweisen & Bestimmen Sie',
        points: 10,
        data: 'Gegeben ist f(x) = −(x − 3)² + 5 mit eingeschränktem Definitionsbereich D_f = (−∞; 3].',
        prompt: 'a) Zeigen Sie über f\'(x), dass f auf D_f = (−∞; 3] streng monoton steigend und damit umkehrbar ist, und geben Sie W_f an.\nb) Bestimmen Sie die Umkehrfunktion f⁻¹(x) (Achtung beim Wurzelziehen!) inkl. D_{f⁻¹} und W_{f⁻¹}.',
        solution:
          'a) f\'(x) = −2·(x − 3) = −2x + 6.\nFür alle x < 3 ist x − 3 < 0 ⇒ f\'(x) = −2·(x − 3) > 0 ⇒ f ist auf (−∞; 3] streng monoton steigend ⇒ umkehrbar!\nScheitel S(3 | 5) ist das Maximum (Parabel nach unten geöffnet) ⇒ W_f = (−∞; 5].\n\nb) Umformen: y = −(x − 3)² + 5 ⇒ (x − 3)² = 5 − y.\nWICHTIG: Da x ≤ 3 gilt, ist (x − 3) ≤ 0 → wir müssen beim Wurzelziehen die MINUS-Wurzel nehmen!\nx − 3 = −√(5 − y) ⇒ x = 3 − √(5 − y).\nVariablen tauschen: f⁻¹(x) = 3 − √(5 − x) mit D_{f⁻¹} = (−∞; 5] und W_{f⁻¹} = (−∞; 3].\n(Probe: f(0) = −4; f⁻¹(−4) = 3 − √9 = 0 ✓!).',
        rubric: [
          { points: 3, text: 'f\'(x) = −2(x − 3) > 0 für x < 3 (streng monoton steigend) und W_f = (−∞; 5] korrekt' },
          { points: 4, text: 'MINUS-Wurzel wegen x ≤ 3 richtig gewählt: f⁻¹(x) = 3 − √(5 − x)' },
          { points: 3, text: 'Definitions- und Wertebereich korrekt getauscht: D_{f⁻¹} = (−∞; 5], W_{f⁻¹} = (−∞; 3]' }
        ]
      },
      {
        title: 'Änderungsraten-Transfer: Parallele Tangente zur Sekante',
        operator: 'Berechnen Sie',
        points: 8,
        data: 'Gegeben ist g(x) = 0,5x³ − 6x.',
        prompt: 'a) Berechnen Sie die mittlere Änderungsrate von g im Intervall [0; 4].\nb) Berechnen Sie die Stelle x₀ > 0, an der die momentane Änderungsrate exakt gleich der mittleren Änderungsrate aus a) ist.',
        solution:
          'a) g(0) = 0 | g(4) = 0,5·64 − 24 = 32 − 24 = 8.\nMittlere Änderungsrate = (8 − 0) / (4 − 0) = 2.\n\nb) g\'(x) = 1,5x² − 6.\nAnsatz g\'(x₀) = 2 ⇔ 1,5x₀² − 6 = 2 ⇔ 1,5x₀² = 8 ⇔ x₀² = 16/3.\nDa x₀ > 0: x₀ = √(16/3) = 4 / √3 ≈ 2,31.',
        rubric: [
          { points: 3, text: 'Mittlere Änderungsrate in [0; 4] korrekt berechnet: m_s = 2' },
          { points: 5, text: 'Ansatz g\'(x₀) = 2 korrekt gelöst → x₀ = 4/√3 ≈ 2,31 (negative Lösung ausgeschlossen)' }
        ]
      },
      {
        title: 'Anspruchsvolle Kettenregel-Ableitungen (OHNE Produktregel)',
        operator: 'Leiten Sie ab',
        points: 10,
        data: 'a) k₁(x) = 2·sin(3x − π/2) + (4 − 2x)³\nb) k₂(x) = √(x² + 9)  (auch k₂\'(4) berechnen!)\nc) k₃(x) = 3 / (1 − 2x)²',
        prompt: 'Bilden Sie für alle drei Funktionen sauber die 1. Ableitung mithilfe der Kettenregel und berechnen Sie bei b) den exakten Wert von k₂\'(4).',
        solution:
          'a) k₁\'(x) = 2·cos(3x − π/2)·3 + 3·(4 − 2x)²·(−2) = 6·cos(3x − π/2) − 6·(4 − 2x)².\n\nb) k₂(x) = (x² + 9)^(1/2) ⇒ k₂\'(x) = (1/2)·(x² + 9)^(−1/2) · 2x = x / √(x² + 9).\nSteigung bei x = 4: k₂\'(4) = 4 / √(16 + 9) = 4 / 5 = 0,8.\n\nc) k₃(x) = 3·(1 − 2x)⁻² ⇒ k₃\'(x) = 3·(−2)·(1 − 2x)⁻³ · (−2) = +12 / (1 − 2x)³.',
        rubric: [
          { points: 3, text: 'k₁\'(x) = 6·cos(3x − π/2) − 6·(4 − 2x)² (Minus durch innere Ableitung −2!) korrekt' },
          { points: 4, text: 'k₂\'(x) = x / √(x² + 9) und k₂\'(4) = 4/5 = 0,8 fehlerfrei' },
          { points: 3, text: 'k₃\'(x) = +12 / (1 − 2x)³ (doppeltes Minus = Plus & Exponent −3!) korrekt' }
        ]
      },
      {
        title: 'Das Tangentenproblem (Tangenten von einem äußeren Punkt Q)',
        operator: 'Bestimmen Sie',
        points: 12,
        data: 'Gegeben ist die Parabel p(x) = 0,5x² + 2 sowie der Punkt Q(2 | 2).',
        prompt: 'a) Zeigen Sie durch eine Punktprobe, dass Q NICHT auf dem Graphen von p liegt.\nb) Bestimmen Sie rechnerisch alle Tangenten an den Graphen von p, die durch Q(2 | 2) verlaufen (inkl. beider Berührpunkte B₁ und B₂!).',
        solution:
          'a) p(2) = 0,5·4 + 2 = 4 ≠ 2 ⇒ Q(2 | 2) liegt NICHT auf dem Graphen von p!\n\nb) Allgemeiner Berührpunkt B(u | 0,5u² + 2), Steigung p\'(u) = u.\nAllgemeine Tangentengleichung an der Stelle u:\nt_u(x) = u·(x − u) + (0,5u² + 2) = ux − 0,5u² + 2.\n\nÄußeren Punkt Q(2 | 2) für x und y einsetzen:\n2 = u·2 − 0,5u² + 2\n⇔ 0 = 2u − 0,5u² = u·(2 − 0,5u)\n⇒ u₁ = 0 und u₂ = 4!\n\n• Für u₁ = 0: B₁(0 | 2), m₁ = 0 ⇒ t₁(x) = 2 (waagerechte Tangente im Scheitel!).\n• Für u₂ = 4: B₂(4 | 10), m₂ = 4 ⇒ t₂(x) = 4x − 6.\n(Schnelle Probe mit Q(2|2): t₁(2) = 2 ✓; t₂(2) = 8 − 6 = 2 ✓!).',
        rubric: [
          { points: 2, text: 'Punktprobe p(2) = 4 ≠ 2 korrekt durchgeführt' },
          { points: 3, text: 'Allgemeine Tangente t_u(x) = u(x − u) + 0,5u² + 2 = ux − 0,5u² + 2 aufgestellt' },
          { points: 3, text: 'Q(2|2) eingesetzt und Gleichung 2u − 0,5u² = 0 korrekt gelöst: u₁ = 0 und u₂ = 4' },
          { points: 4, text: 'Beide Berührpunkte B₁(0|2), B₂(4|10) und beide Tangenten t₁(x) = 2, t₂(x) = 4x − 6 fehlerfrei bestimmt' }
        ]
      }
    ]
  }
];
