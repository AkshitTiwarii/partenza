// Builds src/glyphs/*.js: glyph outlines taken from open fonts (SIL Open Font License).
// Run from a folder that has opentype.js and the @fontsource packages installed:
//   PARTENZA_FONTS=/path/to/node_modules node tools/fonts.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const mods = process.env.PARTENZA_FONTS || join(here, '..', 'node_modules');
const require = createRequire(join(mods, 'x.js'));
const opentype = require('opentype.js');

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789 .,:;!?\'"-+/&#%@()*=<>°$€£₹';
const faces = [
  ['din', '@fontsource/barlow-condensed/files/barlow-condensed-latin-600-normal.woff', 'Barlow Condensed SemiBold', CHARS],
  ['tall', '@fontsource/oswald/files/oswald-latin-600-normal.woff', 'Oswald SemiBold', CHARS],
  ['slab', '@fontsource/bitter/files/bitter-latin-700-normal.woff', 'Bitter Bold', CHARS],
  ['round', '@fontsource/nunito/files/nunito-latin-800-normal.woff', 'Nunito ExtraBold', CHARS],
];

const r = (n) => String(Math.round(n));
for (const [name, file, label, chars] of faces) {
  const buf = readFileSync(join(mods, file));
  const font = opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
  const k = 1000 / font.unitsPerEm;
  const glyphs = {};
  for (const ch of chars) {
    const g = font.charToGlyph(ch);
    if (!g || g.index === 0) continue;
    const p = g.getPath(0, 0, 1000);
    let d = '';
    for (const c of p.commands) {
      if (c.type === 'M') d += `M${r(c.x)} ${r(c.y)}`;
      else if (c.type === 'L') d += `L${r(c.x)} ${r(c.y)}`;
      else if (c.type === 'Q') d += `Q${r(c.x1)} ${r(c.y1)} ${r(c.x)} ${r(c.y)}`;
      else if (c.type === 'C') d += `C${r(c.x1)} ${r(c.y1)} ${r(c.x2)} ${r(c.y2)} ${r(c.x)} ${r(c.y)}`;
      else if (c.type === 'Z') d += 'Z';
    }
    glyphs[ch] = [Math.round(g.advanceWidth * k), d];
  }
  const capG = font.charToGlyph('H').getBoundingBox();
  const digG = font.charToGlyph('0').getBoundingBox();
  const out = {
    name: label,
    cap: Math.round(capG.y2 * k),
    digit: Math.round(digG.y2 * k),
    glyphs,
  };
  writeFileSync(join(here, '..', 'src', 'glyphs', name + '.js'),
    `// Outlines from ${label} (SIL Open Font License 1.1). See FONTS.md.\nexport default ${JSON.stringify(out)};\n`);
  console.log(name, Object.keys(glyphs).length, 'glyphs', JSON.stringify(out).length, 'bytes', 'cap', out.cap);
}
