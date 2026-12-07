// Declarative JSON schema engine for dynamic Blinky boards.
// Allows external board definitions (from /boards/*.json, Cloudflare R2, or a Worker API)
// to be rendered into full 3D models, pinouts, quizzes, assembly kits, and workbench parts without rebuilding.
import { Board, THEMES } from './board.js';
import { Builder, colorMat, ledMat, M } from './builder.js';
import {
  qfp, soic, qfn, dip, sot223, sot23, bga,
  res, cap, ferrite, polyfuse, resArray, tantalum, diode, inductor, led,
  crystalHC49, crystalSMD, crystalCyl, resonator, capElec, button, header,
  jumper, testpad, fiducial, passives,
} from './parts-ic.js';
import {
  usbB, usbMini, usbMicro, usbC, usbA, rj45, microHdmi, audioJack, barrelJack,
  fpc, microSD, rfModule, shieldCan, chipAntenna, slideSwitch, jstPH,
} from './parts-conn.js';

/** Addressable 5050 RGB LED helper for declarative board JSONs. */
function rgbLed5050(b, { x = 0, y = 0, rot = 0, side = 'top', color = '#44e8ff' } = {}) {
  const f = b.local(x, y, rot);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) {
      const [px, py] = f(sx * 1.65, sy * 0.85);
      b.pad(px, py, 1.1, 0.85, { side });
    }
  }
  const B = new Builder();
  B.rbox(3.5, 3.5, 0.72, 0.14, M.ceramic, 0, 0, 0.04);
  B.box(2.2, 2.2, 0.15, colorMat('#d9edf7', 0.25, 0.1), 0, 0, 0.66);
  B.box(0.5, 0.5, 0.18, ledMat(color, false), 0, 0, 0.72);
  for (const sx of [-1, 1]) {
    for (const sy of [-1, 1]) B.box(0.7, 0.6, 0.24, M.tin, sx * 1.65, sy * 0.85, 0.04);
  }
  return b.place(B.build('rgbLed'), x, y, rot, side);
}

const PART_BUILDERS = {
  qfp, soic, qfn, dip, sot223, sot23, bga,
  res, cap, ferrite, polyfuse, resArray, tantalum, diode, inductor, led,
  crystalHC49, crystalSMD, crystalCyl, resonator, capElec, button, header,
  jumper, testpad, fiducial,
  usbB, usbMini, usbMicro, usbC, usbA, rj45, microHdmi, audioJack, barrelJack,
  fpc, microSD, rfModule, shieldCan, chipAntenna, slideSwitch, jstPH,
  rgbLed: rgbLed5050,
};

const BLACK_BOTTOM_DEFAULT = { ...THEMES.black, pour: '#303439', base: '#121416', trace: '#565c65' };

function resolveTheme(theme) {
  if (!theme) return THEMES.green;
  if (typeof theme === 'string') return THEMES[theme] || THEMES.green;
  return { ...THEMES.green, ...theme };
}

/**
 * Compile a declarative board JSON definition into a Three.js Board result matching `board.finish()`.
 */
export function buildBoardFromJson(schema, opts = {}) {
  if (!schema || !schema.pcb) throw new Error('Invalid board JSON: missing "pcb" object.');
  const { w, h, t = 1.6, r = 1.0, theme = 'green', bottomTheme, finish = 'gold', holes = [] } = schema.pcb;
  const topTheme = resolveTheme(theme);
  const b = new Board({ w, h, t, r, theme: topTheme, finish, holes, quality: opts.quality ?? 1 });

  // Support slightly lighter underside masks on dark/black boards so bottom traces stay visible
  const resolvedBottom = bottomTheme
    ? resolveTheme(bottomTheme)
    : (theme === 'black' ? BLACK_BOTTOM_DEFAULT : null);
  if (resolvedBottom && typeof b._paint === 'function') {
    const paint = b._paint.bind(b);
    b._paint = (side) => {
      b.theme = side === 'bottom' ? resolvedBottom : topTheme;
      try { return paint(side); } finally { b.theme = topTheme; }
    };
  }

  for (const ko of schema.keepouts || []) {
    b.keepout(ko.x, ko.y, ko.w, ko.h, { side: ko.side ?? 'top' });
  }

  for (const p of schema.pads || []) {
    b.pad(p.x, p.y, p.w, p.h, { rot: p.rot ?? 0, side: p.side ?? 'top', shape: p.shape ?? 'rect', finish: p.finish });
  }
  for (const hPad of schema.th || []) {
    b.th(hPad.x, hPad.y, { d: hPad.d, hole: hPad.hole, square: !!hPad.square, finish: hPad.finish });
  }

  for (const tr of schema.traces || []) {
    if (Array.isArray(tr.pts) && tr.pts.length >= 2) {
      b.trace(tr.pts, { w: tr.w ?? 0.2, side: tr.side ?? 'top' });
    }
  }
  for (const v of schema.vias || []) {
    b.via(v.x, v.y, { d: v.d ?? 0.7 });
  }

  // Pin headers with automatic pins + optional silkscreen labels + optional physical header mesh
  for (const hdr of schema.headers || []) {
    const pins = Array.isArray(hdr.pins) ? hdr.pins : [];
    const dx = hdr.dx ?? (hdr.vertical ? 0 : 2.54);
    const dy = hdr.dy ?? (hdr.vertical ? 2.54 : 0);
    pins.forEach(([silk, pinName, fn, kind], i) => {
      const px = (hdr.x0 ?? hdr.x ?? 0) + i * dx;
      const py = (hdr.y0 ?? hdr.y ?? 0) + i * dy;
      if (pinName) b.pin(px, py, pinName, fn || '', kind || 'dig');
      if (silk) {
        const lSize = hdr.labelSize ?? 0.68;
        const lRot = hdr.labelRot ?? 0;
        const offX = hdr.labelOffsetX ?? 0;
        const offY = hdr.labelOffsetY ?? 0;
        b.text(silk, px + offX, py + offY, {
          size: lSize, rot: lRot, weight: 700, align: hdr.labelAlign ?? 'center', side: hdr.labelSide ?? 'top',
        });
        if (hdr.bottomLabels !== false) {
          b.text(silk, px + (hdr.bottomLabelOffsetX ?? offX), py + (hdr.bottomLabelOffsetY ?? -offY), {
            size: hdr.bottomLabelSize ?? lSize,
            rot: hdr.bottomLabelRot ?? (lRot === 0 ? 180 : -lRot),
            weight: 700,
            align: hdr.bottomLabelAlign ?? hdr.labelAlign ?? 'center',
            side: 'bottom',
          });
        }
      }
    });
    if (hdr.render !== false && pins.length) {
      const cx = (hdr.x0 ?? hdr.x ?? 0) + ((pins.length - 1) * dx) / 2;
      const cy = (hdr.y0 ?? hdr.y ?? 0) + ((pins.length - 1) * dy) / 2;
      const mesh = header(b, {
        x: hdr.cx ?? cx,
        y: hdr.cy ?? cy,
        nx: hdr.nx ?? pins.length,
        ny: hdr.ny ?? 1,
        rot: hdr.rot ?? (hdr.vertical ? 90 : 0),
        side: hdr.side ?? 'top',
        type: hdr.type ?? 'maleDown',
        pin1: hdr.pin1 ?? false,
      });
      if (hdr.tag) b.tag(mesh, hdr.tag);
    }
  }

  for (const p of schema.pins || []) {
    b.pin(p.x, p.y, p.name, p.fn || '', p.kind || 'dig');
  }

  // Declarative tagged 3D components (prefers `components`, falls back to array `parts`)
  const compList = Array.isArray(schema.components)
    ? schema.components
    : (Array.isArray(schema.parts) ? schema.parts : []);
  for (const part of compList) {
    const fn = PART_BUILDERS[part.fn];
    if (!fn) {
      console.warn(`[blinky/schema] Unknown component builder "${part.fn}"`);
      continue;
    }
    const { fn: _fn, tag, ...args } = part;
    const builtPart = fn(b, args);
    if (tag && builtPart) b.tag(builtPart, tag);
  }

  if (Array.isArray(schema.passives) && schema.passives.length) {
    const pMesh = passives(b, schema.passives);
    if (schema.passivesTag) b.tag(pMesh, schema.passivesTag);
  }

  for (const c of schema.circles || []) {
    b.circle(c.x, c.y, c.r, { fill: !!c.fill, side: c.side ?? 'top' });
  }
  for (const tx of schema.texts || []) {
    b.text(tx.text, tx.x, tx.y, {
      size: tx.size ?? 0.8,
      weight: tx.weight ?? 600,
      rot: tx.rot ?? 0,
      align: tx.align ?? 'center',
      side: tx.side ?? 'top',
    });
  }

  return b.finish();
}

function normalizeBase(apiBase) {
  return String(apiBase || '/boards').replace(/\/+$/, '');
}

function resolveBoardUrl(apiBase, fileOrPath, id) {
  const target = fileOrPath || `${encodeURIComponent(id)}.json`;
  if (/^https?:\/\//i.test(target) || target.startsWith('/')) return target;
  return `${normalizeBase(apiBase)}/${target.replace(/^\/+/, '')}`;
}

/**
 * Fetch the dynamic board catalog JSON from `apiBase/catalog.json` and return lightweight board descriptors.
 * Failing fetches degrade cleanly to an empty array so built-in boards still boot immediately.
 */
export async function fetchBoardCatalog(apiBase = '/boards') {
  const base = normalizeBase(apiBase);
  const url = `${base}/catalog.json`;
  try {
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) return [];
    const data = await res.json();
    const list = Array.isArray(data) ? data : (Array.isArray(data?.boards) ? data.boards : []);
    return list
      .filter((entry) => entry && entry.id)
      .map((entry) => ({
        ...entry,
        _remote: true,
        _hydrated: false,
        _schemaUrl: resolveBoardUrl(base, entry.file || entry.url, entry.id),
        parts: entry.parts || {},
      }));
  } catch (err) {
    console.info('[blinky] dynamic board catalog unavailable, using built-in boards:', err?.message || err);
    return [];
  }
}

/**
 * Lazy-load a remote board JSON schema into the board descriptor and wire its `build(opts)` function.
 */
export async function hydrateBoardDef(def) {
  if (!def || !def._remote || def._hydrated) return def;
  if (def._hydrating) return def._hydrating;

  def._hydrating = (async () => {
    const res = await fetch(def._schemaUrl);
    if (!res.ok) throw new Error(`Failed to load board schema "${def.id}" (${res.status})`);
    const schema = await res.json();
    // Merge educational/workbench fields without clobbering lightweight catalog defaults if omitted
    const {
      pcb: _p, keepouts: _k, headers: _h, pins: _pi, components: _c,
      passives: _pa, passivesTag: _pt, traces: _tr, vias: _vi, pads: _pd, th: _th, texts: _tx, circles: _ci,
      parts: partField, partsMeta, ...rest
    } = schema;
    Object.assign(def, rest);
    if (partsMeta && typeof partsMeta === 'object') def.parts = partsMeta;
    else if (partField && !Array.isArray(partField) && typeof partField === 'object') def.parts = partField;

    def._schema = schema;
    def.build = (opts = {}) => buildBoardFromJson(schema, opts);
    def._hydrated = true;
    return def;
  })();

  try {
    return await def._hydrating;
  } finally {
    def._hydrating = null;
  }
}
