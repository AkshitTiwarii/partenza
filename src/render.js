/*! partenza v0.1.1 | MIT License | https://akshittiwari.cv */
// Turns a kind and its options into one SVG string. This works anywhere JavaScript runs.
import { hash, n } from './util.js';
import { kinds } from './kinds/index.js';
import { house } from './housing.js';

const COLOUR_KEYS = ['card', 'ink', 'plate', 'labelcolor', 'dots', 'color', 'glass', 'face', 'needle', 'shell', 'accent'];
const safeColour = (v) => String(v).replace(/[^#\w(),.%\s-]/g, '').slice(0, 40);

export function normalise(kind, options = {}) {
  const o = { ...options };
  for (const k of COLOUR_KEYS) if (o[k] !== undefined && o[k] !== null) o[k] = safeColour(o[k]);
  if (o.value !== undefined && o.value !== null) o.value = String(o.value);
  o.kind = kind;
  o.id = 'pz' + hash([kind, o]);
  return o;
}

// Builds the parts of a display: size, markup, and the model the moving parts need.
export function build(kind, options) {
  const k = kinds[kind];
  if (!k) throw new Error(`Partenza has no display called "${kind}". Choose one of: ${Object.keys(kinds).join(', ')}.`);
  const o = normalise(kind, options);
  const part = k.render(o);
  const framed = house(o, part);
  const scale = Number(o.scale) > 0 ? Number(o.scale) : 1;
  const label = o.title || (o.value ? `${k.title}: ${o.value}` : k.title);
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${n(framed.w)} ${n(framed.h)}" width="${n(framed.w * scale)}" height="${n(framed.h * scale)}" role="img" aria-label="${label.replace(/[&<>"]/g, ' ')}">` +
    `<defs>${framed.defs}</defs>${framed.body}</svg>`;
  // Every string in the markup comes from numbers, glyph tables and cleaned colours. This guard keeps it that way.
  if (/<script|<foreignObject|\son\w+\s*=|javascript:/i.test(svg)) throw new Error('Partenza refused to draw markup that could run code.');
  return { svg, w: framed.w * scale, h: framed.h * scale, m: part.m, kind: k };
}

/** Render retro split-flap boards and clocks as SVG.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export function render(kind, options) {
  return build(kind, options).svg;
}
