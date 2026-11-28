/* ==========================================================================
   WGIEngine - Interactive Task Renderer, C1 English Context-Decoder & 4-Stage Solutions
   Supports 100% English Immersion Mode for WGI with 1-Click German Support Toggle.
   ========================================================================== */
(function () {
  const LEVEL_META = {
    schulniveau: { label: '🟢 Schulniveau', labelEn: '🟢 School Level', cls: 'badge-schulniveau' },
    schwer: { label: '🟡 Schwer (Klausur)', labelEn: '🟡 Hard (Exam)', cls: 'badge-schwer' },
    meister: { label: '🔴 Meister (Abitur)', labelEn: '🔴 Master (C1+)', cls: 'badge-meister' }
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Build interactive passage with clickable context phrases & toggleable signal highlights
  function renderContextPassage(context) {
    let html = escapeHtml(context.passage || '');

    const tokens = [];
    const indexedPhrases = (context.phrases || [])
      .map((p, origIdx) => ({ p, origIdx }))
      .sort((a, b) => b.p.term.length - a.p.term.length);

    indexedPhrases.forEach(({ p, origIdx }) => {
      const escapedTerm = escapeHtml(p.term).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      const regex = new RegExp(escapedTerm, 'i');
      html = html.replace(regex, (match) => {
        const token = `@@PHRASE_${origIdx}@@`;
        tokens.push({ token, origIdx, match });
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

    html = html
      .split(/(@@PHRASE_\d+@@)/g)
      .map((part) => (/^@@PHRASE_\d+@@$/.test(part) ? part : applySignals(part)))
      .join('');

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
    const { onStatusChange, onNext, onPrev, hasPrev, hasNext, indexLabel, englishOnlyMode, onToggleWgiLang, onDeleteCustomTask } = options;
    const entry = window.WGIStorage.getTaskEntry(task.id);
    const levelInfo = LEVEL_META[task.level] || LEVEL_META.schulniveau;

    const isEnglishTask = Boolean(task.context && task.context.lang === 'en') || Boolean(task.bilingual);
    // When in WGI English-only mode (default for WGI!), all UI, questions & solutions render in English.
    // When user clicks the German help toggle, German translations/explanations are shown.
    const enUI = Boolean(englishOnlyMode);
    const showDeHelp = isEnglishTask && !enUI;

    let showSignals = false;
    let showBreakdown = false;
    let solutionVisible = false;
    let activeSolTab = 'result'; // 'result' | 'steps' | 'context' | 'trap' | 'all'
    let selectedOption = null;

    function pick(enVal, deVal) {
      if (enUI) return enVal || deVal || '';
      return deVal || enVal || '';
    }

    function buildHtml() {
      const statusBadge =
        entry.status === 'verstanden'
          ? `<span class="badge badge-schulniveau">${enUI ? '✅ Mastered' : '✅ Verstanden'}</span>`
          : entry.status === 'unsicher'
          ? `<span class="badge badge-schwer">${enUI ? '🟡 Review' : '🟡 Wiederholen'}</span>`
          : entry.status === 'nochmal'
          ? `<span class="badge badge-meister">${enUI ? '🔴 Practice Again' : '🔴 Nochmal'}</span>`
          : '';

      const titleText = pick(task.title, task.titleDe);
      const promptText = pick(task.prompt, task.promptDe);

      const contextHtml = task.context
        ? `
          <div class="context-box ${showSignals ? 'show-signals' : ''}" id="contextBox">
            <div class="context-toolbar">
              <button class="btn btn-secondary btn-sm" id="btnReadContext">
                🔊 ${enUI ? 'Read Aloud' : 'Text vorlesen'}
              </button>
              <button class="btn btn-ghost btn-sm" id="btnStopContext">
                ⏹️ ${enUI ? 'Stop' : 'Stopp'}
              </button>
              <button class="btn btn-secondary btn-sm ${showSignals ? 'active-toggle' : ''}" id="btnToggleSignals">
                🔍 ${enUI ? 'Signal Words & Logic' : 'Signalwörter & Logik'}
              </button>
              ${
                task.context.sentences && task.context.sentences.length
                  ? `<button class="btn btn-secondary btn-sm ${showBreakdown ? 'active-toggle' : ''}" id="btnToggleBreakdown">
                      🧩 ${enUI ? 'Break Down Sentences' : 'Satz-für-Satz knacken'}
                    </button>`
                  : ''
              }
              ${
                isEnglishTask && onToggleWgiLang
                  ? `<button class="btn btn-sm ${showDeHelp ? 'btn-warn' : 'btn-secondary'}" id="btnInlineLangToggle">
                      ${showDeHelp ? '🇬🇧 Back to English Only' : '🇩🇪 Show German Help'}
                    </button>`
                  : ''
              }
            </div>
            <div class="context-passage" id="contextPassage">
              ${renderContextPassage(task.context)}
            </div>
            <div class="signal-legend">
              <span>👆 ${
                enUI
                  ? 'Click any dotted expression for its exact meaning in context'
                  : 'Gepunktete Wendungen anklicken = Bedeutung im Satz-Zusammenhang'
              }</span>
              ${
                showSignals
                  ? `<span>🟡 ${
                      enUI
                        ? 'Highlighted = logical connectors (contrast, cause, effect, stance)'
                        : 'Markiert = logische Signalwörter (Gegensatz, Ursache, Folge)'
                    }</span>`
                  : ''
              }
            </div>
            ${
              showBreakdown && task.context.sentences
                ? `
                  <div class="breakdown-panel">
                    <strong>🧩 ${
                      enUI
                        ? 'Sentence-by-Sentence Logic Breakdown:'
                        : 'Satz-für-Satz-Aufschlüsselung (Textzusammenhang):'
                    }</strong>
                    ${task.context.sentences
                      .map(
                        (s, i) => `
                        <div class="breakdown-card">
                          <div class="breakdown-en">
                            <span>${i + 1}. ${escapeHtml(s.en)}</span>
                            <button class="icon-btn-sm btn-speak-sentence" data-sent-idx="${i}" title="${enUI ? 'Listen' : 'Satz vorlesen'}">🔊</button>
                          </div>
                          <p class="breakdown-logic">🔗 <strong>${enUI ? 'Structure / Logic:' : 'Struktur / Logik:'}</strong> ${escapeHtml(pick(s.logicEn, s.logic))}</p>
                          <p class="breakdown-de">💡 <strong>${enUI ? 'Paraphrase in Context:' : 'Sinn im Kontext:'}</strong> ${escapeHtml(pick(s.enParaphrase, s.de))}</p>
                        </div>
                      `
                      )
                      .join('')}
                  </div>
                `
                : ''
            }
            ${
              showDeHelp && task.context.germanSummary
                ? `
                  <div class="translation-box">
                    <strong>🇩🇪 Deutsche Kontext-Hilfe (Sinngemäßer Zusammenhang):</strong><br />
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
                const optText = pick(opt.text, opt.textDe);
                const optWhy = pick(opt.why, opt.whyDe);
                if (selectedOption !== null) {
                  if (idx === task.correctIndex) {
                    cls += ' correct';
                    feedback = `<span class="option-feedback">✅ ${escapeHtml(optWhy || (enUI ? 'Correct conclusion from the text.' : 'Richtige Schlussfolgerung aus dem Zusammenhang.'))}</span>`;
                  } else if (idx === selectedOption) {
                    cls += ' wrong';
                    feedback = `<span class="option-feedback">❌ ${escapeHtml(optWhy || (enUI ? 'Common misinterpretation.' : 'Typisches Missverständnis.'))}</span>`;
                  } else if (optWhy) {
                    feedback = `<span class="option-feedback">ℹ️ ${escapeHtml(optWhy)}</span>`;
                  }
                }
                return `
                  <button class="${cls}" data-opt-idx="${idx}" ${selectedOption !== null ? 'disabled' : ''}>
                    <span class="mc-option-letter">${letters[idx] || idx + 1}</span>
                    <span>
                      <span>${escapeHtml(optText)}</span>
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
                  <button class="btn btn-secondary" id="btnRevealSolution">
                    📖 ${enUI ? 'Show Detailed Solution & Explanation' : 'Ausführliche Lösung & Erklärung direkt anzeigen'}
                  </button>
                </div>`
              : ''
          }
        `;
      } else {
        interactionHtml = `
          <div class="open-answer-box">
            <textarea id="openAnswerInput" placeholder="${
              enUI
                ? 'Write your structured C1 answer or key bullet points in English...'
                : isEnglishTask
                ? 'Schreibe hier deine Antwort / Stichpunkte (auf Englisch – deutsche Hilfe ist aktiv)...'
                : 'Notiere hier deinen Rechenweg, deine Stichpunkte oder deine Lösung...'
            }"></textarea>
            <div class="answer-actions">
              <button class="btn btn-primary" id="btnRevealSolution">
                ${
                  solutionVisible
                    ? enUI ? '📖 Hide Solution' : '📖 Lösung ausblenden'
                    : enUI ? '📖 Show Detailed Solution & Checklist' : '📖 Ausführliche Lösung & Checkliste anzeigen'
                }
              </button>
              <button class="btn btn-secondary btn-sm" id="btnDictateAnswer" title="${enUI ? 'Dictate answer' : 'Antwort einsprechen'}">
                🎙️ ${enUI ? 'Speak in English' : isEnglishTask ? 'Auf Englisch sprechen' : 'Einsprechen'}
              </button>
              <button class="btn btn-secondary btn-sm" id="btnAiEvaluate" title="${enUI ? 'Optional AI Tutor feedback' : 'Eigene Antwort von optionalem KI-Tutor prüfen lassen'}">
                🤖 ${enUI ? 'Check Answer (AI)' : 'Antwort prüfen (KI)'}
              </button>
            </div>
            <div id="aiFeedbackArea"></div>
          </div>
        `;
      }

      const sol = task.solution || {};
      const solShort = pick(sol.shortAnswer, sol.shortAnswerDe);
      const solChecklist = enUI ? (sol.checklist || sol.checklistDe) : (sol.checklistDe || sol.checklist);
      const solSteps = enUI ? (sol.steps || sol.stepsDe || []) : (sol.stepsDe || sol.steps || []);
      const solContext = pick(sol.contextAnalysis, sol.contextAnalysisDe);
      const solTrap = pick(sol.examTrap, sol.examTrapDe);

      const showStage = (key) => activeSolTab === 'all' || activeSolTab === key;

      const resultStageHtml = `
        <div class="solution-stage stage-result">
          <h4>✅ ${enUI ? 'Model Answer / Key Result' : 'Musterlösung / Ergebnis'}</h4>
          <p style="margin:0; white-space:pre-line;">${escapeHtml(solShort)}</p>
          ${
            solChecklist && solChecklist.length
              ? `
                <details class="checklist-details">
                  <summary>☑️ ${
                    enUI
                      ? `Self-Check Criteria (${solChecklist.length} points – click to tick off)`
                      : `Punkte-Selbstcheck (${solChecklist.length} Kriterien – zum Abhaken aufklappen)`
                  }</summary>
                  <div class="checklist-box">
                    ${solChecklist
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
                </details>
              `
              : ''
          }
        </div>
      `;

      const stepsStageHtml = `
        <div class="solution-stage stage-steps">
          <h4>🧭 ${enUI ? 'Step-by-Step Reasoning' : 'Schritt-für-Schritt-Lösungsweg'}</h4>
          <ol class="step-list">
            ${solSteps
              .map(
                (st, i) => `<li><span class="step-num">${i + 1}</span><span>${escapeHtml(st)}</span></li>`
              )
              .join('')}
          </ol>
        </div>
      `;

      const contextStageHtml = solContext
        ? `
          <div class="solution-stage stage-context">
            <h4>🔗 ${enUI ? 'Context, Text Logic & C1 Phrasing' : 'Textzusammenhang, Logik & Sprachhilfe'}</h4>
            <p style="margin:0; color:var(--text-soft); white-space:pre-line;">${escapeHtml(solContext)}</p>
            ${
              sol.usefulPhrases && sol.usefulPhrases.length
                ? `
                  <div style="margin-top:12px;">
                    <strong style="font-size:0.83rem; color:var(--text-muted);">
                      🗣️ ${enUI ? 'C1 Exam Phrasing (click to listen / click again to stop):' : 'C1 Klausur-Satzbausteine (anklicken zum Anhören / Stoppen):'}
                    </strong>
                    <div class="phrase-chips">
                      ${sol.usefulPhrases
                        .map(
                          (ph, idx) => `
                          <button class="phrase-chip" data-useful-idx="${idx}" title="${enUI ? 'Listen / Stop' : 'Anhören / Stoppen'}">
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
        : '';

      const trapStageHtml = solTrap
        ? `
          <div class="solution-stage stage-trap">
            <h4>⚠️ ${enUI ? 'Typical Exam Trap (Watch Out!)' : 'Typische Klausurfalle („Darauf achten!“)'}</h4>
            <p style="margin:0; color:var(--text-soft);">${escapeHtml(solTrap)}</p>
          </div>
        `
        : '';

      const solutionHtml = solutionVisible
        ? `
          <div class="solution-panel" id="solutionPanel">
            <div class="solution-tabs-bar">
              <div class="solution-tabs" role="tablist">
                <button type="button" class="sol-tab-btn ${activeSolTab === 'result' ? 'active' : ''}" data-sol-tab="result">
                  ✅ ${enUI ? '1. Answer' : '1. Lösung'}
                </button>
                <button type="button" class="sol-tab-btn ${activeSolTab === 'steps' ? 'active' : ''}" data-sol-tab="steps">
                  🧭 ${enUI ? '2. Steps' : '2. Rechen-/Lösungsweg'}
                </button>
                ${
                  solContext
                    ? `<button type="button" class="sol-tab-btn ${activeSolTab === 'context' ? 'active' : ''}" data-sol-tab="context">
                        🔗 ${enUI ? '3. Context & C1' : '3. Zusammenhang'}
                      </button>`
                    : ''
                }
                ${
                  solTrap
                    ? `<button type="button" class="sol-tab-btn ${activeSolTab === 'trap' ? 'active' : ''}" data-sol-tab="trap">
                        ⚠️ ${enUI ? '4. Exam Trap' : '4. Klausurfalle'}
                      </button>`
                    : ''
                }
              </div>
              <button type="button" class="sol-tab-btn ${activeSolTab === 'all' ? 'active' : ''}" data-sol-tab="all">
                📑 ${enUI ? 'Show All' : 'Alle zeigen'}
              </button>
            </div>
            ${showStage('result') ? resultStageHtml : ''}
            ${showStage('steps') ? stepsStageHtml : ''}
            ${showStage('context') ? contextStageHtml : ''}
            ${showStage('trap') ? trapStageHtml : ''}
          </div>
        `
        : '';

      return `
        <article class="task-card">
          <div class="task-meta-row">
            <div class="badges-row">
              <span class="badge ${levelInfo.cls}">${enUI ? levelInfo.labelEn : levelInfo.label}</span>
              ${task.cefr ? `<span class="badge badge-type">CEFR ${escapeHtml(task.cefr)}</span>` : ''}
              <span class="badge badge-type">${escapeHtml(task.topic)}</span>
              ${task.operator ? `<span class="badge badge-operator">Operator: ${escapeHtml(task.operator)}</span>` : ''}
              ${task.tools ? `<span class="badge">${escapeHtml(task.tools)}</span>` : ''}
              ${statusBadge}
            </div>
            <div class="badges-row">
              <span class="muted-text" style="margin:0;">${escapeHtml(indexLabel || '')}</span>
              ${
                task.isCustomTask
                  ? `<span class="badge badge-schulniveau">✨ ${enUI ? 'My Task' : 'Eigene'}</span>`
                  : ''
              }
              <button class="btn btn-ghost btn-sm" id="btnBookmarkTask" title="${enUI ? 'Bookmark task' : 'Auf Merkliste setzen'}">
                ${entry.bookmarked ? (enUI ? '⭐ Saved' : '⭐ Gemerkt') : (enUI ? '☆ Save' : '☆ Merken')}
              </button>
              ${
                task.isCustomTask && onDeleteCustomTask
                  ? `<button class="btn btn-ghost btn-sm" id="btnDeleteCustomTask" title="${enUI ? 'Delete custom task' : 'Eigene Aufgabe löschen'}">🗑️</button>`
                  : ''
              }
            </div>
          </div>

          <h2 class="task-title">${escapeHtml(titleText)}</h2>
          ${contextHtml}
          ${formulaHtml}
          ${codeHtml}
          <p class="question-prompt">${escapeHtml(promptText)}</p>
          ${interactionHtml}
          ${solutionHtml}

          <div class="rating-bar">
            <div class="rating-buttons">
              <button class="btn btn-sm ${entry.status === 'verstanden' ? 'btn-success' : 'btn-secondary'}" data-rate="verstanden">
                ${enUI ? '✅ Fully Understood' : '✅ Sicher verstanden'}
              </button>
              <button class="btn btn-sm ${entry.status === 'unsicher' ? 'btn-warn' : 'btn-secondary'}" data-rate="unsicher">
                ${enUI ? '🟡 Unsure (Review)' : '🟡 Unsicher (wiederholen)'}
              </button>
              <button class="btn btn-sm ${entry.status === 'nochmal' ? 'btn-danger' : 'btn-secondary'}" data-rate="nochmal">
                ${enUI ? '🔴 Practice Again' : '🔴 Nochmal üben'}
              </button>
            </div>
            <div class="rating-buttons">
              <button class="btn btn-ghost btn-sm" id="btnPrevTask" ${hasPrev ? '' : 'disabled'}>← ${enUI ? 'Previous' : 'Zurück'}</button>
              <button class="btn btn-primary btn-sm" id="btnNextTask" ${hasNext ? '' : 'disabled'}>${enUI ? 'Next' : 'Nächste'} →</button>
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

      const btnInlineLang = container.querySelector('#btnInlineLangToggle');
      if (btnInlineLang && onToggleWgiLang) {
        btnInlineLang.addEventListener('click', () => onToggleWgiLang());
      }

      // Clickable context phrases popover (English in English-only mode, German when German Help is enabled)
      container.querySelectorAll('.ctx-phrase').forEach((el) => {
        const openPhrase = (ev) => {
          const idx = Number(el.getAttribute('data-phrase-idx'));
          const raw = task.context.phrases[idx];
          if (raw && window.WGIApp && window.WGIApp.showGlossaryPopover) {
            const phraseForLang = {
              term: raw.term,
              role: pick(raw.roleEn, raw.role),
              meaning: pick(raw.meaningEn, raw.meaning),
              context: pick(raw.contextEn, raw.context)
            };
            window.WGIApp.showGlossaryPopover(phraseForLang, el, task.context.lang === 'de' ? 'de-DE' : 'en-GB');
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

      container.querySelectorAll('.btn-speak-sentence').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.getAttribute('data-sent-idx'));
          const sent = task.context.sentences[idx];
          if (sent) window.WGISpeech.speak(sent.en, 'en-GB');
        });
      });

      container.querySelectorAll('.mc-option').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedOption = Number(btn.getAttribute('data-opt-idx'));
          solutionVisible = true;
          mount();
        });
      });

      const btnReveal = container.querySelector('#btnRevealSolution');
      if (btnReveal) {
        btnReveal.addEventListener('click', () => {
          solutionVisible = !solutionVisible;
          if (solutionVisible) activeSolTab = 'result';
          mount();
        });
      }

      container.querySelectorAll('[data-sol-tab]').forEach((tabBtn) => {
        tabBtn.addEventListener('click', () => {
          activeSolTab = tabBtn.getAttribute('data-sol-tab');
          mount();
        });
      });

      container.querySelectorAll('.phrase-chip').forEach((chip) => {
        chip.addEventListener('click', () => {
          const idx = Number(chip.getAttribute('data-useful-idx'));
          const phrase = task.solution.usefulPhrases[idx];
          if (!phrase) return;
          if (window.WGISpeech.isSpeaking && window.WGISpeech.isSpeaking() && chip.dataset.playing === '1') {
            window.WGISpeech.stop();
            chip.dataset.playing = '0';
          } else {
            container.querySelectorAll('.phrase-chip').forEach((c) => { c.dataset.playing = '0'; });
            chip.dataset.playing = '1';
            window.WGISpeech.speak(phrase, isEnglishTask ? 'en-GB' : 'de-DE');
          }
        });
      });

      const btnDictate = container.querySelector('#btnDictateAnswer');
      if (btnDictate && textarea) {
        btnDictate.addEventListener('click', () => {
          btnDictate.textContent = enUI ? '🎙️ Listening...' : '🎙️ Hört zu...';
          window.WGISpeech.startListening({
            lang: isEnglishTask ? 'en-GB' : 'de-DE',
            onResult: (text) => {
              textarea.value = text;
            },
            onEnd: () => {
              btnDictate.textContent = enUI
                ? '🎙️ Speak in English'
                : isEnglishTask
                ? '🎙️ Auf Englisch sprechen'
                : '🎙️ Einsprechen';
            },
            onError: (msg) => {
              btnDictate.textContent = enUI
                ? '🎙️ Speak in English'
                : isEnglishTask
                ? '🎙️ Auf Englisch sprechen'
                : '🎙️ Einsprechen';
              if (window.WGIApp) window.WGIApp.showToast(msg);
            }
          });
        });
      }

      const btnAi = container.querySelector('#btnAiEvaluate');
      if (btnAi && textarea) {
        btnAi.addEventListener('click', async () => {
          const feedbackArea = container.querySelector('#aiFeedbackArea');
          const userAnswer = textarea.value.trim();
          if (!userAnswer) {
            if (window.WGIApp) {
              window.WGIApp.showToast(
                enUI ? 'Please write or speak a short answer first.' : 'Bitte schreibe oder sprich zuerst eine kurze Antwort.'
              );
            }
            return;
          }
          if (!window.WGISpeech.hasAiKey()) {
            feedbackArea.innerHTML = `<div class="ai-box">🤖 <strong>${enUI ? 'Note:' : 'Hinweis:'}</strong> ${
              enUI
                ? 'The optional AI Tutor is not activated yet. You can add your own Gemini API key in ⚙️ Settings anytime—or use the detailed model answer & checklist below.'
                : 'Der optionale KI-Tutor ist noch nicht aktiviert. Du kannst ihn jederzeit über ⚙️ Einstellungen mit einem eigenen Gemini API-Key einschalten – oder sofort die ausführliche Musterlösung & Checkliste unten nutzen.'
            }</div>`;
            return;
          }
          feedbackArea.innerHTML = `<div class="ai-box">🤖 ${
            enUI ? 'Evaluating your answer for C1 accuracy, logic and context...' : 'Prüfe deine Antwort auf Inhalt, Zusammenhang und Fachsprache...'
          }</div>`;
          try {
            const prompt = [
              enUI
                ? 'You are a supportive, clear C1/C1+ International Business tutor for a 12th-grade German Wirtschaftsgymnasium (WGI) student. Respond in clear C1 English.'
                : 'Du bist ein freundlicher, klarer Tutor für eine Schülerin der 12. Klasse (J1) am Wirtschaftsgymnasium Profil Internationale Wirtschaft (Baden-Württemberg). Antworte auf Deutsch.',
              isEnglishTask
                ? 'Target English level: at least CEFR C1 (academic business register, logical connectors, precision, no Germanisms).'
                : '',
              `Task: ${task.title}`,
              task.context ? `Source passage: ${task.context.passage}` : '',
              `Question: ${task.prompt}`,
              `Model answer: ${task.solution.shortAnswer}`,
              `Student answer: ${userAnswer}`,
              enUI
                ? 'Give concise feedback: 1) What is already strong? 2) What content/context detail is missing? 3) One polished C1 sentence suggestion.'
                : 'Gib kurzes, ermutigendes Feedback auf Deutsch: 1) Was ist inhaltlich & im Zusammenhang schon richtig? 2) Wo fehlt noch Tiefe oder war ein C1-Ausdruck missverständlich? 3) Ein konkreter C1-Formulierungsvorschlag auf Englisch.'
            ]
              .filter(Boolean)
              .join('\n\n');
            const reply = await window.WGISpeech.askAiTutor(prompt);
            feedbackArea.innerHTML = `<div class="ai-box">🤖 <strong>${enUI ? 'AI Tutor Feedback:' : 'KI-Tutor Feedback:'}</strong>\n\n${escapeHtml(reply)}</div>`;
          } catch (err) {
            feedbackArea.innerHTML = `<div class="ai-box">⚠️ ${escapeHtml(err.message)}</div>`;
          }
        });
      }

      const btnBm = container.querySelector('#btnBookmarkTask');
      if (btnBm) {
        btnBm.addEventListener('click', () => {
          entry.bookmarked = window.WGIStorage.toggleBookmark(task.id);
          mount();
          if (onStatusChange) onStatusChange();
        });
      }

      const btnDelCustom = container.querySelector('#btnDeleteCustomTask');
      if (btnDelCustom && onDeleteCustomTask) {
        btnDelCustom.addEventListener('click', () => {
          if (confirm(enUI ? 'Delete this custom task?' : 'Diese eigene Aufgabe wirklich löschen?')) {
            onDeleteCustomTask(task.id);
          }
        });
      }

      container.querySelectorAll('[data-rate]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const newStatus = btn.getAttribute('data-rate');
          window.WGIStorage.setTaskStatus(task.id, newStatus);
          entry.status = newStatus;
          mount();
          if (onStatusChange) onStatusChange();
          if (window.WGIApp) {
            const labels = enUI
              ? {
                  verstanden: 'Saved as “Fully Understood”.',
                  unsicher: 'Added to your review radar.',
                  nochmal: 'Marked for focused practice.'
                }
              : {
                  verstanden: 'Super! Als „Sicher verstanden“ gespeichert.',
                  unsicher: 'Auf deine Wiederholungsliste gesetzt.',
                  nochmal: 'Im Schwächen-Radar vorgemerkt.'
                };
            window.WGIApp.showToast(labels[newStatus] || 'Saved.');
          }
        });
      });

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
