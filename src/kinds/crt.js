// Phosphor terminal screens: glowing pixel text on curved glass, with scanlines and a cursor.
import { n, num, bool, lighten, darken, glowFilter, linearGradient } from '../util.js';
import { tubeScreens } from '../skins.js';
import { font5x7 } from '../font5x7.js';
import { animate, loop } from '../motion.js';

const CW = 6, CH = 9;

function model(o) {
  const skin = tubeScreens[o.skin] || tubeScreens.green;
  const lines = String(o.value ?? 'READY.').split('\n');
  const p = num(o.size, 27) / CH;
  const m = {
    id: o.id, p, lines,
    cols: Math.max(2, Math.round(num(o.cols, Math.max(...lines.map((l) => [...l].length)) + (o.cursor === false || o.cursor === 'false' ? 0 : 1)))),
    rows: Math.max(lines.length, Math.round(num(o.rows, lines.length))),
    color: o.color || skin[0], dark: skin[1], lightc: skin[2],
    paper: o.skin === 'paper',
    cursor: !(o.cursor === false || o.cursor === 'false' || o.cursor === 'off'),
    speed: num(o.speed, 26),
    scan: !(o.scan === false || o.scan === 'false'),
    bare: bool(o.bare),
  };
  m.path = (limit = Infinity) => {
    let d = '';
    let count = 0;
    let end = [0, 0];
    const w = p * 0.94, h = p * 0.74;
    m.lines.forEach((line, li) => {
      if (li >= m.rows) return;
      [...line].slice(0, m.cols).forEach((ch, ci) => {
        if (count >= limit) return;
        count++;
        end = [ci + 1, li];
        const g = font5x7[ch] || font5x7[ch.toUpperCase()] || font5x7['?'];
        for (let c = 0; c < 5; c++)
          for (let r = 0; r < 7; r++)
            if ((g[c] >> r) & 1) d += `M${n((ci * CW + c) * p)} ${n((li * CH + r + 1) * p)}h${n(w)}v${n(h)}h${n(-w)}z`;
      });
      if (count < limit && li < m.lines.length - 1) end = [0, li + 1];
    });
    m.end = end;
    return d || 'M0 0';
  };
  m.total = () => m.lines.reduce((s, l) => s + Math.min(m.cols, [...l].length), 0);
  return m;
}

function render(o) {
  const m = model(o);
  const { p, id } = m;
  const w = m.cols * CW * p, h = m.rows * CH * p;
  const pad = m.bare ? p * 2 : p * 5;
  const W = w + pad * 2, H = h + pad * 2;
  const rx = m.bare ? p * 2 : Math.min(W, H) * 0.09;
  let defs =
    `<radialGradient id="${id}bg" cx="0.5" cy="0.45" r="0.75"><stop offset="0" stop-color="${m.lightc}"/><stop offset="1" stop-color="${m.dark}"/></radialGradient>` +
    `<radialGradient id="${id}v" cx="0.5" cy="0.5" r="0.72"><stop offset="0.6" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="${m.paper ? 0.12 : 0.55}"/></radialGradient>` +
    linearGradient(id + 'gl', [[0, '#fff', m.paper ? 0.3 : 0.1], [0.4, '#fff', 0]], 0, 0, 0.4, 1) +
    `<clipPath id="${id}c"><rect width="${n(W)}" height="${n(H)}" rx="${n(rx)}"/></clipPath>`;
  let filter = '';
  if (!m.paper) {
    defs += glowFilter(id + 'f', p * 0.42, -pad, -pad, W, H, 0.5);
    filter = ` filter="url(#${id}f)"`;
  }
  if (m.scan) defs += `<pattern id="${id}s" width="${n(p)}" height="${n(p)}" patternUnits="userSpaceOnUse"><rect y="${n(p * 0.76)}" width="${n(p)}" height="${n(p * 0.24)}" fill="#000" fill-opacity="${m.paper ? 0.05 : 0.22}"/></pattern>`;
  const d = m.path();
  const cur = m.cursor
    ? `<rect class="cur" x="${n(m.end[0] * CW * p)}" y="${n((m.end[1] * CH + 1) * p)}" width="${n(5 * p)}" height="${n(7 * p)}" fill="${m.color}"/>`
    : '';
  const body =
    `<g clip-path="url(#${id}c)"><rect width="${n(W)}" height="${n(H)}" fill="url(#${id}bg)"/>` +
    `<g transform="translate(${n(pad)} ${n(pad)})" fill="${m.paper ? m.color : lighten(m.color, 0.15)}"${filter}><path class="lit" d="${d}"/>${cur}</g>` +
    (m.scan ? `<rect width="${n(W)}" height="${n(H)}" fill="url(#${id}s)"/>` : '') +
    `<rect width="${n(W)}" height="${n(H)}" fill="url(#${id}v)"/><rect width="${n(W)}" height="${n(H)}" fill="url(#${id}gl)"/></g>`;
  return { w: W, h: H, defs, body, m };
}

function mount(svg, m) {
  const lit = svg.querySelector('path.lit');
  const cur = svg.querySelector('rect.cur');
  let cancel = null;
  const place = () => {
    if (!cur) return;
    cur.setAttribute('x', n(Math.min(m.cols - 1, m.end[0]) * CW * m.p));
    cur.setAttribute('y', n((m.end[1] * CH + 1) * m.p));
  };
  const blink = cur ? loop((dt, t) => { cur.setAttribute('opacity', t % 1.06 < 0.53 ? 1 : 0); }) : null;
  return {
    set(value, anim) {
      if (cancel) cancel();
      cancel = null;
      const lines = String(value).split('\n');
      if (lines.length > m.rows) return false;
      m.lines = lines;
      if (!anim) { lit.setAttribute('d', m.path()); place(); return true; }
      const total = m.total();
      let shown = -1;
      cancel = animate(total * m.speed + 1, (q) => {
        const k = Math.floor(q * total);
        if (k === shown) return;
        shown = k;
        lit.setAttribute('d', m.path(k));
        place();
        if (m.click) m.click();
      }, () => { lit.setAttribute('d', m.path()); place(); cancel = null; });
      return true;
    },
    destroy() { if (cancel) cancel(); if (blink) blink(); },
  };
}

export const crt = { name: 'crt', title: 'Phosphor screen', skins: tubeScreens, render, mount };
