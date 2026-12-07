// Save / load the workbench as one JSON file in the user's own Google Drive. Browser-only, no backend:
// Google Identity Services gives a short-lived access token (memory only); scope drive.file lets the app
// see only files it created, nothing else in the user's Drive.
const SCOPE = 'https://www.googleapis.com/auth/drive.file';
const FILE_NAME = 'Blinky workbench.json';
const API = 'https://www.googleapis.com';

let clientId = '';
let gis = null;          // promise of the GIS script
let tokenClient = null;
let token = null;        // { value, exp }

export const setDriveClient = (id) => { clientId = id || ''; };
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
      resolve(token.value);
    };
    tokenClient.error_callback = () => reject(new Error('denied'));   // popup closed or blocked
    tokenClient.requestAccessToken({ prompt: '' });
  });
}

async function api(path, init = {}) {
  const tok = await getToken();
  const res = await fetch(API + path, { ...init, headers: { ...(init.headers || {}), Authorization: 'Bearer ' + tok } });
  if (res.status === 401) { token = null; throw new Error('expired'); }
  if (!res.ok) throw new Error('http-' + res.status);
  return res;
}

async function findFileId() {
  const q = encodeURIComponent(`name='${FILE_NAME}' and trashed=false`);
  const r = await api(`/drive/v3/files?q=${q}&spaces=drive&orderBy=modifiedTime%20desc&pageSize=1&fields=files(id)`);
  return (await r.json()).files?.[0]?.id || null;
}

export async function driveSave(data) {
  const body = JSON.stringify(data);
  const id = await findFileId();
  if (id) return api(`/upload/drive/v3/files/${id}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body });
  const form = new FormData();
  form.append('metadata', new Blob([JSON.stringify({ name: FILE_NAME, mimeType: 'application/json' })], { type: 'application/json' }));
  form.append('file', new Blob([body], { type: 'application/json' }));
  return api('/upload/drive/v3/files?uploadType=multipart&fields=id', { method: 'POST', body: form });
}

/** Returns the parsed file, or null when the user has not saved yet. */
export async function driveLoad() {
  const id = await findFileId();
  if (!id) return null;
  return (await api(`/drive/v3/files/${id}?alt=media`)).json();
}
