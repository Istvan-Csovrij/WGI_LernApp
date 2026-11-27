/* ==========================================================================
   WGIStorage - Persistence (localStorage), Weekly Study Plan & Exam Countdown
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'wgi_lern_coach_state_v1';

  const WEEKLY_PLANS = {
    kompakt: {
      label: '🌱 Kompakt (35–40 Min./Tag)',
      summary: 'Für lange Schultage mit Nachmittagsunterricht – kurz genug zum Durchhalten, intensiv genug für echten Fortschritt.',
      days: [
        {
          dayKey: 'mon',
          dayLabel: 'Montag',
          warmup: '15 Min. WGI C1 Kontext: 1 englische Fallstudie lesen, Signalwörter knacken & Kernaussage auf Englisch notieren',
          mainSubject: 'mathe',
          mainTask: '20–25 Min. Mathe (eN): 2 Rechenaufgaben selbst durchrechnen + Lösungsschritt-Check'
        },
        {
          dayKey: 'tue',
          dayLabel: 'Dienstag',
          warmup: '15 Min. WGI C1 Satz-Knacker: Schachtelsätze & Inversionen zerlegen + laut lesen',
          mainSubject: 'wgi',
          mainTask: '25 Min. International Business: 1 C1-Aufgabe komplett auf Englisch beantworten & Checkliste prüfen'
        },
        {
          dayKey: 'wed',
          dayLabel: 'Mittwoch',
          warmup: '15 Min. WGI C1 Operatoren & Satzbausteine (Analyze / Evaluate) aktiv anwenden',
          mainSubject: 'pvm',
          mainTask: '20–25 Min. PVM oder IT / Biologie im Wechsel (offene Klausuraufgaben)'
        },
        {
          dayKey: 'thu',
          dayLabel: 'Donnerstag',
          warmup: '15 Min. WGI C1 Textverständnis ohne deutsche Hilfe, danach erst abgleichen',
          mainSubject: 'mathe',
          mainTask: '25 Min. Mathe (eN): Hilfsmittelfreier Teil A + 1 Anwendungsaufgabe'
        },
        {
          dayKey: 'fri',
          dayLabel: 'Freitag',
          warmup: '15 Min. WGI C1 Klausur-Formulierungen sprechen & typische Fallen wiederholen',
          mainSubject: 'wgi',
          mainTask: '25 Min. International Business: 1 Meister-Aufgabe (C1+) mit Selbstcheck'
        },
        {
          dayKey: 'sat',
          dayLabel: 'Samstag',
          warmup: '20 Min. Schwächen-Radar: Alle Aufgaben mit „Unsicher“ oder „Nochmal“ gezielt lösen',
          mainSubject: 'bio',
          mainTask: '25 Min. Biologie oder IT: Zusammenhänge & Abläufe frei erklären'
        },
        {
          dayKey: 'sun',
          dayLabel: 'Sonntag (kurzer Wochen-Check)',
          warmup: '15 Min. Merkliste durchschauen & offene Fragen für den Unterricht notieren',
          mainSubject: 'wgi',
          mainTask: '15 Min. Wochenvorschau & Klausur-Countdown aktualisieren – danach bewusste Pause!'
        }
      ]
    },
    standard: {
      label: '🎯 Standard (50–60 Min./Tag · Empfohlen)',
      summary: 'Effektive J1-Lernroutine in 2 klaren Blöcken (mit 5 Min. Pause dazwischen): erst C1 Englisch-Kontext, dann gezieltes Klausurtraining.',
      days: [
        {
          dayKey: 'mon',
          dayLabel: 'Montag',
          warmup: '20 Min. WGI C1 Kontext: 1 komplette englische Fallstudie analysieren + eigene Antwort auf Englisch ausformulieren',
          mainSubject: 'mathe',
          mainTask: '35–40 Min. Mathe (eN): 2–3 offene Rechen- & Anwendungsaufgaben sauber durchrechnen + Fehleranalyse'
        },
        {
          dayKey: 'tue',
          dayLabel: 'Dienstag',
          warmup: '20 Min. WGI C1 Sprach- & Satzlogik: Signalwörter, Inversionen & Autorenhaltung trainieren',
          mainSubject: 'wgi',
          mainTask: '35–40 Min. International Business: 2 schwere C1-Fallstudien ohne deutsche Hilfe bearbeiten + Checkliste abhaken'
        },
        {
          dayKey: 'wed',
          dayLabel: 'Mittwoch',
          warmup: '20 Min. WGI C1 Textverständnis: 1 anspruchsvolle Passage knacken & laut zusammenfassen (🎙️)',
          mainSubject: 'pvm',
          mainTask: '35 Min. PVM (Aktien/Anleihen/ETFs) oder IT (SQL/OOP/Normalisierung) intensiv durcharbeiten'
        },
        {
          dayKey: 'thu',
          dayLabel: 'Donnerstag',
          warmup: '20 Min. WGI C1 Operatoren-Training (Explain vs. Evaluate): 1 strukturierte Klausurantwort schreiben',
          mainSubject: 'mathe',
          mainTask: '35–40 Min. Mathe (eN): Teil A ohne Hilfsmittel + 1 komplexe WTR-/Abituraufgabe'
        },
        {
          dayKey: 'fri',
          dayLabel: 'Freitag',
          warmup: '20 Min. WGI C1 Wiederholung: Schwierigste Wendungen & Satzbausteine aktiv einsetzen',
          mainSubject: 'bio',
          mainTask: '35 Min. Biologie (Genetik / Operon / Neuro) oder IT: Abläufe schriftlich und frei erklären'
        },
        {
          dayKey: 'sat',
          dayLabel: 'Samstag (Vertiefung)',
          warmup: '25 Min. Schwächen-Radar: Alle Aufgaben auf „Unsicher“ / „Nochmal“ erneut lösen bis sie sitzen',
          mainSubject: 'wgi',
          mainTask: '35 Min. WGI C1+ Meister-Fallstudie (Essay-Übung) + gründlicher Vergleich mit der Musterlösung'
        },
        {
          dayKey: 'sun',
          dayLabel: 'Sonntag (Wochen-Review)',
          warmup: '20 Min. Merkliste & Fehler-Check aus der Woche durchgehen',
          mainSubject: 'wgi',
          mainTask: '15 Min. Nächste Klausuren prüfen & Wochenplan einstellen – danach Erholung!'
        }
      ]
    },
    intensiv: {
      label: '🔥 Klausur-Intensiv (75–90 Min./Tag)',
      summary: 'Für die letzten 10–14 Tage vor wichtigen J1-Klausuren: 2 konzentrierte 40-Minuten-Blöcke mit 10 Minuten Pause dazwischen.',
      days: [
        {
          dayKey: 'mon',
          dayLabel: 'Montag',
          warmup: '30 Min. WGI C1/C1+ Intensiv: 2 englische Fallstudien analysieren & komplett auf Englisch ausformulieren',
          mainSubject: 'mathe',
          mainTask: '45–55 Min. Mathe (eN): Kompletter Übungsblock (Teil A + Teil B) mit strikter Rechenweg-Kontrolle'
        },
        {
          dayKey: 'tue',
          dayLabel: 'Dienstag',
          warmup: '30 Min. WGI C1+ Reading & Stance: Schwierige Textpassagen ohne Hilfen entschlüsseln & prüfen',
          mainSubject: 'wgi',
          mainTask: '50–60 Min. International Business: 1 komplette Essay-Evaluation (C1+) + Überarbeitung der eigenen Formulierungen'
        },
        {
          dayKey: 'wed',
          dayLabel: 'Mittwoch',
          warmup: '30 Min. WGI C1 Klausursimulation: Text verstehen + strukturierte Antwort unter Zeitfokus',
          mainSubject: 'pvm',
          mainTask: '45–50 Min. PVM + IT im Block: Kennzahlen rechnen, Normalisierung & SQL-Abfragen frei schreiben'
        },
        {
          dayKey: 'thu',
          dayLabel: 'Donnerstag',
          warmup: '30 Min. WGI C1 Fehler-Analyse: Alle markierten Sätze & Klausurfallen aktiv neu lösen',
          mainSubject: 'mathe',
          mainTask: '50–60 Min. Mathe (eN): Meister- & Abituraufgaben inkl. Sachzusammenhang & Begründungen'
        },
        {
          dayKey: 'fri',
          dayLabel: 'Freitag',
          warmup: '30 Min. WGI C1/C1+ Transfer: Neue Perspektiven abwägen & Satzbausteine festigen',
          mainSubject: 'bio',
          mainTask: '45–50 Min. Biologie: Komplexe Kausalketten (Genregulation, Synapsengifte, Stoffwechsel) komplett ausformulieren'
        },
        {
          dayKey: 'sat',
          dayLabel: 'Samstag (Probe-Klausur)',
          warmup: '35 Min. Schwächen-Radar komplett abarbeiten (alles von 🔴/🟡 auf ✅ bringen)',
          mainSubject: 'wgi',
          mainTask: '50–60 Min. Hauptfach der nächsten Klausur: mehrere Aufgaben am Stück ohne Lösungshilfe bearbeiten'
        },
        {
          dayKey: 'sun',
          dayLabel: 'Sonntag (Konsolidierung)',
          warmup: '25 Min. Merkliste & zentrale Konzepte kurz rekapitulieren',
          mainSubject: 'wgi',
          mainTask: '20 Min. Offene Fragen notieren – danach Kopf frei bekommen für die Woche!'
        }
      ]
    }
  };

  function getWeekId() {
    const now = new Date();
    const firstDayOfYear = new Date(now.getFullYear(), 0, 1);
    const pastDays = Math.floor((now - firstDayOfYear) / 86400000);
    const weekNum = Math.ceil((pastDays + firstDayOfYear.getDay() + 1) / 7);
    return `${now.getFullYear()}-W${weekNum}`;
  }

  function createDefaultState() {
    return {
      theme: 'dark',
      level: 'all',
      wgiHelpDe: false, // Default: International Business runs 100% in English; toggleable to German help
      planIntensity: 'standard', // 'kompakt' (35-40m) | 'standard' (50-60m) | 'intensiv' (75-90m)
      speechPresetIndex: 1,
      voiceEn: '',
      voiceDe: '',
      geminiApiKey: '',
      taskStatus: {}, // { [taskId]: { status: 'verstanden'|'unsicher'|'nochmal'|null, bookmarked: boolean, updatedAt: number } }
      planDone: {},   // { [weekId]: { [dayKey]: boolean } }
      exams: [
        {
          id: 'exam-sample-1',
          subjectId: 'wgi',
          title: 'WGI Klausur (Bilingual / Kontext)',
          date: getFutureDateStr(14)
        }
      ]
    };
  }

  function getFutureDateStr(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().slice(0, 10);
  }

  let state = load();

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(createDefaultState(), parsed);
    } catch (e) {
      return createDefaultState();
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore quota errors
    }
  }

  function getState() {
    return state;
  }

  function update(partial) {
    state = Object.assign({}, state, partial);
    save();
    return state;
  }

  function getTaskEntry(taskId) {
    return state.taskStatus[taskId] || { status: null, bookmarked: false, updatedAt: 0 };
  }

  function setTaskStatus(taskId, status) {
    const prev = getTaskEntry(taskId);
    state.taskStatus[taskId] = {
      status,
      bookmarked: prev.bookmarked,
      updatedAt: Date.now()
    };
    save();
  }

  function toggleBookmark(taskId) {
    const prev = getTaskEntry(taskId);
    state.taskStatus[taskId] = {
      status: prev.status,
      bookmarked: !prev.bookmarked,
      updatedAt: Date.now()
    };
    save();
    return state.taskStatus[taskId].bookmarked;
  }

  function getPlanMeta() {
    const mode = state.planIntensity && WEEKLY_PLANS[state.planIntensity] ? state.planIntensity : 'standard';
    return { mode, ...WEEKLY_PLANS[mode] };
  }

  function getWeeklyPlan() {
    const weekId = getWeekId();
    const doneMap = (state.planDone && state.planDone[weekId]) || {};
    const active = getPlanMeta();
    return active.days.map((day) => ({
      ...day,
      done: Boolean(doneMap[day.dayKey])
    }));
  }

  function togglePlanDay(dayKey) {
    const weekId = getWeekId();
    if (!state.planDone) state.planDone = {};
    if (!state.planDone[weekId]) state.planDone[weekId] = {};
    state.planDone[weekId][dayKey] = !state.planDone[weekId][dayKey];
    save();
    return state.planDone[weekId][dayKey];
  }

  function addExam({ subjectId, title, date }) {
    const exam = {
      id: 'exam-' + Date.now(),
      subjectId,
      title: title.trim(),
      date
    };
    state.exams = [...(state.exams || []), exam].sort((a, b) => a.date.localeCompare(b.date));
    save();
    return exam;
  }

  function removeExam(examId) {
    state.exams = (state.exams || []).filter((e) => e.id !== examId);
    save();
  }

  function getExams() {
    return (state.exams || []).slice().sort((a, b) => a.date.localeCompare(b.date));
  }

  function exportJson() {
    // Exclude API key from exported backup for safety
    const copy = Object.assign({}, state, { geminiApiKey: '' });
    return JSON.stringify(copy, null, 2);
  }

  function importJson(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (!parsed || typeof parsed !== 'object') throw new Error('Ungültige Backup-Datei');
    const keepKey = state.geminiApiKey;
    state = Object.assign(createDefaultState(), parsed, { geminiApiKey: keepKey });
    save();
    return state;
  }

  function resetAll() {
    const keepKey = state.geminiApiKey;
    state = createDefaultState();
    state.geminiApiKey = keepKey;
    save();
  }

  window.WGIStorage = {
    getState,
    update,
    getTaskEntry,
    setTaskStatus,
    toggleBookmark,
    getPlanMeta,
    getWeeklyPlan,
    togglePlanDay,
    addExam,
    removeExam,
    getExams,
    exportJson,
    importJson,
    resetAll
  };
})();
