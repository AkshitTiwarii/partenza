// Small helpers shared by every display.

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const n = (v) => {
  const r = Math.round(v * 100) / 100;
  return String(Object.is(r, -0) ? 0 : r);
};

export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

// A short stable id from any value, so two renders of the same options give the same markup.
export function hash(value) {
  const s = typeof value === 'string' ? value : JSON.stringify(value);
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}

// A small seeded random number generator (mulberry32).
export function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function parseColor(c) {
  c = String(c).trim();
  if (c[0] === '#') {
    let h = c.slice(1);
    if (h.length === 3) h = h.replace(/./g, '$&$&');
    const v = parseInt(h.slice(0, 6), 16);
    return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
  }
  const m = c.match(/rgba?\(([^)]+)\)/);
  if (m) return m[1].split(/[\s,/]+/).slice(0, 3).map(Number);
  return [128, 128, 128];
}

const hex2 = (v) => clamp(Math.round(v), 0, 255).toString(16).padStart(2, '0');
export const toHex = (rgb) => '#' + hex2(rgb[0]) + hex2(rgb[1]) + hex2(rgb[2]);

// Mixes colour a toward colour b. t = 0 gives a, t = 1 gives b.
export function mix(a, b, t) {
  const A = parseColor(a);
  const B = parseColor(b);
  return toHex([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
}
export const lighten = (c, t) => mix(c, '#ffffff', t);
export const darken = (c, t) => mix(c, '#000000', t);

export function luminance(c) {
  const [r, g, b] = parseColor(c).map((v) => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export const bool = (v) => v === true || v === '' || v === 'true' || v === '1' || v === 1 || v === 'on' || v === 'yes';

export const num = (v, d) => {
  if (v === undefined || v === null || v === '') return d;
  const x = Number(v);
  return Number.isFinite(x) ? x : d;
};

export function linearGradient(id, stops, x1 = 0, y1 = 0, x2 = 0, y2 = 1) {
  return `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops
    .map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`)
    .join('')}</linearGradient>`;
}

export function radialGradient(id, stops, cx = 0.5, cy = 0.5, r = 0.5) {
  return `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops
    .map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a === undefined ? '' : ` stop-opacity="${a}"`}/>`)
    .join('')}</radialGradient>`;
}

export function roundRect(x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  return `M${n(x + r)} ${n(y)}H${n(x + w - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w)} ${n(y + r)}V${n(y + h - r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + w - r)} ${n(y + h)}H${n(x + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x)} ${n(y + h - r)}V${n(y + r)}A${n(r)} ${n(r)} 0 0 1 ${n(x + r)} ${n(y)}Z`;
}

export const circlePath = (cx, cy, r) =>
  `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;

// A soft bloom for anything that lights up: a wide faint halo, a tight halo, then the shape itself.
export function glowFilter(id, sd, x, y, w, h, wide = 0.55) {
  return (
    `<filter id="${id}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">` +
    `<feGaussianBlur in="SourceGraphic" stdDeviation="${n(sd * 3.2)}" result="wide"/><feComponentTransfer in="wide" result="bloom"><feFuncA type="linear" slope="${wide}"/></feComponentTransfer>` +
    `<feGaussianBlur in="SourceGraphic" stdDeviation="${n(sd)}" result="near"/><feMerge><feMergeNode in="bloom"/><feMergeNode in="near"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`
  );
}
