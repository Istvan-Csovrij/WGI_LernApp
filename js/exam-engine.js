/* ==========================================================================
   WGIExamEngine - Realistic Classroom Exam Simulation (5 Exams per Chapter)
   - 100% open-ended exam tasks with Verrechnungspunkte (VP)
   - Live countdown timer (pause/resume/hide), dictation support, zero hints during exam
   - Interactive VP rubric self-grading + automatic BW Oberstufen-Notenpunkte (0-15 NP)
   - Saves best & latest score via WGIStorage (auto-synced via Firebase)
   ========================================================================== */
(function () {
  const esc = (s) => window.WGIEngine.escapeHtml(s);

  let timerHandle = null;
  let activeSession = null;
  // activeSession = { examId, mode: 'writing'|'grading', remainingSec, elapsedSec, paused, hideTimer, answers: {}, checkedRubric: {}, manualPoints: {}, saved: false }

  function stopTimer() {
    if (timerHandle) {
      clearInterval(timerHandle);
      timerHandle = null;
    }
  }

  function resetSession() {
    stopTimer();
    activeSession = null;
  }

  function formatTime(totalSec) {
    const sec = Math.max(0, Math.floor(totalSec));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function calculateBwGrade(earned, max) {
    const pct = max > 0 ? Math.round((earned / max) * 1000) / 10 : 0;
    const scale = [
      { min: 95, np: 15, grade: '1+', label: 'sehr gut plus' },
      { min: 90, np: 14, grade: '1', label: 'sehr gut' },
      { min: 85, np: 13, grade: '1-', label: 'sehr gut minus' },
      { min: 80, np: 12, grade: '2+', label: 'gut plus' },
      { min: 75, np: 11, grade: '2', label: 'gut' },
      { min: 70, np: 10, grade: '2-', label: 'gut minus' },
      { min: 65, np: 9, grade: '3+', label: 'befriedigend plus' },
      { min: 60, np: 8, grade: '3', label: 'befriedigend' },
      { min: 55, np: 7, grade: '3-', label: 'befriedigend minus' },
      { min: 50, np: 6, grade: '4+', label: 'ausreichend plus' },
      { min: 45, np: 5, grade: '4', label: 'ausreichend' },
      { min: 40, np: 4, grade: '4-', label: 'schwach ausreichend' },
      { min: 33, np: 3, grade: '5+', label: 'mangelhaft plus' },
      { min: 27, np: 2, grade: '5', label: 'mangelhaft' },
      { min: 20, np: 1, grade: '5-', label: 'mangelhaft minus' },
      { min: 0, np: 0, grade: '6', label: 'ungenügend' }
    ];
    const hit = scale.find((row) => pct >= row.min) || scale[scale.length - 1];
    return { pct: Math.round(pct), np: hit.np, grade: hit.grade, label: hit.label };
  }

  function getExamTotalPoints(exam) {
    return (exam.tasks || []).reduce((sum, t) => sum + (Number(t.points) || 0), 0);
  }

  function pickText(enUI, enVal, deVal) {
    return enUI ? enVal || deVal || '' : deVal || enVal || '';
  }

  function computeTaskPoints(task, taskIdx) {
    if (!activeSession) return 0;
    const manual = activeSession.manualPoints[taskIdx];
    if (manual !== undefined && manual !== null && manual !== '') {
      const num = Number(manual);
      if (!Number.isNaN(num)) return Math.max(0, Math.min(task.points, num));
    }
    const rubric = task.rubric || [];
    let pts = 0;
    rubric.forEach((r, rIdx) => {
      if (activeSession.checkedRubric[`${taskIdx}:${rIdx}`]) {
        pts += Number(r.points) || 0;
      }
    });
    return Math.min(task.points, Math.round(pts * 2) / 2);
  }

  function computeTotalEarned(exam) {
    let total = 0;
    (exam.tasks || []).forEach((t, idx) => {
      total += computeTaskPoints(t, idx);
    });
    return Math.round(total * 2) / 2;
  }

  function renderExamHub(container, exams, opts) {
    const enUI = Boolean(opts && opts.enUI);
    const scopeLabel = (opts && opts.scopeLabel) || '';

    // If an active exam belongs to this exam list, render it directly!
    if (activeSession) {
      const runningExam = exams.find((e) => e.id === activeSession.examId);
      if (runningExam) {
        if (activeSession.mode === 'writing') {
          renderWritingMode(container, runningExam, exams, opts);
        } else {
          renderGradingMode(container, runningExam, exams, opts);
        }
        return;
      } else {
        resetSession();
      }
    }

    // Compute summary stats across the 5 exams
    let attemptedCount = 0;
    let npSum = 0;
    exams.forEach((ex) => {
      const res = window.WGIStorage && window.WGIStorage.getExamResult ? window.WGIStorage.getExamResult(ex.id) : null;
      if (res && typeof res.bestNp === 'number') {
        attemptedCount++;
        npSum += res.bestNp;
      }
    });
    const avgNp = attemptedCount > 0 ? (npSum / attemptedCount).toFixed(1) : null;

    container.innerHTML = `
      <div class="info-card exam-intro-card" style="margin-bottom:18px;">
        <div class="exam-intro-top">
          <div>
            <h3>🎓 ${
              enUI
                ? `Exam Simulation (${exams.length} Realistic Practice Exams)`
                : `Klassenarbeits-Simulation (${exams.length} realistische Probe-Klassenarbeiten)`
            }</h3>
            <p style="margin:0; color:var(--text-soft);">
              ${
                enUI
                  ? 'Train under real J1 exam conditions: countdown timer, 100% open tasks with points (VP), no solutions visible while writing, followed by rubric grading & automatic BW 0–15 NP score.'
                  : 'Trainiere unter echten J1-Klausurbedingungen: Countdown-Timer, 100 % offene Aufgaben mit Verrechnungspunkten (VP), keine Lösungen während der Bearbeitung – danach ehrliche Selbstkorrektur mit BW-Notenpunkten (0–15 NP).'
              }
            </p>
          </div>
          <div class="exam-summary-pill">
            <strong>${attemptedCount} / ${exams.length}</strong>
            <span>${avgNp !== null ? `Ø ${avgNp} NP` : enUI ? 'written' : 'geschrieben'}</span>
          </div>
        </div>
      </div>

      <div class="exam-cards-grid">
        ${exams
          .map((ex, idx) => {
            const maxPts = getExamTotalPoints(ex);
            const saved =
              window.WGIStorage && window.WGIStorage.getExamResult
                ? window.WGIStorage.getExamResult(ex.id)
                : null;
            const lvl = window.WGIEngine.LEVEL_META[ex.level] || window.WGIEngine.LEVEL_META.schwer;
            const title = pickText(enUI, ex.title, ex.titleDe || ex.title);
            const focus = pickText(enUI, ex.focus, ex.focusDe || ex.focus);
            return `
              <div class="exam-sim-card">
                <div class="exam-sim-card-top">
                  <span class="badge">📝 ${enUI ? `Exam ${idx + 1}` : `Klassenarbeit ${idx + 1}`}</span>
                  <span class="badge ${lvl.cls}">${enUI ? (ex.level === 'meister' ? '🔴 Master' : ex.level === 'schulniveau' ? '🟢 School' : '🟡 Exam') : lvl.label}</span>
                </div>
                <h3>${esc(title)}</h3>
                <p class="exam-sim-focus">${esc(focus)}</p>
                <div class="exam-sim-meta">
                  <span>⏱️ ${ex.durationMinutes || 45} Min.</span>
                  <span>🎯 ${maxPts} VP</span>
                  <span>📋 ${(ex.tasks || []).length} ${enUI ? 'Tasks' : 'Aufgaben'}</span>
                </div>
                ${
                  saved
                    ? `
                      <div class="exam-best-score">
                        🏆 ${enUI ? 'Best:' : 'Bestwert:'} <strong>${saved.bestPoints} / ${saved.maxPoints} VP</strong>
                        · <span class="exam-np-badge">${saved.bestNp} NP (${esc(saved.bestGrade)})</span>
                        · <span class="muted-text" style="font-size:0.78rem;">${saved.attempts}×</span>
                      </div>
                    `
                    : `<div class="exam-best-score muted-text">${enUI ? 'Not written yet' : 'Noch nicht geschrieben'}</div>`
                }
                <button class="btn btn-primary btn-sm" data-start-exam="${esc(ex.id)}">
                  ${saved ? (enUI ? '🔄 Write Exam Again' : '🔄 Klassenarbeit erneut schreiben') : (enUI ? '🚀 Start Exam Simulation' : '🚀 Klassenarbeit starten')}
                </button>
              </div>
            `;
          })
          .join('')}
      </div>
      ${
        scopeLabel
          ? `<p class="muted-text" style="margin-top:14px; font-size:0.82rem;">📌 ${esc(scopeLabel)}</p>`
          : ''
      }
    `;

    container.querySelectorAll('[data-start-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const examId = btn.getAttribute('data-start-exam');
        const exam = exams.find((e) => e.id === examId);
        if (!exam) return;
        startExam(container, exam, exams, opts);
      });
    });
  }

  function startExam(container, exam, exams, opts) {
    stopTimer();
    window.WGISpeech.stop();
    activeSession = {
      examId: exam.id,
      mode: 'writing',
      remainingSec: (exam.durationMinutes || 45) * 60,
      elapsedSec: 0,
      paused: false,
      hideTimer: false,
      answers: {},
      checkedRubric: {},
      manualPoints: {},
      saved: false
    };
    renderWritingMode(container, exam, exams, opts);
  }

  function renderWritingMode(container, exam, exams, opts) {
    const enUI = Boolean(opts && opts.enUI);
    const maxPts = getExamTotalPoints(exam);
    const title = pickText(enUI, exam.title, exam.titleDe || exam.title);
    const material = pickText(enUI, exam.material, exam.materialDe || exam.material);

    const countAnswered = () =>
      (exam.tasks || []).filter((_, idx) => (activeSession.answers[idx] || '').trim().length > 0).length;

    container.innerHTML = `
      <div class="exam-live-bar">
        <div class="exam-live-title">
          <strong>🎓 ${esc(title)}</strong>
          <span>${maxPts} VP · <span id="examAnsweredCount">${countAnswered()}</span> / ${exam.tasks.length} ${enUI ? 'answered' : 'beantwortet'}</span>
        </div>
        <div class="exam-timer-group">
          <div id="examTimerDisplay" class="exam-timer-pill ${activeSession.remainingSec <= 300 ? 'warn' : ''}">
            ⏱️ ${activeSession.hideTimer ? '--:--' : formatTime(activeSession.remainingSec)}
          </div>
          <button class="btn btn-secondary btn-sm" id="btnExamPause">
            ${activeSession.paused ? '▶️ Weiter' : '⏸️ Pause'}
          </button>
          <button class="btn btn-ghost btn-sm" id="btnExamToggleTimer" title="Timer ein-/ausblenden">
            ${activeSession.hideTimer ? '👁️ Zeigen' : '🙈 Ausblenden'}
          </button>
          <button class="btn btn-ghost btn-sm" id="btnExamCancel">✕ ${enUI ? 'Exit' : 'Abbrechen'}</button>
        </div>
      </div>

      <div class="info-card" style="margin-bottom:16px; border-left:4px solid var(--primary);">
        <p style="margin:0; font-size:0.88rem; color:var(--text-soft);">
          ${
            enUI
              ? '<strong>Exam Mode active:</strong> Solutions & rubrics are locked until you submit. Write your answers directly in the boxes below (or solve on paper and enter your key results).'
              : '<strong>Klausurmodus aktiv:</strong> Musterlösungen & Punkte-Checklisten sind bis zur Abgabe gesperrt. Schreibe deine Antworten direkt in die Felder (oder rechne auf Papier und notiere deine Ergebnisse/Zwischenschritte).'
          }
        </p>
      </div>

      ${
        material
          ? `
            <div class="info-card exam-material-box" style="margin-bottom:18px;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-bottom:8px;">
                <strong>📄 ${enUI ? 'Exam Material / Case Study' : 'Klausur-Material / Ausgangssituation'}</strong>
                <button class="btn btn-ghost btn-sm" id="btnSpeakExamMaterial">🔊 ${enUI ? 'Listen' : 'Vorlesen'}</button>
              </div>
              <div class="exam-material-text">${esc(material)}</div>
            </div>
          `
          : ''
      }

      <div class="exam-tasks-stack">
        ${(exam.tasks || [])
          .map((t, idx) => {
            const tTitle = pickText(enUI, t.title, t.titleDe || t.title);
            const tPrompt = pickText(enUI, t.prompt, t.promptDe || t.prompt);
            const tData = pickText(enUI, t.data, t.dataDe || t.data);
            return `
              <section class="exam-task-sheet">
                <div class="exam-task-header">
                  <div>
                    <span class="badge">Aufgabe ${idx + 1}</span>
                    ${t.operator ? `<span class="badge">${esc(t.operator)}</span>` : ''}
                  </div>
                  <span class="exam-vp-pill">${t.points} VP</span>
                </div>
                <h3>${esc(tTitle)}</h3>
                ${tData ? `<pre class="exam-data-block">${esc(tData)}</pre>` : ''}
                <p class="exam-task-prompt">${esc(tPrompt)}</p>
                <div class="exam-answer-tools">
                  <label for="examAns_${idx}">${enUI ? 'Your answer:' : 'Deine Antwort / Rechnung:'}</label>
                  <button type="button" class="btn btn-ghost btn-sm" data-exam-dictate="${idx}">🎙️ ${enUI ? 'Dictate' : 'Diktieren'}</button>
                </div>
                <textarea
                  id="examAns_${idx}"
                  class="exam-answer-textarea"
                  rows="5"
                  data-exam-ans="${idx}"
                  placeholder="${
                    enUI
                      ? 'Write your structured answer here (or note key steps & results if solving on paper)...'
                      : 'Schreibe deine strukturierte Antwort hier hinein (oder notiere Rechenweg & Endergebnis, falls du auf Papier rechnest)…'
                  }"
                >${esc(activeSession.answers[idx] || '')}</textarea>
              </section>
            `;
          })
          .join('')}
      </div>

      <div class="exam-submit-bar">
        <button class="btn btn-primary" id="btnSubmitExam">
          ✅ ${enUI ? 'Submit Exam & Start Correction →' : 'Klassenarbeit abgeben & jetzt auswerten →'}
        </button>
      </div>
    `;

    // Bind live countdown interval
    stopTimer();
    timerHandle = setInterval(() => {
      if (!activeSession || activeSession.mode !== 'writing') {
        stopTimer();
        return;
      }
      if (!activeSession.paused) {
        activeSession.elapsedSec++;
        if (activeSession.remainingSec > 0) {
          activeSession.remainingSec--;
        }
        const disp = document.getElementById('examTimerDisplay');
        if (disp) {
          disp.textContent = `⏱️ ${activeSession.hideTimer ? '--:--' : formatTime(activeSession.remainingSec)}`;
          disp.classList.toggle('warn', activeSession.remainingSec <= 300);
          if (activeSession.remainingSec === 0) {
            disp.textContent = '⏰ 00:00 (Zeit abgelaufen)';
          }
        }
      }
    }, 1000);

    const speakMatBtn = document.getElementById('btnSpeakExamMaterial');
    if (speakMatBtn && material) {
      speakMatBtn.addEventListener('click', () => {
        window.WGISpeech.speak(material, enUI || exam.bilingual ? 'en-GB' : 'de-DE');
      });
    }

    container.querySelectorAll('[data-exam-ans]').forEach((ta) => {
      ta.addEventListener('input', () => {
        const idx = Number(ta.getAttribute('data-exam-ans'));
        activeSession.answers[idx] = ta.value;
        const cnt = document.getElementById('examAnsweredCount');
        if (cnt) cnt.textContent = String(countAnswered());
      });
    });

    container.querySelectorAll('[data-exam-dictate]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-exam-dictate'));
        const ta = document.getElementById(`examAns_${idx}`);
        if (!ta) return;
        window.WGISpeech.startDictation(
          enUI || exam.bilingual ? 'en-GB' : 'de-DE',
          (transcript) => {
            ta.value = (ta.value ? ta.value + ' ' : '') + transcript;
            activeSession.answers[idx] = ta.value;
            const cnt = document.getElementById('examAnsweredCount');
            if (cnt) cnt.textContent = String(countAnswered());
          },
          (errMsg) => {
            if (window.WGIApp && window.WGIApp.showToast) window.WGIApp.showToast(errMsg);
          }
        );
      });
    });

    document.getElementById('btnExamPause').addEventListener('click', () => {
      activeSession.paused = !activeSession.paused;
      const btn = document.getElementById('btnExamPause');
      if (btn) btn.textContent = activeSession.paused ? '▶️ Weiter' : '⏸️ Pause';
    });

    document.getElementById('btnExamToggleTimer').addEventListener('click', () => {
      activeSession.hideTimer = !activeSession.hideTimer;
      const btn = document.getElementById('btnExamToggleTimer');
      if (btn) btn.textContent = activeSession.hideTimer ? '👁️ Zeigen' : '🙈 Ausblenden';
      const disp = document.getElementById('examTimerDisplay');
      if (disp) disp.textContent = `⏱️ ${activeSession.hideTimer ? '--:--' : formatTime(activeSession.remainingSec)}`;
    });

    document.getElementById('btnExamCancel').addEventListener('click', () => {
      if (confirm(enUI ? 'Cancel current exam simulation?' : 'Laufende Klassenarbeits-Simulation wirklich abbrechen?')) {
        resetSession();
        renderExamHub(container, exams, opts);
      }
    });

    document.getElementById('btnSubmitExam').addEventListener('click', () => {
      stopTimer();
      window.WGISpeech.stop();
      activeSession.mode = 'grading';
      renderGradingMode(container, exam, exams, opts);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function renderGradingMode(container, exam, exams, opts) {
    const enUI = Boolean(opts && opts.enUI);
    const maxPts = getExamTotalPoints(exam);
    const title = pickText(enUI, exam.title, exam.titleDe || exam.title);

    const updateLiveScoreBanner = () => {
      const earned = computeTotalEarned(exam);
      const res = calculateBwGrade(earned, maxPts);
      const ptsEl = document.getElementById('gradeEarnedPts');
      const pctEl = document.getElementById('gradePct');
      const npEl = document.getElementById('gradeNpBadge');
      if (ptsEl) ptsEl.textContent = `${earned} / ${maxPts} VP`;
      if (pctEl) pctEl.textContent = `${res.pct} %`;
      if (npEl) npEl.textContent = `${res.np} NP (Note ${res.grade})`;
      (exam.tasks || []).forEach((t, idx) => {
        const subEl = document.getElementById(`taskEarned_${idx}`);
        if (subEl) subEl.textContent = `${computeTaskPoints(t, idx)} / ${t.points} VP`;
      });
    };

    const initialEarned = computeTotalEarned(exam);
    const initialGrade = calculateBwGrade(initialEarned, maxPts);

    container.innerHTML = `
      <div class="exam-grade-banner">
        <div>
          <div class="muted-text" style="font-size:0.82rem; font-weight:700; text-transform:uppercase;">
            📊 ${enUI ? 'Self-Correction & BW Grade Scale (0–15 NP)' : 'Selbstkorrektur & BW-Oberstufen-Notenpunkte (0–15 NP)'}
          </div>
          <h2 style="margin:4px 0 4px;">${esc(title)}</h2>
          <div class="muted-text" style="font-size:0.85rem;">
            ⏱️ ${enUI ? 'Time used:' : 'Benötigte Zeit:'} <strong>${formatTime(activeSession.elapsedSec)}</strong>
            · ${enUI ? 'Check every criterion you got right below!' : 'Hake unten ehrlich alle Kriterien ab, die du richtig getroffen hast!'}
          </div>
        </div>
        <div class="exam-grade-scorebox">
          <div id="gradeEarnedPts" class="exam-score-big">${initialEarned} / ${maxPts} VP</div>
          <div class="exam-score-sub">
            <span id="gradePct">${initialGrade.pct} %</span>
            · <strong id="gradeNpBadge" class="exam-np-badge">${initialGrade.np} NP (Note ${initialGrade.grade})</strong>
          </div>
        </div>
      </div>

      <div class="exam-tasks-stack">
        ${(exam.tasks || [])
          .map((t, idx) => {
            const tTitle = pickText(enUI, t.title, t.titleDe || t.title);
            const tSolution = pickText(enUI, t.solution, t.solutionDe || t.solution);
            const userAns = (activeSession.answers[idx] || '').trim();
            const earnedTask = computeTaskPoints(t, idx);
            return `
              <section class="exam-task-sheet exam-grading-sheet">
                <div class="exam-task-header">
                  <div>
                    <span class="badge">Aufgabe ${idx + 1}</span>
                    <strong style="margin-left:6px;">${esc(tTitle)}</strong>
                  </div>
                  <span id="taskEarned_${idx}" class="exam-vp-pill">${earnedTask} / ${t.points} VP</span>
                </div>

                <div class="exam-compare-grid">
                  <div class="exam-compare-box">
                    <div class="exam-box-label">✍️ ${enUI ? 'Your Answer' : 'Deine Antwort'}</div>
                    <div class="exam-user-answer">${userAns ? esc(userAns) : `<em>${enUI ? '(Solved on paper / left blank)' : '(Auf Papier gelöst / leer gelassen)'}</em>`}</div>
                  </div>
                  <div class="exam-compare-box exam-model-box">
                    <div class="exam-box-label">✅ ${enUI ? 'Model Solution (Erwartungshorizont)' : 'Musterlösung (Erwartungshorizont)'}</div>
                    <div class="exam-model-answer">${esc(tSolution)}</div>
                  </div>
                </div>

                <div class="exam-rubric-box">
                  <div class="exam-rubric-header">
                    <strong>☑️ ${enUI ? 'Points Checklist (click what you got right):' : 'Punkte-Checkliste (abhaken, was du richtig hast):'}</strong>
                    <label class="exam-manual-pts">
                      ${enUI ? 'Or set VP:' : 'Oder VP manuell:'}
                      <input
                        type="number"
                        step="0.5"
                        min="0"
                        max="${t.points}"
                        value="${activeSession.manualPoints[idx] !== undefined ? activeSession.manualPoints[idx] : ''}"
                        placeholder="${earnedTask}"
                        data-manual-vp="${idx}"
                      />
                      <span>/ ${t.points}</span>
                    </label>
                  </div>
                  <div class="exam-rubric-list">
                    ${(t.rubric || [])
                      .map((r, rIdx) => {
                        const key = `${idx}:${rIdx}`;
                        const checked = Boolean(activeSession.checkedRubric[key]);
                        const text = pickText(enUI, r.text, r.textDe || r.text);
                        return `
                          <label class="exam-rubric-item ${checked ? 'checked' : ''}">
                            <input type="checkbox" data-rubric-key="${key}" data-rubric-task="${idx}" ${checked ? 'checked' : ''} />
                            <span class="exam-rubric-vp">+${r.points} VP</span>
                            <span>${esc(text)}</span>
                          </label>
                        `;
                      })
                      .join('')}
                  </div>
                </div>
              </section>
            `;
          })
          .join('')}
      </div>

      <div class="exam-submit-bar">
        <button class="btn btn-primary" id="btnSaveExamScore">
          💾 ${enUI ? 'Save Exam Result (Syncs to Cloud)' : 'Ergebnis speichern & synchronisieren'}
        </button>
        <button class="btn btn-secondary" id="btnRetryExam">
          🔄 ${enUI ? 'Write Again' : 'Neu schreiben'}
        </button>
        <button class="btn btn-ghost" id="btnBackExamList">
          ← ${enUI ? 'Back to All 5 Exams' : 'Alle 5 Klassenarbeiten'}
        </button>
      </div>
    `;

    container.querySelectorAll('[data-rubric-key]').forEach((cb) => {
      cb.addEventListener('change', () => {
        const key = cb.getAttribute('data-rubric-key');
        const tIdx = Number(cb.getAttribute('data-rubric-task'));
        activeSession.checkedRubric[key] = cb.checked;
        delete activeSession.manualPoints[tIdx];
        const manualInp = container.querySelector(`[data-manual-vp="${tIdx}"]`);
        if (manualInp) manualInp.value = '';
        cb.closest('.exam-rubric-item').classList.toggle('checked', cb.checked);
        updateLiveScoreBanner();
      });
    });

    container.querySelectorAll('[data-manual-vp]').forEach((inp) => {
      inp.addEventListener('input', () => {
        const tIdx = Number(inp.getAttribute('data-manual-vp'));
        activeSession.manualPoints[tIdx] = inp.value;
        updateLiveScoreBanner();
      });
    });

    document.getElementById('btnSaveExamScore').addEventListener('click', () => {
      const earned = computeTotalEarned(exam);
      const res = calculateBwGrade(earned, maxPts);
      if (window.WGIStorage && window.WGIStorage.saveExamResult) {
        window.WGIStorage.saveExamResult(exam.id, {
          earnedPoints: earned,
          maxPoints: maxPts,
          np: res.np,
          grade: res.grade,
          elapsedSeconds: activeSession.elapsedSec
        });
      }
      activeSession.saved = true;
      if (window.WGIApp && window.WGIApp.showToast) {
        window.WGIApp.showToast(`🏆 Gespeichert: ${earned}/${maxPts} VP → ${res.np} NP (Note ${res.grade})!`);
      }
      resetSession();
      renderExamHub(container, exams, opts);
    });

    document.getElementById('btnRetryExam').addEventListener('click', () => {
      startExam(container, exam, exams, opts);
    });

    document.getElementById('btnBackExamList').addEventListener('click', () => {
      resetSession();
      renderExamHub(container, exams, opts);
    });
  }

  window.WGIExamEngine = {
    renderExamHub,
    resetSession,
    stopTimer,
    calculateBwGrade
  };
})();
