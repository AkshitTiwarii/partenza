// Writes one contact-sheet spec per catalogue family, for checking every preset by eye.
import { writeFileSync, mkdirSync } from 'node:fs';
import { presets, families, stillValue } from '../src/catalogue.js';
import { render } from '../src/render.js';
const out = process.argv[2] || 'sheets/cat';
mkdirSync(out, { recursive: true });
let bad = 0;
for (const f of families) {
  const spec = presets.filter((p) => p.family === f.id).map((p) => {
    let o = { ...p.options };
    if (o.mode && o.value === undefined) o.value = stillValue(p.kind, o);
    try { const s = render(p.kind, o); if (/NaN|undefined/.test(s)) { bad++; console.log('BAD markup', p.id, s.match(/.{30}(NaN|undefined).{30}/)?.[0]); } } catch (e) { bad++; console.log('FAIL', p.id, e.message); }
    return [p.kind, o, p.id];
  });
  writeFileSync(`${out}/${f.id}.json`, JSON.stringify(spec));
}
const ids = new Set(); for (const p of presets) { if (ids.has(p.id)) console.log('DUP', p.id); ids.add(p.id); }
console.log(presets.length, 'presets;', families.map((f) => f.id + ' ' + f.count).join(', '), '; bad', bad);
