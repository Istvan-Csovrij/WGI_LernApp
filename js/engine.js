/* ==========================================================================
   WGIEngine - Interactive Task Renderer, English Context-Decoder & 4-Stage Solutions
   ========================================================================== */
(function () {
  const LEVEL_META = {
    schulniveau: { label: '🟢 Schulniveau', cls: 'badge-schulniveau' },
    schwer: { label: '🟡 Schwer (Klausur)', cls: 'badge-schwer' },
    meister: { label: '🔴 Meister (Abitur)', cls: 'badge-meister' }
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Build interactive English passage with clickable context phrases & toggleable signal highlights
  function renderContextPassage(context) {
    let html = escapeHtml(context.passage || '');

    // Preserve original index before sorting longest-first so click lookup always matches context.phrases[origIdx]
    const tokens = [];
    const indexedPhrases = (context.phrases || [])
      .map((p, origIdx) => ({ p, origIdx }))
      .sort((a, b) => b.p.term.length - a.p.term.length);

    indexedPhrases.forEach(({ p, origIdx }) => {
      const escapedTerm = escapeHtml(p.term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escapedTerm, 'i');
      html = html.replace(regex, (match) => {
        const token = `@@PHRASE_${origIdx}@@`;
        tokens.push({
          token,
          origIdx,
          match
        });
        return token;
      });
    });

    const signals = (context.signals || []).slice().sort((a, b) => b.length - a.length);
    const signalPattern = signals.length
      ? new RegExp(
          `\\b(${signals
            .map((s) => escapeHtml(s).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
            .join('|')})\\b`,
          'gi'
        )
      : null;

    function applySignals(segment) {
      return signalPattern ? segment.replace(signalPattern, '<span class="ctx-signal">$1</span>') : segment;
    }

    // Apply signal highlighting only to non-token text segments first
    html = html
      .split(/(@@PHRASE_\d+@@)/g)
      .map((part) => (/^@@PHRASE_\d+@@$/.test(part) ? part : applySignals(part)))
      .join('');

    // Restore clickable phrase spans (with signal highlight inside if applicable)
    tokens.forEach(({ token, origIdx, match }) => {
      const inner = applySignals(match);
      const replacement = `<span class="ctx-phrase" data-phrase-idx="${origIdx}" tabindex="0" role="button">${inner}</span>`;
      html = html.replace(token, replacement);
    });

    return html
      .split(/\n\n+/)
      .map((para) => `<p>${para.replace(/\n/g, '<br>')}</p>`)
      .join('');
  }

  function renderTask(container, task, options) {
    const { onStatusChange, onNext, onPrev, hasPrev, hasNext, indexLabel } = options;
    const entry = window.WGIStorage.getTaskEntry(task.id);
    const levelInfo = LEVEL_META[task.level] || LEVEL_META.schulniveau;

    const isEnglishTask = Boolean(task.context && task.context.lang === 'en');
    let showSignals = false;
    let showBreakdown = false;
    let showTranslation = false;
    let solutionVisible = false;
    let selectedOption = null;

    function buildHtml() {
      const statusBadge =
        entry.status === 'verstanden'
          ? '<span class="badge badge-schulniveau">✅ Verstanden</span>'
          : entry.status === 'unsicher'
          ? '<span class="badge badge-schwer">🟡 Wiederholen</span>'
          : entry.status === 'nochmal'
          ? '<span class="badge badge-meister">🔴 Nochmal</span>'
          : '';

      const contextHtml = task.context
        ? `
          <div class="context-box ${showSignals ? 'show-signals' : ''}" id="contextBox">
            <div class="context-toolbar">
              <button class="btn btn-secondary btn-sm" id="btnReadContext">🔊 Text vorlesen</button>
              <button class="btn btn-ghost btn-sm" id="btnStopContext">⏹️ Stopp</button>
              <button class="btn btn-secondary btn-sm ${showSignals ? 'active-toggle' : ''}" id="btnToggleSignals">
                🔍 Signalwörter & Logik
              </button>
              ${
                task.context.sentences && task.context.sentences.length
                  ? `<button class="btn btn-secondary btn-sm ${showBreakdown ? 'active-toggle' : ''}" id="btnToggleBreakdown">
                      🧩 Satz-für-Satz knacken
                    </button>`
                  : ''
              }
              ${
                task.context.germanSummary
                  ? `<button class="btn btn-secondary btn-sm ${showTranslation ? 'active-toggle' : ''}" id="btnToggleTranslation">
                      🌐 Kontext-Hilfe (DE)
                    </button>`
                  : ''
              }
            </div>
            <div class="context-passage" id="contextPassage">
              ${renderContextPassage(task.context)}
            </div>
            <div class="signal-legend">
              <span>👆 Gepunktete Wendungen anklicken = Bedeutung <em>im Satz-Zusammenhang</em></span>
              ${showSignals ? '<span>🟡 Markiert = logische Signalwörter (Gegensatz, Ursache, Folge)</span>' : ''}
            </div>
            ${
              showBreakdown && task.context.sentences
                ? `
                  <div class="breakdown-panel">
                    <strong>🧩 Satz-für-Satz-Aufschlüsselung (Textzusammenhang verstehen):</strong>
                    ${task.context.sentences
                      .map(
                        (s, i) => `
                        <div class="breakdown-card">
                          <div class="breakdown-en">
                            <span>${i + 1}. ${escapeHtml(s.en)}</span>
                            <button class="icon-btn-sm btn-speak-sentence" data-sent-idx="${i}" title="Satz vorlesen">🔊</button>
                          </div>
                          <p class="breakdown-logic">🔗 <strong>Struktur / Logik:</strong> ${escapeHtml(s.logic)}</p>
                          <p class="breakdown-de">💡 <strong>Sinn im Kontext:</strong> ${escapeHtml(s.de)}</p>
                        </div>
                      `
                      )
                      .join('')}
                  </div>
                `
                : ''
            }
            ${
              showTranslation && task.context.germanSummary
                ? `
                  <div class="translation-box">
                    <strong>🌐 Sinngemäßer Zusammenhang (Deutsch):</strong><br />
                    ${escapeHtml(task.context.germanSummary)}
                  </div>
                `
                : ''
            }
          </div>
        `
        : '';

      const formulaHtml = task.formula
        ? `<div class="formula-box">${escapeHtml(task.formula)}</div>`
        : '';

      const codeHtml = task.code
        ? `<pre class="code-block"><code>${escapeHtml(task.code)}</code></pre>`
        : '';

      let interactionHtml = '';
      if (task.type === 'mc' && Array.isArray(task.options)) {
        const letters = ['A', 'B', 'C', 'D', 'E'];
        interactionHtml = `
          <div class="mc-options">
            ${task.options
              .map((opt, idx) => {
                let cls = 'mc-option';
                let feedback = '';
                if (selectedOption !== null) {
                  if (idx === task.correctIndex) {
                    cls += ' correct';
                    feedback = `<span class="option-feedback">✅ ${escapeHtml(opt.why || 'Richtige Schlussfolgerung aus dem Zusammenhang.')}</span>`;
                  } else if (idx === selectedOption) {
                    cls += ' wrong';
                    feedback = `<span class="option-feedback">❌ ${escapeHtml(opt.why || 'Hier liegt ein typisches Missverständnis vor.')}</span>`;
                  } else if (opt.why) {
                    feedback = `<span class="option-feedback">ℹ️ ${escapeHtml(opt.why)}</span>`;
                  }
                }
                return `
                  <button class="${cls}" data-opt-idx="${idx}" ${selectedOption !== null ? 'disabled' : ''}>
                    <span class="mc-option-letter">${letters[idx] || idx + 1}</span>
                    <span>
                      <span>${escapeHtml(opt.text)}</span>
                      ${feedback}
                    </span>
                  </button>
                `;
              })
              .join('')}
          </div>
          ${
            !solutionVisible
              ? `<div class="answer-actions">
                  <button class="btn btn-secondary" id="btnRevealSolution">📖 Ausführliche Lösung & Erklärung direkt anzeigen</button>
                </div>`
              : ''
          }
        `;
      } else {
        // Open exam / calculation / comprehension question
        interactionHtml = `
          <div class="open-answer-box">
            <textarea id="openAnswerInput" placeholder="${
              isEnglishTask
                ? 'Schreibe hier deine Antwort / Stichpunkte (auf Englisch oder Deutsch zum Üben)...'
                : 'Notiere hier deinen Rechenweg, deine Stichpunkte oder deine Lösung...'
            }"></textarea>
            <div class="answer-actions">
              <button class="btn btn-primary" id="btnRevealSolution">
                ${solutionVisible ? '📖 Lösung ausblenden' : '📖 Ausführliche Lösung & Checkliste anzeigen'}
              </button>
              <button class="btn btn-secondary btn-sm" id="btnDictateAnswer" title="Antwort einsprechen">
                🎙️ ${isEnglishTask ? 'Auf Englisch sprechen' : 'Einsprechen'}
              </button>
              <button class="btn btn-secondary btn-sm" id="btnAiEvaluate" title="Eigene Antwort von optionalem KI-Tutor prüfen lassen">
                🤖 Antwort prüfen (KI)
              </button>
            </div>
            <div id="aiFeedbackArea"></div>
          </div>
        `;
      }

      const sol = task.solution || {};
      const solutionHtml = solutionVisible
        ? `
          <div class="solution-panel" id="solutionPanel">
            <div class="solution-stage stage-result">
              <h4>✅ 1. Kernantwort / Ergebnis</h4>
              <p style="margin:0; white-space:pre-line;">${escapeHtml(sol.shortAnswer || '')}</p>
              ${
                sol.checklist && sol.checklist.length
                  ? `
                    <div class="checklist-box">
                      <strong style="font-size:0.84rem; color:var(--text-muted); margin-top:6px;">Punkte-Selbstcheck (Was in der Klausur zählt):</strong>
                      ${sol.checklist
                        .map(
                          (item) => `
                          <label class="checklist-item">
                            <input type="checkbox" />
                            <span>${escapeHtml(item)}</span>
                          </label>
                        `
                        )
                        .join('')}
                    </div>
                  `
                  : ''
              }
            </div>

            <div class="solution-stage stage-steps">
              <h4>🧭 2. Schritt-für-Schritt-Lösungsweg</h4>
              <ol class="step-list">
                ${(sol.steps || []).map((st) => `<li>${escapeHtml(st)}</li>`).join('')}
              </ol>
            </div>

            ${
              sol.contextAnalysis
                ? `
                  <div class="solution-stage stage-context">
                    <h4>🔗 3. Textzusammenhang, Logik & Sprachhilfe</h4>
                    <p style="margin:0; color:var(--text-soft); white-space:pre-line;">${escapeHtml(sol.contextAnalysis)}</p>
                    ${
                      sol.usefulPhrases && sol.usefulPhrases.length
                        ? `
                          <div style="margin-top:10px;">
                            <strong style="font-size:0.83rem; color:var(--text-muted);">🗣️ Klausur-Satzbausteine (anklicken zum Anhören):</strong>
                            <div class="phrase-chips">
                              ${sol.usefulPhrases
                                .map(
                                  (ph, idx) => `
                                  <button class="phrase-chip" data-useful-idx="${idx}" title="Anhören">
                                    <span>🔊</span>
                                    <span>${escapeHtml(ph)}</span>
                                  </button>
                                `
                                )
                                .join('')}
                            </div>
                          </div>
                        `
                        : ''
                    }
                  </div>
                `
                : ''
            }

            ${
              sol.examTrap
                ? `
                  <div class="solution-stage stage-trap">
                    <h4>⚠️ 4. Typische Klausurfalle („Darauf achten!“)</h4>
                    <p style="margin:0; color:var(--text-soft);">${escapeHtml(sol.examTrap)}</p>
                  </div>
                `
                : ''
            }
          </div>
        `
        : '';

      return `
        <article class="task-card">
          <div class="task-meta-row">
            <div class="badges-row">
              <span class="badge ${levelInfo.cls}">${levelInfo.label}</span>
              ${task.cefr ? `<span class="badge badge-type">CEFR ${escapeHtml(task.cefr)}</span>` : ''}
              <span class="badge badge-type">${escapeHtml(task.topic)}</span>
              ${task.operator ? `<span class="badge badge-operator">Operator: ${escapeHtml(task.operator)}</span>` : ''}
              ${task.tools ? `<span class="badge">${escapeHtml(task.tools)}</span>` : ''}
              ${statusBadge}
            </div>
            <div class="badges-row">
              <span class="muted-text" style="margin:0;">${escapeHtml(indexLabel || '')}</span>
              <button class="btn btn-ghost btn-sm" id="btnBookmarkTask" title="Auf Merkliste setzen">
                ${entry.bookmarked ? '⭐ Gemerkt' : '☆ Merken'}
              </button>
            </div>
          </div>

          <h2 class="task-title">${escapeHtml(task.title)}</h2>
          ${contextHtml}
          ${formulaHtml}
          ${codeHtml}
          <p class="question-prompt">${escapeHtml(task.prompt)}</p>
          ${interactionHtml}
          ${solutionHtml}

          <div class="rating-bar">
            <div class="rating-buttons">
              <button class="btn btn-sm ${entry.status === 'verstanden' ? 'btn-success' : 'btn-secondary'}" data-rate="verstanden">
                ✅ Sicher verstanden
              </button>
              <button class="btn btn-sm ${entry.status === 'unsicher' ? 'btn-warn' : 'btn-secondary'}" data-rate="unsicher">
                🟡 Unsicher (wiederholen)
              </button>
              <button class="btn btn-sm ${entry.status === 'nochmal' ? 'btn-danger' : 'btn-secondary'}" data-rate="nochmal">
                🔴 Nochmal üben
              </button>
            </div>
            <div class="rating-buttons">
              <button class="btn btn-ghost btn-sm" id="btnPrevTask" ${hasPrev ? '' : 'disabled'}>← Zurück</button>
              <button class="btn btn-primary btn-sm" id="btnNextTask" ${hasNext ? '' : 'disabled'}>Nächste →</button>
            </div>
          </div>
        </article>
      `;
    }

    function mount() {
      const savedDraft = container.querySelector('#openAnswerInput')?.value || '';
      container.innerHTML = buildHtml();
      const textarea = container.querySelector('#openAnswerInput');
      if (textarea && savedDraft) textarea.value = savedDraft;

      // Context buttons
      const btnRead = container.querySelector('#btnReadContext');
      if (btnRead) {
        btnRead.addEventListener('click', () => {
          window.WGISpeech.speak(task.context.passage, task.context.lang === 'de' ? 'de-DE' : 'en-GB');
        });
      }

      const btnStop = container.querySelector('#btnStopContext');
      if (btnStop) {
        btnStop.addEventListener('click', () => window.WGISpeech.stop());
      }

      const btnSig = container.querySelector('#btnToggleSignals');
      if (btnSig) {
        btnSig.addEventListener('click', () => {
          showSignals = !showSignals;
          mount();
        });
      }

      const btnBreak = container.querySelector('#btnToggleBreakdown');
      if (btnBreak) {
        btnBreak.addEventListener('click', () => {
          showBreakdown = !showBreakdown;
          mount();
        });
      }

      const btnTrans = container.querySelector('#btnToggleTranslation');
      if (btnTrans) {
        btnTrans.addEventListener('click', () => {
          showTranslation = !showTranslation;
          mount();
        });
      }

      // Clickable context phrases popover
      container.querySelectorAll('.ctx-phrase').forEach((el) => {
        const openPhrase = (ev) => {
          const idx = Number(el.getAttribute('data-phrase-idx'));
          const phrase = task.context.phrases[idx];
          if (phrase && window.WGIApp && window.WGIApp.showGlossaryPopover) {
            window.WGIApp.showGlossaryPopover(phrase, el, task.context.lang === 'de' ? 'de-DE' : 'en-GB');
          }
          ev.stopPropagation();
        };
        el.addEventListener('click', openPhrase);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openPhrase(e);
          }
        });
      });

      // Speak individual breakdown sentences
      container.querySelectorAll('.btn-speak-sentence').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-sent-idx'));
          const sent = task.context.sentences[idx];
          if (sent) window.WGISpeech.speak(sent.en, 'en-GB');
        });
      });

      // MC Options
      container.querySelectorAll('.mc-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedOption = Number(btn.getAttribute('data-opt-idx'));
          solutionVisible = true;
          mount();
        });
      });

      // Reveal Solution
      const btnReveal = container.querySelector('#btnRevealSolution');
      if (btnReveal) {
        btnReveal.addEventListener('click', () => {
          solutionVisible = !solutionVisible;
          mount();
        });
      }

      // Speak useful exam phrases
      container.querySelectorAll('.phrase-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          const idx = Number(chip.getAttribute('data-useful-idx'));
          const phrase = task.solution.usefulPhrases[idx];
          if (phrase) window.WGISpeech.speak(phrase, isEnglishTask ? 'en-GB' : 'de-DE');
        });
      });

      // Dictation for open answers
      const btnDictate = container.querySelector('#btnDictateAnswer');
      if (btnDictate && textarea) {
        btnDictate.addEventListener('click', () => {
          btnDictate.textContent = '🎙️ Hört zu...';
          window.WGISpeech.startListening({
            lang: isEnglishTask ? 'en-GB' : 'de-DE',
            onResult: (text) => {
              textarea.value = text;
            },
            onEnd: () => {
              btnDictate.textContent = isEnglishTask ? '🎙️ Auf Englisch sprechen' : '🎙️ Einsprechen';
            },
            onError: (msg) => {
              btnDictate.textContent = isEnglishTask ? '🎙️ Auf Englisch sprechen' : '🎙️ Einsprechen';
              if (window.WGIApp) window.WGIApp.showToast(msg);
            }
          });
        });
      }

      // Optional AI evaluation
      const btnAi = container.querySelector('#btnAiEvaluate');
      if (btnAi && textarea) {
        btnAi.addEventListener('click', async () => {
          const feedbackArea = container.querySelector('#aiFeedbackArea');
          const userAnswer = textarea.value.trim();
          if (!userAnswer) {
            if (window.WGIApp) window.WGIApp.showToast('Bitte schreibe oder sprich zuerst eine kurze Antwort.');
            return;
          }
          if (!window.WGISpeech.hasAiKey()) {
            feedbackArea.innerHTML = `<div class="ai-box">🤖 <strong>Hinweis:</strong> Der optionale KI-Tutor ist noch nicht aktiviert. Du kannst ihn jederzeit kostenlos über <strong>⚙️ Einstellungen</strong> mit einem eigenen Gemini API-Key einschalten – oder sofort die ausführliche Musterlösung & Checkliste unten nutzen.</div>`;
            return;
          }
          feedbackArea.innerHTML = `<div class="ai-box">🤖 Prüfe deine Antwort auf Inhalt, Zusammenhang und Fachsprache...</div>`;
          try {
            const prompt = [
              'Du bist ein freundlicher, klarer Tutor für eine Schülerin der 12. Klasse (J1) am Wirtschaftsgymnasium Profil Internationale Wirtschaft (Baden-Württemberg).',
              isEnglishTask ? 'Zielniveau Englisch: mindestens CEFR C1 (akademisches Wirtschaftsenglisch, präzise Konnektoren, sachliches Register, keine Germanismen).' : '',
              `Aufgabe: ${task.title}`,
              task.context ? `Ausgangstext: ${task.context.passage}` : '',
              `Fragestellung: ${task.prompt}`,
              `Musterlösung: ${task.solution.shortAnswer}`,
              `Antwort der Schülerin: ${userAnswer}`,
              'Gib kurzes, ermutigendes Feedback auf Deutsch: 1) Was ist inhaltlich & im Zusammenhang schon richtig? 2) Wo fehlt noch Tiefe oder war ein C1-Ausdruck im Text missverständlich? 3) Ein konkreter C1-Formulierungsvorschlag auf Englisch (falls Englisch-Aufgabe) bzw. Verbesserungstipp.'
            ].filter(Boolean).join('\n\n');
            const reply = await window.WGISpeech.askAiTutor(prompt);
            feedbackArea.innerHTML = `<div class="ai-box">🤖 <strong>KI-Tutor Feedback:</strong>\n\n${escapeHtml(reply)}</div>`;
          } catch (err) {
            feedbackArea.innerHTML = `<div class="ai-box">⚠️ ${escapeHtml(err.message)}</div>`;
          }
        });
      }

      // Bookmark
      const btnBm = container.querySelector('#btnBookmarkTask');
      if (btnBm) {
        btnBm.addEventListener('click', () => {
          entry.bookmarked = window.WGIStorage.toggleBookmark(task.id);
          mount();
          if (onStatusChange) onStatusChange();
        });
      }

      // Self-rating
      container.querySelectorAll('[data-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const newStatus = btn.getAttribute('data-rate');
          window.WGIStorage.setTaskStatus(task.id, newStatus);
          entry.status = newStatus;
          mount();
          if (onStatusChange) onStatusChange();
          if (window.WGIApp) {
            const labels = {
              verstanden: 'Super! Als „Sicher verstanden“ gespeichert.',
              unsicher: 'Auf deine Wiederholungsliste gesetzt.',
              nochmal: 'Im Schwächen-Radar vorgemerkt.'
            };
            window.WGIApp.showToast(labels[newStatus] || 'Gespeichert.');
          }
        });
      });

      // Prev / Next
      const btnPrev = container.querySelector('#btnPrevTask');
      if (btnPrev && onPrev) btnPrev.addEventListener('click', onPrev);
      const btnNext = container.querySelector('#btnNextTask');
      if (btnNext && onNext) btnNext.addEventListener('click', onNext);
    }

    mount();
  }

  window.WGIEngine = {
    LEVEL_META,
    escapeHtml,
    renderContextPassage,
    renderTask
  };
})();
