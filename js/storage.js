/* ==========================================================================
   WGIStorage - Persistence (localStorage), Customizable Multi-Block Weekly Plan,
   Smart Day Generator, Exam Countdown & Cross-Device Sync Link (Phone/iPad/PC)
   ========================================================================== */
(function () {
  const STORAGE_KEY = 'wgi_lern_coach_state_v1';

  const WEEKLY_PLANS = {
    kompakt: {
      label: '🌱 Kompakt (35–40 Min./Tag)',
      summary: 'Für lange Schultage mit Nachmittagsunterricht – kurz genug zum Durchhalten, intensiv genug für echten Fortschritt.',
      targetMinutes: 40,
      days: [
        {
          dayKey: 'mon',
          dayLabel: 'Montag',
          blocks: [
            { subjectId: 'wgi', minutes: 15, text: 'WGI C1 Kontext: 1 englische Fallstudie lesen, Signalwörter knacken & Kernaussage auf Englisch notieren' },
            { subjectId: 'mathe', minutes: 25, text: 'Mathe (eN): 2 Rechenaufgaben selbst durchrechnen + Lösungsschritt-Check' }
          ]
        },
        {
          dayKey: 'tue',
          dayLabel: 'Dienstag',
          blocks: [
            { subjectId: 'wgi', minutes: 15, text: 'WGI C1 Satz-Knacker: Schachtelsätze & Inversionen zerlegen + laut lesen' },
            { subjectId: 'wgi', minutes: 25, text: 'International Business: 1 C1-Aufgabe komplett auf Englisch beantworten & Checkliste prüfen' }
          ]
        },
        {
          dayKey: 'wed',
          dayLabel: 'Mittwoch',
          blocks: [
            { subjectId: 'wgi', minutes: 15, text: 'WGI C1 Operatoren & Satzbausteine (Analyze / Evaluate) aktiv anwenden' },
            { subjectId: 'pvm', minutes: 25, text: 'PVM oder IT / Biologie im Wechsel (offene Klausuraufgaben)' }
          ]
        },
        {
          dayKey: 'thu',
          dayLabel: 'Donnerstag',
          blocks: [
            { subjectId: 'wgi', minutes: 15, text: 'WGI C1 Textverständnis ohne deutsche Hilfe, danach erst abgleichen' },
            { subjectId: 'mathe', minutes: 25, text: 'Mathe (eN): Hilfsmittelfreier Teil A + 1 Anwendungsaufgabe' }
          ]
        },
        {
          dayKey: 'fri',
          dayLabel: 'Freitag',
          blocks: [
            { subjectId: 'wgi', minutes: 15, text: 'WGI C1 Klausur-Formulierungen sprechen & typische Fallen wiederholen' },
            { subjectId: 'wgi', minutes: 25, text: 'International Business: 1 Meister-Aufgabe (C1+) mit Selbstcheck' }
          ]
        },
        {
          dayKey: 'sat',
          dayLabel: 'Samstag',
          blocks: [
            { subjectId: 'wgi', minutes: 20, text: 'Schwächen-Radar: Alle Aufgaben mit „Unsicher“ oder „Nochmal“ gezielt lösen' },
            { subjectId: 'bio', minutes: 25, text: 'Biologie oder IT: Zusammenhänge & Abläufe frei erklären' }
          ]
        },
        {
          dayKey: 'sun',
          dayLabel: 'Sonntag (Wochen-Check)',
          blocks: [
            { subjectId: 'wgi', minutes: 15, text: 'Merkliste durchschauen & offene Fragen für den Unterricht notieren' },
            { subjectId: 'wgi', minutes: 15, text: 'Wochenvorschau & Klausur-Countdown aktualisieren – danach bewusste Pause!' }
          ]
        }
      ]
    },
    standard: {
      label: '🎯 Standard (50–60 Min./Tag · Empfohlen)',
      summary: 'Effektive J1-Lernroutine in 2 klaren Blöcken (5 Min. Pause dazwischen): erst C1 Englisch-Kontext, dann gezieltes Klausurtraining.',
      targetMinutes: 55,
      days: [
        {
          dayKey: 'mon',
          dayLabel: 'Montag',
          blocks: [
            { subjectId: 'wgi', minutes: 20, text: 'WGI C1 Kontext: 1 komplette englische Fallstudie analysieren + eigene Antwort auf Englisch ausformulieren' },
            { subjectId: 'mathe', minutes: 35, text: 'Mathe (eN): 2–3 offene Rechen- & Anwendungsaufgaben sauber durchrechnen + Fehleranalyse' }
          ]
        },
        {
          dayKey: 'tue',
          dayLabel: 'Dienstag',
          blocks: [
            { subjectId: 'wgi', minutes: 20, text: 'WGI C1 Sprach- & Satzlogik: Signalwörter, Inversionen & Autorenhaltung trainieren' },
            { subjectId: 'wgi', minutes: 35, text: 'International Business: 2 schwere C1-Fallstudien ohne deutsche Hilfe bearbeiten + Checkliste abhaken' }
          ]
        },
        {
          dayKey: 'wed',
          dayLabel: 'Mittwoch',
          blocks: [
            { subjectId: 'wgi', minutes: 20, text: 'WGI C1 Textverständnis: 1 anspruchsvolle Passage knacken & laut zusammenfassen' },
            { subjectId: 'pvm', minutes: 35, text: 'PVM (Aktien/Anleihen/ETFs) oder IT (SQL/OOP/Normalisierung) intensiv durcharbeiten' }
          ]
        },
        {
          dayKey: 'thu',
          dayLabel: 'Donnerstag',
          blocks: [
            { subjectId: 'wgi', minutes: 20, text: 'WGI C1 Operatoren-Training (Explain vs. Evaluate): 1 strukturierte Klausurantwort schreiben' },
            { subjectId: 'mathe', minutes: 35, text: 'Mathe (eN): Teil A ohne Hilfsmittel + 1 komplexe WTR-/Abituraufgabe' }
          ]
        },
        {
          dayKey: 'fri',
          dayLabel: 'Freitag',
          blocks: [
            { subjectId: 'wgi', minutes: 20, text: 'WGI C1 Wiederholung: Schwierigste Wendungen & Satzbausteine aktiv einsetzen' },
            { subjectId: 'bio', minutes: 35, text: 'Biologie (Genetik / Operon / Neuro) oder IT: Abläufe schriftlich und frei erklären' }
          ]
        },
        {
          dayKey: 'sat',
          dayLabel: 'Samstag (Vertiefung)',
          blocks: [
            { subjectId: 'wgi', minutes: 25, text: 'Schwächen-Radar: Alle Aufgaben auf „Unsicher“ / „Nochmal“ erneut lösen bis sie sitzen' },
            { subjectId: 'wgi', minutes: 35, text: 'WGI C1+ Meister-Fallstudie (Essay-Übung) + gründlicher Vergleich mit der Musterlösung' }
          ]
        },
        {
          dayKey: 'sun',
          dayLabel: 'Sonntag (Wochen-Review)',
          blocks: [
            { subjectId: 'wgi', minutes: 20, text: 'Merkliste & Fehler-Check aus der Woche durchgehen' },
            { subjectId: 'wgi', minutes: 15, text: 'Nächste Klausuren prüfen & Wochenplan anpassen – danach Erholung!' }
          ]
        }
      ]
    },
    intensiv: {
      label: '🔥 Klausur-Intensiv (75–90 Min./Tag)',
      summary: 'Für die letzten 10–14 Tage vor wichtigen J1-Klausuren: 2 konzentrierte 40-Minuten-Blöcke mit 10 Minuten Pause dazwischen.',
      targetMinutes: 80,
      days: [
        {
          dayKey: 'mon',
          dayLabel: 'Montag',
          blocks: [
            { subjectId: 'wgi', minutes: 30, text: 'WGI C1/C1+ Intensiv: 2 englische Fallstudien analysieren & komplett auf Englisch ausformulieren' },
            { subjectId: 'mathe', minutes: 50, text: 'Mathe (eN): Kompletter Übungsblock (Teil A + Teil B) mit strikter Rechenweg-Kontrolle' }
          ]
        },
        {
          dayKey: 'tue',
          dayLabel: 'Dienstag',
          blocks: [
            { subjectId: 'wgi', minutes: 30, text: 'WGI C1+ Reading & Stance: Schwierige Textpassagen ohne Hilfen entschlüsseln & prüfen' },
            { subjectId: 'wgi', minutes: 55, text: 'International Business: 1 komplette Essay-Evaluation (C1+) + Überarbeitung der eigenen Formulierungen' }
          ]
        },
        {
          dayKey: 'wed',
          dayLabel: 'Mittwoch',
          blocks: [
            { subjectId: 'wgi', minutes: 30, text: 'WGI C1 Klausursimulation: Text verstehen + strukturierte Antwort unter Zeitfokus' },
            { subjectId: 'pvm', minutes: 50, text: 'PVM + IT im Block: Kennzahlen rechnen, Normalisierung & SQL-Abfragen frei schreiben' }
          ]
        },
        {
          dayKey: 'thu',
          dayLabel: 'Donnerstag',
          blocks: [
            { subjectId: 'wgi', minutes: 30, text: 'WGI C1 Fehler-Analyse: Alle markierten Sätze & Klausurfallen aktiv neu lösen' },
            { subjectId: 'mathe', minutes: 55, text: 'Mathe (eN): Meister- & Abituraufgaben inkl. Sachzusammenhang & Begründungen' }
          ]
        },
        {
          dayKey: 'fri',
          dayLabel: 'Freitag',
          blocks: [
            { subjectId: 'wgi', minutes: 30, text: 'WGI C1/C1+ Transfer: Neue Perspektiven abwägen & Satzbausteine festigen' },
            { subjectId: 'bio', minutes: 50, text: 'Biologie: Komplexe Kausalketten (Genregulation, Synapsengifte, Stoffwechsel) komplett ausformulieren' }
          ]
        },
        {
          dayKey: 'sat',
          dayLabel: 'Samstag (Probe-Klausur)',
          blocks: [
            { subjectId: 'wgi', minutes: 35, text: 'Schwächen-Radar komplett abarbeiten (alles von 🔴/🟡 auf ✅ bringen)' },
            { subjectId: 'wgi', minutes: 55, text: 'Hauptfach der nächsten Klausur: mehrere Aufgaben am Stück ohne Lösungshilfe bearbeiten' }
          ]
        },
        {
          dayKey: 'sun',
          dayLabel: 'Sonntag (Konsolidierung)',
          blocks: [
            { subjectId: 'wgi', minutes: 25, text: 'Merkliste & zentrale Konzepte kurz rekapitulieren' },
            { subjectId: 'wgi', minutes: 20, text: 'Offene Fragen notieren – danach Kopf frei bekommen für die Woche!' }
          ]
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

  function getFutureDateStr(daysAhead) {
    const d = new Date();
    d.setDate(d.getDate() + daysAhead);
    return d.toISOString().slice(0, 10);
  }

  function createDefaultState() {
    return {
      updatedAt: 0,
      theme: 'dark',
      level: 'all',
      wgiHelpDe: false,
      planIntensity: 'standard',
      customDays: {}, // { [dayKey]: [{ subjectId, minutes, text }] }
      speechPresetIndex: 1,
      voiceEn: '',
      voiceDe: '',
      geminiApiKey: '',
      firebaseDbUrl: '',
      cloudProfileHash: '',
      customTasks: {}, // { [subjectId]: [ { id, isCustomTask: true, ... } ] }
      taskStatus: {},
      examResults: {}, // { [examId]: { bestPoints, maxPoints, bestNp, bestGrade, lastPoints, lastNp, attempts, updatedAt } }
      planDone: {},
      exams: [
        {
          id: 'exam-sample-1',
          subjectId: 'wgi',
          title: 'WGI Klausur (Bilingual / C1 Kontext)',
          date: getFutureDateStr(14)
        }
      ]
    };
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

  function save(opts) {
    const silentCloud = Boolean(opts && opts.silentCloud);
    if (!silentCloud) {
      state.updatedAt = Date.now();
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    if (!silentCloud && window.WGICloud && window.WGICloud.schedulePush) {
      window.WGICloud.schedulePush();
    }
  }

  function getState() {
    return state;
  }

  function update(partial, opts) {
    state = Object.assign({}, state, partial);
    save(opts);
    return state;
  }

  function applyCloudState(remote) {
    if (!remote || typeof remote !== 'object') return state;
    state = Object.assign({}, state, {
      updatedAt: remote.updatedAt || Date.now(),
      theme: remote.theme || state.theme,
      level: remote.level || state.level,
      wgiHelpDe: typeof remote.wgiHelpDe === 'boolean' ? remote.wgiHelpDe : state.wgiHelpDe,
      planIntensity: remote.planIntensity || state.planIntensity,
      customDays: remote.customDays && typeof remote.customDays === 'object' ? remote.customDays : {},
      planDone: remote.planDone && typeof remote.planDone === 'object' ? remote.planDone : {},
      exams: Array.isArray(remote.exams) ? remote.exams : state.exams,
      customTasks: remote.customTasks && typeof remote.customTasks === 'object' ? remote.customTasks : (state.customTasks || {}),
      taskStatus: remote.taskStatus && typeof remote.taskStatus === 'object' ? remote.taskStatus : {},
      examResults: remote.examResults && typeof remote.examResults === 'object' ? remote.examResults : (state.examResults || {})
    });
    save({ silentCloud: true });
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
    const customMap = state.customDays || {};
    const active = getPlanMeta();

    return active.days.map((day) => {
      const hasCustom = Array.isArray(customMap[day.dayKey]) && customMap[day.dayKey].length > 0;
      const blocks = (hasCustom ? customMap[day.dayKey] : day.blocks).map((b) => ({
        subjectId: b.subjectId || 'wgi',
        minutes: Math.max(5, Number(b.minutes) || 20),
        text: String(b.text || '').trim()
      }));
      const totalMinutes = blocks.reduce((acc, b) => acc + b.minutes, 0);
      return {
        dayKey: day.dayKey,
        dayLabel: day.dayLabel,
        blocks,
        totalMinutes,
        isCustom: hasCustom,
        mainSubject: (blocks[blocks.length - 1] || blocks[0] || { subjectId: 'wgi' }).subjectId,
        warmup: blocks[0] ? `${blocks[0].minutes} Min. ${blocks[0].text}` : '',
        done: Boolean(doneMap[day.dayKey])
      };
    });
  }

  function setDayBlocks(dayKey, blocks) {
    if (!state.customDays) state.customDays = {};
    const cleaned = (blocks || [])
      .map((b) => ({
        subjectId: b.subjectId || 'wgi',
        minutes: Math.max(5, Math.min(240, Number(b.minutes) || 20)),
        text: String(b.text || '').trim()
      }))
      .filter((b) => b.text.length > 0);
    if (cleaned.length === 0) {
      delete state.customDays[dayKey];
    } else {
      state.customDays[dayKey] = cleaned;
    }
    save();
  }

  function resetDayBlocks(dayKey) {
    if (state.customDays && state.customDays[dayKey]) {
      delete state.customDays[dayKey];
      save();
    }
  }

  // Built-in Smart Day Generator (tailors blocks to upcoming exams + weakness radar + chosen intensity)
  function generateSmartDayBlocks(dayKey, allTasks) {
    const meta = getPlanMeta();
    const target = meta.targetMinutes || 55;
    const wgiMin = target >= 75 ? 30 : target >= 50 ? 20 : 15;
    const mainMin = Math.max(20, target - wgiMin);

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const upcomingExams = getExams().filter((ex) => {
      const d = new Date(ex.date + 'T00:00:00');
      return d >= today;
    });
    const nextExam = upcomingExams[0];

    const weakTasks = (allTasks || []).filter((t) => {
      const e = getTaskEntry(t.id);
      return e.status === 'nochmal' || e.status === 'unsicher';
    });
    const unmasteredWgi = (allTasks || []).filter((t) => t.subjectId === 'wgi' && getTaskEntry(t.id).status !== 'verstanden');

    const blocks = [];

    // Block 1: Focused C1 WGI English context or weak WGI task
    const weakWgi = weakTasks.find((t) => t.subjectId === 'wgi') || unmasteredWgi[Math.floor(Math.random() * Math.max(1, unmasteredWgi.length))];
    if (weakWgi) {
      blocks.push({
        subjectId: 'wgi',
        minutes: wgiMin,
        text: `WGI C1 Fokus: „${weakWgi.title}“ komplett auf Englisch analysieren, eigene Antwort formulieren & mit Checkliste prüfen`
      });
    } else {
      blocks.push({
        subjectId: 'wgi',
        minutes: wgiMin,
        text: 'WGI C1 Kontext-Training: 1 schwere Fallstudie (Schwer/Meister) ohne deutsche Hilfe knacken & laut zusammenfassen'
      });
    }

    // Block 2: Upcoming exam priority OR weakest subject OR rotating focus
    if (nextExam) {
      const daysLeft = Math.round((new Date(nextExam.date + 'T00:00:00') - today) / 86400000);
      const examTasks = (allTasks || []).filter((t) => t.subjectId === nextExam.subjectId && getTaskEntry(t.id).status !== 'verstanden');
      const pickTask = examTasks[0];
      blocks.push({
        subjectId: nextExam.subjectId,
        minutes: mainMin,
        text: `Klausur-Fokus (${nextExam.title}, noch ${daysLeft} Tage): ${
          pickTask ? `„${pickTask.title}“ + ` : ''
        }2 offene Klausuraufgaben eigenständig lösen & typische Fallen abhaken`
      });
    } else if (weakTasks.length > 0) {
      const targetWeak = weakTasks.find((t) => t.subjectId !== 'wgi') || weakTasks[0];
      blocks.push({
        subjectId: targetWeak.subjectId,
        minutes: mainMin,
        text: `Schwächen-Radar (${targetWeak.subjectTitle}): „${targetWeak.title}“ erneut ohne Lösungshilfe durcharbeiten bis Status ✅`
      });
    } else {
      const defaultDay = meta.days.find((d) => d.dayKey === dayKey);
      const fallbackBlock = defaultDay && defaultDay.blocks[1] ? defaultDay.blocks[1] : { subjectId: 'mathe', minutes: mainMin, text: '2–3 offene Aufgaben im gewählten Schwerpunktfach sauber durcharbeiten' };
      blocks.push({
        subjectId: fallbackBlock.subjectId,
        minutes: mainMin,
        text: fallbackBlock.text
      });
    }

    return blocks;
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

  function getCustomTasks(subjectId) {
    const map = state.customTasks || {};
    return Array.isArray(map[subjectId]) ? map[subjectId].slice() : [];
  }

  function addCustomTasks(subjectId, newTasks) {
    if (!state.customTasks) state.customTasks = {};
    const existing = Array.isArray(state.customTasks[subjectId]) ? state.customTasks[subjectId] : [];
    const stamped = (newTasks || []).map((t, idx) => ({
      ...t,
      id: t.id || `custom-${subjectId}-${Date.now()}-${idx}`,
      type: 'open',
      isCustomTask: true,
      createdAt: Date.now()
    }));
    state.customTasks[subjectId] = [...stamped, ...existing];
    save();
    return stamped;
  }

  function deleteCustomTask(subjectId, taskId) {
    if (!state.customTasks || !Array.isArray(state.customTasks[subjectId])) return;
    state.customTasks[subjectId] = state.customTasks[subjectId].filter((t) => t.id !== taskId);
    save();
  }

  function getExamResult(examId) {
    const map = state.examResults || {};
    return map[examId] || null;
  }

  function saveExamResult(examId, { earnedPoints, maxPoints, np, grade, elapsedSeconds }) {
    if (!state.examResults) state.examResults = {};
    const prev = state.examResults[examId] || {};
    const prevBest = typeof prev.bestPoints === 'number' ? prev.bestPoints : -1;
    const isNewBest = earnedPoints >= prevBest;
    state.examResults[examId] = {
      bestPoints: isNewBest ? earnedPoints : prev.bestPoints,
      maxPoints,
      bestNp: isNewBest ? np : prev.bestNp,
      bestGrade: isNewBest ? grade : prev.bestGrade,
      lastPoints: earnedPoints,
      lastNp: np,
      lastGrade: grade,
      lastElapsedSeconds: elapsedSeconds || 0,
      attempts: (prev.attempts || 0) + 1,
      updatedAt: Date.now()
    };
    save();
    return state.examResults[examId];
  }

  function exportJson() {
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

  // Compact Base64 UTF-8 sync payload for sharing progress between Phone, iPad & PC via private link
  function encodeSyncPayload() {
    const payload = {
      t: state.theme,
      l: state.level,
      w: state.wgiHelpDe ? 1 : 0,
      p: state.planIntensity,
      cd: state.customDays || {},
      pd: state.planDone || {},
      ex: state.exams || [],
      ts: state.taskStatus || {}
    };
    const json = JSON.stringify(payload);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    bytes.forEach((b) => { bin += String.fromCharCode(b); });
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }

  function decodeAndApplySyncPayload(code) {
    const normalized = String(code || '').replace(/-/g, '+').replace(/_/g, '/');
    const pad = normalized.length % 4 ? '='.repeat(4 - (normalized.length % 4)) : '';
    const bin = atob(normalized + pad);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const parsed = JSON.parse(new TextDecoder().decode(bytes));
    if (!parsed || typeof parsed !== 'object') throw new Error('Ungültiger Sync-Code');
    state = Object.assign({}, state, {
      theme: parsed.t || state.theme,
      level: parsed.l || state.level,
      wgiHelpDe: Boolean(parsed.w),
      planIntensity: parsed.p || state.planIntensity,
      customDays: parsed.cd || {},
      planDone: parsed.pd || {},
      exams: Array.isArray(parsed.ex) ? parsed.ex : state.exams,
      taskStatus: parsed.ts || {}
    });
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
    applyCloudState,
    getTaskEntry,
    setTaskStatus,
    toggleBookmark,
    getPlanMeta,
    getWeeklyPlan,
    setDayBlocks,
    resetDayBlocks,
    generateSmartDayBlocks,
    togglePlanDay,
    addExam,
    removeExam,
    getExams,
    getCustomTasks,
    addCustomTasks,
    deleteCustomTask,
    getExamResult,
    saveExamResult,
    exportJson,
    importJson,
    encodeSyncPayload,
    decodeAndApplySyncPayload,
    resetAll
  };
})();
