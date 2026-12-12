// Cold cathode number tubes: a glowing wire numeral inside a glass tube, in front of a fine mesh.
import { n, num, bool, linearGradient } from '../util.js';
import { tubeSkins } from '../skins.js';
import { animate } from '../motion.js';

// Wire numerals drawn in a 100 by 160 box.
const WIRES = {
  0: 'M50 8C24 8 14 40 14 80S24 152 50 152S86 120 86 80S76 8 50 8Z',
  1: 'M30 36L54 8V152',
  2: 'M16 42C18 20 32 8 50 8C70 8 84 22 84 42C84 62 68 78 48 100C32 118 20 134 14 152H86',
  3: 'M18 30C24 16 36 8 50 8C68 8 82 20 82 40C82 60 68 74 46 76C70 76 86 92 86 112C86 136 70 152 50 152C34 152 20 142 14 126',
  4: 'M66 152V8L12 108H90',
  5: 'M80 8H26L18 74C28 66 38 62 50 62C72 62 86 82 86 106C86 132 70 152 48 152C32 152 20 144 14 130',
  6: 'M74 14C66 10 60 8 52 8C28 8 14 40 14 86C14 128 28 152 50 152C70 152 86 134 86 108C86 84 70 68 50 68C32 68 18 82 14 100',
  7: 'M14 8H86L42 152',
  8: 'M50 76C32 76 20 62 20 42C20 22 32 8 50 8S80 22 80 42C80 62 68 76 50 76C30 76 14 92 14 114C14 136 30 152 50 152S86 136 86 114C86 92 70 76 50 76Z',
  9: 'M26 146C34 150 40 152 48 152C72 152 86 120 86 74C86 32 72 8 50 8C30 8 14 26 14 52C14 76 30 92 50 92C68 92 82 78 86 60',
  '-': 'M22 80H78',
  '+': 'M22 80H78M50 52V108',
  '.': 'M50 146V152',
  ':': 'M50 50V56M50 104V110',
  '%': 'M80 12L20 148M26 14a12 14 0 1 0 0.1 0ZM74 118a12 14 0 1 0 0.1 0Z',
  '°': 'M50 10a16 16 0 1 0 0.1 0Z',
  A: 'M14 152L50 8L86 152M26 104H74',
  C: 'M84 36C78 18 66 8 50 8C28 8 14 40 14 80S28 152 50 152C66 152 78 142 84 124',
  F: 'M84 8H18V152M18 78H68',
  V: 'M14 8L50 152L86 8',
  W: 'M10 8L30 152L50 60L70 152L90 8',
  M: 'M14 152V8L50 96L86 8V152',
  K: 'M18 8V152M84 8L18 92M40 66L86 152',
  H: 'M18 8V152M82 8V152M18 80H82',
  S: 'M82 32C76 16 64 8 50 8C32 8 18 20 18 40C18 60 32 70 50 78C68 86 84 96 84 118C84 138 70 152 50 152C34 152 20 142 14 124',
  P: 'M18 152V8H54C72 8 84 22 84 44S72 82 54 82H18',
  ' ': '',
};

function model(o) {
  const skin = tubeSkins[o.skin] || tubeSkins.neon;
  const S = num(o.size, 96);
  const value = String(o.value ?? '1234');
  return {
    id: o.id, S, chars: [...value.toUpperCase()],
    core: o.color ? '#fff5e6' : skin[0], glow: o.color || skin[1], haze: skin[2],
    tubeW: S * 0.74, tubeH: S * 1.36, gap: S * num(o.gap, 0.1),
    base: !(o.base === false || o.base === 'false'), mesh: !(o.mesh === false || o.mesh === 'false'),
    fade: num(o.fade, 140), bare: bool(o.bare),
  };
}

const narrow = (ch) => ch === ':' || ch === '.';

function render(o) {
  const m = model(o);
  const { S, id } = m;
  const k = S / 160 * 0.82;
  const sw = 5.2;
  let x = 0;
  let body = '';
  const baseH = m.base ? S * 0.16 : 0;
  let defs =
    linearGradient(id + 'gs', [[0, '#fff', 0.2], [0.12, '#fff', 0.05], [0.3, '#fff', 0], [0.82, '#fff', 0], [0.94, '#fff', 0.07], [1, '#fff', 0.02]], 0, 0, 1, 0) +
    linearGradient(id + 'gb', [[0, '#17100c'], [1, '#070505']]) +
    linearGradient(id + 'bs', [[0, '#2b2b2e'], [0.5, '#151517'], [1, '#0a0a0b']]) +
    `<filter id="${id}f" x="-60%" y="-30%" width="220%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${n(S * 0.045)}"/></filter>` +
    `<filter id="${id}h" x="-60%" y="-30%" width="220%" height="160%" color-interpolation-filters="sRGB"><feGaussianBlur stdDeviation="${n(S * 0.13)}"/></filter>`;
  if (m.mesh) {
    const p = S * 0.07;
    defs += `<pattern id="${id}m" width="${n(p)}" height="${n(p * 1.7)}" patternUnits="userSpaceOnUse"><path d="M0 0L${n(p / 2)} ${n(p * 0.28)}V${n(p * 0.85)}L0 ${n(p * 1.13)}M${n(p)} 0L${n(p / 2)} ${n(p * 0.28)}M0 ${n(p * 1.13)}V${n(p * 1.7)}M${n(p / 2)} ${n(p * 0.85)}L${n(p)} ${n(p * 1.13)}V${n(p * 1.7)}" fill="none" stroke="#c9b9a6" stroke-opacity="0.16" stroke-width="${n(S * 0.006)}"/></pattern>`;
  }
  const cells = [];
  for (const ch of m.chars) {
    const w = narrow(ch) ? m.tubeW * 0.46 : m.tubeW;
    const r = w / 2;
    const tube = `M0 ${n(m.tubeH)}V${n(r)}A${n(r)} ${n(r)} 0 0 1 ${n(w)} ${n(r)}V${n(m.tubeH)}Z`;
    const wire = WIRES[ch] ?? '';
    const dx = (w - 100 * k) / 2, dy = m.tubeH * 0.5 - 80 * k + S * 0.04;
    const tr = `translate(${n(dx)} ${n(dy)}) scale(${n(k)})`;
    const ghosts = narrow(ch) ? '' : ['8', '3', '0'].map((g) => `<path d="${WIRES[g]}" transform="${tr}" fill="none" stroke="#b9a18a" stroke-opacity="0.09" stroke-width="2.2"/>`).join('');
    body +=
      `<g transform="translate(${n(x)} 0)">` +
      (m.base ? `<rect x="${n(-S * 0.02)}" y="${n(m.tubeH - S * 0.02)}" width="${n(w + S * 0.04)}" height="${n(baseH)}" rx="${n(S * 0.03)}" fill="url(#${id}bs)"/>` : '') +
      `<path d="${tube}" fill="url(#${id}gb)"/>` +
      (m.mesh ? `<path d="${tube}" fill="url(#${id}m)"/>` : '') + ghosts +
      `<g class="d" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
      (m.haze ? `<path class="w" d="${wire || 'M0 0'}" transform="${tr}" stroke="${m.haze}" stroke-opacity="0.5" stroke-width="${sw * 3.4}" filter="url(#${id}h)"/>` : '') +
      `<path class="w" d="${wire || 'M0 0'}" transform="${tr}" stroke="${m.glow}" stroke-opacity="0.55" stroke-width="${sw * 4}" filter="url(#${id}h)"/>` +
      `<path class="w" d="${wire || 'M0 0'}" transform="${tr}" stroke="${m.glow}" stroke-width="${sw * 1.9}" filter="url(#${id}f)"/>` +
      `<path class="w" d="${wire || 'M0 0'}" transform="${tr}" stroke="${m.glow}" stroke-width="${sw * 1.25}"/>` +
      `<path class="w" d="${wire || 'M0 0'}" transform="${tr}" stroke="${m.core}" stroke-width="${sw * 0.55}"/></g>` +
      `<path d="${tube}" fill="url(#${id}gs)"/>` +
      `<path d="M${n(w * 0.16)} ${n(m.tubeH * 0.9)}V${n(r * 1.05)}A${n(r * 0.86)} ${n(r * 0.86)} 0 0 1 ${n(w * 0.34)} ${n(r * 0.34)}" fill="none" stroke="#fff" stroke-opacity="0.16" stroke-width="${n(S * 0.012)}" stroke-linecap="round"/>` +
      `<path d="${tube}" fill="none" stroke="#fff" stroke-opacity="0.1" stroke-width="${n(S * 0.008)}"/></g>`;
    cells.push({ ch, narrow: narrow(ch) });
    x += w + m.gap;
  }
  m.cells = cells;
  const w = Math.max(1, x - m.gap);
  const pad = m.bare ? S * 0.03 : S * 0.14;
  return { w: w + pad * 2, h: m.tubeH + baseH + pad * 2, defs, body: `<g transform="translate(${n(pad)} ${n(pad)})">${body}</g>`, m };
}

function mount(svg, m) {
  const groups = [...svg.querySelectorAll('g.d')];
  const cancels = [];
  return {
    set(value, anim) {
      const chars = [...String(value).toUpperCase()];
      if (chars.length !== m.cells.length || chars.some((c, i) => narrow(c) !== m.cells[i].narrow)) return false;
      chars.forEach((ch, i) => {
        if (ch === m.cells[i].ch) return;
        m.cells[i].ch = ch;
        const g = groups[i];
        const d = WIRES[ch] || 'M0 0';
        if (!anim) { for (const p of g.querySelectorAll('.w')) p.setAttribute('d', d); return; }
        if (cancels[i]) cancels[i]();
        let swapped = false;
        cancels[i] = animate(m.fade, (q) => {
          if (!swapped && q >= 0.4) { swapped = true; for (const p of g.querySelectorAll('.w')) p.setAttribute('d', d); if (m.click) m.click(); }
          // The old numeral dims, the new one strikes with a brief flicker.
          const level = q < 0.4 ? 1 - q * 2 : 0.2 + 0.8 * ((q - 0.4) / 0.6) * (q > 0.6 && q < 0.72 ? 0.6 : 1);
          g.setAttribute('opacity', n(level));
        }, () => g.setAttribute('opacity', 1));
      });
      return true;
    },
    destroy() { cancels.forEach((c) => c && c()); },
  };
}

export const nixie = { name: 'nixie', title: 'Number tube', skins: tubeSkins, render, mount };
