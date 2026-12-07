// Sequential Lofi playlist player using locally cached tracks (/audio/lofi*.m4a) or custom R2/CDN playlist.
// Usage: import { toggleLofi, setLofi, isLofiOn, nextLofiTrack, mountLofi } from './lofi.js'
import { t as tr } from './i18n.js';

const KEY = 'rl.lofi';
const KEY_IDX = 'rl.lofi.idx';
const DEFAULT_AUDIO_SRC = '/audio/lofi.m4a';
const TARGET_VOL = 0.55;

const DEFAULT_PLAYLIST = [
  { src: '/audio/lofi.m4a', title: 'Lofi Morning Vibes' },
  { src: '/audio/lofi-2.m4a', title: 'Easy Days' },
  { src: '/audio/lofi-3.m4a', title: 'Flames' },
  { src: '/audio/lofi-4.m4a', title: 'Softly With You' },
];

const A = {
  audio: null,
  playlist: DEFAULT_PLAYLIST.slice(),
  index: 0,
  on: false,
  raf: 0,
  errorCount: 0,
};

try {
  const savedIdx = Number(localStorage.getItem(KEY_IDX));
  if (Number.isInteger(savedIdx) && savedIdx >= 0 && savedIdx < A.playlist.length) {
    A.index = savedIdx;
  }
} catch {}

const currentTrack = () => A.playlist[A.index] || A.playlist[0];

function normalizePlaylist(input) {
  if (Array.isArray(input)) {
    const clean = input
      .map((item, i) => (typeof item === 'string'
        ? { src: item.trim(), title: `Lofi ${i + 1}` }
        : (item && item.src ? { src: String(item.src).trim(), title: item.title || `Lofi ${i + 1}` } : null)))
      .filter((x) => x && x.src);
    return clean.length ? clean : DEFAULT_PLAYLIST.slice();
  }
  if (typeof input === 'string' && input.trim()) {
    const raw = input.trim();
    if (raw === DEFAULT_AUDIO_SRC) return DEFAULT_PLAYLIST.slice();
    if (raw.includes(',')) {
      return normalizePlaylist(raw.split(','));
    }
    return [{ src: raw, title: 'Lofi' }];
  }
  return DEFAULT_PLAYLIST.slice();
}

export function setLofiSource(urlOrList) {
  const nextList = normalizePlaylist(urlOrList);
  const same = nextList.length === A.playlist.length
    && nextList.every((t, i) => t.src === A.playlist[i].src);
  if (same) return;

  A.playlist = nextList;
  A.index = Math.min(A.index, A.playlist.length - 1);
  if (A.audio) {
    const wasPlaying = A.on;
    A.audio.pause();
    configureAudioEl(A.audio, currentTrack().src);
    A.audio.loop = A.playlist.length <= 1;
    if (wasPlaying) A.audio.play().catch(() => {});
  }
  emitChange();
}

function configureAudioEl(el, src) {
  if (/^https?:\/\//i.test(src)) {
    try {
      if (typeof location !== 'undefined' && new URL(src).origin !== location.origin) {
        el.crossOrigin = 'anonymous';
      } else {
        el.removeAttribute('crossorigin');
      }
    } catch {
      el.crossOrigin = 'anonymous';
    }
  } else {
    el.removeAttribute('crossorigin');
  }
  el.src = src;
}

function emitChange() {
  const cur = currentTrack();
  try {
    window.dispatchEvent(new CustomEvent('lofi:change', {
      detail: {
        on: A.on,
        index: A.index,
        total: A.playlist.length,
        title: cur?.title || 'Lofi',
        src: cur?.src || '',
      },
    }));
  } catch {}
}

function playIndex(idx, { fadeMs = 420 } = {}) {
  const el = getAudio();
  if (!el || !A.playlist.length) return;
  A.index = ((idx % A.playlist.length) + A.playlist.length) % A.playlist.length;
  try { localStorage.setItem(KEY_IDX, String(A.index)); } catch {}
  configureAudioEl(el, currentTrack().src);
  el.loop = A.playlist.length <= 1;
  if (A.on) {
    el.volume = 0;
    const p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        A.errorCount = 0;
        if (A.on) fadeTo(TARGET_VOL, fadeMs);
      }).catch(() => {
        A.on = false;
        emitChange();
      });
    } else {
      fadeTo(TARGET_VOL, fadeMs);
    }
  }
  emitChange();
}

export function nextLofiTrack() {
  if (!A.playlist.length) return;
  if (!A.on) {
    A.index = (A.index + 1) % A.playlist.length;
    try { localStorage.setItem(KEY_IDX, String(A.index)); } catch {}
    if (A.audio) configureAudioEl(A.audio, currentTrack().src);
    setLofi(true);
    return;
  }
  playIndex(A.index + 1, { fadeMs: 360 });
}

function getAudio() {
  if (typeof Audio === 'undefined') return null;
  if (!A.audio) {
    const el = new Audio();
    el.loop = A.playlist.length <= 1;
    el.preload = 'none';
    el.volume = 0;
    configureAudioEl(el, currentTrack().src);
    el.addEventListener('ended', () => {
      if (!A.on || A.playlist.length <= 1) return;
      playIndex(A.index + 1, { fadeMs: 600 });
    });
    el.addEventListener('error', () => {
      if (!A.on || A.playlist.length <= 1) return;
      A.errorCount += 1;
      if (A.errorCount < A.playlist.length) {
        playIndex(A.index + 1, { fadeMs: 300 });
      }
    });
    A.audio = el;
  }
  return A.audio;
}

function fadeTo(target, ms, done) {
  const el = A.audio;
  if (!el) return;
  cancelAnimationFrame(A.raf);
  const from = el.volume;
  const start = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - start) / ms);
    el.volume = Math.max(0, Math.min(1, from + (target - from) * k));
    if (k < 1) {
      A.raf = requestAnimationFrame(step);
    } else {
      A.raf = 0;
      done?.();
    }
  };
  A.raf = requestAnimationFrame(step);
}

export const isLofiOn = () => A.on;
export const getLofiState = () => ({
  on: A.on,
  index: A.index,
  total: A.playlist.length,
  track: currentTrack(),
});

export function setLofi(on, { remember = true, silent = false } = {}) {
  const el = getAudio();
  if (!el) return false;
  const want = !!on;
  A.on = want;

  if (want) {
    el.loop = A.playlist.length <= 1;
    const p = el.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        A.errorCount = 0;
        if (A.on) fadeTo(TARGET_VOL, 500);
      }).catch(() => {
        A.on = false;
        emitChange();
      });
    } else {
      fadeTo(TARGET_VOL, 500);
    }
  } else {
    fadeTo(0, 260, () => {
      if (!A.on) el.pause();
    });
  }

  if (remember) {
    try { localStorage.setItem(KEY, A.on ? '1' : '0'); } catch {}
  }
  emitChange();
  if (!silent) {
    try { window.dispatchEvent(new CustomEvent('site:track', { detail: { k: 'lofi', on: A.on, track: A.index + 1 } })); } catch {}
  }
  return A.on;
}

export const toggleLofi = () => setLofi(!A.on);

export function mountLofi() {
  if (typeof document === 'undefined') return;
  const nav = document.querySelector('header.top .nav');
  if (!nav || nav.querySelector('.lofi-wrap')) return;
  if (!document.getElementById('lofi-style')) {
    const st = document.createElement('style');
    st.id = 'lofi-style';
    st.textContent = `
.lofi-wrap{display:inline-flex;align-items:center;gap:4px}
.lofi-btn,.lofi-next{display:inline-flex;align-items:center;gap:7px;font:inherit;font-size:13px;font-weight:500;color:var(--ink-2,#bcc7d4);cursor:pointer;padding:6px 12px;border-radius:9px;border:1px solid var(--rule,rgba(210,224,240,.16));background:rgba(255,255,255,.05);backdrop-filter:blur(8px);transition:background .16s,border-color .16s,color .16s}
.lofi-next{padding:6px 8px;font-size:12px;gap:0;line-height:1}
.lofi-btn:hover,.lofi-next:hover{border-color:var(--ink-3,rgba(210,224,240,.35));color:var(--ink,#eef2f6);background:rgba(255,255,255,.09)}
:root[data-theme="light"] .lofi-btn,:root[data-theme="light"] .lofi-next{background:rgba(15,23,42,.04)}
:root[data-theme="light"] .lofi-btn:hover,:root[data-theme="light"] .lofi-next:hover{background:rgba(15,23,42,.08)}
.lofi-btn[aria-pressed=true]{background:var(--accent-ink,#47d7e4);color:var(--accent-on,#081217);border-color:var(--accent-ink,#47d7e4);font-weight:600}
.lofi-eq{display:inline-flex;align-items:flex-end;gap:2px;height:11px}
.lofi-eq i{display:block;width:2.5px;height:5px;border-radius:1px;background:currentColor;opacity:.65}
.lofi-eq i:nth-child(2){height:10px}.lofi-eq i:nth-child(3){height:7px}
.lofi-btn[aria-pressed=true] .lofi-eq i{opacity:1;animation:lofi-eq .9s ease-in-out infinite}
.lofi-btn[aria-pressed=true] .lofi-eq i:nth-child(2){animation-delay:-.3s}.lofi-btn[aria-pressed=true] .lofi-eq i:nth-child(3){animation-delay:-.6s}
@keyframes lofi-eq{0%,100%{height:3px}50%{height:11px}}
@media (prefers-reduced-motion:reduce){.lofi-btn .lofi-eq i{animation:none!important}}
@media (max-width:560px){.lofi-btn span.lofi-t{display:none}.lofi-btn{padding:6px 9px}}`;
    document.head.appendChild(st);
  }

  const wrap = document.createElement('div');
  wrap.className = 'lofi-wrap';

  const b = document.createElement('button');
  b.type = 'button';
  b.className = 'lofi-btn';
  b.setAttribute('aria-pressed', String(A.on));
  b.setAttribute('aria-label', tr('Lofi music'));
  b.innerHTML = '<span class="lofi-t">Lofi</span><span class="lofi-eq" aria-hidden="true"><i></i><i></i><i></i></span>';
  b.addEventListener('click', () => toggleLofi());

  const next = document.createElement('button');
  next.type = 'button';
  next.className = 'lofi-next';
  next.setAttribute('aria-label', tr('Next Lofi track'));
  next.title = tr('Next Lofi track');
  next.innerHTML = '<svg width="13" height="13" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M3 3.2v9.6a.6.6 0 0 0 .93.5l6.6-4.8a.6.6 0 0 0 0-.98l-6.6-4.8A.6.6 0 0 0 3 3.2zM11.6 3.2v9.6a.7.7 0 0 0 1.4 0V3.2a.7.7 0 0 0-1.4 0z"/></svg>';
  next.hidden = A.playlist.length <= 1;
  next.addEventListener('click', () => nextLofiTrack());

  const syncLabels = () => {
    const cur = currentTrack(), args = { i: A.index + 1, total: A.playlist.length, title: cur?.title || 'Lofi' };
    b.setAttribute('aria-pressed', String(A.on));
    b.title = A.on ? tr('Lofi ({i}/{total}): {title} — click to pause', args) : tr('Lofi ({i}/{total}): {title} — click to play', args);
    next.hidden = A.playlist.length <= 1;
  };
  syncLabels();

  wrap.append(b, next);
  nav.appendChild(wrap);
  window.addEventListener('lofi:change', syncLabels);
}

if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (!A.audio || !A.on) return;
    if (document.hidden) A.audio.pause();
    else A.audio.play().catch(() => {});
  });
  try {
    if (localStorage.getItem(KEY) === '1') {
      const start = () => {
        window.removeEventListener('pointerdown', start, true);
        window.removeEventListener('keydown', start, true);
        if (!A.on) setLofi(true, { silent: true });
      };
      window.addEventListener('pointerdown', start, true);
      window.addEventListener('keydown', start, true);
    }
  } catch {}
}
