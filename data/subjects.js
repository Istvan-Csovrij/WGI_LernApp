/* ==========================================================================
   Central Subject Registry (Modular & Extensible)
   Neues Fach hinzufügen = 1 Datei in /data/<fach>.js + 1 Eintrag hier.
   ========================================================================== */
window.WGIData = window.WGIData || {
  subjects: [],
  tasksBySubject: {},
  guidesBySubject: {},
  chaptersBySubject: {},
  examsBySubject: {}
};
window.WGIData.chaptersBySubject = window.WGIData.chaptersBySubject || {};
window.WGIData.examsBySubject = window.WGIData.examsBySubject || {};

window.WGIData.subjects = [
  {
    id: 'wgi',
    title: 'Internationale Wirtschaft',
    titleEn: 'International Business & Economics (WGI)',
    shortTitle: 'WGI (English C1)',
    icon: '🌍',
    accent: '#38bdf8',
    badge: 'English C1 / C1+ · Toggle DE',
    priority: true,
    subtitle: 'J1 Profilfach · C1-Textverständnis, Kontext, Autorenhaltung & Klausur-Englisch',
    subtitleEn: 'Grade 12 (J1) · 100% English C1/C1+ Context, Complex Reading & Exam Reasoning',
    description: 'Läuft komplett auf Englisch (C1/C1+) – Fragen, Fallstudien & Lösungen. Bei Bedarf mit 1 Klick auf deutsche Hilfe umschaltbar.'
  },
  {
    id: 'mathe',
    title: 'Mathematik (erhöhtes Niveau)',
    shortTitle: 'Mathe eN',
    icon: '📐',
    accent: '#a78bfa',
    badge: '🎯 KA-Fokus · Kapitel 1',
    priority: false,
    subtitle: 'Kapitel 1 (aktuell): Monotonie, Umkehrfunktion, Änderungsraten, Ableitung & Tangente (ohne Produktregel/h-Methode)',
    description: '100 % passgenau für deine Mathe-eAN-Klassenarbeit (S. 102–103): 14 offene Aufgaben in richtiger Reihenfolge, Formel-Spickzettel & 5 komplette Probe-Klassenarbeiten.'
  },
  {
    id: 'pvm',
    title: 'Privates Vermögensmanagement',
    shortTitle: 'PVM',
    icon: '💶',
    accent: '#34d399',
    badge: 'Kapitel 1 abgeschlossen',
    priority: false,
    subtitle: 'Sauber nach Kapiteln & Zeiträumen getrennt – kein Vermischen alter und neuer Themen',
    description: 'Jedes Thema liegt in seiner eigenen Kapitel-Kachel (Kapitel 1: Geldanlage in Aktien, 25.11.–30.11.2026 abgeschlossen). Neue Themen erscheinen immer klar getrennt im nächsten Kapitel.'
  },
  {
    id: 'it',
    title: 'IT / Wirtschaftsinformatik',
    shortTitle: 'IT / WI',
    icon: '💻',
    accent: '#2dd4bf',
    badge: 'WG-Niveau J1',
    priority: false,
    subtitle: 'Objektorientierung (OOP), UML, ER-Modell & SQL',
    description: 'Klassen, Kapselung, Datenbank-Normalisierung (1.–3. NF) und sichere SQL-Abfragen mit praxisnahen Beispielen.'
  },
  {
    id: 'bio',
    title: 'Biologie',
    shortTitle: 'Biologie',
    icon: '🧬',
    accent: '#fb7185',
    badge: 'J1',
    priority: false,
    subtitle: 'Molekulargenetik, Gentechnik, Stoffwechsel & Neuro',
    description: 'Biologische Abläufe (Proteinbiosynthese, Operon, PCR, Zellatmung, Synapsen) im Zusammenhang verstehen statt nur auswendig lernen.'
  }
];
