// Indicator lamps: pilot lights, small LEDs, annunciator tiles and lit signs.
import { n, num, bool, lighten, darken, mix, glowFilter, linearGradient } from '../util.js';
import { textPath, textWidth } from '../text.js';
import { lampColors } from '../skins.js';
import { loop } from '../motion.js';

const list = (v) => (v === undefined || v === null || v === '' ? [] : String(v).split(',').map((s) => s.trim()));
const isOn = (v) => v === '1' || v === 'on' || v === 'true' || v === 'blink';

function model(o) {
  const shape = o.shape || 'round';
  const labels = list(o.labels ?? o.label);
  const states = list(o.value ?? 'on');
  const colors = list(o.colors ?? o.color ?? (shape === 'sign' ? 'red' : 'green'));
  const count = Math.max(1, labels.length, states.length, Math.round(num(o.count, 1)));
  const lamps = [];
  for (let i = 0; i < count; i++) {
    const c = colors[i] ?? colors[colors.length - 1];
    lamps.push({ label: labels[i] ?? '', state: states[i] ?? states[states.length - 1] ?? 'on', color: lampColors[c] || c });
  }
  return {
    id: o.id, shape, lamps, S: num(o.size, shape === 'sign' ? 64 : shape === 'tile' ? 56 : shape === 'led' ? 22 : 40),
    columns: Math.max(1, Math.round(num(o.columns, shape === 'tile' ? Math.min(count, 4) : count))),
    font: o.font || 'din', ink: o.ink || '#d9d4c7', rate: num(o.rate, 1.6), bare: bool(o.bare),
    fade: num(o.fade, shape === 'led' ? 0 : 110),
  };
}

function render(o) {
  const m = model(o);
  const { S, id } = m;
  let defs = linearGradient(id + 'bz', [[0, '#d7d7d9'], [0.45, '#8d8e92'], [1, '#3b3c40']]) + linearGradient(id + 'gl', [[0, '#fff', 0.55], [0.5, '#fff', 0]], 0, 0, 0.3, 1);
  let body = '';
  let W = 0, H = 0;
  const cells = [];
  if (m.shape === 'sign' || m.shape === 'tile') {
    const cap = S * (m.shape === 'sign' ? 0.46 : 0.2);
    const widest = Math.max(...m.lamps.map((l) => Math.max(...l.label.toUpperCase().split('/').map((t) => textWidth(t, cap, m.font, cap * 0.08)))), S * 0.6);
    const w = m.shape === 'sign' ? widest + S * 0.9 : Math.max(S * 1.5, widest + S * 0.36);
    const h = S;
    const gap = m.shape === 'sign' ? S * 0.2 : S * 0.07;
    defs += glowFilter(id + 'f', S * 0.05, -S, -S, w + S * 2, h + S * 2, 0.6);
    m.lamps.forEach((l, i) => {
      const cx = (i % m.columns) * (w + gap), cy = Math.floor(i / m.columns) * (h + gap);
      const off = mix(l.color, '#17181a', m.shape === 'sign' ? 0.82 : 0.8);
      const lines = l.label.toUpperCase().split('/');
      const text = (fill, op) => lines.map((t, k) => textPath(t, w / 2, h / 2 + cap / 2 + (k - (lines.length - 1) / 2) * cap * 1.45, cap, { font: m.font, anchor: 'middle', tracking: cap * 0.08, fill, opacity: op })).join('');
      const r = S * (m.shape === 'sign' ? 0.12 : 0.05);
      body +=
        `<g transform="translate(${n(cx)} ${n(cy)})"><rect x="${n(-S * 0.04)}" y="${n(-S * 0.04)}" width="${n(w + S * 0.08)}" height="${n(h + S * 0.08)}" rx="${n(r + S * 0.04)}" fill="#0a0a0b"/>` +
        `<rect width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${off}"/>${text(m.shape === 'sign' ? lighten(off, 0.14) : '#000', m.shape === 'sign' ? 1 : 0.55)}` +
        `<g class="on" opacity="${isOn(l.state) ? 1 : 0}"><rect width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${m.shape === 'sign' ? mix(l.color, '#1a0503', 0.45) : l.color}" filter="url(#${id}f)"/>` +
        (m.shape === 'sign'
          ? `<g filter="url(#${id}f)">${text(lighten(l.color, 0.72), 1)}</g>`
          : `<rect width="${n(w)}" height="${n(h)}" rx="${n(r)}" fill="${lighten(l.color, 0.25)}"/>${text('#141210', 0.92)}`) +
        `</g><rect width="${n(w)}" height="${n(h * 0.5)}" rx="${n(r)}" fill="url(#${id}gl)" opacity="0.18"/></g>`;
      cells.push(l);
      W = Math.max(W, cx + w); H = Math.max(H, cy + h);
    });
  } else {
    const d = S;
    const cap = S * (m.shape === 'led' ? 0.42 : 0.24);
    const hasLabels = m.lamps.some((l) => l.label);
    const cellW = Math.max(d * 1.5, ...m.lamps.map((l) => textWidth(l.label.toUpperCase(), cap, m.font, cap * 0.1) + d * 0.5));
    m.lamps.forEach((l, i) => {
      const cx = (i % m.columns) * cellW + cellW / 2, cy = Math.floor(i / m.columns) * (d * 1.2 + (hasLabels ? cap * 2.4 : 0)) + d * 0.6;
      const off = mix(l.color, '#1b1b1d', 0.74);
      const sq = m.shape === 'square';
      const lens = (r, fill, extra = '') => sq
        ? `<rect x="${n(cx - r)}" y="${n(cy - r)}" width="${n(r * 2)}" height="${n(r * 2)}" rx="${n(r * 0.22)}" fill="${fill}"${extra}/>`
        : `<circle cx="${n(cx)}" cy="${n(cy)}" r="${n(r)}" fill="${fill}"${extra}/>`;
      const bezel = m.shape === 'led' ? lens(d * 0.5, '#0b0b0c') : lens(d * 0.5, `url(#${id}bz)`) + lens(d * 0.41, '#0b0b0c');
      const r = d * (m.shape === 'led' ? 0.4 : 0.36);
      body += bezel + lens(r, off) +
        `<g class="on" opacity="${isOn(l.state) ? 1 : 0}">${lens(r, l.color, ` filter="url(#${id}f)"`)}${lens(r * 0.62, lighten(l.color, 0.55))}</g>` +
        `<ellipse cx="${n(cx - r * 0.3)}" cy="${n(cy - r * 0.38)}" rx="${n(r * 0.36)}" ry="${n(r * 0.2)}" fill="#fff" opacity="0.32" transform="rotate(-28 ${n(cx - r * 0.3)} ${n(cy - r * 0.38)})"/>`;
      if (l.label) body += textPath(l.label.toUpperCase(), cx, cy + d * 0.6 + cap * 1.75, cap, { font: m.font, anchor: 'middle', tracking: cap * 0.1, fill: m.ink });
      cells.push(l);
      W = Math.max(W, (i % m.columns) * cellW + cellW); H = Math.max(H, cy + d * 0.6 + (hasLabels ? cap * 2.4 : 0));
    });
    defs += glowFilter(id + 'f', d * 0.11, -d * 2, -d * 2, W + d * 4, H + d * 4, 0.7);
  }
  m.cells = cells;
  const pad = m.bare ? S * 0.12 : S * 0.3;
  return { w: W + pad * 2, h: H + pad * 2, defs, body: `<g transform="translate(${n(pad)} ${n(pad)})">${body}</g>`, m };
}

function mount(svg, m) {
  const ons = [...svg.querySelectorAll('g.on')];
  let cancel = null;
  if (m.fade) for (const g of ons) g.style.transition = `opacity ${m.fade}ms ease-out`;
  const show = (i, on) => { ons[i].style.opacity = on ? 1 : 0; };
  const apply = () => {
    if (cancel) cancel();
    cancel = null;
    m.cells.forEach((l, i) => show(i, isOn(l.state)));
    if (m.cells.some((l) => l.state === 'blink')) {
      let last = true;
      cancel = loop((dt, t) => {
        const on = (t * m.rate) % 1 < 0.5;
        if (on === last) return;
        last = on;
        m.cells.forEach((l, i) => { if (l.state === 'blink') show(i, on); });
        if (on && m.click) m.click();
      });
    }
  };
  apply();
  return {
    set(value) {
      const states = list(value);
      m.cells.forEach((l, i) => { l.state = states[i] ?? states[states.length - 1] ?? 'off'; });
      apply();
      return true;
    },
    destroy() { if (cancel) cancel(); },
  };
}

export const lamp = { name: 'lamp', title: 'Indicator lamp', skins: lampColors, render, mount };
