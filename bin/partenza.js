#!/usr/bin/env node
/*! partenza v0.1.1 | MIT License | https://akshittiwari.cv */
// Draws any Partenza display to an SVG file from the command line.
import { writeFileSync } from 'node:fs';
import { render, kinds, presets, families, renderPreset, housings, version } from '../src/index.js';

const HELP = `partenza ${version}

Draw a display:
  partenza flap "HELLO" --skin airport > hello.svg
  partenza segment 12:45 --skin red --size 120 -o clock.svg
  partenza preset departures-hall -o board.svg

Look around:
  partenza kinds            the eleven kinds of display
  partenza list [family]    every named preset, or one family
  partenza skins <kind>     the skins a kind accepts
  partenza housings         the cases a display can sit in

Any option from the documentation can be passed as --name value.`;

const args = process.argv.slice(2);
const flags = {};
const words = [];
for (let i = 0; i < args.length; i++) {
  const a = args[i];
  if (a === '-o') flags.out = args[++i];
  else if (a === '-h' || a === '--help') flags.help = true;
  else if (a.startsWith('--')) {
    const next = args[i + 1];
    if (next === undefined || next.startsWith('--')) flags[a.slice(2)] = 'true';
    else flags[a.slice(2)] = args[++i];
  } else words.push(a);
}

const say = (text) => process.stdout.write(text + '\n');
const fail = (text) => { process.stderr.write(text + '\n'); process.exit(1); };
const { out, help, ...options } = flags;
const emit = (svg) => (out ? writeFileSync(out, svg) : say(svg));
const [command, ...rest] = words;

try {
  if (!command || help || command === 'help') say(HELP);
  else if (command === 'version') say(version);
  else if (command === 'kinds') say(Object.values(kinds).map((k) => `${k.name.padEnd(9)} ${k.title}`).join('\n'));
  else if (command === 'housings') say(Object.keys(housings).join('\n'));
  else if (command === 'skins') {
    const k = kinds[rest[0]];
    if (!k) fail(`Choose a kind: ${Object.keys(kinds).join(', ')}.`);
    say(Object.keys(k.skins || {}).join('\n'));
  } else if (command === 'list') {
    const chosen = rest[0] ? presets.filter((p) => p.family === rest[0]) : presets;
    if (!chosen.length) fail(`Choose a family: ${families.map((f) => f.id).join(', ')}.`);
    say(chosen.map((p) => `${p.id.padEnd(22)} ${p.family.padEnd(12)} ${p.note}`).join('\n'));
  } else if (command === 'preset') {
    if (!rest[0]) fail('Name a preset. Run "partenza list" to see them all.');
    emit(renderPreset(rest[0], rest[1] !== undefined ? { ...options, value: rest[1] } : options));
  } else if (kinds[command]) {
    emit(render(command, rest[0] !== undefined ? { ...options, value: rest.join(' ') } : options));
  } else fail(`"${command}" is not a display or a command. Run "partenza help" to see what is possible.`);
} catch (error) {
  fail(error.message);
}
