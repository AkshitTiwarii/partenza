/*! partenza v0.1.1 | MIT License | https://akshittiwari.cv */
// Partenza: split-flap boards, flip clocks, LED digits and every other retro readout, drawn as SVG.
export { render, build } from './render.js';
export { kinds } from './kinds/index.js';
export { housings } from './housing.js';
export { cardSkins, glowSkins, discSkins, tubeSkins, tubeScreens, wheelSkins, lampColors } from './skins.js';
export { barSkins } from './kinds/bars.js';
export { needleSkins } from './kinds/needle.js';
export { faces } from './text.js';
export { formatDate, formatSpan, formatNumber, modeValue, MODES } from './modes.js';
export { define, usePresets, PartenzaElement, TAGS, ATTRS } from './element.js';
export { presets, families, preset, renderPreset } from './catalogue.js';
export const version = '0.1.1';
