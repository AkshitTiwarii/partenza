// Moving-coil meters: a needle over a printed scale, behind glass.
import { n, num, bool, clamp, lighten, darken, mix, linearGradient } from '../util.js';
import { textPath } from '../text.js';
import { loop } from '../motion.js';

// [face, ink, needle, warning zone]
export const needleSkins = {
  cream: ['#efe6cf', '#2a241a', '#1a1a1a', '#c8281e'],
  ivory: ['#f6f1e4', '#1d1d1b', '#c8281e', '#c8281e'],
  black: ['#151515', '#eee9dc', '#ff5a1f', '#ff3b2f'],
  amber: ['#ffbe55', '#2a1602', '#1a0d00', '#a81a0c'],
  mint: ['#cfe6d8', '#17362a', '#17362a', '#c8281e'],
  night: ['#0c1410', '#7dffb0', '#eafff2', '#ff5a3c'],
  white: ['#fbfbf8', '#161616', '#161616', '#e8590c'],
  flight: ['#0d0d0d', '#ffffff', '#ffffff', '#ff8a1f'],
  blue: ['#d9e6f2', '#12283d', '#12283d', '#c8281e'],
  paper: ['#e9e2d0', '#3b2f20', '#8b1a10', '#8b1a10'],
};

function model(o) {
  const skin = needleSkins[o.skin] || needleSkins.cream;
  const S = num(o.size, 150);
  const round = o.dial === 'round';
  const min = num(o.min, 0), max = num(o.max, 100);
  return {
    id: o.id, S, round, min, max,
    W: round ? S : S * 1.42, H: S,
    sweep: num(o.sweep, round ? 135 : 43),
    value: clamp(num(o.value, 40), min, max),
    face: o.face || skin[0], ink: o.ink || skin[1], needle: o.needle || skin[2], zonec: skin[3],
    ticks: Math.max(1, Math.round(num(o.ticks, round ? 8 : 5))), minor: Math.max(1, Math.round(num(o.minor, round ? 2 : 4))),
    zone: o.zone === undefined ? null : num(o.zone, null),
    label: o.label === undefined ? (round ? '' : 'VU') : String(o.label),
    numbers: !(o.numbers === false || o.numbers === 'false'),
    font: o.font || 'din', bare: bool(o.bare),
  };
}

const angle = (m, v) => -m.sweep + ((v - m.min) / (m.max - m.min)) * m.sweep * 2;

function render(o) {
  const m = model(o);
  const { S, W, H, id } = m;
  const px = W / 2, py = m.round ? H / 2 : H * 0.9;
  const R = m.round ? S * 0.4 : H * 0.62;
  const pt = (a, r) => [px + r * Math.sin((a * Math.PI) / 180), py - r * Math.cos((a * Math.PI) / 180)];
  const arc = (a0, a1, r) => {
    const [x0, y0] = pt(a0, r), [x1, y1] = pt(a1, r);
    return `M${n(x0)} ${n(y0)}A${n(r)} ${n(r)} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${n(x1)} ${n(y1)}`;
  };
  const dark = parseInt(m.face.slice(1, 3), 16) < 90;
  let s = '';
  s += `<path d="${arc(-m.sweep, m.sweep, R)}" fill="none" stroke="${m.ink}" stroke-width="${n(S * 0.008)}"/>`;
  if (m.zone !== null) {
    s += `<path d="${arc(angle(m, m.zone), m.sweep, R + S * 0.022)}" fill="none" stroke="${m.zonec}" stroke-width="${n(S * 0.036)}"/>`;
  }
  const total = m.ticks * m.minor;
  let ticks = '';
  for (let i = 0; i <= total; i++) {
    const a = -m.sweep + (i / total) * m.sweep * 2;
    const major = i % m.minor === 0;
    const [x0, y0] = pt(a, R), [x1, y1] = pt(a, R + S * (major ? 0.075 : 0.04));
    ticks += `M${n(x0)} ${n(y0)}L${n(x1)} ${n(y1)}`;
    if (major && m.numbers) {
      const v = m.min + (i / total) * (m.max - m.min);
      const hot = m.zone !== null && v >= m.zone;
      const [tx, ty] = pt(a, m.round ? R - S * 0.085 : R + S * 0.135);
      const cap = S * (m.round ? 0.055 : 0.06);
      s += textPath(String(Math.round(v * 10) / 10), tx, ty + cap / 2, cap, { font: m.font, anchor: 'middle', fill: hot ? m.zonec : m.ink });
    }
  }
  s += `<path d="${ticks}" stroke="${m.ink}" stroke-width="${n(S * 0.01)}" fill="none"/>`;
  if (m.label) s += textPath(m.label.toUpperCase(), px, m.round ? py + S * 0.24 : py - R * 0.38, S * 0.075, { font: m.font, anchor: 'middle', fill: m.ink, tracking: S * 0.008 });
  const a = angle(m, m.value);
  const L = m.round ? R - S * 0.02 : R + S * 0.05;
  const nw = S * 0.011;
  const needle =
    `<g class="nd" transform="rotate(${n(a)} ${n(px)} ${n(py)})">` +
    `<path d="M${n(px - nw)} ${n(py + (m.round ? S * 0.09 : 0))}L${n(px - nw * 0.35)} ${n(py - L)}H${n(px + nw * 0.35)}L${n(px + nw)} ${n(py + (m.round ? S * 0.09 : 0))}Z" fill="${m.needle}"/></g>`;
  const shadow = `<g class="nd" transform="rotate(${n(a)} ${n(px)} ${n(py)})" opacity="0.18"><path d="M${n(px - nw + S * 0.012)} ${n(py + S * 0.02)}L${n(px + S * 0.012)} ${n(py - L + S * 0.02)}L${n(px + nw + S * 0.012)} ${n(py + S * 0.02)}Z" fill="#000"/></g>`;
  const rx = m.round ? S / 2 : S * 0.07;
  let defs =
    `<radialGradient id="${id}fc" cx="0.5" cy="${m.round ? 0.5 : 0.9}" r="0.9"><stop offset="0" stop-color="${lighten(m.face, dark ? 0.06 : 0.25)}"/><stop offset="1" stop-color="${darken(m.face, dark ? 0.2 : 0.1)}"/></radialGradient>` +
    linearGradient(id + 'gl', [[0, '#fff', dark ? 0.12 : 0.32], [0.38, '#fff', 0]], 0, 0, 0.3, 1) +
    `<clipPath id="${id}c"><rect width="${n(W)}" height="${n(H)}" rx="${n(rx)}"/></clipPath>`;
  const cover = m.round
    ? `<circle cx="${n(px)}" cy="${n(py)}" r="${n(S * 0.055)}" fill="${dark ? '#2a2a2a' : '#1a1a1a'}"/><circle cx="${n(px)}" cy="${n(py)}" r="${n(S * 0.018)}" fill="${mix(m.needle, '#888', 0.5)}"/>`
    : `<path d="M0 ${n(H)}V${n(H * 0.83)}H${n(W)}V${n(H)}Z" fill="${dark ? '#1f1f1f' : darken(m.face, 0.78)}"/><circle cx="${n(px)}" cy="${n(H * 0.915)}" r="${n(S * 0.03)}" fill="${dark ? '#3a3a3a' : darken(m.face, 0.6)}"/>`;
  const pad = m.bare ? 0 : S * 0.05;
  const body =
    (m.bare ? '' : `<rect width="${n(W + pad * 2)}" height="${n(H + pad * 2)}" rx="${n(rx + pad)}" fill="#111"/>`) +
    `<g transform="translate(${n(pad)} ${n(pad)})"><g clip-path="url(#${id}c)"><rect width="${n(W)}" height="${n(H)}" fill="url(#${id}fc)"/>${s}${shadow}${needle}${cover}` +
    `<rect width="${n(W)}" height="${n(H)}" fill="url(#${id}gl)"/></g></g>`;
  m.px = px; m.py = py;
  return { w: W + pad * 2, h: H + pad * 2, defs, body, m };
}

function mount(svg, m) {
  const parts = [...svg.querySelectorAll('g.nd')];
  let pos = angle(m, m.value), vel = 0, goal = pos, cancel = null, live = null;
  const put = () => parts.forEach((p) => p.setAttribute('transform', `rotate(${n(pos)} ${n(m.px)} ${n(m.py)})`));
  const run = () => {
    if (cancel) return;
    cancel = loop((dt, t) => {
      if (live) goal = angle(m, clamp(live(t), m.min, m.max));
      // A damped spring: the needle overshoots a little and settles.
      const acc = (goal - pos) * 190 - vel * 17;
      vel += acc * dt;
      pos = clamp(pos + vel * dt, -m.sweep - 3, m.sweep + 3);
      put();
      if (!live && Math.abs(goal - pos) < 0.02 && Math.abs(vel) < 0.02) { pos = goal; put(); cancel = null; return false; }
    });
  };
  return {
    set(value, anim) {
      live = null;
      goal = angle(m, clamp(num(value, m.min), m.min, m.max));
      if (!anim) { if (cancel) cancel(); cancel = null; pos = goal; vel = 0; put(); return true; }
      run();
      return true;
    },
    demo() {
      const span = m.max - m.min;
      live = (t) => m.min + span * clamp(0.38 + 0.2 * Math.sin(t * 2.1) + 0.3 * Math.pow(Math.max(0, Math.sin(t * 6.4)), 5) + 0.08 * Math.sin(t * 13), 0, 1);
      run();
    },
    destroy() { if (cancel) cancel(); cancel = null; },
  };
}

export const needle = { name: 'needle', title: 'Needle meter', skins: needleSkins, render, mount };
