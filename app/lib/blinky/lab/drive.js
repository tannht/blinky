// Google sign-in + save / load the workbench as one JSON file in the user's own Google Drive. Browser-only,
// no backend: Google Identity Services gives a short-lived access token (kept until it expires, see KEY); drive.file lets
// the app see only files it created, nothing else in the user's Drive. Profile (name, photo) is only shown.
const SCOPE = 'openid email profile https://www.googleapis.com/auth/drive.file';
const FILE_NAME = 'Blinky workbench.json';
const API = 'https://www.googleapis.com';

let clientId = '';
let gis = null;          // promise of the GIS script
let tokenClient = null;
let token = null;        // { value, exp }
let user = null;         // { name, email, picture }
const listeners = new Set();
const notify = () => listeners.forEach((fn) => { try { fn(user); } catch {} });

// Survive reloads: the profile until Sign out, the access token until it expires (~1 h). Same-device only.
const KEY = 'blinky.google';
const persist = () => { try { if (user || token) localStorage.setItem(KEY, JSON.stringify({ user, token })); else localStorage.removeItem(KEY); } catch {} };
function restore() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (v?.user && typeof v.user.email === 'string') user = { name: String(v.user.name || ''), email: v.user.email, picture: /^https:\/\//.test(v.user.picture || '') ? v.user.picture : '' };
    if (v?.token?.value && Number(v.token.exp) > Date.now()) token = { value: String(v.token.value), exp: Number(v.token.exp) };
  } catch {}
}

/** Subscribe to sign-in changes (header button). Returns an unsubscribe function. */
export const onAuth = (fn) => { listeners.add(fn); return () => listeners.delete(fn); };
export const getUser = () => user;

export const setDriveClient = (id) => { clientId = id || ''; if (clientId) restore(); };
export const driveEnabled = () => !!clientId;

/** Load the Google sign-in script ahead of time: the token popup must open synchronously in the click handler. */
export function preloadDrive() {
  if (!clientId || gis) return;
  gis = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'https://accounts.google.com/gsi/client'; s.async = true;
    s.onload = resolve; s.onerror = () => { gis = null; reject(new Error('gis-load')); };
    document.head.appendChild(s);
  });
  gis.catch(() => {});
}

// Must be called synchronously from a user gesture (before any await), or browsers block the popup.
function getToken() {
  if (token && Date.now() < token.exp) return Promise.resolve(token.value);
  const oauth = window.google?.accounts?.oauth2;
  if (!oauth) { preloadDrive(); return Promise.reject(new Error('gis-loading')); }
  return new Promise((resolve, reject) => {
    tokenClient ||= oauth.initTokenClient({ client_id: clientId, scope: SCOPE, callback: () => {} });
    tokenClient.callback = (r) => {
      if (r.error || !r.access_token) return reject(new Error('denied'));
      token = { value: r.access_token, exp: Date.now() + (Number(r.expires_in) || 3600) * 1000 - 60000 };
      persist();
      resolve(token.value);
      if (!user) loadProfile();
    };
    tokenClient.error_callback = () => reject(new Error('denied'));   // popup closed or blocked
    tokenClient.requestAccessToken({ prompt: '', login_hint: user?.email || '' });   // known account: popup usually closes by itself
  });
}

async function loadProfile() {
  try {
    const r = await fetch(API + '/oauth2/v3/userinfo', { headers: { Authorization: 'Bearer ' + token.value } });
    if (!r.ok) return;
    const p = await r.json();
    user = { name: String(p.given_name || p.name || p.email || ''), email: String(p.email || ''), picture: /^https:\/\//.test(p.picture || '') ? p.picture : '' };
    persist(); notify();
  } catch { /* the header just stays on "Sign in" */ }
}

/** Header "Sign in" button; must be called synchronously from the click. */
export const signIn = () => getToken();

export function signOut() {
  const t = token?.value;
  token = null; user = null; tokenClient = null; persist(); notify();
  if (t) try { window.google?.accounts?.oauth2?.revoke(t, () => {}); } catch {}
}

async function api(path, init = {}) {
  const tok = await getToken();
  const res = await fetch(API + path, { ...init, headers: { ...(init.headers || {}), Authorization: 'Bearer ' + tok } });
  if (res.status === 401) { token = null; persist(); throw new Error('expired'); }   // keep the profile: next click re-asks Google
  if (!res.ok) throw new Error('http-' + res.status);
  return res;
}

const LEGACY_NAME = 'Blinky workbench.json';   // the single file saved before named saves existed
const enc = new TextEncoder();
// appProperties: key + value must fit in 124 bytes (UTF-8), so trim titles by bytes, not characters.
const fit = (str, bytes) => { let out = ''; for (const ch of String(str)) { if (enc.encode(out + ch).length > bytes) break; out += ch; } return out; };
const meta = (title, info) => ({
  name: `Blinky - ${title}.json`, mimeType: 'application/json',
  appProperties: { blinky: '1', title: fit(title, 110), mission: fit(info.mission || '', 100), parts: String(info.parts || 0), wires: String(info.wires || 0) },
});
const multipart = (metadata, data) => {
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify(metadata)], { type: 'application/json' }));
  form.append('file', new Blob([JSON.stringify(data)], { type: 'application/json' }));
  return form;
};

// All saves live in one "Blinky" folder (created on first use). Cached per session; reset on failure so a retry works.
let folder = null;
const getFolder = () => folder ||= (async () => {
  const q = encodeURIComponent("appProperties has { key='blinkyFolder' and value='1' } and mimeType='application/vnd.google-apps.folder' and trashed=false");
  const found = (await (await api(`/drive/v3/files?q=${q}&spaces=drive&pageSize=1&fields=files(id)`)).json()).files?.[0];
  if (found) return found.id;
  const r = await api('/drive/v3/files?fields=id', { method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Blinky', mimeType: 'application/vnd.google-apps.folder', appProperties: { blinkyFolder: '1' } }) });
  return (await r.json()).id;
})().catch((e) => { folder = null; throw e; });

/** Saved workbenches, newest first: [{ id, title, modified, mission, parts, wires }]. */
export async function listSaves() {
  const q = encodeURIComponent(`(appProperties has { key='blinky' and value='1' } or name='${LEGACY_NAME}') and trashed=false`);
  const r = await api(`/drive/v3/files?q=${q}&spaces=drive&orderBy=modifiedTime%20desc&pageSize=100&fields=files(id,name,modifiedTime,appProperties,parents)`);
  const files = (await r.json()).files || [];
  const dir = await getFolder();
  // one-time move of older saves out of My Drive root; best effort, the list is correct either way
  for (const f of files) if (!(f.parents || []).includes(dir)) api(`/drive/v3/files/${encodeURIComponent(f.id)}?addParents=${dir}&removeParents=${(f.parents || []).join(',')}`, { method: 'PATCH' }).catch(() => {});
  return files.map((f) => {
    const p = f.appProperties || {};
    return { id: f.id, title: p.title || f.name.replace(/^Blinky - |\.json$/g, ''), modified: f.modifiedTime, legacy: !p.blinky, mission: p.mission || '', parts: Number(p.parts) || 0, wires: Number(p.wires) || 0 };
  });
}

export async function createSave(title, data, info) {
  const parents = [await getFolder()];
  const r = await api('/upload/drive/v3/files?uploadType=multipart&fields=id', { method: 'POST', body: multipart({ ...meta(title, info), parents }, data) });
  return (await r.json()).id;
}

export const updateSave = (id, title, data, info) =>
  api(`/upload/drive/v3/files/${encodeURIComponent(id)}?uploadType=multipart&fields=id`, { method: 'PATCH', body: multipart(meta(title, info), data) });

export const loadSave = async (id) => (await api(`/drive/v3/files/${encodeURIComponent(id)}?alt=media`)).json();

export const deleteSave = (id) => api(`/drive/v3/files/${encodeURIComponent(id)}`, { method: 'DELETE' });
