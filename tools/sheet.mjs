// Renders displays to a PNG contact sheet, for checking how they look.
//   PARTENZA_DEV=/path/to/node_modules node tools/sheet.mjs out.png spec.json
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { render } from '../src/render.js';

const mods = process.env.PARTENZA_DEV || join(process.cwd(), 'node_modules');
const require = createRequire(join(mods, 'x.js'));
const { Resvg } = require('@resvg/resvg-js');

const [out, specFile, bg = '#2a2a2e', colsArg] = process.argv.slice(2);
const spec = JSON.parse(readFileSync(specFile, 'utf8'));
const cols = Number(colsArg) || 3;
const cellW = 620, pad = 24;
let x = 0, y = pad, rowH = 0, body = '';
spec.forEach(([kind, opts, label], i) => {
  let svg;
  try { svg = render(kind, opts); } catch (e) { console.error('FAIL', kind, JSON.stringify(opts), e.message); return; }
  const w = Number(svg.match(/width="([\d.]+)"/)[1]);
  const h = Number(svg.match(/height="([\d.]+)"/)[1]);
  const k = Math.min(1, (cellW - pad * 2) / w, 260 / h);
  const col = i % cols;
  if (col === 0 && i) { y += rowH + pad + 18; rowH = 0; }
  x = col * cellW + pad;
  const inner = svg.replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '');
  body += `<g transform="translate(${x} ${y}) scale(${k})">${inner}</g>`;
  body += `<text x="${x}" y="${y + h * k + 14}" font-family="monospace" font-size="11" fill="#999">${(label || kind + ' ' + JSON.stringify(opts)).slice(0, 95).replace(/[<&]/g, '')}</text>`;
  rowH = Math.max(rowH, h * k);
});
const W = cols * cellW, H = y + rowH + pad + 18;
const doc = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><rect width="${W}" height="${H}" fill="${bg}"/>${body}</svg>`;
const png = new Resvg(doc, { font: { loadSystemFonts: true } }).render().asPng();
writeFileSync(out, png);
console.log(out, W, H);
