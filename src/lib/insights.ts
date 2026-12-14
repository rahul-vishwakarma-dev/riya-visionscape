/**
 * First-party visit insights stored in Firestore (riya-portfolio-analytics).
 *
 * Writes go through the Firestore REST API so the final page view of a visit
 * can be sent with `keepalive` while the tab closes. Security rules only allow
 * creating these documents; reading them is limited to the admin account.
 *
 * Collections:
 *   sessions/{sid}  one per tab session: device, referrer, landing page
 *   pageviews/*     one per page seen: path, visible time, scroll depth
 *   events/*        chat, resume download, contact submit, ...
 */
const PROJECT_ID = 'riya-portfolio-analytics';
const API_KEY = 'AIzaSyDFGIKKUKt1swYQHOsTmF3EzjGdm9Wc9eU';
const BASE = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents`;

type Value = string | number | boolean | Date | null | undefined;

const toField = (v: Value): Record<string, unknown> => {
  if (v instanceof Date) return { timestampValue: v.toISOString() };
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (v === null || v === undefined) return { nullValue: null };
  return { stringValue: String(v).slice(0, 500) };
};

function write(collection: string, data: Record<string, Value>, docId?: string, keepalive = false) {
  const fields = Object.fromEntries(Object.entries(data).map(([k, v]) => [k, toField(v)]));
  const url = `${BASE}/${collection}?key=${API_KEY}${docId ? `&documentId=${docId}` : ''}`;
  return fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields }),
    keepalive,
  }).catch(() => undefined);
}

const isBot = () => typeof navigator === 'undefined' || /bot|crawl|spider|preview|headless|lighthouse/i.test(navigator.userAgent);
// Admin views and local development are not counted.
const isExcluded = () => location.pathname.startsWith('/admin') || location.hostname === 'localhost';

const randomId = () => crypto.randomUUID().replace(/-/g, '').slice(0, 20);

function store(kind: 'local' | 'session', key: string, make: () => string): string {
  try {
    const s = kind === 'local' ? localStorage : sessionStorage;
    const existing = s.getItem(key);
    if (existing) return existing;
    const v = make();
    s.setItem(key, v);
    return v;
  } catch {
    return make();
  }
}

function deviceInfo() {
  const ua = navigator.userAgent;
  const device = /iPad|Tablet/i.test(ua) ? 'tablet' : /Mobi|Android|iPhone/i.test(ua) ? 'mobile' : 'desktop';
  const os = /Windows/i.test(ua) ? 'Windows' : /iPhone|iPad|iOS/i.test(ua) ? 'iOS' : /Android/i.test(ua) ? 'Android' : /Mac OS/i.test(ua) ? 'macOS' : /Linux/i.test(ua) ? 'Linux' : 'Other';
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Other';
  return { device, os, browser };
}

function referrerSource(): string {
  const params = new URLSearchParams(location.search);
  const utm = params.get('utm_source');
  if (utm) return utm.toLowerCase();
  if (!document.referrer) return 'direct';
  try {
    const host = new URL(document.referrer).hostname.replace(/^www\./, '');
    if (host === location.hostname) return 'internal';
    if (/linkedin/.test(host)) return 'linkedin';
    if (/google\./.test(host)) return 'google';
    if (/whatsapp|wa\.me/.test(host)) return 'whatsapp';
    if (/instagram/.test(host)) return 'instagram';
    if (/facebook|fb\./.test(host)) return 'facebook';
    if (/github/.test(host)) return 'github';
    if (/t\.co|twitter|x\.com/.test(host)) return 'x';
    return host;
  } catch {
    return 'other';
  }
}

// --- session ---------------------------------------------------------------

let sid = '';
let vid = '';

function ensureSession() {
  if (sid) return;
  const returning = (() => {
    try { return !!localStorage.getItem('insights_vid'); } catch { return false; }
  })();
  vid = store('local', 'insights_vid', randomId);
  let isNew = false;
  sid = store('session', 'insights_sid', () => { isNew = true; return randomId(); });
  if (!isNew) return;
  const { device, os, browser } = deviceInfo();
  void write('sessions', {
    vid,
    returning,
    startedAt: new Date(),
    landing: location.pathname,
    source: referrerSource(),
    referrer: document.referrer || null,
    device,
    os,
    browser,
    screen: `${screen.width}x${screen.height}`,
    language: navigator.language,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  }, sid);
}

// --- page views --------------------------------------------------------------

let current: { path: string; title: string; enteredAt: number; visibleMs: number; visibleSince: number | null; maxScroll: number } | null = null;

function scrollPct() {
  const h = document.documentElement.scrollHeight - innerHeight;
  return h > 0 ? Math.min(100, Math.round((scrollY / h) * 100)) : 100;
}

function flush(keepalive = false) {
  if (!current) return;
  const now = Date.now();
  const visibleMs = current.visibleMs + (current.visibleSince ? now - current.visibleSince : 0);
  const page = current;
  current = null;
  if (visibleMs < 500) return;
  void write('pageviews', {
    sid,
    vid,
    path: page.path,
    title: page.title,
    enteredAt: new Date(page.enteredAt),
    durationMs: Math.min(visibleMs, 60 * 60 * 1000),
    maxScroll: page.maxScroll,
  }, undefined, keepalive);
}

function onScroll() {
  if (current) current.maxScroll = Math.max(current.maxScroll, scrollPct());
}

function onVisibility() {
  if (!current) return;
  if (document.visibilityState === 'hidden') {
    if (current.visibleSince) current.visibleMs += Date.now() - current.visibleSince;
    current.visibleSince = null;
  } else if (!current.visibleSince) {
    current.visibleSince = Date.now();
  }
}

let started = false;

/** Call on every route change. */
export function trackPage(pathWithSearch: string) {
  if (typeof window === 'undefined' || isBot() || isExcluded()) return;
  if (!started) {
    started = true;
    addEventListener('scroll', onScroll, { passive: true });
    document.addEventListener('visibilitychange', onVisibility);
    addEventListener('pagehide', () => flush(true));
  }
  ensureSession();
  flush();
  const now = Date.now();
  current = {
    path: pathWithSearch,
    title: document.title,
    enteredAt: now,
    visibleMs: 0,
    visibleSince: document.visibilityState === 'visible' ? now : null,
    maxScroll: 0,
  };
  // Title updates after render; catch it a moment later.
  setTimeout(() => { if (current && current.enteredAt === now) current.title = document.title; }, 800);
}

/** Record a named event, e.g. trackEvent('chat_message'). */
export function trackEvent(name: string, label?: string) {
  if (typeof window === 'undefined' || isBot() || isExcluded()) return;
  ensureSession();
  void write('events', { sid, vid, name, label: label ?? null, path: location.pathname, at: new Date() });
}

export function trackFormSubmission(formType: string, success: boolean) {
  trackEvent(success ? 'form_submit' : 'form_error', formType);
}
