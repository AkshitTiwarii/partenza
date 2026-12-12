// Housings: the case a display sits in. Any display can take any housing.
import { n, num, lighten, darken, linearGradient } from './util.js';
import { textPath } from './text.js';

// fill: [top, bottom]. pad is measured in units of the display's height. r is the corner radius in the same unit.
export const housings = {
  bezel: { fill: ['#1d1d1f', '#0c0c0d'], pad: 0.09, r: 0.07 },
  slab: { fill: ['#26262a', '#121214'], pad: 0.2, r: 0.1, lip: true, ink: '#9a9aa0' },
  aluminium: { fill: ['#dcdde0', '#a4a6ab'], pad: 0.2, r: 0.05, tex: 'brushed', screws: true, ink: '#2b2c2f' },
  cream: { fill: ['#f1e9d6', '#d8cdb3'], pad: 0.22, r: 0.16, ink: '#5a4e3a' },
  orange: { fill: ['#ff7d2e', '#de4d0c'], pad: 0.22, r: 0.2, ink: '#5a1c00' },
  walnut: { fill: ['#6d4428', '#472a17'], pad: 0.2, r: 0.05, tex: 'wood', ink: '#ecd6b3' },
  teak: { fill: ['#b47540', '#875024'], pad: 0.2, r: 0.05, tex: 'wood', ink: '#3a1f0a' },
  bakelite: { fill: ['#40261a', '#1a0d08'], pad: 0.24, r: 0.24, gloss: true, ink: '#d9b98a' },
  chrome: { fill: ['#f4f6f8', '#7d848c'], pad: 0.13, r: 0.1, chrome: true, ink: '#1b1d20' },
  brass: { fill: ['#e6c873', '#94701f'], pad: 0.16, r: 0.05, tex: 'brushed', screws: true, ink: '#3a2a05' },
  enamel: { fill: ['#f8f6ef', '#e5e1d4'], pad: 0.2, r: 0.04, border: '#151515', ink: '#151515' },
  station: { fill: ['#18432f', '#0e2a1f'], pad: 0.2, r: 0.03, border: '#ebe4ca', ink: '#ebe4ca' },
  rack: { fill: ['#2c2d30', '#18191b'], pad: 0.18, r: 0.02, ears: true, screws: true, tex: 'brushed', ink: '#c9c9cc' },
  olive: { fill: ['#60654a', '#43482f'], pad: 0.2, r: 0.03, screws: true, ink: '#e8e3b8' },
  pcb: { fill: ['#11633f', '#0a4429'], pad: 0.2, r: 0.02, pads: true, ink: '#e6f2e6' },
  lab: { fill: ['#939c9f', '#6c7578'], pad: 0.2, r: 0.04, tex: 'hammer', screws: true, ink: '#1c2022' },
  smoked: { fill: ['#2c2622', '#120e0c'], pad: 0.18, r: 0.12, gloss: true, ink: '#b9a999' },
  mint: { fill: ['#c4e6d4', '#9bcab3'], pad: 0.22, r: 0.18, ink: '#1e4a39' },
  signal: { fill: ['#d93a2b', '#a9281c'], pad: 0.2, r: 0.14, ink: '#ffe9d9' },
  putty: { fill: ['#d9d3c7', '#bdb6a8'], pad: 0.2, r: 0.08, screws: true, ink: '#3b382f' },
};

function screw(x, y, r, dark) {
  return (
    `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${dark ? '#55575c' : '#c9cbcf'}" stroke="#000" stroke-opacity="0.35" stroke-width="${n(r * 0.16)}"/>` +
    `<path d="M${n(x - r * 0.62)} ${n(y - r * 0.2)}L${n(x + r * 0.62)} ${n(y + r * 0.2)}" stroke="#000" stroke-opacity="0.55" stroke-width="${n(r * 0.26)}" stroke-linecap="round"/>`
  );
}

export function house(o, part) {
  const h = housings[o.housing];
  const caption = o.caption ? String(o.caption).toUpperCase() : '';
  if (!h) return part;
  const id = o.id + 'h';
  const u = Math.max(40, Math.min(part.h, part.w * 0.6, 220));
  const pad = u * h.pad;
  const capSize = Math.max(8, u * 0.085);
  const capH = caption ? capSize * 2.3 : 0;
  const ears = h.ears ? u * 0.3 : 0;
  const W = part.w + pad * 2 + ears * 2;
  const H = part.h + pad * 2 + capH;
  const r = u * h.r;
  const dark = parseInt(h.fill[1].slice(1, 3), 16) < 100;
  let defs = part.defs + linearGradient(id + 'f', h.chrome
    ? [[0, '#fbfcfd'], [0.3, '#b8bec5'], [0.5, '#6f767e'], [0.56, '#e9edf0'], [1, '#8b929a']]
    : [[0, h.fill[0]], [1, h.fill[1]]]);
  let over = '';
  if (h.tex) {
    const freq = h.tex === 'wood' ? `${n(0.9 / u)} ${n(26 / u)}` : h.tex === 'brushed' ? `${n(0.25 / u)} ${n(60 / u)}` : `${n(9 / u)} ${n(9 / u)}`;
    const k = h.tex === 'wood' ? '1.9 0 0 0 -0.62' : h.tex === 'brushed' ? '0.9 0 0 0 -0.28' : '1.5 0 0 0 -0.5';
    defs += `<filter id="${id}t" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="${freq}" numOctaves="${h.tex === 'wood' ? 3 : 2}" seed="${(parseInt(o.id.slice(2, 6), 36) % 90) + 3}"/>` +
      `<feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  ${k}"/><feComposite in2="SourceGraphic" operator="in"/></filter>`;
    over += `<rect width="${n(W)}" height="${n(H)}" rx="${n(r)}" fill="#000" filter="url(#${id}t)" opacity="${h.tex === 'wood' ? 0.55 : h.tex === 'brushed' ? 0.5 : 0.4}"/>`;
  }
  if (h.gloss) {
    defs += linearGradient(id + 'g', [[0, '#fff', 0.26], [0.42, '#fff', 0.03], [0.43, '#fff', 0]], 0, 0, 0.12, 1);
    over += `<rect width="${n(W)}" height="${n(H)}" rx="${n(r)}" fill="url(#${id}g)"/>`;
  }
  // A thin light edge on top and a dark one below make the case read as a solid object.
  over += `<rect x="0.75" y="0.75" width="${n(W - 1.5)}" height="${n(H - 1.5)}" rx="${n(Math.max(0, r - 0.75))}" fill="none" stroke="#fff" stroke-opacity="${dark ? 0.1 : 0.45}" stroke-width="1.5"/>` +
    `<path d="M${n(r)} ${n(H - 0.75)}H${n(W - r)}" stroke="#000" stroke-opacity="0.35" stroke-width="1.5"/>`;
  if (h.border) over += `<rect x="${n(u * 0.035)}" y="${n(u * 0.035)}" width="${n(W - u * 0.07)}" height="${n(H - u * 0.07)}" rx="${n(Math.max(0, r - u * 0.02))}" fill="none" stroke="${h.border}" stroke-width="${n(u * 0.022)}"/>`;
  if (h.screws) {
    const s = u * 0.032, inset = h.ears ? ears / 2 : pad / 2;
    for (const [x, y] of [[inset, pad / 2], [W - inset, pad / 2], [inset, H - pad / 2], [W - inset, H - pad / 2]]) over += screw(x, h.ears ? (y < H / 2 ? H * 0.22 : H * 0.78) : y, s, dark);
  }
  if (h.pads) {
    const s = u * 0.022;
    let d = '';
    for (let x = pad; x < W - pad; x += u * 0.085) d += `M${n(x - s)} ${n(H - pad * 0.45)}a${n(s)} ${n(s)} 0 1 0 ${n(s * 2)} 0a${n(s)} ${n(s)} 0 1 0 ${n(-s * 2)} 0z`;
    over += `<path d="${d}" fill="#e8c36a"/><path d="M${n(pad)} ${n(pad * 0.45)}H${n(W * 0.4)}l${n(u * 0.06)} ${n(u * 0.05)}H${n(W - pad)}" fill="none" stroke="#1c8a58" stroke-width="${n(u * 0.012)}"/>`;
  }
  // The display sits in a shallow recess.
  const rr = Math.min(r, u * 0.06) + u * 0.012;
  const recess = `<rect x="${n(ears + pad - u * 0.014)}" y="${n(pad - u * 0.014)}" width="${n(part.w + u * 0.028)}" height="${n(part.h + u * 0.028)}" rx="${n(rr)}" fill="#000" fill-opacity="0.55"/>` +
    `<path d="M${n(ears + pad)} ${n(pad + part.h + u * 0.018)}H${n(ears + pad + part.w)}" stroke="#fff" stroke-opacity="${dark ? 0.08 : 0.5}" stroke-width="${n(u * 0.01)}"/>`;
  const text = caption ? textPath(caption, W / 2, H - pad * 0.5 - capH * 0.16, capSize, { font: 'din', anchor: 'middle', tracking: capSize * 0.18, fill: h.ink || '#888' }) : '';
  const body = `<rect width="${n(W)}" height="${n(H)}" rx="${n(r)}" fill="url(#${id}f)"/>${over}${recess}<g transform="translate(${n(ears + pad)} ${n(pad)})">${part.body}</g>${text}`;
  return { ...part, w: W, h: H, defs, body };
}
