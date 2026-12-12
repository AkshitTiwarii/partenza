// Text drawn as outlines, so a display looks the same in every browser and on a server.
import din from './glyphs/din.js';
import tall from './glyphs/tall.js';
import slab from './glyphs/slab.js';
import round from './glyphs/round.js';
import { n } from './util.js';

export const faces = { din, tall, slab, round };

export function face(name) {
  return faces[name] || faces.din;
}

export function glyph(font, ch) {
  const f = face(font);
  return f.glyphs[ch] || f.glyphs[String(ch).toUpperCase()] || f.glyphs[' '];
}

// Width of a string at a cap height of `cap` pixels.
export function textWidth(str, cap, font = 'din', tracking = 0) {
  const f = face(font);
  const k = cap / f.cap;
  let w = 0;
  for (const ch of String(str)) w += (glyph(font, ch) || [0])[0] * k + tracking;
  return w - (str.length ? tracking : 0);
}

// One path for a string. (x, y) is the baseline start, `cap` is the capital height in pixels.
export function textPath(str, x, y, cap, { font = 'din', anchor = 'start', tracking = 0, fill = '#000', opacity, attrs = '' } = {}) {
  const f = face(font);
  const k = cap / f.cap;
  const w = textWidth(str, cap, font, tracking);
  let cx = anchor === 'middle' ? x - w / 2 : anchor === 'end' ? x - w : x;
  let out = '';
  for (const ch of String(str)) {
    const g = glyph(font, ch);
    if (!g) continue;
    if (g[1]) out += `<path transform="translate(${n(cx)} ${n(y)}) scale(${n4(k)})" d="${g[1]}"/>`;
    cx += g[0] * k + tracking;
  }
  if (!out) return '';
  return `<g fill="${fill}"${opacity === undefined ? '' : ` fill-opacity="${opacity}"`}${attrs ? ' ' + attrs : ''}>${out}</g>`;
}

const n4 = (v) => String(Math.round(v * 10000) / 10000);
