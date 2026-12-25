const ENDPOINT = '/api/v';
const SKIP_KEY = 'hyang_skip_v';
const COUNT_KEY = 'hyang_vc';
const SID_KEY = 'hyang_sid';
const ENTER_SENT_KEY = 'hyang_enter_sent';

const SECTION_LABELS: ReadonlyArray<{ id: string; label: string }> = [
  { id: 'beranda', label: 'Beranda' },
  { id: 'cerita', label: 'Ruang' },
  { id: 'menu', label: 'Buku Menu' },
  { id: 'kunjungan', label: 'Singgah' },
];

let initialized = false;
let trackingActive = false;
let enterSent = false;
let summarySent = false;
let isTestRun = false;
let sessionId = '';
let activeMs = 0;
let visibleSince = 0;
let maxScrollPct = 0;

const viewedSections: string[] = [];
const recordedActions: string[] = [];

function safeGetStorage(storage: Storage, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetStorage(storage: Storage, key: string, value: string): void {
  try {
    storage.setItem(key, value);
  } catch {
    // Ignore restricted storage in private webviews
  }
}

function safeRemoveStorage(storage: Storage, key: string): void {
  try {
    storage.removeItem(key);
  } catch {
    // Ignore restricted storage in private webviews
  }
}

function generateSid(): string {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let id = '';
  try {
    const bytes = new Uint8Array(4);
    crypto.getRandomValues(bytes);
    for (const byte of bytes) {
      id += alphabet[byte % alphabet.length];
    }
    return id;
  } catch {
    for (let i = 0; i < 4; i += 1) {
      id += alphabet[Math.floor(Math.random() * alphabet.length)];
    }
    return id;
  }
}

function cleanReferrer(raw: string): string {
  if (!raw) return '';
  try {
    const url = new URL(raw);
    if (url.hostname === window.location.hostname) return '';
    return `${url.hostname}${url.pathname === '/' ? '' : url.pathname}`.slice(0, 120);
  } catch {
    return raw.slice(0, 120);
  }
}

function extractSourceTag(params: URLSearchParams): string {
  const candidates = [
    params.get('ref'),
    params.get('src'),
    params.get('from'),
    params.get('utm_source'),
    params.get('utm_campaign'),
  ].filter((v): v is string => Boolean(v && v.trim()));

  return [...new Set(candidates.map((v) => v.trim()))].join(' / ').slice(0, 80);
}

function sendPayload(payload: Record<string, unknown>, useBeacon = false): void {
  const body = JSON.stringify(payload);
  try {
    if (useBeacon && typeof navigator.sendBeacon === 'function') {
      const ok = navigator.sendBeacon(
        ENDPOINT,
        new Blob([body], { type: 'text/plain;charset=UTF-8' }),
      );
      if (ok) return;
    }

    void fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=UTF-8' },
      body,
      keepalive: true,
    }).catch(() => {
      // Silent fail — never surface tracker errors to visitors
    });
  } catch {
    // Silent fail
  }
}

function addSection(label: string): void {
  if (!viewedSections.includes(label)) {
    viewedSections.push(label);
  }
}

function getActiveSeconds(): number {
  const currentChunk =
    visibleSince > 0 && document.visibilityState === 'visible'
      ? Date.now() - visibleSince
      : 0;
  return Math.max(0, Math.round((activeMs + currentChunk) / 1000));
}

function flushSummary(): void {
  if (!trackingActive || !enterSent || summarySent) return;

  const durationSec = getActiveSeconds();
  const engaged =
    isTestRun ||
    durationSec >= 4 ||
    maxScrollPct >= 15 ||
    recordedActions.length > 0;

  if (!engaged) return;

  summarySent = true;
  sendPayload(
    {
      type: 'summary',
      sid: sessionId,
      isTest: isTestRun,
      durationSec,
      maxScroll: maxScrollPct,
      sections: viewedSections,
      actions: recordedActions,
    },
    true,
  );
}

function isSuspiciousViewport(width: number, height: number): boolean {
  if (width < 240 || height < 320) return true;
  if (width === height && width <= 600) return true;
  return false;
}

export function trackVisitAction(label: string): void {
  if (!trackingActive || !label) return;
  if (!recordedActions.includes(label)) {
    recordedActions.push(label);
  }
}

export function initVisitTracker(): void {
  if (initialized || typeof window === 'undefined') return;
  initialized = true;

  const url = new URL(window.location.href);
  const params = url.searchParams;
  let urlMutated = false;

  const ownerFlag = params.get('hyang_owner');
  if (ownerFlag === '1') {
    safeSetStorage(window.localStorage, SKIP_KEY, '1');
    params.delete('hyang_owner');
    urlMutated = true;
  } else if (ownerFlag === '0') {
    safeRemoveStorage(window.localStorage, SKIP_KEY);
    params.delete('hyang_owner');
    urlMutated = true;
  }

  isTestRun = params.get('hyang_test') === '1';
  if (isTestRun) {
    params.delete('hyang_test');
    urlMutated = true;
  }

  if (urlMutated) {
    try {
      const nextQuery = params.toString();
      const nextUrl = `${url.pathname}${nextQuery ? `?${nextQuery}` : ''}${url.hash}`;
      window.history.replaceState(null, '', nextUrl);
    } catch {
      // Ignore history errors
    }
  }

  const host = window.location.hostname;
  const isLocalHost = host === 'localhost' || host === '127.0.0.1';
  const isOwnerExcluded = safeGetStorage(window.localStorage, SKIP_KEY) === '1';
  const isBotViewport = isSuspiciousViewport(window.innerWidth, window.innerHeight);

  if (
    !isTestRun &&
    (isLocalHost || isOwnerExcluded || navigator.webdriver || isBotViewport)
  ) {
    return;
  }

  trackingActive = true;

  const existingSid = safeGetStorage(window.sessionStorage, SID_KEY);
  sessionId = isTestRun || !existingSid ? generateSid() : existingSid;
  safeSetStorage(window.sessionStorage, SID_KEY, sessionId);

  const alreadySentEnter =
    !isTestRun && safeGetStorage(window.sessionStorage, ENTER_SENT_KEY) === '1';

  let visitCount = Number.parseInt(
    safeGetStorage(window.localStorage, COUNT_KEY) ?? '0',
    10,
  );
  if (!Number.isFinite(visitCount) || visitCount < 0) visitCount = 0;

  visibleSince = document.visibilityState === 'visible' ? Date.now() : 0;

  const updateScroll = (): void => {
    if (window.scrollY <= 24) return;
    const docHeight = document.documentElement.scrollHeight;
    if (docHeight <= 0) return;
    const pct = Math.min(
      100,
      Math.round(((window.scrollY + window.innerHeight) / docHeight) * 100),
    );
    if (pct > maxScrollPct) {
      maxScrollPct = pct;
    }
  };

  window.addEventListener('scroll', updateScroll, { passive: true });

  if (typeof IntersectionObserver !== 'undefined') {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const match = SECTION_LABELS.find((s) => s.id === entry.target.id);
          if (match) addSection(match.label);
        }
      },
      { threshold: 0.01, rootMargin: '-12% 0px -12% 0px' },
    );

    window.setTimeout(() => {
      for (const section of SECTION_LABELS) {
        const el = document.getElementById(section.id);
        if (el) observer.observe(el);
      }
    }, 600);
  }

  const refTag = extractSourceTag(params);
  const referrer = cleanReferrer(document.referrer);
  const screenSize = `${window.innerWidth}x${window.innerHeight}`;

  let enterTimer: number | null = null;

  const clearEnterWatchers = (): void => {
    if (enterTimer !== null) {
      window.clearTimeout(enterTimer);
      enterTimer = null;
    }
    window.removeEventListener('pointerdown', onHumanSignal);
    window.removeEventListener('touchstart', onHumanSignal);
    window.removeEventListener('wheel', onHumanSignal);
    window.removeEventListener('keydown', onHumanSignal);
    window.removeEventListener('scroll', onScrollSignal);
  };

  const sendEnter = (): void => {
    if (enterSent) return;
    if (!isTestRun && document.visibilityState !== 'visible') return;
    enterSent = true;
    clearEnterWatchers();

    visitCount += 1;
    safeSetStorage(window.localStorage, COUNT_KEY, String(visitCount));
    if (!isTestRun) {
      safeSetStorage(window.sessionStorage, ENTER_SENT_KEY, '1');
    }

    addSection('Beranda');
    sendPayload({
      type: 'enter',
      sid: sessionId,
      path: window.location.pathname,
      ref: refTag,
      referrer,
      screen: screenSize,
      visitCount,
      isTest: isTestRun,
    });
  };

  const scheduleEnterTimer = (): void => {
    if (enterSent || enterTimer !== null) return;
    if (!isTestRun && document.visibilityState !== 'visible') return;
    enterTimer = window.setTimeout(sendEnter, isTestRun ? 200 : 3500);
  };

  function onHumanSignal(): void {
    sendEnter();
  }

  function onScrollSignal(): void {
    if (window.scrollY > 24) {
      sendEnter();
    }
  }

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') {
      if (visibleSince > 0) {
        activeMs += Date.now() - visibleSince;
        visibleSince = 0;
      }
      if (!enterSent && enterTimer !== null) {
        window.clearTimeout(enterTimer);
        enterTimer = null;
      }
      flushSummary();
    } else {
      visibleSince = Date.now();
      scheduleEnterTimer();
    }
  });

  window.addEventListener('pagehide', () => {
    if (visibleSince > 0) {
      activeMs += Date.now() - visibleSince;
      visibleSince = 0;
    }
    clearEnterWatchers();
    flushSummary();
  });

  if (alreadySentEnter) {
    enterSent = true;
    return;
  }

  if (!isTestRun) {
    window.addEventListener('pointerdown', onHumanSignal, { passive: true });
    window.addEventListener('touchstart', onHumanSignal, { passive: true });
    window.addEventListener('wheel', onHumanSignal, { passive: true });
    window.addEventListener('keydown', onHumanSignal, { passive: true });
    window.addEventListener('scroll', onScrollSignal, { passive: true });
  }

  scheduleEnterTimer();
}
