/* ==========================================================================
   WGISpeech - Browser Web Speech API (TTS + STT) & Optional Gemini AI Tutor
   Works 100% free without API key; optional AI Tutor unlocks live feedback.
   ========================================================================== */
(function () {
  const PRESETS = [
    { id: 'slow', label: '0.78x', name: 'Langsam (Verstehen)', rate: 0.78 },
    { id: 'natural', label: '0.92x', name: 'Natürlich', rate: 0.92 },
    { id: 'normal', label: '1.0x', name: 'Normal', rate: 1.0 }
  ];

  let voices = [];
  let activeRecognition = null;
  let speakSessionId = 0;
  let isCurrentlySpeaking = false;
  let speakingListeners = [];

  function setSpeakingState(flag) {
    if (isCurrentlySpeaking === flag) return;
    isCurrentlySpeaking = flag;
    speakingListeners.forEach((fn) => {
      try { fn(flag); } catch (e) {}
    });
  }

  function onSpeakingChange(fn) {
    speakingListeners.push(fn);
    fn(isCurrentlySpeaking);
  }

  function loadVoices() {
    if (!('speechSynthesis' in window)) return [];
    voices = window.speechSynthesis.getVoices() || [];
    return voices;
  }

  if ('speechSynthesis' in window) {
    loadVoices();
    window.speechSynthesis.onvoiceschanged = () => {
      loadVoices();
      document.dispatchEvent(new CustomEvent('wgi:voices-loaded'));
    };
  }

  function getPreset() {
    const idx = window.WGIStorage ? window.WGIStorage.getState().speechPresetIndex : 1;
    return PRESETS[idx % PRESETS.length] || PRESETS[1];
  }

  function cyclePreset() {
    const st = window.WGIStorage.getState();
    const nextIdx = (st.speechPresetIndex + 1) % PRESETS.length;
    window.WGIStorage.update({ speechPresetIndex: nextIdx });
    return PRESETS[nextIdx];
  }

  function pickVoice(langPrefix) {
    if (!voices.length) loadVoices();
    const st = window.WGIStorage ? window.WGIStorage.getState() : {};
    const savedName = langPrefix.startsWith('de') ? st.voiceDe : st.voiceEn;
    if (savedName) {
      const exact = voices.find((v) => v.name === savedName);
      if (exact) return exact;
    }
    const matching = voices.filter((v) => (v.lang || '').toLowerCase().startsWith(langPrefix.toLowerCase()));
    if (!matching.length) return null;
    // Prefer natural / Google / Microsoft voices
    const preferred =
      matching.find((v) => /natural|online|google|samantha|daniel|aria|jenny|katja/i.test(v.name)) ||
      matching.find((v) => /en-gb|de-de/i.test(v.lang)) ||
      matching[0];
    return preferred;
  }

  function splitIntoChunks(text) {
    const clean = String(text || '').replace(/\s+/g, ' ').trim();
    if (!clean) return [];
    // Split on sentence endings so long English business passages don't truncate
    const parts = clean.match(/[^.!?]+[.!?]+|[^.!?]+$/g) || [clean];
    return parts.map((p) => p.trim()).filter(Boolean);
  }

  function stop() {
    speakSessionId++;
    setSpeakingState(false);
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.pause();
        window.speechSynthesis.cancel();
        setTimeout(() => {
          try { window.speechSynthesis.cancel(); } catch (e) {}
        }, 60);
      } catch (e) {}
    }
  }

  function speak(text, lang = 'en-GB', customRate = null) {
    if (!('speechSynthesis' in window)) {
      return { ok: false, reason: 'Vorlesen wird von diesem Browser nicht unterstützt.' };
    }
    stop();
    const chunks = splitIntoChunks(text);
    if (!chunks.length) return { ok: false };

    const mySession = ++speakSessionId;
    const rate = customRate || getPreset().rate;
    const langPrefix = lang.slice(0, 2).toLowerCase();
    const chosenVoice = pickVoice(langPrefix);
    let idx = 0;

    setSpeakingState(true);

    function speakNext() {
      if (mySession !== speakSessionId) {
        setSpeakingState(false);
        return;
      }
      if (idx >= chunks.length) {
        setSpeakingState(false);
        return;
      }
      const u = new SpeechSynthesisUtterance(chunks[idx++]);
      u.lang = chosenVoice ? chosenVoice.lang : lang;
      if (chosenVoice) u.voice = chosenVoice;
      u.rate = rate;
      u.pitch = 1.0;
      u.onend = () => {
        if (mySession === speakSessionId) speakNext();
      };
      u.onerror = () => {
        if (mySession === speakSessionId) setSpeakingState(false);
      };
      try {
        window.speechSynthesis.resume();
        window.speechSynthesis.speak(u);
      } catch (e) {
        setSpeakingState(false);
      }
    }

    // Slight delay after cancel() prevents Chrome/Edge Windows speech queue bug
    setTimeout(speakNext, 80);
    return { ok: true };
  }

  function isSpeechRecognitionSupported() {
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  function stopListening() {
    if (activeRecognition) {
      try {
        activeRecognition.stop();
      } catch (e) {}
      activeRecognition = null;
    }
  }

  function startListening({ lang = 'en-GB', onResult, onEnd, onError }) {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      if (onError) onError('Spracherkennung wird in diesem Browser leider nicht unterstützt (am besten Chrome oder Edge nutzen).');
      return false;
    }
    stopListening();
    stop();

    const rec = new SpeechRec();
    rec.lang = lang;
    rec.interimResults = true;
    rec.continuous = false;
    activeRecognition = rec;

    let finalTranscript = '';
    rec.onresult = (event) => {
      let interim = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const txt = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += txt + ' ';
        } else {
          interim += txt;
        }
      }
      if (onResult) onResult((finalTranscript + interim).trim(), Boolean(finalTranscript));
    };

    rec.onerror = (event) => {
      activeRecognition = null;
      if (onError) onError('Mikrofon-Hinweis: ' + (event.error || 'unbekannter Fehler'));
    };

    rec.onend = () => {
      activeRecognition = null;
      if (onEnd) onEnd(finalTranscript.trim());
    };

    try {
      rec.start();
      return true;
    } catch (e) {
      activeRecognition = null;
      if (onError) onError('Mikrofon konnte nicht gestartet werden.');
      return false;
    }
  }

  // Optional Gemini AI Tutor (only active if user sets their own key in Settings)
  async function askAiTutor(promptText) {
    const apiKey = (window.WGIStorage && window.WGIStorage.getState().geminiApiKey || '').trim();
    if (!apiKey) {
      throw new Error('Kein Gemini API-Key hinterlegt. Öffne oben rechts ⚙️ Einstellungen, um den optionalen KI-Tutor zu aktivieren.');
    }
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: promptText }] }],
        generationConfig: { temperature: 0.35, maxOutputTokens: 700 }
      })
    });
    if (!response.ok) {
      throw new Error(`KI-Anfrage fehlgeschlagen (Status ${response.status}). Bitte API-Key prüfen.`);
    }
    const data = await response.json();
    const answer = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!answer) throw new Error('Die KI hat keine Antwort zurückgegeben.');
    return answer.trim();
  }

  function hasAiKey() {
    return Boolean((window.WGIStorage && window.WGIStorage.getState().geminiApiKey || '').trim());
  }

  function sanitizeGeneratedTasks(rawList, { subjectId, level }) {
    const isWgi = subjectId === 'wgi';
    const arr = Array.isArray(rawList) ? rawList : (rawList && Array.isArray(rawList.tasks) ? rawList.tasks : []);
    return arr
      .filter((item) => item && typeof item === 'object' && item.title && item.prompt)
      .map((item, idx) => {
        const sol = item.solution && typeof item.solution === 'object' ? item.solution : {};
        const safeSteps = Array.isArray(sol.steps) && sol.steps.length ? sol.steps.map(String) : ['Lösungsschritte anhand der Checkliste nachvollziehen.'];
        const safeChecklist = Array.isArray(sol.checklist) && sol.checklist.length ? sol.checklist.map(String) : ['Kernaussage korrekt und vollständig beantwortet.'];

        const task = {
          id: `gen-${subjectId}-${Date.now()}-${idx}`,
          level: ['schulniveau', 'schwer', 'meister'].includes(item.level) ? item.level : level,
          topic: String(item.topic || 'Eigenes Arbeitsblatt').trim(),
          type: 'open',
          operator: String(item.operator || (isWgi ? 'Analyze & Explain' : 'Erklären & Berechnen Sie')).trim(),
          title: String(item.title).trim(),
          prompt: String(item.prompt).trim(),
          formula: item.formula ? String(item.formula).trim() : '',
          code: item.code ? String(item.code).trim() : '',
          solution: {
            shortAnswer: String(sol.shortAnswer || 'Siehe Schritt-für-Schritt-Erklärung.').trim(),
            checklist: safeChecklist,
            steps: safeSteps,
            contextAnalysis: sol.contextAnalysis ? String(sol.contextAnalysis).trim() : '',
            usefulPhrases: Array.isArray(sol.usefulPhrases) ? sol.usefulPhrases.map(String) : [],
            examTrap: sol.examTrap ? String(sol.examTrap).trim() : ''
          }
        };

        if (isWgi) {
          task.bilingual = true;
          task.cefr = item.cefr || (task.level === 'meister' ? 'C1+' : 'C1');
          task.titleDe = String(item.titleDe || task.title).trim();
          task.promptDe = String(item.promptDe || task.prompt).trim();
          task.solution.shortAnswerDe = String(sol.shortAnswerDe || task.solution.shortAnswer).trim();
          task.solution.checklistDe = Array.isArray(sol.checklistDe) && sol.checklistDe.length ? sol.checklistDe.map(String) : safeChecklist;
          task.solution.stepsDe = Array.isArray(sol.stepsDe) && sol.stepsDe.length ? sol.stepsDe.map(String) : safeSteps;
          task.solution.contextAnalysisDe = String(sol.contextAnalysisDe || task.solution.contextAnalysis).trim();
          task.solution.examTrapDe = String(sol.examTrapDe || task.solution.examTrap).trim();
        }

        if (item.context && typeof item.context === 'object' && item.context.passage) {
          const passage = String(item.context.passage).trim();
          // Keep only phrases that actually appear in the passage so interactive highlighting stays 100% clean
          const phrases = (Array.isArray(item.context.phrases) ? item.context.phrases : [])
            .filter((p) => p && p.term && passage.toLowerCase().includes(String(p.term).toLowerCase()))
            .map((p) => ({
              term: String(p.term),
              role: String(p.role || p.roleEn || 'Kontext'),
              roleEn: String(p.roleEn || p.role || 'Context'),
              meaning: String(p.meaning || p.meaningEn || ''),
              meaningEn: String(p.meaningEn || p.meaning || ''),
              context: String(p.context || p.contextEn || ''),
              contextEn: String(p.contextEn || p.context || '')
            }));
          const sentences = (Array.isArray(item.context.sentences) ? item.context.sentences : [])
            .filter((s) => s && s.en)
            .map((s) => ({
              en: String(s.en),
              logic: String(s.logic || s.logicEn || ''),
              logicEn: String(s.logicEn || s.logic || ''),
              de: String(s.de || ''),
              enParaphrase: String(s.enParaphrase || s.de || '')
            }));
          task.context = {
            lang: isWgi ? 'en' : (item.context.lang || 'de'),
            passage,
            signals: Array.isArray(item.context.signals) ? item.context.signals.map(String) : [],
            phrases,
            sentences,
            germanSummary: String(item.context.germanSummary || '')
          };
        }

        return task;
      });
  }

  async function generateTasksFromMaterial({ subjectId, subjectTitle, level = 'schwer', count = 2, extraNote = '', textInput = '', imageBase64 = '', imageMimeType = 'image/jpeg' }) {
    const apiKey = (window.WGIStorage && window.WGIStorage.getState().geminiApiKey || '').trim();
    if (!apiKey) {
      throw new Error('Bitte zuerst einmalig deinen kostenlosen Gemini API-Key in ⚙️ Einstellungen eintragen.');
    }
    if (!imageBase64 && !String(textInput || '').trim()) {
      throw new Error('Bitte lade ein Foto vom Arbeitsblatt hoch oder füge Text ein.');
    }

    const isWgi = subjectId === 'wgi';
    const levelDesc =
      level === 'meister'
        ? 'Meister / Abitur-Exzellenz (komplexer Transfer, kritische Bewertung, bei WGI CEFR C1+)'
        : level === 'schwer'
        ? 'Schwer / J1-Klausurniveau (anspruchsvolle Text- & Anwendungsaufgaben, bei WGI CEFR C1)'
        : 'Schulniveau / J1-Grundlagen sicher aufbauen (bei WGI CEFR B2+/C1)';

    const schemaPrompt = isWgi
      ? `Du bist ein erfahrener Lehrer am Wirtschaftsgymnasium (Klasse 12 / J1, Profil Internationale Wirtschaft, Baden-Württemberg).
Analysiere das beigefügte Arbeitsblatt (Foto und/oder Text) und erstelle genau ${count} anspruchsvolle, OFFENE Klausuraufgaben (KEIN Multiple-Choice!) auf Englisch (mindestens CEFR C1 / C1+), mit Fokus auf schweres Textverständnis, Kontext, logische Zusammenhänge, Signalwörter und Operatoren.
Schwierigkeitsgrad: ${levelDesc}.
${extraNote ? `Zusatzwunsch: ${extraNote}` : ''}

Antworte AUSSCHLIESSLICH als gültiges JSON-Objekt mit diesem exakten Schema:
{
  "tasks": [
    {
      "topic": "Kurzes Thema (z. B. BPE 7: MNCs / Arbeitsblatt)",
      "level": "${level}",
      "cefr": "${level === 'meister' ? 'C1+' : 'C1'}",
      "operator": "Analyze / Explain / Evaluate",
      "title": "Englischer Titel",
      "titleDe": "Deutscher Titel",
      "context": {
        "lang": "en",
        "passage": "Anspruchsvoller C1-Textauszug / Fallstudie auf Englisch passend zum Arbeitsblatt (2–4 dichte Sätze).",
        "signals": ["However", "Although"],
        "phrases": [
          { "term": "exakter Ausdruck aus passage", "roleEn": "C1 Function", "role": "Funktion DE", "meaningEn": "English meaning", "meaning": "Deutsche Bedeutung", "contextEn": "Why important in this sentence", "context": "Warum wichtig im Zusammenhang" }
        ],
        "sentences": [
          { "en": "Satz 1 aus passage", "logicEn": "Sentence logic EN", "logic": "Satzlogik DE", "enParaphrase": "Clear English paraphrase", "de": "Sinngemäße deutsche Bedeutung" }
        ],
        "germanSummary": "Sinngemäße deutsche Zusammenfassung des Zusammenhangs."
      },
      "prompt": "Offene Klausurfrage komplett auf Englisch",
      "promptDe": "Deutsche Übersetzung der Frage",
      "solution": {
        "shortAnswer": "Präzise C1-Musterlösung auf Englisch",
        "shortAnswerDe": "Musterlösung auf Deutsch",
        "checklist": ["English grading criterion 1", "English grading criterion 2", "English grading criterion 3"],
        "checklistDe": ["Bewertungskriterium 1", "Bewertungskriterium 2", "Bewertungskriterium 3"],
        "steps": ["Step 1 in English", "Step 2 in English", "Step 3 in English"],
        "stepsDe": ["Schritt 1 auf Deutsch", "Schritt 2 auf Deutsch", "Schritt 3 auf Deutsch"],
        "contextAnalysis": "C1 text-structure & context explanation in English",
        "contextAnalysisDe": "Erklärung des Textzusammenhangs auf Deutsch",
        "usefulPhrases": ["C1 exam sentence starter 1", "C1 exam sentence starter 2"],
        "examTrap": "Typical exam mistake in English",
        "examTrapDe": "Typische Klausurfalle auf Deutsch"
      }
    }
  ]
}`
      : `Du bist ein erfahrener Oberstufenlehrer am Wirtschaftsgymnasium (Klasse 12 / J1, Baden-Württemberg) für das Fach: ${subjectTitle}.
Analysiere das beigefügte Arbeitsblatt (Foto und/oder Text) und erstelle genau ${count} anspruchsvolle, OFFENE Klausur- oder Rechenaufgaben (KEIN Multiple-Choice!) auf Deutsch mit ausführlichem, leicht verständlichem Schritt-für-Schritt-Lösungsweg.
Schwierigkeitsgrad: ${levelDesc}.
${extraNote ? `Zusatzwunsch: ${extraNote}` : ''}

Antworte AUSSCHLIESSLICH als gültiges JSON-Objekt mit diesem exakten Schema:
{
  "tasks": [
    {
      "topic": "Passendes Thema vom Arbeitsblatt",
      "level": "${level}",
      "operator": "Berechnen & Begründen Sie / Erklären Sie / Analysieren Sie",
      "title": "Klarer Aufgabentitel",
      "formula": "Optional: Formel, Werte oder gegebene Daten (sonst leerer String)",
      "code": "Optional: Java/SQL/Tabellen-Code falls IT (sonst leerer String)",
      "prompt": "Klare offene Aufgabenstellung zum Selberrechnen / Selberschreiben",
      "solution": {
        "shortAnswer": "Klares Endergebnis / Kernantwort",
        "checklist": ["Punkte-Kriterium 1", "Punkte-Kriterium 2", "Punkte-Kriterium 3", "Punkte-Kriterium 4"],
        "steps": ["Schritt 1 genau erklärt", "Schritt 2 genau erklärt", "Schritt 3 genau erklärt"],
        "contextAnalysis": "Warum wählt man genau diesen Weg? Wichtiger fachlicher Zusammenhang.",
        "examTrap": "Typischer Fehler in J1-Klausuren, auf den man achten muss."
      }
    }
  ]
}`;

    const parts = [{ text: schemaPrompt }];
    if (String(textInput || '').trim()) {
      parts.push({ text: 'Text / Notizen vom Arbeitsblatt:\n' + String(textInput).trim() });
    }
    if (imageBase64) {
      parts.push({
        inline_data: {
          mime_type: imageMimeType || 'image/jpeg',
          data: imageBase64
        }
      });
    }

    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts }],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: 'application/json'
        }
      })
    });

    if (!response.ok) {
      throw new Error(`Gemini API Fehler (Status ${response.status}). Bitte API-Key in ⚙️ Einstellungen prüfen.`);
    }
    const data = await response.json();
    let text = data?.candidates?.[0]?.content?.parts?.[0]?.text || '';
    text = text.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(text);
    const cleaned = sanitizeGeneratedTasks(parsed, { subjectId, level });
    if (!cleaned.length) {
      throw new Error('Die KI konnte keine gültigen Aufgaben aus diesem Material lesen. Bitte ein schärferes Foto oder mehr Text versuchen.');
    }
    return cleaned;
  }

  window.WGISpeech = {
    PRESETS,
    loadVoices,
    getVoices: () => voices,
    getPreset,
    cyclePreset,
    speak,
    stop,
    isSpeaking: () => isCurrentlySpeaking,
    onSpeakingChange,
    isSpeechRecognitionSupported,
    startListening,
    stopListening,
    askAiTutor,
    hasAiKey,
    sanitizeGeneratedTasks,
    generateTasksFromMaterial
  };
})();
