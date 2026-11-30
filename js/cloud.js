/* ==========================================================================
   WGICloud - Automatic Cross-Device Cloud Sync via Firebase Realtime Database
   - User enters a personal Sync Code (min. 4 chars) ONCE per device (Phone/iPad/PC).
   - Code is hashed via SHA-256 locally; plaintext code is NEVER stored in GitHub.
   - Auto-pushes every change (debounced) & auto-pulls on load/focus/reconnect.
   - Fully offline-resilient: local changes queue safely until back online.
   ========================================================================== */
(function () {
  // Firebase Realtime Database URL (EU - europe-west1)
  const DEFAULT_FIREBASE_DB_URL = 'https://wgi-lernapp-default-rtdb.europe-west1.firebasedatabase.app';

  const SYNC_SALT = 'wgi-lern-coach-profile-v1:';
  const POLL_INTERVAL_MS = 30000;

  let pushTimer = null;
  let pollTimer = null;
  let statusListeners = [];
  let currentStatus = { state: 'idle', message: 'Nicht verbunden', lastSyncedAt: 0 };

  function notifyStatus(state, message, lastSyncedAt) {
    currentStatus = {
      state, // 'idle' | 'unconfigured' | 'syncing' | 'synced' | 'offline' | 'error'
      message,
      lastSyncedAt: lastSyncedAt !== undefined ? lastSyncedAt : currentStatus.lastSyncedAt
    };
    statusListeners.forEach((fn) => {
      try { fn(currentStatus); } catch (e) {}
    });
  }

  function onStatusChange(fn) {
    statusListeners.push(fn);
    fn(currentStatus);
  }

  function getDbUrl() {
    const custom = window.WGIStorage ? (window.WGIStorage.getState().firebaseDbUrl || '').trim() : '';
    const url = (custom || DEFAULT_FIREBASE_DB_URL || '').trim().replace(/\/+$/, '');
    return url;
  }

  function isConfigured() {
    return /^https:\/\/.+\.(firebasedatabase\.app|firebaseio\.com)$/i.test(getDbUrl());
  }

  function getProfileHash() {
    return window.WGIStorage ? (window.WGIStorage.getState().cloudProfileHash || '') : '';
  }

  function isConnected() {
    return Boolean(isConfigured() && getProfileHash());
  }

  async function hashSyncCode(rawCode) {
    const normalized = String(rawCode || '').trim();
    if (normalized.length < 4) {
      throw new Error('Der persönliche Sync-Code muss mindestens 4 Zeichen lang sein.');
    }
    const input = SYNC_SALT + normalized;
    if (window.crypto && window.crypto.subtle) {
      const bytes = new TextEncoder().encode(input);
      const digest = await window.crypto.subtle.digest('SHA-256', bytes);
      return Array.from(new Uint8Array(digest))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    // Fallback deterministic hash if SubtleCrypto unavailable (e.g. non-HTTPS local file)
    let h1 = 0x811c9dc5;
    let h2 = 0x12345678;
    for (let i = 0; i < input.length; i++) {
      const c = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ c, 0x01000193);
      h2 = Math.imul(h2 ^ (c + i), 0x01000193);
    }
    return ('f' + (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0'));
  }

  function getEndpointUrl(hash) {
    return `${getDbUrl()}/profiles/${encodeURIComponent(hash)}.json`;
  }

  function buildCloudPayload() {
    const st = window.WGIStorage.getState();
    return {
      updatedAt: st.updatedAt || Date.now(),
      theme: st.theme,
      level: st.level,
      wgiHelpDe: Boolean(st.wgiHelpDe),
      planIntensity: st.planIntensity || 'standard',
      customDays: st.customDays || {},
      planDone: st.planDone || {},
      exams: st.exams || [],
      customTasks: st.customTasks || {},
      taskStatus: st.taskStatus || {},
      examResults: st.examResults || {}
      // Note: geminiApiKey and cloudProfileHash are intentionally NOT sent to cloud
    };
  }

  async function pushNow() {
    if (!isConfigured()) {
      notifyStatus('unconfigured', 'Firebase noch nicht hinterlegt');
      return false;
    }
    const hash = getProfileHash();
    if (!hash) {
      notifyStatus('idle', 'Kein Code verbunden');
      return false;
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      notifyStatus('offline', 'Offline (lokal gesichert)');
      return false;
    }

    notifyStatus('syncing', 'Speichert…');
    try {
      const payload = buildCloudPayload();
      const res = await fetch(getEndpointUrl(hash), {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      notifyStatus('synced', 'Synchronisiert', Date.now());
      return true;
    } catch (err) {
      notifyStatus('error', 'Sync pausiert (lokal sicher)');
      return false;
    }
  }

  async function pullNow({ allowPushIfNewer = true } = {}) {
    if (!isConfigured()) {
      notifyStatus('unconfigured', 'Firebase noch nicht hinterlegt');
      return { changed: false };
    }
    const hash = getProfileHash();
    if (!hash) {
      notifyStatus('idle', 'Kein Code verbunden');
      return { changed: false };
    }
    if (typeof navigator !== 'undefined' && navigator.onLine === false) {
      notifyStatus('offline', 'Offline (lokal gesichert)');
      return { changed: false };
    }

    notifyStatus('syncing', 'Prüft Stand…');
    try {
      const res = await fetch(getEndpointUrl(hash), { method: 'GET', cache: 'no-store' });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const remote = await res.json();
      const localUpdated = window.WGIStorage.getState().updatedAt || 0;

      if (remote && typeof remote === 'object' && (remote.updatedAt || 0) > localUpdated) {
        window.WGIStorage.applyCloudState(remote);
        notifyStatus('synced', 'Synchronisiert', Date.now());
        document.dispatchEvent(new CustomEvent('wgi:cloud-updated'));
        return { changed: true };
      }

      if (allowPushIfNewer && (!remote || localUpdated > (remote.updatedAt || 0))) {
        await pushNow();
        return { changed: false, pushed: true };
      }

      notifyStatus('synced', 'Synchronisiert', Date.now());
      return { changed: false };
    } catch (err) {
      notifyStatus('error', 'Sync pausiert (lokal sicher)');
      return { changed: false, error: err.message };
    }
  }

  function schedulePush() {
    if (!isConnected()) return;
    clearTimeout(pushTimer);
    pushTimer = setTimeout(() => {
      pushNow();
    }, 900);
  }

  async function connectWithCode(rawCode, optionalDbUrl) {
    if (optionalDbUrl !== undefined && optionalDbUrl.trim()) {
      window.WGIStorage.update({ firebaseDbUrl: optionalDbUrl.trim().replace(/\/+$/, '') }, { silentCloud: true });
    }
    if (!isConfigured()) {
      throw new Error('Bitte zuerst die Firebase-Datenbank-URL eintragen (einmalige Einrichtung).');
    }
    const hash = await hashSyncCode(rawCode);
    window.WGIStorage.update({ cloudProfileHash: hash }, { silentCloud: true });
    startAutoSyncLoop();
    const result = await pullNow({ allowPushIfNewer: true });
    if (result.error) {
      throw new Error('Verbindung zu Firebase fehlgeschlagen (' + result.error + '). Bitte Datenbank-URL & Regeln prüfen.');
    }
    return result;
  }

  function disconnect() {
    clearTimeout(pushTimer);
    stopAutoSyncLoop();
    window.WGIStorage.update({ cloudProfileHash: '' }, { silentCloud: true });
    notifyStatus(isConfigured() ? 'idle' : 'unconfigured', 'Getrennt (nur lokal)');
  }

  function startAutoSyncLoop() {
    stopAutoSyncLoop();
    if (!isConnected()) return;
    pollTimer = setInterval(() => {
      if (document.visibilityState === 'visible') {
        pullNow({ allowPushIfNewer: false });
      }
    }, POLL_INTERVAL_MS);
  }

  function stopAutoSyncLoop() {
    if (pollTimer) {
      clearInterval(pollTimer);
      pollTimer = null;
    }
  }

  function init() {
    if (!isConfigured()) {
      notifyStatus('unconfigured', 'Cloud-Sync einrichten');
      return;
    }
    if (!getProfileHash()) {
      notifyStatus('idle', 'Code eingeben');
      return;
    }
    startAutoSyncLoop();
    pullNow({ allowPushIfNewer: true });

    window.addEventListener('online', () => {
      pullNow({ allowPushIfNewer: true });
    });
    window.addEventListener('offline', () => {
      notifyStatus('offline', 'Offline (lokal gesichert)');
    });
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'visible' && isConnected()) {
        pullNow({ allowPushIfNewer: false });
      }
    });
  }

  window.WGICloud = {
    DEFAULT_FIREBASE_DB_URL,
    getDbUrl,
    isConfigured,
    isConnected,
    getStatus: () => currentStatus,
    onStatusChange,
    hashSyncCode,
    connectWithCode,
    disconnect,
    pushNow,
    pullNow,
    schedulePush,
    init
  };
})();
