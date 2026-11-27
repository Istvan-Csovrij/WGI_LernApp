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
  let speakingQueueTimer = null;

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
    if (speakingQueueTimer) {
      clearTimeout(speakingQueueTimer);
      speakingQueueTimer = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  function speak(text, lang = 'en-GB', customRate = null) {
    if (!('speechSynthesis' in window)) {
      return { ok: false, reason: 'Vorlesen wird von diesem Browser nicht unterstützt.' };
    }
    stop();
    const chunks = splitIntoChunks(text);
    if (!chunks.length) return { ok: false };

    const rate = customRate || getPreset().rate;
    const langPrefix = lang.slice(0, 2).toLowerCase();
    const chosenVoice = pickVoice(langPrefix);

    chunks.forEach((chunk) => {
      const u = new SpeechSynthesisUtterance(chunk);
      u.lang = chosenVoice ? chosenVoice.lang : lang;
      if (chosenVoice) u.voice = chosenVoice;
      u.rate = rate;
      u.pitch = 1.0;
      window.speechSynthesis.speak(u);
    });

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

  window.WGISpeech = {
    PRESETS,
    loadVoices,
    getVoices: () => voices,
    getPreset,
    cyclePreset,
    speak,
    stop,
    isSpeechRecognitionSupported,
    startListening,
    stopListening,
    askAiTutor,
    hasAiKey
  };
})();
