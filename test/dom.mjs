// Mounts every preset in a simulated browser and exercises its moving parts.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';
const mods = process.env.PARTENZA_DEV || new URL('../node_modules', import.meta.url).pathname;
const require = createRequire(join(mods, 'x.js'));
const { JSDOM, VirtualConsole } = require('jsdom');
const errors = [];
const vc = new VirtualConsole();
vc.on('jsdomError', (e) => errors.push('jsdom: ' + (e.detail?.stack || e.stack || e.message)));
vc.on('error', (...a) => errors.push('console.error: ' + a.join(' ')));
vc.on('warn', (...a) => errors.push('console.warn: ' + a.join(' ')));
const dom = new JSDOM('<!doctype html><body></body>', { runScripts: 'outside-only', pretendToBeVisual: true, virtualConsole: vc });
const { window } = dom;
window.eval(readFileSync(new URL('../dist/partenza.min.js', import.meta.url), 'utf8'));
const P = window.Partenza;
const doc = window.document;
const els = [];
for (const p of P.presets) {
  const el = doc.createElement('pz-display');
  el.setAttribute('preset', p.id);
  doc.body.appendChild(el);
  els.push([p, el]);
}
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
await wait(300);
let drawn = 0;
for (const [p, el] of els) {
  if (el.shadowRoot && el.shadowRoot.querySelector('svg')) drawn++;
  else errors.push('not drawn: ' + p.id);
}
// Change values on the displays that are not running a mode.
const next = { flap: 'CHANGED', flip: '23:59', segment: '8.8', matrix: 'Changed', flipdot: 'CHANGED', crt: 'CHANGED', nixie: '9', roller: '9', bars: '90', needle: '90', lamp: 'blink' };
for (const [p, el] of els) {
  if (p.options.mode) continue;
  try { el.setAttribute('value', next[p.kind]); el.play(); } catch (e) { errors.push(`set ${p.id}: ${e.stack}`); }
}
await wait(1500);
for (const [p, el] of els) { try { el.pause(); el.resume(); el.set(next[p.kind], false); } catch (e) { errors.push(`pause ${p.id}: ${e.stack}`); } }
await wait(400);
for (const [, el] of els) el.remove();
await wait(100);
// Plain tags and attribute changes.
doc.body.innerHTML = '<pz-flap value="HI" skin="airport"></pz-flap><pz-clock></pz-clock><pz-lcd value="12.5"></pz-lcd><pz-ticker text="Hello there" cols="40"></pz-ticker><pz-vu mode="demo"></pz-vu>';
await wait(300);
const flap = doc.querySelector('pz-flap');
flap.setAttribute('skin', 'cream'); flap.value = 'A MUCH LONGER VALUE';
await wait(400);
if (!flap.shadowRoot.querySelector('svg')) errors.push('flap lost its svg');
const tags = [...doc.body.children].map((e) => e.localName + ':' + (e.shadowRoot?.querySelector('svg') ? 'ok' : 'EMPTY')).join(' ');
doc.body.innerHTML = '';
await wait(100);
console.log(`presets ${P.presets.length}, drawn ${drawn}, tags ${tags}, errors ${errors.length}`);
for (const e of errors.slice(0, 12)) console.log(' -', String(e).slice(0, 600));
window.close();
process.exit(errors.length ? 1 : 0);
