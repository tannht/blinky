// Client-side i18n for the 3D app. English source strings are the keys; a missing key falls back to English.
// The page calls initLocale() with the route's locale before importing app.js, so module-level tables see it.

let lang = 'en';
let dict = null;
const misses = new Set();

export async function initLocale(locale) {
  lang = locale === 'vi' ? 'vi' : 'en';
  dict = lang === 'vi' ? (await import('./i18n/vi.js')).default : null;
  if (lang === 'vi' && typeof window !== 'undefined') window.__blinkyI18nMisses = misses; // inspect in devtools
}

export const getLang = () => lang;

/** Translate an English UI string; {name} placeholders are filled from params after lookup. */
export function t(s, params) {
  let out = s;
  if (dict && typeof s === 'string' && s) {
    const v = dict[s];
    if (v) out = v; else misses.add(s);
  }
  if (params) out = String(out).replace(/\{(\w+)\}/g, (m, k) => (k in params ? params[k] : m));
  return out;
}

// Keys whose values drive logic or are code/identifiers: never translated.
const SKIP = new Set(['id', 'kind', 'defId', 'category', 'src', 'plug', 'theme', 'accent', 'mode', 'key', 'unit', 'pin', 'pins', 'maker', 'logic', 'level']); // level: app.js maps it to bar count, translate at display with t()

/**
 * Translate display strings of a board / mission / module definition in place (idempotent).
 * `name` is a proper noun on boards (kept) but prose on parts and modules (translated): pass nameIsProse.
 */
export function localize(obj, { nameIsProse = false, anyWord = false } = {}, depth = 0) {
  if (!dict || !obj || typeof obj !== 'object' || depth > 8) return obj;
  for (const [k, v] of Object.entries(obj)) {
    if (typeof v === 'function' || SKIP.has(k) || (k === 'name' && !nameIsProse)) continue;
    if (typeof v === 'string') {
      // Only phrases: single words in data are often codes (wire colours, plug types, part refs).
      // Spec tables are pure display ([label, value] rows), so single words are fine there.
      if ((anyWord || /\s/.test(v)) && dict[v]) obj[k] = dict[v];
    } else if (k === 'headers' && Array.isArray(v)) {
      // JSON boards: pins are [silkscreen, pin name, function, kind]; only the function text is prose.
      for (const h of v) for (const p of h?.pins || []) if (Array.isArray(p) && dict[p[2]]) p[2] = dict[p[2]];
    } else if (k === 'parts' && v && typeof v === 'object') {
      for (const part of Object.values(v)) localize(part, { nameIsProse: true }, depth + 1);
    } else if (v && typeof v === 'object') {
      localize(v, { nameIsProse, anyWord: anyWord || k === 'specs' }, depth + 1);
    }
  }
  return obj;
}
