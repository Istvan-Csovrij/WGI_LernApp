/* ==========================================================================
   WGIStorage - Persistence (localStorage), Weekly Study Plan & Exam Countdown
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'wgi_lern_coach_state_v1';

  const DEFAULT_WEEKLY_PLAN = [
    {
      dayKey: 'mon',
      dayLabel: 'Montag',
      warmup: '10 Min. WGI Englisch-Kontext: 1 Fallstudie hören & Signalwörter erkennen',
      mainSubject: 'mathe',
      mainTask: '15–20 Min. Mathe (eN): 2–3 Rechenaufgaben + Schritt-für-Schritt-Kontrolle'
    },
    {
      dayKey: 'tue',
      dayLabel: 'Dienstag',
      warmup: '10 Min. WGI Satz-Knacker: Lange englische Sätze in Ursache & Wirkung zerlegen',
      mainSubject: 'wgi',
      mainTask: '20 Min. Internationale Wirtschaft: 1 schwere Kontext-Fallstudie + eigene Kurzantwort'
    },
    {
      dayKey: 'wed',
      dayLabel: 'Mittwoch',
      warmup: '8 Min. WGI Signalwörter & Operatoren (Explain vs. Evaluate)',
      mainSubject: 'pvm',
      mainTask: '15 Min. PVM oder IT / Biologie im Wechsel (Verständnis-Checks)'
    },
    {
      dayKey: 'thu',
      dayLabel: 'Donnerstag',
      warmup: '10 Min. WGI Englisch-Kontext: Text lesen ohne Übersetzung, dann erst prüfen',
      mainSubject: 'mathe',
      mainTask: '20 Min. Mathe (eN): Hilfsmittelfreier Teil A + Anwendungsaufgabe'
    },
    {
      dayKey: 'fri',
      dayLabel: 'Freitag',
      warmup: '10 Min. WGI Klausur-Satzbausteine laut sprechen (Aussprache-Coach)',
      mainSubject: 'wgi',
      mainTask: '15–20 Min. Internationale Wirtschaft: Meister-Aufgabe oder Klausurfalle wiederholen'
    },
    {
      dayKey: 'sat',
      dayLabel: 'Samstag (optional)',
      warmup: '15 Min. Schwächen-Radar: Alle Aufgaben mit Status „Unsicher“ oder „Nochmal“',
      mainSubject: 'bio',
      mainTask: '15 Min. Biologie oder IT: Abläufe in eigenen Worten zusammenfassen'
    },
    {
      dayKey: 'sun',
      dayLabel: 'Sonntag (kurzer Check)',
      warmup: '10 Min. Merkliste durchschauen & nächste Woche planen',
      mainSubject: 'wgi',
      mainTask: 'Erholung – kein Marathon-Büffeln! Nur offene Fragen für die Schule notieren.'
    }
  ];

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

  function getWeeklyPlan() {
    const weekId = getWeekId();
    const doneMap = (state.planDone && state.planDone[weekId]) || {};
    return DEFAULT_WEEKLY_PLAN.map((day) => ({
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
