import test from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { render, build, kinds, presets, families, renderPreset, preset, housings, formatDate, formatSpan, formatNumber, modeValue } from '../src/index.js';

const clean = (svg) => svg.startsWith('<svg') && svg.endsWith('</svg>') && !/NaN|undefined|Infinity/.test(svg);

test('every kind draws with its defaults', () => {
  for (const kind of Object.keys(kinds)) assert.ok(clean(render(kind)), kind);
});

test('every skin of every kind draws', () => {
  for (const [kind, info] of Object.entries(kinds))
    for (const skin of Object.keys(info.skins || {})) assert.ok(clean(render(kind, { skin })), `${kind} ${skin}`);
});

test('every housing draws around a display', () => {
  for (const housing of Object.keys(housings)) {
    const bare = build('segment', { value: '12:45' });
    const housed = build('segment', { value: '12:45', housing, caption: 'TIMER' });
    assert.ok(clean(housed.svg), housing);
    assert.ok(housed.w > bare.w && housed.h > bare.h, housing);
  }
});

test('the catalogue holds between 200 and 300 presets with unique ids', () => {
  assert.ok(presets.length >= 200 && presets.length <= 300, String(presets.length));
  assert.equal(new Set(presets.map((p) => p.id)).size, presets.length);
  assert.equal(families.reduce((sum, f) => sum + f.count, 0), presets.length);
});

test('every preset draws, has a name and a note that is a sentence', () => {
  for (const p of presets) {
    assert.ok(clean(renderPreset(p.id)), p.id);
    assert.ok(p.name && /^[A-Z0-9].*\.$/.test(p.note), `${p.id}: ${p.note}`);
    assert.ok(!/[–—]/.test(p.name + p.note), `${p.id} has a dash`);
  }
});

test('a preset accepts a new value', () => {
  const svg = renderPreset('departures-hall', { value: '11:15,MADRID,D02' });
  assert.match(svg, /MADRID/);
  assert.equal(preset('no-such-preset'), undefined);
  assert.throws(() => renderPreset('no-such-preset'));
});

test('text is escaped and markup that could run code is refused', () => {
  const svg = render('flap', { value: 'A<B', title: '<script>alert(1)</script>' });
  assert.ok(!/<script/i.test(svg));
  assert.ok(!/<script/i.test(render('lamp', { label: '<script>x</script>' })));
});

test('an unknown kind is reported clearly', () => {
  assert.throws(() => render('hologram'), /hologram/);
});

test('sizes scale with the size option', () => {
  const small = build('flap', { value: 'HELLO', size: 40 });
  const large = build('flap', { value: 'HELLO', size: 80 });
  assert.ok(Math.abs(large.w / small.w - 2) < 0.05);
});

test('the same options give the same picture apart from generated ids', () => {
  const strip = (s) => s.replace(/pz[a-z0-9]+/g, 'id');
  assert.equal(strip(render('nixie', { value: '1984' })), strip(render('nixie', { value: '1984' })));
});

test('dates, spans and numbers are formatted', () => {
  const d = new Date(Date.UTC(2026, 0, 5, 9, 7, 3));
  assert.equal(formatDate(d, 'HH:mm:ss', 'UTC'), '09:07:03');
  assert.equal(formatDate(d, 'DD MMM YYYY', 'UTC'), '05 JAN 2026');
  assert.equal(formatSpan(3723000, 'HH:mm:ss'), '01:02:03');
  assert.equal(formatNumber(1234.5, { decimals: 1, group: true }), '1,234.5');
  assert.equal(formatNumber(42, { digits: 6 }), '000042');
});

test('modes produce values over time', () => {
  const state = { start: 0 };
  assert.equal(modeValue({ mode: 'stopwatch', format: 'mm:ss' }, state, 65000), '01:05');
  const count = { start: 0 };
  assert.equal(modeValue({ mode: 'counter', from: 0, to: 100, duration: 1000 }, count, 5000), '100');
  assert.equal(count.done, true);
  const cycle = { start: 0 };
  assert.equal(modeValue({ mode: 'cycle', values: 'ONE|TWO|THREE', interval: 1000 }, cycle, 1500), 'TWO');
});

test('the command line tool writes an SVG and lists presets', () => {
  const bin = fileURLToPath(new URL('../bin/partenza.js', import.meta.url));
  const svg = execFileSync(process.execPath, [bin, 'flap', 'HELLO', '--skin', 'airport'], { encoding: 'utf8' });
  assert.ok(clean(svg.trim()));
  const list = execFileSync(process.execPath, [bin, 'list'], { encoding: 'utf8' }).trim().split('\n');
  assert.equal(list.length, presets.length);
});
