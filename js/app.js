/* ==========================================================================
   WGIApp - Main Controller: 6-Tile Home Dashboard, Subject Views,
   WGI English Context Strategy Guide, Weekly Study Plan & Settings Modal
   ========================================================================== */
(function () {
  const esc = (s) => window.WGIEngine.escapeHtml(s);

  let currentView = { type: 'home' }; // 'home' | 'subject' | 'plan' | 'review'
  let activeSubjectTab = 'tasks'; // 'tasks' | 'guide'
  let activeTopicFilter = 'all';
  let activeTaskIndex = 0;

  const mainEl = document.getElementById('appMain');
  const footerStatsEl = document.getElementById('footerStats');
  const toastEl = document.getElementById('toast');
  const popoverEl = document.getElementById('glossaryPopover');
  let toastTimer = null;

  function getTasksForSubject(subjectId) {
    const custom = window.WGIStorage && window.WGIStorage.getCustomTasks ? window.WGIStorage.getCustomTasks(subjectId) : [];
    const builtIn = (window.WGIData.tasksBySubject && window.WGIData.tasksBySubject[subjectId]) || [];
    return [...custom, ...builtIn];
  }

  function getChaptersForSubject(subjectId) {
    return (window.WGIData.chaptersBySubject && window.WGIData.chaptersBySubject[subjectId]) || [];
  }

  function getExamsForScope(subjectId, chapterId = null) {
    const all = (window.WGIData.examsBySubject && window.WGIData.examsBySubject[subjectId]) || [];
    if (chapterId === '__custom__') return [];
    if (chapterId) return all.filter((e) => e.chapterId === chapterId);
    return all;
  }

  function getChapter(subjectId, chapterId) {
    return getChaptersForSubject(subjectId).find((c) => c.id === chapterId) || null;
  }

  function isTaskInArchivedChapter(subjectId, task) {
    const chapters = getChaptersForSubject(subjectId);
    if (!chapters.length || !task || !task.chapterId) return false;
    const ch = chapters.find((c) => c.id === task.chapterId);
    return Boolean(ch && ch.status === 'completed');
  }

  function getTasksForChapter(subjectId, chapterId) {
    const all = getTasksForSubject(subjectId);
    const chapters = getChaptersForSubject(subjectId);
    if (!chapterId) return all;
    if (chapterId === '__custom__') {
      const validIds = new Set(chapters.map((c) => c.id));
      return all.filter((t) => !t.chapterId || !validIds.has(t.chapterId));
    }
    return all.filter((t) => t.chapterId === chapterId);
  }

  function getChapterStats(subjectId, chapterId) {
    const tasks = getTasksForChapter(subjectId, chapterId);
    let verstanden = 0;
    let review = 0;
    tasks.forEach((t) => {
      const st = window.WGIStorage.getTaskEntry(t.id).status;
      if (st === 'verstanden') verstanden++;
      if (st === 'unsicher' || st === 'nochmal') review++;
    });
    const pct = tasks.length ? Math.round((verstanden / tasks.length) * 100) : 0;
    return { total: tasks.length, verstanden, review, pct };
  }

  function getAllTasks() {
    const out = [];
    window.WGIData.subjects.forEach((sub) => {
      getTasksForSubject(sub.id).forEach((t) => {
        out.push({ ...t, subjectId: sub.id, subjectTitle: sub.shortTitle, subjectIcon: sub.icon });
      });
    });
    return out;
  }

  function getSubject(subjectId) {
    return window.WGIData.subjects.find((s) => s.id === subjectId);
  }

  function getSubjectStats(subjectId) {
    const chapters = getChaptersForSubject(subjectId);
    const activeChapters = chapters.filter((c) => c.status !== 'completed');
    const completedChapters = chapters.filter((c) => c.status === 'completed');

    let tasks = getTasksForSubject(subjectId);
    if (chapters.length > 0 && activeChapters.length > 0) {
      const activeIds = new Set(activeChapters.map((c) => c.id));
      tasks = tasks.filter((t) => activeIds.has(t.chapterId));
    }

    let verstanden = 0;
    let review = 0;
    tasks.forEach((t) => {
      const st = window.WGIStorage.getTaskEntry(t.id).status;
      if (st === 'verstanden') verstanden++;
      if (st === 'unsicher' || st === 'nochmal') review++;
    });
    const pct = tasks.length ? Math.round((verstanden / tasks.length) * 100) : 0;
    return {
      total: tasks.length,
      verstanden,
      review,
      pct,
      hasChapters: chapters.length > 0,
      activeChaptersCount: activeChapters.length,
      completedChaptersCount: completedChapters.length
    };
  }

  function updateFooterStats() {
    const all = getAllTasks();
    let verstanden = 0;
    let review = 0;
    let bookmarked = 0;
    all.forEach((t) => {
      const e = window.WGIStorage.getTaskEntry(t.id);
      if (e.status === 'verstanden') verstanden++;
      if (e.status === 'unsicher' || e.status === 'nochmal') review++;
      if (e.bookmarked) bookmarked++;
    });
    footerStatsEl.textContent = `${verstanden} / ${all.length} verstanden · ${review} im Schwächen-Radar · ${bookmarked} gemerkt`;
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.add('hidden'), 2800);
  }

  function hideGlossaryPopover() {
    popoverEl.classList.add('hidden');
  }

  function showGlossaryPopover(phrase, anchorEl, lang = 'en-GB') {
    document.getElementById('popTerm').textContent = phrase.term;
    document.getElementById('popRole').textContent = phrase.role || 'Kontext-Ausdruck';
    document.getElementById('popMeaning').textContent = phrase.meaning || '';
    document.getElementById('popContext').textContent = phrase.context || '';

    const speakBtn = document.getElementById('popSpeakBtn');
    speakBtn.onclick = () => window.WGISpeech.speak(phrase.term, lang);

    popoverEl.classList.remove('hidden');

    const rect = anchorEl.getBoundingClientRect();
    const popRect = popoverEl.getBoundingClientRect();
    let top = rect.bottom + 8;
    let left = rect.left;
    if (top + popRect.height > window.innerHeight - 12) {
      top = Math.max(12, rect.top - popRect.height - 8);
    }
    if (left + popRect.width > window.innerWidth - 12) {
      left = Math.max(12, window.innerWidth - popRect.width - 12);
    }
    popoverEl.style.top = `${top}px`;
    popoverEl.style.left = `${left}px`;
  }

  function getDaysUntil(dateStr) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(dateStr + 'T00:00:00');
    return Math.round((target - today) / 86400000);
  }

  function getTodayDayKey() {
    const map = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];
    return map[new Date().getDay()];
  }

  /* ========================================================================
     1. HOME VIEW (6 clean main tiles + Focus Banner)
     ======================================================================== */
  function renderHome() {
    hideGlossaryPopover();
    window.WGISpeech.stop();
    if (window.WGIExamEngine) window.WGIExamEngine.stopTimer();

    const allTasks = getAllTasks();
    const reviewTasks = allTasks.filter((t) => {
      if (isTaskInArchivedChapter(t.subjectId, t)) return false;
      const e = window.WGIStorage.getTaskEntry(t.id);
      return e.status === 'unsicher' || e.status === 'nochmal' || e.bookmarked;
    });

    const exams = window.WGIStorage.getExams().filter((ex) => getDaysUntil(ex.date) >= 0);
    const nextExam = exams[0];
    const todayKey = getTodayDayKey();
    const todayPlan = window.WGIStorage.getWeeklyPlan().find((d) => d.dayKey === todayKey);

    const subjectTilesHtml = window.WGIData.subjects
      .map((sub) => {
        const st = getSubjectStats(sub.id);
        let metaLeft = `${st.verstanden} / ${st.total} verstanden`;
        let metaRight = st.review > 0 ? `🟡 ${st.review} wiederholen` : `${st.pct} %`;
        if (st.hasChapters) {
          if (st.activeChaptersCount > 0) {
            metaLeft = `🎯 ${st.activeChaptersCount} aktives Kapitel · ${st.verstanden}/${st.total}`;
          } else {
            metaLeft = `✅ ${st.completedChaptersCount} Kapitel abgeschlossen`;
            metaRight = `${st.verstanden} / ${st.total} verstanden`;
          }
        }
        return `
          <button class="subject-tile" style="--tile-accent: ${sub.accent}" data-open-subject="${sub.id}">
            <div class="tile-top">
              <span class="tile-icon">${sub.icon}</span>
              <span class="tile-badge ${sub.priority ? 'priority' : ''}">${esc(sub.badge)}</span>
            </div>
            <h3>${esc(sub.title)}</h3>
            <p class="tile-desc">${esc(sub.description)}</p>
            <div class="tile-meta">
              <span>${metaLeft}</span>
              <span>${metaRight}</span>
            </div>
            <div class="progress-track">
              <div class="progress-fill" style="width: ${st.pct}%"></div>
            </div>
          </button>
        `;
      })
      .join('');

    const planDoneCount = window.WGIStorage.getWeeklyPlan().filter((d) => d.done).length;
    const planPct = Math.round((planDoneCount / 7) * 100);

    mainEl.innerHTML = `
      <section class="hero-banner">
        <div>
          <h1>Strukturiert lernen – sicher verstehen.</h1>
          <p>
            Kurz, klar und ohne Stress: Erst den <strong>englischen Zusammenhang</strong> knacken, dann Schritt für Schritt mit ausführlicher Lösung verstehen. Wähle oben jederzeit zwischen <strong>Schulniveau</strong>, <strong>Schwer</strong> und <strong>Meister</strong>.
          </p>
          <div class="hero-quick-actions">
            <button class="btn btn-primary" id="btnStartWgiFocus">🌍 Englisch-Kontext starten (WGI)</button>
            <button class="btn btn-secondary" id="btnOpenPhotoGenHome">📸 Foto / Arbeitsblatt → Aufgaben</button>
            <button class="btn btn-secondary" id="btnOpenReview">
              🎯 Schwächen & Merkliste (${reviewTasks.length})
            </button>
          </div>
        </div>
        <div class="hero-focus-box">
          <div class="hero-focus-label">📌 Dein Fokus heute (${todayPlan ? esc(todayPlan.dayLabel) : 'Heute'})</div>
          <h3>${nextExam ? `${esc(nextExam.title)} in ${getDaysUntil(nextExam.date)} Tagen` : 'Ruhiger 25-Minuten-Block'}</h3>
          <p>${todayPlan ? esc(todayPlan.warmup) : '10 Min. WGI-Kontext + 15 Min. Hauptfach'}</p>
        </div>
      </section>

      <div class="section-heading">
        <h2>Deine Hauptkacheln (Klasse 12 · J1)</h2>
        <span>Übersichtlich gestartet – jederzeit um neue Fächer & Klausuren erweiterbar</span>
      </div>

      <section class="tile-grid">
        ${subjectTilesHtml}

        <!-- 6th Main Tile: Structured Study Plan & Progress -->
        <button class="subject-tile" style="--tile-accent: #fbbf24" id="tileOpenPlan">
          <div class="tile-top">
            <span class="tile-icon">📅</span>
            <span class="tile-badge">Wochenplan & Klausuren</span>
          </div>
          <h3>Lernplan & Fortschritt</h3>
          <p class="tile-desc">
            Strukturierte J1-Lernblöcke (35–90 Min. wählbar: Kompakt, Standard, Klausur-Intensiv), Klausur-Countdown & Schwächen-Radar.
          </p>
          <div class="tile-meta">
            <span>Woche: ${planDoneCount} / 7 abgehakt</span>
            <span>${exams.length} Klausur(en)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${planPct}%"></div>
          </div>
        </button>
      </section>

      <div class="extensible-note">
        <span>➕ <strong>Modular aufgebaut:</strong> Weitere Fächer (z. B. Englisch, Deutsch, GGK/Geschichte, Spanisch) und deine aktuellen Klassenarbeiten lassen sich direkt im Ordner <code>/data</code> ergänzen.</span>
        <button class="btn btn-ghost btn-sm" id="btnOpenWgiGuideDirect">🧭 WGI Textknacker-Strategie</button>
      </div>
    `;

    mainEl.querySelectorAll('[data-open-subject]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openSubject(btn.getAttribute('data-open-subject'), 'tasks');
      });
    });

    document.getElementById('tileOpenPlan').addEventListener('click', () => openPlanView());
    document.getElementById('btnStartWgiFocus').addEventListener('click', () => openSubject('wgi', 'tasks'));
    document.getElementById('btnOpenPhotoGenHome').addEventListener('click', () => {
      if (window.WGIApp.openGeneratorModal) window.WGIApp.openGeneratorModal('wgi');
    });
    document.getElementById('btnOpenReview').addEventListener('click', () => openReviewView());
    document.getElementById('btnOpenWgiGuideDirect').addEventListener('click', () => openSubject('wgi', 'guide'));
  }

  /* ========================================================================
     2. SUBJECT VIEW (Chapter Tiles Overview + Chapter/Subject Workspace)
     ======================================================================== */
  function openSubject(subjectId, tab = 'tasks', taskIdToSelect = null, chapterId = null) {
    const chapters = getChaptersForSubject(subjectId);
    let resolvedChapterId = chapters.length > 0 ? chapterId : null;

    if (chapters.length > 0 && taskIdToSelect && !resolvedChapterId) {
      const foundTask = getTasksForSubject(subjectId).find((t) => t.id === taskIdToSelect);
      if (foundTask) {
        const validIds = new Set(chapters.map((c) => c.id));
        resolvedChapterId = foundTask.chapterId && validIds.has(foundTask.chapterId) ? foundTask.chapterId : '__custom__';
      }
    }

    currentView = { type: 'subject', subjectId, chapterId: resolvedChapterId };
    activeSubjectTab = tab;
    activeTopicFilter = 'all';
    activeTaskIndex = 0;

    if (taskIdToSelect) {
      const filtered = getFilteredTasksForSubject(subjectId, resolvedChapterId);
      const foundIdx = filtered.findIndex((t) => t.id === taskIdToSelect);
      if (foundIdx >= 0) activeTaskIndex = foundIdx;
    }
    render();
  }

  function getFilteredTasksForSubject(subjectId, chapterId = null) {
    const level = window.WGIStorage.getState().level || 'all';
    const tasks = chapterId ? getTasksForChapter(subjectId, chapterId) : getTasksForSubject(subjectId);
    return tasks.filter((t) => {
      const matchLevel = level === 'all' || t.level === level;
      const matchTopic = activeTopicFilter === 'all' || t.topic === activeTopicFilter;
      return matchLevel && matchTopic;
    });
  }

  function renderChapterOverview(subjectId, chapters) {
    if (window.WGIExamEngine) window.WGIExamEngine.stopTimer();
    const subject = getSubject(subjectId);
    if (!subject) return renderHome();

    const activeChapters = chapters.filter((c) => c.status !== 'completed');
    const completedChapters = chapters.filter((c) => c.status === 'completed');
    const validIds = new Set(chapters.map((c) => c.id));
    const unassignedCustom = getTasksForSubject(subjectId).filter((t) => !t.chapterId || !validIds.has(t.chapterId));

    const renderChapterCard = (ch) => {
      const st = getChapterStats(subjectId, ch.id);
      const chExams = getExamsForScope(subjectId, ch.id);
      const isCompleted = ch.status === 'completed';
      const statusText = ch.statusLabel || (isCompleted ? '✅ Abgeschlossen' : '🎯 Aktuelles Thema');
      return `
        <button
          class="chapter-tile ${isCompleted ? 'chapter-completed' : 'chapter-active'}"
          style="--tile-accent: ${ch.accent || subject.accent}"
          data-open-chapter="${esc(ch.id)}"
        >
          <div class="chapter-tile-badges">
            <span class="chapter-status-pill ${isCompleted ? 'completed' : 'active'}">${esc(statusText)}</span>
            ${ch.period ? `<span class="chapter-period-pill">📅 ${esc(ch.period)}</span>` : ''}
          </div>
          <h3>${ch.icon ? `${ch.icon} ` : ''}${esc(ch.title)}</h3>
          <p class="tile-desc">${esc(ch.summary || '')}</p>
          <div class="tile-meta">
            <span>${st.total} Aufgaben${chExams.length ? ` · 🎓 ${chExams.length} Klausuren` : ''}${ch.guide ? ' · 🗺️ Spickzettel' : ''}</span>
            <span>${st.verstanden} / ${st.total} verstanden (${st.pct} %)</span>
          </div>
          <div class="progress-track">
            <div class="progress-fill" style="width: ${st.pct}%"></div>
          </div>
          <div class="chapter-cta">
            ${isCompleted ? 'Öffnen & wie gewohnt üben / Klausuren schreiben →' : 'Jetzt gezielt für dieses Kapitel lernen →'}
          </div>
        </button>
      `;
    };

    const customTileHtml =
      unassignedCustom.length > 0
        ? (() => {
            const st = getChapterStats(subjectId, '__custom__');
            return `
              <button class="chapter-tile chapter-active" style="--tile-accent: var(--purple)" data-open-chapter="__custom__">
                <div class="chapter-tile-badges">
                  <span class="chapter-status-pill active">✨ Eigene Aufgaben</span>
                </div>
                <h3>Selbst erstellte Aufgaben (${esc(subject.shortTitle)})</h3>
                <p class="tile-desc">Über den Foto- oder Text-Generator erstellte Aufgaben ohne Kapitel-Zuordnung.</p>
                <div class="tile-meta">
                  <span>${st.total} Aufgaben</span>
                  <span>${st.verstanden} / ${st.total} verstanden</span>
                </div>
                <div class="progress-track">
                  <div class="progress-fill" style="width: ${st.pct}%"></div>
                </div>
                <div class="chapter-cta">Öffnen →</div>
              </button>
            `;
          })()
        : '';

    mainEl.innerHTML = `
      <div class="view-header">
        <div class="view-title-group">
          <span style="font-size:2rem;">${subject.icon}</span>
          <div>
            <h1>${esc(subject.title)}</h1>
            <p>${esc(subject.subtitle)}</p>
          </div>
        </div>
        <div class="form-row-inline">
          <button class="btn btn-primary btn-sm" id="btnOpenGenInSubject">📸 + Aus Foto / Text</button>
          <button class="btn btn-secondary btn-sm" id="btnBackHome">← Alle Hauptkacheln</button>
        </div>
      </div>

      ${
        activeChapters.length > 0
          ? `
            <div class="chapter-section-title">
              <h2>🎯 Aktuelles Kapitel – Fokus zum Lernen</h2>
              <span>Immer nur das aktuelle Thema – alte Kapitel werden nicht hineingemischt</span>
            </div>
            <section class="chapter-grid">
              ${activeChapters.map(renderChapterCard).join('')}
              ${customTileHtml}
            </section>
          `
          : `
            <div class="info-card" style="margin-bottom:18px; border-left:4px solid var(--green);">
              <h3>✅ Bisheriges Thema abgeschlossen – bereit für das nächste Kapitel!</h3>
              <p style="margin:0; color:var(--text-soft);">
                Du konzentrierst dich immer nur auf das <strong>aktuelle Thema</strong>, statt alte und neue Fragen durcheinander zu mischen.
                Sobald die neuen Themen starten, legen wir hier <strong>Kapitel ${chapters.length + 1}</strong> als neue Fokus-Kachel an – deine abgeschlossenen Kapitel bleiben unten sauber archiviert, falls du sie später noch einmal brauchst.
              </p>
            </div>
            ${customTileHtml ? `<section class="chapter-grid" style="margin-bottom:18px;">${customTileHtml}</section>` : ''}
          `
      }

      ${
        completedChapters.length > 0
          ? `
            <div class="chapter-section-title">
              <h2>📦 Abgeschlossene Kapitel (Archiv)</h2>
              <span>Bereits bearbeitet / geschrieben – erst wieder öffnen, wenn es nötig ist</span>
            </div>
            <section class="chapter-grid">
              ${completedChapters.map(renderChapterCard).join('')}
            </section>
          `
          : ''
      }
    `;

    document.getElementById('btnOpenGenInSubject').addEventListener('click', () => {
      if (window.WGIApp.openGeneratorModal) window.WGIApp.openGeneratorModal(subjectId);
    });

    document.getElementById('btnBackHome').addEventListener('click', () => {
      currentView = { type: 'home' };
      render();
    });

    mainEl.querySelectorAll('[data-open-chapter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const chId = btn.getAttribute('data-open-chapter');
        openSubject(subjectId, 'tasks', null, chId);
      });
    });
  }

  function renderSubjectView(subjectId, chapterId = null) {
    hideGlossaryPopover();
    window.WGISpeech.stop();

    const subject = getSubject(subjectId);
    if (!subject) return renderHome();

    const chapters = getChaptersForSubject(subjectId);
    if (chapters.length > 0 && !chapterId) {
      renderChapterOverview(subjectId, chapters);
      return;
    }

    const activeChapter = chapterId && chapterId !== '__custom__' ? getChapter(subjectId, chapterId) : null;

    const st = window.WGIStorage.getState();
    const isWgi = subjectId === 'wgi';
    const wgiHelpDe = Boolean(st.wgiHelpDe);
    const enUI = isWgi && !wgiHelpDe;
    const currentLevel = st.level || 'all';

    const allSubTasks = chapterId ? getTasksForChapter(subjectId, chapterId) : getTasksForSubject(subjectId);
    const guide = activeChapter ? activeChapter.guide || null : chapterId === '__custom__' ? null : window.WGIData.guidesBySubject[subjectId];
    const scopeExams = getExamsForScope(subjectId, chapterId);
    const topics = ['all', ...Array.from(new Set(allSubTasks.map((t) => t.topic)))];
    const filteredTasks = getFilteredTasksForSubject(subjectId, chapterId);

    if (activeSubjectTab === 'exams' && scopeExams.length === 0) activeSubjectTab = 'tasks';
    if (activeSubjectTab === 'guide' && !guide) activeSubjectTab = 'tasks';
    if (activeSubjectTab !== 'exams' && window.WGIExamEngine) window.WGIExamEngine.stopTimer();

    if (activeTaskIndex >= filteredTasks.length) activeTaskIndex = 0;

    const toggleWgiLanguage = () => {
      const next = !window.WGIStorage.getState().wgiHelpDe;
      window.WGIStorage.update({ wgiHelpDe: next });
      showToast(next ? '🇩🇪 Deutsche Hilfe eingeblendet' : '🇬🇧 English-Only Mode active (C1)');
      renderSubjectView(subjectId, chapterId);
    };

    const headerTitle = activeChapter
      ? activeChapter.title
      : chapterId === '__custom__'
      ? `✨ Eigene Aufgaben (${subject.shortTitle})`
      : enUI && subject.titleEn
      ? subject.titleEn
      : subject.title;
    const headerSubtitle = activeChapter
      ? `${subject.title} · Nur Aufgaben aus diesem Kapitel`
      : enUI && subject.subtitleEn
      ? subject.subtitleEn
      : subject.subtitle;
    const headerIcon = activeChapter && activeChapter.icon ? activeChapter.icon : subject.icon;

    const chapterMetaHtml = activeChapter
      ? `
        <div class="chapter-context-bar">
          <span class="chapter-status-pill ${activeChapter.status === 'completed' ? 'completed' : 'active'}">
            ${esc(activeChapter.statusLabel || (activeChapter.status === 'completed' ? '✅ Abgeschlossen' : '🎯 Aktuelles Thema'))}
          </span>
          ${activeChapter.period ? `<span class="chapter-period-pill">📅 ${esc(activeChapter.period)}</span>` : ''}
        </div>
      `
      : '';

    const tabsHtml =
      guide || scopeExams.length > 0
        ? `
        <div class="subnav-tabs">
          <button class="tab-btn ${activeSubjectTab === 'tasks' ? 'active' : ''}" data-subtab="tasks">
            📝 ${enUI ? `Case Studies & Exercises (${filteredTasks.length})` : `Übungen & Fallstudien (${filteredTasks.length})`}
          </button>
          ${
            scopeExams.length > 0
              ? `
                <button class="tab-btn ${activeSubjectTab === 'exams' ? 'active' : ''}" data-subtab="exams">
                  🎓 ${enUI ? `Exam Simulation (${scopeExams.length})` : `Klassenarbeits-Simulation (${scopeExams.length})`}
                </button>
              `
              : ''
          }
          ${
            guide
              ? `
                <button class="tab-btn ${activeSubjectTab === 'guide' ? 'active' : ''}" data-subtab="guide">
                  ${
                    guide.tabLabel || guide.tabLabelEn
                      ? esc(enUI && guide.tabLabelEn ? guide.tabLabelEn : guide.tabLabel || guide.tabLabelEn)
                      : `🧭 ${enUI ? 'C1 Reading Strategy & Signal Words' : 'C1 Textknacker-Strategie & Signalwörter'}`
                  }
                </button>
              `
              : ''
          }
        </div>
      `
        : '';

    const levelButtons = [
      { id: 'all', label: enUI ? 'All' : 'Alle' },
      { id: 'schulniveau', label: enUI ? '🟢 School Level' : '🟢 Schulniveau' },
      { id: 'schwer', label: enUI ? '🟡 Hard (Exam)' : '🟡 Schwer' },
      { id: 'meister', label: enUI ? '🔴 Master (C1+)' : '🔴 Meister' }
    ];

    const showDifficultyChips = activeSubjectTab !== 'exams';
    const controlBarHtml =
      showDifficultyChips || isWgi
        ? `
      <div class="subject-control-bar">
        ${
          showDifficultyChips
            ? `
              <div class="subject-control-group">
                <span class="control-label">${enUI ? 'Difficulty:' : 'Schwierigkeit:'}</span>
                ${levelButtons
                  .map(
                    (lb) => `
                    <button class="chip ${currentLevel === lb.id ? 'active' : ''}" data-sub-level="${lb.id}">
                      ${lb.label}
                    </button>
                  `
                  )
                  .join('')}
              </div>
            `
            : ''
        }
        ${
          isWgi
            ? `
              <div class="subject-control-group">
                <button class="lang-toggle-btn ${wgiHelpDe ? 'de-active' : ''}" id="btnWgiLangToggle">
                  ${
                    wgiHelpDe
                      ? '🇩🇪 German Help: ON · Switch to English Only 🇬🇧'
                      : '🇬🇧 English Only (C1) · Need German Help? 🇩🇪'
                  }
                </button>
              </div>
            `
            : ''
        }
      </div>
    `
        : '';

    mainEl.innerHTML = `
      <div class="view-header">
        <div class="view-title-group">
          <span style="font-size:2rem;">${headerIcon}</span>
          <div>
            <h1>${esc(headerTitle)}</h1>
            <p>${esc(headerSubtitle)}</p>
            ${chapterMetaHtml}
          </div>
        </div>
        <div class="form-row-inline">
          <button class="btn btn-primary btn-sm" id="btnOpenGenInSubject">
            📸 ${enUI ? '+ From Photo / Text' : '+ Aus Foto / Text'}
          </button>
          ${
            chapterId
              ? `<button class="btn btn-secondary btn-sm" id="btnBackChapters">← Alle Kapitel (${esc(subject.shortTitle)})</button>`
              : ''
          }
          <button class="btn ${chapterId ? 'btn-ghost' : 'btn-secondary'} btn-sm" id="btnBackHome">
            ${chapterId ? '🏠 Startseite' : `← ${enUI ? 'All Subjects' : 'Alle Hauptkacheln'}`}
          </button>
        </div>
      </div>
      ${controlBarHtml}
      ${tabsHtml}
      <div id="subjectContentArea"></div>
    `;

    document.getElementById('btnOpenGenInSubject').addEventListener('click', () => {
      if (window.WGIApp.openGeneratorModal) window.WGIApp.openGeneratorModal(subjectId, chapterId);
    });

    const backChaptersBtn = document.getElementById('btnBackChapters');
    if (backChaptersBtn) {
      backChaptersBtn.addEventListener('click', () => {
        openSubject(subjectId, 'tasks', null, null);
      });
    }

    document.getElementById('btnBackHome').addEventListener('click', () => {
      currentView = { type: 'home' };
      render();
    });

    mainEl.querySelectorAll('[data-sub-level]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = btn.getAttribute('data-sub-level');
        window.WGIStorage.update({ level: lvl });
        activeTaskIndex = 0;
        syncGlobalControls();
        renderSubjectView(subjectId, chapterId);
      });
    });

    const wgiLangBtn = document.getElementById('btnWgiLangToggle');
    if (wgiLangBtn) {
      wgiLangBtn.addEventListener('click', toggleWgiLanguage);
    }

    mainEl.querySelectorAll('[data-subtab]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSubjectTab = btn.getAttribute('data-subtab');
        renderSubjectView(subjectId, chapterId);
      });
    });

    const contentArea = document.getElementById('subjectContentArea');

    if (activeSubjectTab === 'exams' && scopeExams.length > 0 && window.WGIExamEngine) {
      window.WGIExamEngine.renderExamHub(contentArea, scopeExams, {
        enUI,
        scopeLabel: activeChapter
          ? `${subject.title} · ${activeChapter.title}`
          : `${subject.title}`
      });
      return;
    }

    if (activeSubjectTab === 'guide' && guide) {
      renderContextGuide(contentArea, guide, subjectId, enUI, chapterId);
      return;
    }

    // Topic Filter Chips + Workspace
    contentArea.innerHTML = `
      <div class="filter-bar">
        ${topics
          .map(
            (tp) => `
            <button class="chip ${activeTopicFilter === tp ? 'active' : ''}" data-topic="${esc(tp)}">
              ${tp === 'all' ? (enUI ? 'All Topics' : 'Alle Themen') : esc(tp)}
            </button>
          `
          )
          .join('')}
      </div>
      ${
        filteredTasks.length === 0
          ? `
            <div class="info-card">
              <h3>${enUI ? 'No tasks match this filter' : 'Keine Aufgaben für diese Filter-Kombination'}</h3>
              <p class="muted-text">${
                enUI
                  ? 'Switch Difficulty to All or choose another topic.'
                  : 'Schalte die Schwierigkeit auf Alle oder wähle ein anderes Thema.'
              }</p>
              <button class="btn btn-primary btn-sm" id="btnResetFilters">${enUI ? 'Reset Filters' : 'Filter zurücksetzen'}</button>
            </div>
          `
          : `
            <div class="workspace-layout">
              <aside class="task-list-panel">
                <h3><span>${enUI ? 'Tasks' : 'Aufgaben'}</span><span>${filteredTasks.length}</span></h3>
                <div id="taskListItems">
                  ${filteredTasks
                    .map((t, idx) => {
                      const entry = window.WGIStorage.getTaskEntry(t.id);
                      const statusIcon =
                        entry.status === 'verstanden'
                          ? '✅'
                          : entry.status === 'unsicher'
                          ? '🟡'
                          : entry.status === 'nochmal'
                          ? '🔴'
                          : '○';
                      const lvlDot = t.level === 'meister' ? '🔴' : t.level === 'schwer' ? '🟡' : '🟢';
                      const lvlName = enUI
                        ? t.level === 'meister'
                          ? 'Master'
                          : t.level === 'schwer'
                          ? 'Hard'
                          : 'School'
                        : t.level;
                      const displayTitle = enUI ? (t.title || t.titleDe) : (t.titleDe || t.title);
                      return `
                        <button class="task-list-item ${idx === activeTaskIndex ? 'active' : ''}" data-task-idx="${idx}">
                          <div class="task-list-item-top">
                            <span>${lvlDot} ${esc(lvlName)}${t.cefr ? ` · ${esc(t.cefr)}` : ''}</span>
                            <span>${entry.bookmarked ? '⭐ ' : ''}${statusIcon}</span>
                          </div>
                          <strong>${esc(displayTitle)}</strong>
                        </button>
                      `;
                    })
                    .join('')}
                </div>
              </aside>
              <div id="activeTaskSlot"></div>
            </div>
          `
      }
    `;

    contentArea.querySelectorAll('[data-topic]').forEach((chip) => {
      chip.addEventListener('click', () => {
        activeTopicFilter = chip.getAttribute('data-topic');
        activeTaskIndex = 0;
        renderSubjectView(subjectId, chapterId);
      });
    });

    const resetBtn = contentArea.querySelector('#btnResetFilters');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeTopicFilter = 'all';
        window.WGIStorage.update({ level: 'all' });
        syncGlobalControls();
        renderSubjectView(subjectId, chapterId);
      });
    }

    if (filteredTasks.length > 0) {
      contentArea.querySelectorAll('[data-task-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeTaskIndex = Number(btn.getAttribute('data-task-idx'));
          renderSubjectView(subjectId, chapterId);
        });
      });

      const currentTask = filteredTasks[activeTaskIndex];
      window.WGIEngine.renderTask(document.getElementById('activeTaskSlot'), currentTask, {
        indexLabel: enUI
          ? `Task ${activeTaskIndex + 1} of ${filteredTasks.length}`
          : `Aufgabe ${activeTaskIndex + 1} von ${filteredTasks.length}`,
        englishOnlyMode: enUI,
        onToggleWgiLang: isWgi ? toggleWgiLanguage : null,
        onDeleteCustomTask: (taskId) => {
          window.WGIStorage.deleteCustomTask(subjectId, taskId);
          activeTaskIndex = 0;
          updateFooterStats();
          renderSubjectView(subjectId, chapterId);
          showToast(enUI ? 'Custom task deleted.' : 'Eigene Aufgabe gelöscht.');
        },
        hasPrev: activeTaskIndex > 0,
        hasNext: activeTaskIndex < filteredTasks.length - 1,
        onPrev: () => {
          if (activeTaskIndex > 0) {
            activeTaskIndex--;
            renderSubjectView(subjectId, chapterId);
          }
        },
        onNext: () => {
          if (activeTaskIndex < filteredTasks.length - 1) {
            activeTaskIndex++;
            renderSubjectView(subjectId, chapterId);
          }
        },
        onStatusChange: () => {
          updateFooterStats();
          const items = contentArea.querySelectorAll('[data-task-idx]');
          items.forEach((el) => {
            const i = Number(el.getAttribute('data-task-idx'));
            const t = filteredTasks[i];
            const entry = window.WGIStorage.getTaskEntry(t.id);
            const statusIcon =
              entry.status === 'verstanden'
                ? '✅'
                : entry.status === 'unsicher'
                ? '🟡'
                : entry.status === 'nochmal'
                ? '🔴'
                : '○';
            const rightSpan = el.querySelector('.task-list-item-top span:last-child');
            if (rightSpan) rightSpan.textContent = `${entry.bookmarked ? '⭐ ' : ''}${statusIcon}`;
          });
        }
      });
    }
  }

  /* ========================================================================
     Subject Strategy / Formula / C1 Context Guide (WGI, PVM & future subjects)
     ======================================================================== */
  function renderContextGuide(container, guide, subjectId, enUI, chapterId = null) {
    const pick = (enVal, deVal) => (enUI ? enVal || deVal || '' : deVal || enVal || '');
    const allowAudio = guide.hasAudio !== false;
    const tableTitle =
      pick(guide.tableTitleEn, guide.tableTitle) ||
      (enUI
        ? '🚦 Signal-Word Compass (How Sentences Change Direction)'
        : '🚦 Signalwort-Kompass (Wie Sätze ihre Richtung drehen)');
    const tableIntro =
      pick(guide.tableIntroEn, guide.tableIntro) ||
      (enUI
        ? 'Click 🔊 to hear the C1 example sentences aloud and train your instinct for complex exam prose.'
        : 'Tippe auf 🔊, um die englischen Beispielsätze laut zu hören und das Sprachgefühl für schwere Klausurtexte zu trainieren.');
    const col1 = pick(guide.col1En, guide.col1) || (enUI ? 'Logic Type' : 'Logik-Typ');
    const col2 = pick(guide.col2En, guide.col2) || (enUI ? 'C1 Signal Words' : 'Typische Signalwörter');
    const col3 =
      pick(guide.col3En, guide.col3) ||
      (enUI ? 'Effect on Meaning & Example' : 'Bedeutung für den Zusammenhang & Beispiel');
    const boxesTitle =
      pick(guide.boxesTitleEn, guide.boxesTitle) ||
      (enUI
        ? '🎯 Key Exam Operators (International Business C1)'
        : '🎯 Wichtige englische Klausur-Operatoren (BW Wirtschaftsgymnasium)');
    const ctaLabel =
      pick(guide.ctaLabelEn, guide.ctaLabel) ||
      (enUI
        ? '📝 Practice on C1 Case Studies Now →'
        : '📝 Jetzt direkt an englischen Fallstudien üben →');

    container.innerHTML = `
      <div class="info-card" style="margin-bottom:16px;">
        <h3>🧭 ${esc(pick(guide.titleEn, guide.title))}</h3>
        <p style="margin:0; color:var(--text-soft);">${esc(pick(guide.introEn, guide.intro))}</p>
      </div>

      <div class="card-grid" style="margin-bottom:18px;">
        ${(guide.strategySteps || [])
          .map(
            (st) => `
            <div class="info-card">
              <h3>${esc(pick(st.titleEn, st.title))}</h3>
              <p style="margin:0; font-size:0.9rem; color:var(--text-soft);">${esc(pick(st.detailEn, st.detail))}</p>
            </div>
          `
          )
          .join('')}
      </div>

      <div class="info-card" style="margin-bottom:18px; overflow-x:auto;">
        <h3>${esc(tableTitle)}</h3>
        <p class="muted-text">${esc(tableIntro)}</p>
        <table class="connector-table">
          <thead>
            <tr>
              <th>${esc(col1)}</th>
              <th>${esc(col2)}</th>
              <th>${esc(col3)}</th>
            </tr>
          </thead>
          <tbody>
            ${(guide.connectors || [])
              .map(
                (c, idx) => `
                <tr>
                  <td><strong>${esc(pick(c.categoryEn, c.category))}</strong></td>
                  <td><span class="badge badge-schwer" style="white-space:normal;">${esc(c.words)}</span></td>
                  <td>
                    <div style="margin-bottom:${c.example ? '6px' : '0'}; color:var(--text-soft);">${esc(pick(c.effectEn, c.effect))}</div>
                    ${
                      c.example
                        ? `
                          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
                            <em style="color:var(--primary);">“${esc(c.example)}”</em>
                            ${
                              allowAudio
                                ? `<button class="icon-btn-sm btn-speak-guide" data-guide-ex="${idx}" title="${enUI ? 'Listen' : 'Beispiel anhören'}">🔊</button>`
                                : ''
                            }
                          </div>
                        `
                        : ''
                    }
                  </td>
                </tr>
              `
              )
              .join('')}
          </tbody>
        </table>
      </div>

      <div class="info-card">
        <h3>${esc(boxesTitle)}</h3>
        <div class="card-grid" style="margin-top:10px;">
          ${(guide.operators || [])
            .map(
              (o) => `
              <div style="padding:12px; border-radius:10px; background:var(--surface-2); border:1px solid var(--border);">
                <strong style="color:var(--purple);">${esc(o.op)}</strong>
                <p style="margin:5px 0 0; font-size:0.87rem; color:var(--text-soft);">${esc(pick(o.meaningEn, o.meaning))}</p>
              </div>
            `
            )
            .join('')}
        </div>
        <div style="margin-top:16px;">
          <button class="btn btn-primary" id="btnGuideToTasks">
            ${esc(ctaLabel)}
          </button>
        </div>
      </div>
    `;

    container.querySelectorAll('.btn-speak-guide').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.getAttribute('data-guide-ex'));
        const item = guide.connectors[idx];
        if (item && item.example) window.WGISpeech.speak(item.example, 'en-GB');
      });
    });

    document.getElementById('btnGuideToTasks').addEventListener('click', () => {
      activeSubjectTab = 'tasks';
      renderSubjectView(subjectId, chapterId);
    });
  }

  /* ========================================================================
     3. STRUCTURED STUDY PLAN & EXAM COUNTDOWN VIEW
     ======================================================================== */
  let editingDayKey = null;
  let draftBlocks = [];

  function openPlanView() {
    currentView = { type: 'plan' };
    editingDayKey = null;
    render();
  }

  function renderPlanView() {
    hideGlossaryPopover();
    window.WGISpeech.stop();

    const planMeta = window.WGIStorage.getPlanMeta();
    const plan = window.WGIStorage.getWeeklyPlan();
    const exams = window.WGIStorage.getExams();
    const todayKey = getTodayDayKey();

    const subjectOptionsHtml = (selectedId) =>
      window.WGIData.subjects
        .map((s) => `<option value="${s.id}" ${s.id === selectedId ? 'selected' : ''}>${s.icon} ${esc(s.shortTitle)}</option>`)
        .join('') + `<option value="other" ${selectedId === 'other' ? 'selected' : ''}>📝 Eigenes Fach</option>`;

    mainEl.innerHTML = `
      <div class="view-header">
        <div class="view-title-group">
          <span style="font-size:2rem;">📅</span>
          <div>
            <h1>Strukturierter Lernplan & Klausur-Countdown</h1>
            <p>${esc(planMeta.summary)}</p>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" id="btnBackHome">← Alle Hauptkacheln</button>
      </div>

      <div class="subject-control-bar">
        <div class="subject-control-group">
          <span class="control-label">Lernumfang / Tag:</span>
          <button class="chip ${planMeta.mode === 'kompakt' ? 'active' : ''}" data-plan-mode="kompakt">🌱 Kompakt (35–40 Min.)</button>
          <button class="chip ${planMeta.mode === 'standard' ? 'active' : ''}" data-plan-mode="standard">🎯 Standard (50–60 Min.)</button>
          <button class="chip ${planMeta.mode === 'intensiv' ? 'active' : ''}" data-plan-mode="intensiv">🔥 Klausur-Intensiv (75–90 Min.)</button>
        </div>
        <div class="subject-control-group">
          <button class="btn btn-secondary btn-sm" id="btnCopySyncLink" title="Aktuellen Lernplan & Fortschritt auf Handy oder iPad übertragen">
            📲 Stand auf Handy / iPad übertragen
          </button>
        </div>
      </div>

      <div class="plan-grid">
        <section class="info-card">
          <h3>🗓️ Dein Wochenplan · ${esc(planMeta.label)}</h3>
          <p class="muted-text">Jeden Tag kannst du mit <strong>✏️ Bearbeiten</strong> komplett selbst anpassen (Themen, Fächer & Minuten) oder mit <strong>✨ Vorschlag</strong> passend zu deinen Klausuren & Schwächen automatisch erstellen lassen.</p>
          <div>
            ${plan
              .map((day) => {
                const isEditing = editingDayKey === day.dayKey;
                const blocksHtml = day.blocks
                  .map((b) => {
                    const sub = getSubject(b.subjectId);
                    const icon = sub ? sub.icon : '📝';
                    return `
                      <div class="day-block-item">
                        <div>
                          <span class="badge" style="margin-right:6px;">${icon} ${b.minutes} Min.</span>
                          <span>${esc(b.text)}</span>
                        </div>
                        ${
                          sub
                            ? `<button class="btn btn-ghost btn-sm" data-jump-subject="${b.subjectId}" style="padding:4px 9px; font-size:0.78rem; white-space:nowrap;">Üben →</button>`
                            : ''
                        }
                      </div>
                    `;
                  })
                  .join('');

                const editorHtml = isEditing
                  ? `
                    <div class="day-editor" id="dayEditorBox">
                      <strong style="font-size:0.88rem;">✏️ ${esc(day.dayLabel)} individuell bearbeiten (Fach, Minuten & Thema):</strong>
                      <div id="editorBlocksList">
                        ${draftBlocks
                          .map(
                            (b, idx) => `
                            <div class="editor-block-row" data-ed-row="${idx}">
                              <select data-ed-sub="${idx}">${subjectOptionsHtml(b.subjectId)}</select>
                              <input type="number" min="5" max="240" step="5" value="${b.minutes}" data-ed-min="${idx}" title="Minuten" />
                              <input type="text" value="${esc(b.text)}" placeholder="Thema oder konkrete Aufgabe..." data-ed-text="${idx}" />
                              <button class="icon-btn-sm" data-ed-remove="${idx}" title="Block entfernen">🗑️</button>
                            </div>
                          `
                          )
                          .join('')}
                      </div>
                      <div class="form-row-inline">
                        <button class="btn btn-secondary btn-sm" id="btnAddDraftBlock">➕ Lernblock hinzufügen</button>
                        <button class="btn btn-primary btn-sm" id="btnSaveDraftDay">💾 Speichern</button>
                        <button class="btn btn-ghost btn-sm" id="btnCancelDraftDay">Abbrechen</button>
                        ${
                          day.isCustom
                            ? `<button class="btn btn-ghost btn-sm" id="btnResetDraftDay">↩️ Standard</button>`
                            : ''
                        }
                      </div>
                    </div>
                  `
                  : '';

                return `
                  <div class="day-card ${day.dayKey === todayKey ? 'today' : ''} ${day.done ? 'done' : ''}">
                    <div class="day-card-header">
                      <label style="display:flex; gap:10px; align-items:center; cursor:pointer;">
                        <input type="checkbox" data-plan-day="${day.dayKey}" ${day.done ? 'checked' : ''} style="accent-color:var(--green);" />
                        <strong>${esc(day.dayLabel)}</strong>
                        ${day.dayKey === todayKey ? '<span class="badge badge-type">Heute</span>' : ''}
                        <span class="badge">⏱️ ${day.totalMinutes} Min.</span>
                        ${day.isCustom ? '<span class="badge badge-schulniveau">Angepasst</span>' : ''}
                      </label>
                      <div class="day-card-actions">
                        <button class="btn btn-secondary btn-sm" data-smart-day="${day.dayKey}" title="Tagesplan automatisch nach Klausuren & Schwächen vorschlagen">
                          ✨ Vorschlag
                        </button>
                        <button class="btn btn-ghost btn-sm" data-edit-day="${day.dayKey}" title="Themen & Zeiten selbst bearbeiten">
                          ✏️ Bearbeiten
                        </button>
                      </div>
                    </div>
                    ${isEditing ? editorHtml : `<div class="day-blocks-list">${blocksHtml}</div>`}
                  </div>
                `;
              })
              .join('')}
          </div>
        </section>

        <div style="display:flex; flex-direction:column; gap:16px;">
          <section class="info-card">
            <h3>⏰ Nächste Klausuren & Arbeiten</h3>
            <p class="muted-text">Trag hier die nächsten Klausurtermine ein – dein Fokus und der ✨ Vorschlags-Generator passen sich automatisch an.</p>
            <div id="examList">
              ${
                exams.length === 0
                  ? '<p class="muted-text">Noch keine Klausuren eingetragen.</p>'
                  : exams
                      .map((ex) => {
                        const sub = getSubject(ex.subjectId);
                        const days = getDaysUntil(ex.date);
                        const dayText = days < 0 ? 'Vorbei' : days === 0 ? 'Heute!' : `in ${days} Tagen`;
                        return `
                          <div class="exam-item">
                            <div>
                              <strong>${sub ? sub.icon : '📝'} ${esc(ex.title)}</strong>
                              <div style="font-size:0.8rem; color:var(--text-muted);">${esc(ex.date)}</div>
                            </div>
                            <div style="display:flex; align-items:center; gap:8px;">
                              <span class="days-pill ${days <= 5 && days >= 0 ? 'urgent' : ''}">${dayText}</span>
                              <button class="icon-btn-sm" data-remove-exam="${ex.id}" title="Entfernen">✕</button>
                            </div>
                          </div>
                        `;
                      })
                      .join('')
              }
            </div>

            <form id="addExamForm" style="margin-top:14px; padding-top:12px; border-top:1px solid var(--border);">
              <div class="form-row">
                <label for="examSubject">Fach:</label>
                <select id="examSubject">
                  ${window.WGIData.subjects.map((s) => `<option value="${s.id}">${s.icon} ${esc(s.title)}</option>`).join('')}
                </select>
              </div>
              <div class="form-row">
                <label for="examTitle">Thema / Klausur:</label>
                <input type="text" id="examTitle" placeholder="z. B. Mathe eN Klausur Analysis" required />
              </div>
              <div class="form-row">
                <label for="examDate">Datum:</label>
                <input type="date" id="examDate" required />
              </div>
              <button type="submit" class="btn btn-primary btn-sm">➕ Klausur eintragen</button>
            </form>
          </section>

          <section class="info-card">
            <h3>☁️ Automatischer Geräte-Sync (Handy · iPad · PC)</h3>
            <p class="muted-text" style="margin-bottom:10px;">
              Mit deinem persönlichen <strong>Sync-Code (1× pro Gerät)</strong> bleiben Lernplan, Klausuren und Fortschritt überall automatisch auf demselben Stand – komplett privat!
            </p>
            <div class="form-row-inline">
              <button class="btn btn-primary btn-sm" id="btnOpenCloudFromPlan">☁️ Cloud-Sync einrichten / prüfen</button>
              <button class="btn btn-ghost btn-sm" id="btnCopySyncLinkCard">🔗 Einmal-Sync-Link</button>
            </div>
          </section>

          <section class="info-card">
            <h3>📊 Fortschritt nach Fach</h3>
            ${window.WGIData.subjects
              .map((s) => {
                const st = getSubjectStats(s.id);
                return `
                  <div style="margin-bottom:12px;">
                    <div class="tile-meta">
                      <span>${s.icon} ${esc(s.shortTitle)}</span>
                      <span>${st.verstanden}/${st.total} (${st.pct} %)</span>
                    </div>
                    <div class="progress-track">
                      <div class="progress-fill" style="width:${st.pct}%; background:${s.accent};"></div>
                    </div>
                  </div>
                `;
              })
              .join('')}
          </section>
        </div>
      </div>
    `;

    function readDraftFromDom() {
      const rows = mainEl.querySelectorAll('[data-ed-row]');
      const out = [];
      rows.forEach((row) => {
        const idx = row.getAttribute('data-ed-row');
        const sub = row.querySelector(`[data-ed-sub="${idx}"]`)?.value || 'wgi';
        const mins = Number(row.querySelector(`[data-ed-min="${idx}"]`)?.value) || 20;
        const txt = row.querySelector(`[data-ed-text="${idx}"]`)?.value || '';
        out.push({ subjectId: sub, minutes: mins, text: txt });
      });
      return out;
    }

    const handleCopySyncLink = async () => {
      try {
        const code = window.WGIStorage.encodeSyncPayload();
        const base = window.location.href.split('#')[0];
        const syncUrl = `${base}#sync=${code}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(syncUrl);
          showToast('🔗 Sync-Link kopiert! Einfach auf Handy/iPad öffnen (z. B. per WhatsApp an dich selbst).');
        } else {
          window.prompt('Diesen persönlichen Sync-Link kopieren und auf Handy/iPad öffnen:', syncUrl);
        }
      } catch (e) {
        showToast('Sync-Link konnte nicht erstellt werden.');
      }
    };

    document.getElementById('btnBackHome').addEventListener('click', () => {
      currentView = { type: 'home' };
      editingDayKey = null;
      render();
    });

    document.getElementById('btnCopySyncLink').addEventListener('click', handleCopySyncLink);
    document.getElementById('btnCopySyncLinkCard').addEventListener('click', handleCopySyncLink);
    const btnOpenCloudPlan = document.getElementById('btnOpenCloudFromPlan');
    if (btnOpenCloudPlan) {
      btnOpenCloudPlan.addEventListener('click', () => {
        if (window.WGIApp && window.WGIApp.openCloudModal) window.WGIApp.openCloudModal();
      });
    }

    mainEl.querySelectorAll('[data-plan-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-plan-mode');
        window.WGIStorage.update({ planIntensity: mode });
        editingDayKey = null;
        renderPlanView();
      });
    });

    mainEl.querySelectorAll('[data-plan-day]').forEach((cb) => {
      cb.addEventListener('change', () => {
        window.WGIStorage.togglePlanDay(cb.getAttribute('data-plan-day'));
        renderPlanView();
      });
    });

    mainEl.querySelectorAll('[data-edit-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dayKey = btn.getAttribute('data-edit-day');
        if (editingDayKey === dayKey) {
          editingDayKey = null;
        } else {
          const found = plan.find((d) => d.dayKey === dayKey);
          editingDayKey = dayKey;
          draftBlocks = found ? found.blocks.map((b) => ({ ...b })) : [{ subjectId: 'wgi', minutes: 25, text: '' }];
        }
        renderPlanView();
      });
    });

    mainEl.querySelectorAll('[data-smart-day]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const dayKey = btn.getAttribute('data-smart-day');
        const smartBlocks = window.WGIStorage.generateSmartDayBlocks(dayKey, getAllTasks());

        // Optional: if Gemini API key is configured, let the user know it's tailored; works immediately offline/free!
        window.WGIStorage.setDayBlocks(dayKey, smartBlocks);
        editingDayKey = dayKey;
        draftBlocks = smartBlocks.map((b) => ({ ...b }));
        showToast('✨ Tagesplan passend zu Klausuren & Schwächen erstellt – du kannst ihn direkt anpassen!');
        renderPlanView();
      });
    });

    if (editingDayKey) {
      const btnAdd = document.getElementById('btnAddDraftBlock');
      const btnSave = document.getElementById('btnSaveDraftDay');
      const btnCancel = document.getElementById('btnCancelDraftDay');
      const btnReset = document.getElementById('btnResetDraftDay');

      if (btnAdd) {
        btnAdd.addEventListener('click', () => {
          draftBlocks = readDraftFromDom();
          draftBlocks.push({ subjectId: 'wgi', minutes: 25, text: '' });
          renderPlanView();
        });
      }

      mainEl.querySelectorAll('[data-ed-remove]').forEach((rmBtn) => {
        rmBtn.addEventListener('click', () => {
          const idx = Number(rmBtn.getAttribute('data-ed-remove'));
          draftBlocks = readDraftFromDom().filter((_, i) => i !== idx);
          if (draftBlocks.length === 0) draftBlocks.push({ subjectId: 'wgi', minutes: 20, text: '' });
          renderPlanView();
        });
      });

      if (btnSave) {
        btnSave.addEventListener('click', () => {
          const updated = readDraftFromDom();
          window.WGIStorage.setDayBlocks(editingDayKey, updated);
          editingDayKey = null;
          showToast('💾 Tagesplan individuell gespeichert!');
          renderPlanView();
        });
      }

      if (btnCancel) {
        btnCancel.addEventListener('click', () => {
          editingDayKey = null;
          renderPlanView();
        });
      }

      if (btnReset) {
        btnReset.addEventListener('click', () => {
          window.WGIStorage.resetDayBlocks(editingDayKey);
          editingDayKey = null;
          showToast('↩️ Standard-Plan für diesen Tag wiederhergestellt.');
          renderPlanView();
        });
      }
    }

    mainEl.querySelectorAll('[data-jump-subject]').forEach((btn) => {
      btn.addEventListener('click', () => openSubject(btn.getAttribute('data-jump-subject'), 'tasks'));
    });

    mainEl.querySelectorAll('[data-remove-exam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.WGIStorage.removeExam(btn.getAttribute('data-remove-exam'));
        renderPlanView();
      });
    });

    document.getElementById('addExamForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const subjectId = document.getElementById('examSubject').value;
      const title = document.getElementById('examTitle').value;
      const date = document.getElementById('examDate').value;
      if (!title.trim() || !date) return;
      window.WGIStorage.addExam({ subjectId, title, date });
      showToast('Klausurtermin gespeichert!');
      renderPlanView();
    });
  }

  /* ========================================================================
     4. WEAKNESS RADAR & BOOKMARKS VIEW
     ======================================================================== */
  function openReviewView() {
    currentView = { type: 'review' };
    render();
  }

  function renderReviewView() {
    hideGlossaryPopover();
    const all = getAllTasks();
    const reviewItems = all.filter((t) => {
      const e = window.WGIStorage.getTaskEntry(t.id);
      return e.status === 'nochmal' || e.status === 'unsicher' || e.bookmarked;
    });
    const activeReviewItems = reviewItems.filter((t) => !isTaskInArchivedChapter(t.subjectId, t));
    const archivedReviewItems = reviewItems.filter((t) => isTaskInArchivedChapter(t.subjectId, t));

    const renderReviewCard = (t) => {
      const e = window.WGIStorage.getTaskEntry(t.id);
      const lvl = window.WGIEngine.LEVEL_META[t.level] || window.WGIEngine.LEVEL_META.schulniveau;
      const ch = t.chapterId ? getChapter(t.subjectId, t.chapterId) : null;
      return `
        <div class="info-card" style="display:flex; flex-direction:column; gap:10px;">
          <div class="badges-row">
            <span class="badge">${t.subjectIcon} ${esc(t.subjectTitle)}</span>
            ${ch ? `<span class="badge">K${ch.number}</span>` : ''}
            <span class="badge ${lvl.cls}">${lvl.label}</span>
            ${e.bookmarked ? '<span class="badge">⭐ Gemerkt</span>' : ''}
          </div>
          <h3 style="margin:0;">${esc(t.title)}</h3>
          <p class="muted-text" style="margin:0; flex:1;">${esc(t.topic)}</p>
          <button class="btn btn-primary btn-sm" data-open-review-sub="${t.subjectId}" data-open-review-id="${t.id}">
            Gezielt wiederholen →
          </button>
        </div>
      `;
    };

    mainEl.innerHTML = `
      <div class="view-header">
        <div class="view-title-group">
          <span style="font-size:2rem;">🎯</span>
          <div>
            <h1>Schwächen-Radar & Merkliste</h1>
            <p>Zeigt fokussiert deine offenen Wiederholungen aus aktuellen Themen – abgeschlossene Kapitel bleiben getrennt im Archiv.</p>
          </div>
        </div>
        <button class="btn btn-secondary btn-sm" id="btnBackHome">← Alle Hauptkacheln</button>
      </div>
      ${
        activeReviewItems.length === 0
          ? `
            <div class="info-card">
              <h3>Alles sauber bei den aktuellen Themen! 🎉</h3>
              <p class="muted-text">Sobald du beim Üben eine Aufgabe als 🟡 Unsicher, 🔴 Nochmal oder ⭐ Gemerkt markierst, erscheint sie gezielt hier.</p>
              <button class="btn btn-primary btn-sm" id="btnGoWgi">🌍 Mit Internationale Wirtschaft starten</button>
            </div>
          `
          : `
            <div class="card-grid">
              ${activeReviewItems.map(renderReviewCard).join('')}
            </div>
          `
      }
      ${
        archivedReviewItems.length > 0
          ? `
            <details class="archived-review-details">
              <summary>
                <span>📦 Aus abgeschlossenen Kapiteln (${archivedReviewItems.length}) – nur bei Bedarf wiederholen</span>
                <span class="muted-text" style="font-size:0.82rem;">Aufklappen ▾</span>
              </summary>
              <div class="card-grid">
                ${archivedReviewItems.map(renderReviewCard).join('')}
              </div>
            </details>
          `
          : ''
      }
    `;

    document.getElementById('btnBackHome').addEventListener('click', () => {
      currentView = { type: 'home' };
      render();
    });

    const goWgi = document.getElementById('btnGoWgi');
    if (goWgi) goWgi.addEventListener('click', () => openSubject('wgi', 'tasks'));

    mainEl.querySelectorAll('[data-open-review-id]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.WGIStorage.update({ level: 'all' });
        syncGlobalControls();
        openSubject(btn.getAttribute('data-open-review-sub'), 'tasks', btn.getAttribute('data-open-review-id'));
      });
    });
  }

  /* ========================================================================
     GLOBAL CONTROLS, THEME, SETTINGS MODAL & INITIALIZATION
     ======================================================================== */
  function syncGlobalControls() {
    const st = window.WGIStorage.getState();

    // Theme
    document.documentElement.setAttribute('data-theme', st.theme || 'dark');
    const themeBtn = document.getElementById('btnTheme');
    if (themeBtn) themeBtn.textContent = st.theme === 'light' ? '🌙' : '☀️';

    // Global level pills
    document.querySelectorAll('#globalLevelBar .level-pill').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-level') === (st.level || 'all'));
    });

    // Speech preset
    const preset = window.WGISpeech.getPreset();
    const labelEl = document.getElementById('speechPresetLabel');
    if (labelEl) labelEl.textContent = preset.label;
  }

  function populateVoiceSelectors() {
    const voices = window.WGISpeech.loadVoices();
    const st = window.WGIStorage.getState();
    const selEn = document.getElementById('voiceSelectEn');
    const selDe = document.getElementById('voiceSelectDe');
    if (!selEn || !selDe) return;

    const enVoices = voices.filter((v) => /^en/i.test(v.lang));
    const deVoices = voices.filter((v) => /^de/i.test(v.lang));

    selEn.innerHTML =
      '<option value="">Automatisch (empfohlen)</option>' +
      enVoices.map((v) => `<option value="${esc(v.name)}" ${st.voiceEn === v.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('');

    selDe.innerHTML =
      '<option value="">Automatisch (empfohlen)</option>' +
      deVoices.map((v) => `<option value="${esc(v.name)}" ${st.voiceDe === v.name ? 'selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('');
  }

  function bindGlobalEvents() {
    document.getElementById('btnHome').addEventListener('click', () => {
      currentView = { type: 'home' };
      render();
    });

    document.querySelectorAll('#globalLevelBar .level-pill').forEach((btn) => {
      btn.addEventListener('click', () => {
        const lvl = btn.getAttribute('data-level');
        window.WGIStorage.update({ level: lvl });
        activeTaskIndex = 0;
        syncGlobalControls();
        render();
      });
    });

    document.getElementById('btnSpeechPreset').addEventListener('click', () => {
      const next = window.WGISpeech.cyclePreset();
      syncGlobalControls();
      showToast(`Vorlese-Tempo: ${next.name} (${next.label})`);
    });

    const btnStopSpeechTop = document.getElementById('btnStopSpeechTop');
    if (btnStopSpeechTop) {
      btnStopSpeechTop.addEventListener('click', () => window.WGISpeech.stop());
      if (window.WGISpeech.onSpeakingChange) {
        window.WGISpeech.onSpeakingChange((speaking) => {
          btnStopSpeechTop.classList.toggle('hidden', !speaking);
        });
      }
    }

    document.getElementById('btnTheme').addEventListener('click', () => {
      const cur = window.WGIStorage.getState().theme;
      window.WGIStorage.update({ theme: cur === 'dark' ? 'light' : 'dark' });
      syncGlobalControls();
    });

    // Popover close
    document.getElementById('popCloseBtn').addEventListener('click', hideGlossaryPopover);
    document.addEventListener('click', (e) => {
      if (!popoverEl.classList.contains('hidden') && !popoverEl.contains(e.target)) {
        hideGlossaryPopover();
      }
    });

    // Settings Modal
    const modal = document.getElementById('settingsModal');
    const apiInput = document.getElementById('geminiApiKeyInput');
    const apiStatus = document.getElementById('apiKeyStatus');

    document.getElementById('btnSettings').addEventListener('click', () => {
      populateVoiceSelectors();
      apiInput.value = window.WGIStorage.getState().geminiApiKey || '';
      apiStatus.textContent = apiInput.value ? '✅ KI-Tutor aktiv' : 'Standardmodus (kostenlos ohne Key)';
      modal.classList.remove('hidden');
    });

    document.getElementById('btnCloseSettings').addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.add('hidden');
    });

    document.getElementById('voiceSelectEn').addEventListener('change', (e) => {
      window.WGIStorage.update({ voiceEn: e.target.value });
    });
    document.getElementById('voiceSelectDe').addEventListener('change', (e) => {
      window.WGIStorage.update({ voiceDe: e.target.value });
    });
    document.getElementById('btnTestVoiceEn').addEventListener('click', () => {
      window.WGISpeech.speak(
        'Although multinational corporations create jobs, long-term benefits depend on fair local standards.',
        'en-GB'
      );
    });
    document.getElementById('btnStopSpeechGlobal').addEventListener('click', () => window.WGISpeech.stop());

    document.getElementById('btnSaveApiKey').addEventListener('click', () => {
      window.WGIStorage.update({ geminiApiKey: apiInput.value.trim() });
      apiStatus.textContent = apiInput.value.trim() ? '✅ Lokal gespeichert!' : 'Entfernt';
      showToast('Einstellung gespeichert.');
    });

    document.getElementById('btnClearApiKey').addEventListener('click', () => {
      apiInput.value = '';
      window.WGIStorage.update({ geminiApiKey: '' });
      apiStatus.textContent = 'Entfernt (Standardmodus aktiv)';
    });

    document.getElementById('btnExportData').addEventListener('click', () => {
      const json = window.WGIStorage.exportJson();
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `wgi-lern-coach-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup heruntergeladen.');
    });

    document.getElementById('importDataInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          window.WGIStorage.importJson(reader.result);
          syncGlobalControls();
          render();
          showToast('Backup erfolgreich geladen!');
        } catch (err) {
          showToast('Fehler beim Laden der Backup-Datei.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    document.getElementById('btnResetProgress').addEventListener('click', () => {
      if (confirm('Wirklich den gesamten Lernfortschritt und Lernplan zurücksetzen?')) {
        window.WGIStorage.resetAll();
        syncGlobalControls();
        render();
        showToast('Fortschritt zurückgesetzt.');
      }
    });

    // Cloud Sync Modal (1-Time Personal Code per Device)
    const cloudModal = document.getElementById('cloudModal');
    const cloudCodeInput = document.getElementById('cloudCodeInput');
    const cloudDbUrlInput = document.getElementById('cloudDbUrlInput');
    const cloudDbUrlRow = document.getElementById('cloudDbUrlRow');
    const cloudStatusText = document.getElementById('cloudModalStatusText');
    const cloudSubText = document.getElementById('cloudModalSubText');
    const cloudFormError = document.getElementById('cloudFormError');
    const btnCloudSyncNow = document.getElementById('btnCloudSyncNow');
    const btnCloudDisconnect = document.getElementById('btnCloudDisconnect');
    const cloudDot = document.getElementById('cloudSyncDot');
    const cloudLabel = document.getElementById('cloudSyncLabel');

    function refreshCloudModalUI() {
      if (!window.WGICloud) return;
      const st = window.WGICloud.getStatus();
      const connected = window.WGICloud.isConnected();
      const hasDefaultUrl = Boolean(window.WGICloud.DEFAULT_FIREBASE_DB_URL);

      cloudDbUrlRow.classList.toggle('hidden', hasDefaultUrl);
      if (!hasDefaultUrl) {
        cloudDbUrlInput.value = window.WGICloud.getDbUrl();
      }
      btnCloudSyncNow.classList.toggle('hidden', !connected);
      btnCloudDisconnect.classList.toggle('hidden', !connected);

      if (connected) {
        cloudStatusText.textContent = '✅ Cloud-Sync auf diesem Gerät aktiv';
        const timeStr = st.lastSyncedAt
          ? new Date(st.lastSyncedAt).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' })
          : 'gerade eben';
        cloudSubText.textContent = `Status: ${st.message} · Letzter Abgleich: ${timeStr}`;
      } else if (!window.WGICloud.isConfigured()) {
        cloudStatusText.textContent = '⚙️ Einmalige Firebase-Verbindung ausstehend';
        cloudSubText.textContent = 'Trage einmalig die kostenlose Firebase Realtime-Database-URL und deinen persönlichen Code ein.';
      } else {
        cloudStatusText.textContent = '🔒 Bereit zur Verbindung';
        cloudSubText.textContent = 'Gib deinen persönlichen Code einmalig ein – ab dann synchronisiert dieses Gerät automatisch.';
      }
    }

    function openCloudModal() {
      cloudFormError.textContent = '';
      cloudCodeInput.value = '';
      refreshCloudModalUI();
      cloudModal.classList.remove('hidden');
    }

    document.getElementById('btnCloudSync').addEventListener('click', openCloudModal);
    document.getElementById('btnCloseCloudModal').addEventListener('click', () => cloudModal.classList.add('hidden'));
    cloudModal.addEventListener('click', (e) => {
      if (e.target === cloudModal) cloudModal.classList.add('hidden');
    });

    document.getElementById('cloudConnectForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      cloudFormError.textContent = '';
      const code = cloudCodeInput.value.trim();
      const dbUrl = cloudDbUrlInput ? cloudDbUrlInput.value.trim() : '';
      try {
        await window.WGICloud.connectWithCode(code, dbUrl || undefined);
        cloudCodeInput.value = '';
        refreshCloudModalUI();
        syncGlobalControls();
        render();
        showToast('☁️ Cloud-Sync verbunden! Dieses Gerät gleicht ab sofort automatisch ab.');
      } catch (err) {
        cloudFormError.textContent = '⚠️ ' + (err.message || 'Verbindung fehlgeschlagen.');
      }
    });

    btnCloudSyncNow.addEventListener('click', async () => {
      cloudFormError.textContent = '';
      const res = await window.WGICloud.pullNow({ allowPushIfNewer: true });
      refreshCloudModalUI();
      if (res && res.error) {
        cloudFormError.textContent = '⚠️ Abgleich fehlgeschlagen: ' + res.error;
      } else {
        syncGlobalControls();
        render();
        showToast('☁️ Aktueller Stand synchronisiert!');
      }
    });

    btnCloudDisconnect.addEventListener('click', () => {
      window.WGICloud.disconnect();
      refreshCloudModalUI();
      showToast('Cloud-Sync auf diesem Gerät getrennt (Daten bleiben lokal gespeichert).');
    });

    if (window.WGICloud) {
      window.WGICloud.onStatusChange((st) => {
        if (cloudDot) {
          cloudDot.className = 'sync-dot ' + (st.state || '');
        }
        if (cloudLabel) {
          cloudLabel.textContent =
            st.state === 'synced'
              ? '☁️ Sync aktiv'
              : st.state === 'syncing'
              ? '☁️ Speichert…'
              : st.state === 'offline'
              ? '☁️ Offline'
              : '☁️ Sync';
        }
        if (!cloudModal.classList.contains('hidden')) {
          refreshCloudModalUI();
        }
      });
    }

    document.addEventListener('wgi:cloud-updated', () => {
      syncGlobalControls();
      render();
      showToast('☁️ Neuer Stand vom anderen Gerät übernommen!');
    });

    // Photo / Worksheet -> Tasks Generator Modal (Zero-Prompt AI + Manual Fallback)
    const genModal = document.getElementById('generatorModal');
    const genTabAi = document.getElementById('genTabAi');
    const genTabManual = document.getElementById('genTabManual');
    const aiGenForm = document.getElementById('aiGenForm');
    const manualTaskForm = document.getElementById('manualTaskForm');
    const genApiHint = document.getElementById('genApiHint');
    const genPhotoInput = document.getElementById('genPhotoInput');
    const genPhotoPreviewWrap = document.getElementById('genPhotoPreviewWrap');
    const genPhotoPreview = document.getElementById('genPhotoPreview');
    const genTextInput = document.getElementById('genTextInput');
    const genSubjectSelect = document.getElementById('genSubjectSelect');
    const genLevelSelect = document.getElementById('genLevelSelect');
    const genCountSelect = document.getElementById('genCountSelect');
    const genStatusText = document.getElementById('genStatusText');
    const genErrorText = document.getElementById('genErrorText');
    const btnRunAiGen = document.getElementById('btnRunAiGen');
    const manSubjectSelect = document.getElementById('manSubjectSelect');

    let selectedPhotoBase64 = '';
    let selectedPhotoMime = 'image/jpeg';
    let targetChapterForGen = null;

    function resolveChapterIdForNewTask(subjectId) {
      const chapters = getChaptersForSubject(subjectId);
      if (!chapters.length) return null;
      if (targetChapterForGen && chapters.some((c) => c.id === targetChapterForGen)) {
        return targetChapterForGen;
      }
      const active = chapters.find((c) => c.status !== 'completed');
      return active ? active.id : null;
    }

    function compressImageFile(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Foto konnte nicht gelesen werden.'));
        reader.onload = () => {
          const img = new Image();
          img.onerror = () => reject(new Error('Bildformat wird nicht unterstützt.'));
          img.onload = () => {
            const maxDim = 1400;
            let w = img.width;
            let h = img.height;
            if (w > maxDim || h > maxDim) {
              if (w >= h) {
                h = Math.round((h * maxDim) / w);
                w = maxDim;
              } else {
                w = Math.round((w * maxDim) / h);
                h = maxDim;
              }
            }
            const canvas = document.createElement('canvas');
            canvas.width = w;
            canvas.height = h;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            const dataUrl = canvas.toDataURL('image/jpeg', 0.84);
            const base64 = dataUrl.split(',')[1] || '';
            resolve({ dataUrl, base64, mimeType: 'image/jpeg' });
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    function populateGenSubjects(defaultSubId) {
      const opts = window.WGIData.subjects
        .map((s) => `<option value="${s.id}" ${s.id === defaultSubId ? 'selected' : ''}>${s.icon} ${esc(s.title)}</option>`)
        .join('');
      genSubjectSelect.innerHTML = opts;
      manSubjectSelect.innerHTML = opts;
    }

    function openGeneratorModal(defaultSubId = 'wgi', chapterId = null) {
      targetChapterForGen = chapterId && chapterId !== '__custom__' ? chapterId : null;
      populateGenSubjects(defaultSubId);
      genErrorText.textContent = '';
      genStatusText.textContent = '';
      genApiHint.classList.toggle('hidden', window.WGISpeech.hasAiKey());
      genModal.classList.remove('hidden');
    }

    document.getElementById('btnCloseGenerator').addEventListener('click', () => genModal.classList.add('hidden'));
    genModal.addEventListener('click', (e) => {
      if (e.target === genModal) genModal.classList.add('hidden');
    });

    document.getElementById('btnGenOpenSettings').addEventListener('click', () => {
      genModal.classList.add('hidden');
      document.getElementById('btnSettings').click();
    });

    genTabAi.addEventListener('click', () => {
      genTabAi.classList.add('active');
      genTabManual.classList.remove('active');
      aiGenForm.classList.remove('hidden');
      manualTaskForm.classList.add('hidden');
      genApiHint.classList.toggle('hidden', window.WGISpeech.hasAiKey());
    });

    genTabManual.addEventListener('click', () => {
      genTabManual.classList.add('active');
      genTabAi.classList.remove('active');
      manualTaskForm.classList.remove('hidden');
      aiGenForm.classList.add('hidden');
    });

    genPhotoInput.addEventListener('change', async (e) => {
      const file = e.target.files[0];
      if (!file) return;
      genErrorText.textContent = '';
      try {
        const res = await compressImageFile(file);
        selectedPhotoBase64 = res.base64;
        selectedPhotoMime = res.mimeType;
        genPhotoPreview.src = res.dataUrl;
        genPhotoPreviewWrap.classList.remove('hidden');
      } catch (err) {
        genErrorText.textContent = '⚠️ ' + err.message;
      }
    });

    document.getElementById('btnRemoveGenPhoto').addEventListener('click', () => {
      selectedPhotoBase64 = '';
      genPhotoInput.value = '';
      genPhotoPreview.src = '';
      genPhotoPreviewWrap.classList.add('hidden');
    });

    aiGenForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      genErrorText.textContent = '';
      const subjectId = genSubjectSelect.value;
      const subject = getSubject(subjectId);
      const level = genLevelSelect.value;
      const count = Number(genCountSelect.value) || 2;
      const textInput = genTextInput.value.trim();

      if (!selectedPhotoBase64 && !textInput) {
        genErrorText.textContent = '⚠️ Bitte wähle ein Foto vom Arbeitsblatt oder füge Text ein.';
        return;
      }

      btnRunAiGen.disabled = true;
      genStatusText.textContent = '⏳ Analysiere Arbeitsblatt & erstelle offene Klausuraufgaben…';
      try {
        const created = await window.WGISpeech.generateTasksFromMaterial({
          subjectId,
          subjectTitle: subject ? subject.title : subjectId,
          level,
          count,
          textInput,
          imageBase64: selectedPhotoBase64,
          imageMimeType: selectedPhotoMime
        });
        const resolvedCh = resolveChapterIdForNewTask(subjectId);
        const createdWithChapter = resolvedCh
          ? created.map((t) => ({ ...t, chapterId: resolvedCh }))
          : created;
        const addedAi = window.WGIStorage.addCustomTasks(subjectId, createdWithChapter);
        // Reset inputs cleanly
        selectedPhotoBase64 = '';
        genPhotoInput.value = '';
        genPhotoPreviewWrap.classList.add('hidden');
        genTextInput.value = '';
        genModal.classList.add('hidden');

        // Jump straight into the newly generated task!
        window.WGIStorage.update({ level: 'all' });
        syncGlobalControls();
        openSubject(subjectId, 'tasks', addedAi[0].id);
        showToast(`✨ ${addedAi.length} neue offene Aufgaben erstellt & automatisch gespeichert!`);
      } catch (err) {
        genErrorText.textContent = '⚠️ ' + (err.message || 'Aufgaben konnten nicht erstellt werden.');
      } finally {
        btnRunAiGen.disabled = false;
        genStatusText.textContent = '';
      }
    });

    manualTaskForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const subjectId = manSubjectSelect.value;
      const level = document.getElementById('manLevelSelect').value;
      const topic = document.getElementById('manTopic').value.trim();
      const title = document.getElementById('manTitle').value.trim();
      const prompt = document.getElementById('manPrompt').value.trim();
      const shortAnswer = document.getElementById('manSolution').value.trim();
      if (!title || !prompt || !shortAnswer) return;

      const isWgi = subjectId === 'wgi';
      const resolvedCh = resolveChapterIdForNewTask(subjectId);
      const newTask = {
        level,
        topic: topic || 'Eigene Aufgabe',
        type: 'open',
        operator: isWgi ? 'Analyze & Explain' : 'Erklären & Lösen Sie',
        title,
        prompt,
        ...(resolvedCh ? { chapterId: resolvedCh } : {}),
        ...(isWgi ? { bilingual: true, cefr: level === 'meister' ? 'C1+' : 'C1', titleDe: title, promptDe: prompt } : {}),
        solution: {
          shortAnswer,
          ...(isWgi ? { shortAnswerDe: shortAnswer } : {}),
          checklist: ['Eigene Antwort sauber strukturiert & mit Musterlösung abgeglichen'],
          steps: ['Aufgabenstellung genau lesen', 'Eigene Lösung frei formulieren / rechnen', 'Mit Musterlösung vergleichen']
        }
      };
      const added = window.WGIStorage.addCustomTasks(subjectId, [newTask]);
      manualTaskForm.reset();
      genModal.classList.add('hidden');
      window.WGIStorage.update({ level: 'all' });
      syncGlobalControls();
      openSubject(subjectId, 'tasks', added[0].id);
      showToast('💾 Eigene Aufgabe gespeichert & synchronisiert!');
    });

    document.addEventListener('wgi:voices-loaded', populateVoiceSelectors);

    window.WGIApp.openCloudModal = openCloudModal;
    window.WGIApp.openGeneratorModal = openGeneratorModal;
  }

  function render() {
    updateFooterStats();
    if (currentView.type === 'subject') {
      renderSubjectView(currentView.subjectId, currentView.chapterId || null);
    } else if (currentView.type === 'plan') {
      renderPlanView();
    } else if (currentView.type === 'review') {
      renderReviewView();
    } else {
      renderHome();
    }
  }

  window.WGIApp = {
    showToast,
    showGlossaryPopover,
    hideGlossaryPopover
  };

  function checkIncomingSyncHash() {
    if (!window.location.hash || !window.location.hash.startsWith('#sync=')) return;
    const code = window.location.hash.slice('#sync='.length);
    if (!code) return;
    try {
      if (confirm('📲 Möchtest du den übertragenen Lernplan & Fortschritt auf diesem Gerät übernehmen?')) {
        window.WGIStorage.decodeAndApplySyncPayload(code);
        showToast('✅ Lernplan & Fortschritt erfolgreich auf dieses Gerät übernommen!');
      }
    } catch (e) {
      showToast('⚠️ Sync-Link konnte nicht gelesen werden.');
    }
    try {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch (e) {}
  }

  checkIncomingSyncHash();
  syncGlobalControls();
  bindGlobalEvents();
  if (window.WGICloud) window.WGICloud.init();
  render();
})();
