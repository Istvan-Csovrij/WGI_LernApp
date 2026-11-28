/* ==========================================================================
   Central Subject Registry (Modular & Extensible)
   Neues Fach hinzufügen = 1 Datei in /data/<fach>.js + 1 Eintrag hier.
   ========================================================================== */
window.WGIData = window.WGIData || {
  subjects: [],
  tasksBySubject: {},
  guidesBySubject: {}
};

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
    badge: 'eAN · J1',
    priority: false,
    subtitle: 'Analysis, Vektorgeometrie & Stochastik – Teil A & WTR',
    description: 'Schritt-für-Schritt-Rechenwege, Ableitungsregeln, Kurvendiskussion, Vektoren im Raum und sicheres Arbeiten mit Operatoren.'
  },
  {
    id: 'pvm',
    title: 'Privates Vermögensmanagement',
    shortTitle: 'PVM',
    icon: '💶',
    accent: '#34d399',
    badge: 'BPE 4 · Aktien (Neu!)',
    priority: false,
    subtitle: 'BPE 4 Geldanlage in Aktien – nach deinen echten Arbeitsblättern & Buchseiten geordnet',
    description: 'Komplett in richtiger Reihenfolge: Wesen & Arten der Aktie, Börse/XETRA/Segmente, Meistausführungsprinzip, Kurseinflussfaktoren, Orderzusätze, Fundamental- & Technische Analyse.'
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
