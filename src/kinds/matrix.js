// Dot matrix signs and flip-dot boards. Both draw text from the same five by seven dot font.
import { n, num, bool, lighten, darken, mix, linearGradient, glowFilter } from '../util.js';
import { glowSkins, discSkins } from '../skins.js';
import { columnsOf } from '../font5x7.js';
import { animate, loop } from '../motion.js';

const LINE = 7;

function linesOf(o, fallback) {
  const v = String(o.value ?? fallback);
  return v.split(num(o.lines, 1) > 1 ? /\n|;/ : /\n/);
}

function base(o, fallback, P) {
  const lines = linesOf(o, fallback);
  const count = Math.max(lines.length, num(o.lines, 1));
  const pad = num(o.padding, 1);
  const linegap = num(o.linegap, 2);
  const widest = Math.max(1, ...lines.map((t) => columnsOf(t).length));
  const m = {
    id: o.id, P, pad, linegap, lines, count,
    cols: Math.max(4, Math.round(num(o.cols, widest + pad * 2))),
    rows: count * LINE + (count - 1) * linegap + pad * 2,
    align: o.align || 'center',
    offset: 0, scrolling: false,
  };
  m.grid = (texts = m.lines, offset = 0, scrolling = false) => {
    const g = new Uint8Array(m.cols * m.rows);
    texts.forEach((text, li) => {
      if (li >= m.count) return;
      const cs = columnsOf(text);
      const y0 = m.pad + li * (LINE + m.linegap);
      const x0 = scrolling
        ? m.cols - offset
        : m.align === 'left' ? m.pad : m.align === 'right' ? m.cols - m.pad - cs.length : Math.floor((m.cols - cs.length) / 2);
      for (let i = 0; i < cs.length; i++) {
        const x = x0 + i;
        if (x < 0 || x >= m.cols || !cs[i]) continue;
        for (let r = 0; r < LINE; r++) if ((cs[i] >> r) & 1) g[(y0 + r) * m.cols + x] = 1;
      }
    });
    return g;
  };
  return m;
}

function dot(shape, cx, cy, P) {
  if (shape === 'square' || shape === 'pixel') {
    const s = P * (shape === 'pixel' ? 0.88 : 0.7);
    return `M${n(cx - s / 2)} ${n(cy - s / 2)}h${n(s)}v${n(s)}h${n(-s)}z`;
  }
  if (shape === 'diamond') {
    const s = P * 0.46;
    return `M${n(cx)} ${n(cy - s)}l${n(s)} ${n(s)}l${n(-s)} ${n(s)}l${n(-s)} ${n(-s)}z`;
  }
  if (shape === 'edge') {
    const rx = P * 0.1, ry = P * 0.45;
    return `M${n(cx - rx)} ${n(cy)}a${n(rx)} ${n(ry)} 0 1 0 ${n(rx * 2)} 0a${n(rx)} ${n(ry)} 0 1 0 ${n(-rx * 2)} 0z`;
  }
  const r = P * (shape === 'disc' ? 0.455 : shape === 'bulb' ? 0.41 : 0.35);
  return `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0z`;
}

function pathOf(m, g, shape, only) {
  let d = '';
  for (let r = 0; r < m.rows; r++)
    for (let c = 0; c < m.cols; c++) {
      const i = r * m.cols + c;
      if (only ? only[i] : g[i]) d += dot(shape, (c + 0.5) * m.P, (r + 0.5) * m.P, m.P);
    }
  return d || 'M0 0';
}

function tickerText(m) {
  return m.lines.join('   ');
}

// ---------------------------------------------------------------- LED and bulb dot matrix

function matrixModel(o) {
  const skin = glowSkins[o.skin] || glowSkins.amber;
  const m = base(o, 'PARTENZA', num(o.size, 56) / LINE);
  m.color = o.color || skin[0];
  m.glass = o.glass || skin[1];
  m.glow = num(o.glow, skin[3]);
  m.shape = o.shape || (skin[3] === 0 ? 'pixel' : 'round');
  m.ghost = num(o.ghost, m.shape === 'bulb' ? 0.2 : skin[2]);
  m.transition = o.transition || 'none';
  m.bare = bool(o.bare);
  return m;
}

function matrixRender(o) {
  const m = matrixModel(o);
  const { P, id } = m;
  const w = m.cols * P, h = m.rows * P;
  const edge = m.bare ? 0 : P * 0.9;
  const W = w + edge * 2, H = h + edge * 2;
  const light = m.glow === 0 && !['lcd-negative', 'lcd-night', 'lcd-blue'].includes(o.skin);
  let defs =
    `<pattern id="${id}p" width="${n(P)}" height="${n(P)}" patternUnits="userSpaceOnUse"><path d="${dot(m.shape, P / 2, P / 2, P)}" fill="${m.color}" fill-opacity="${m.ghost}"/>` +
    (m.shape === 'bulb' ? `<circle cx="${n(P * 0.4)}" cy="${n(P * 0.36)}" r="${n(P * 0.09)}" fill="#fff" fill-opacity="0.14"/>` : '') +
    `</pattern>`;
  let filter = '';
  if (m.glow > 0) {
    defs += glowFilter(id + 'f', P * 0.26 * m.glow, -P * 4, -P * 4, w + P * 8, h + P * 8, m.shape === 'bulb' ? 0.8 : 0.55);
    filter = ` filter="url(#${id}f)"`;
  }
  let bg = '';
  let top = '';
  if (!m.bare) {
    defs += linearGradient(id + 'bg', light ? [[0, lighten(m.glass, 0.1)], [1, darken(m.glass, 0.06)]] : [[0, lighten(m.glass, 0.05)], [1, darken(m.glass, 0.3)]]);
    defs += linearGradient(id + 'gl', [[0, '#fff', light ? 0.15 : 0.06], [0.5, '#fff', 0]], 0, 0, 0.3, 1);
    bg = `<rect width="${n(W)}" height="${n(H)}" rx="${n(P * 0.6)}" fill="url(#${id}bg)"/>`;
    top = `<rect width="${n(W)}" height="${n(H)}" rx="${n(P * 0.6)}" fill="url(#${id}gl)"/>`;
  }
  const lit = m.glow > 0 ? lighten(m.color, 0.1) : m.color;
  const body = bg +
    `<g transform="translate(${n(edge)} ${n(edge)})"><rect width="${n(w)}" height="${n(h)}" fill="url(#${id}p)"/>` +
    `<path class="lit" d="${pathOf(m, m.grid(), m.shape)}" fill="${lit}"${filter}/></g>` + top;
  return { w: W, h: H, defs, body, m };
}

function matrixMount(svg, m) {
  const lit = svg.querySelector('path.lit');
  let cancel = null;
  let current = m.grid();
  const draw = (g) => { current = g; lit.setAttribute('d', pathOf(m, g, m.shape)); };
  const stop = () => { if (cancel) cancel(); cancel = null; };
  return {
    set(value, anim) {
      stop();
      const lines = String(value).split(m.count > 1 ? /\n|;/ : /\n/);
      m.lines = lines;
      const next = m.grid(lines);
      if (!anim || m.transition === 'none') return draw(next), true;
      const from = current;
      const mixed = new Uint8Array(next.length);
      cancel = animate(m.transition === 'rain' ? 520 : 380, (p) => {
        if (m.transition === 'rain') {
          const edge = Math.floor(p * (m.rows + 1));
          for (let i = 0; i < mixed.length; i++) mixed[i] = Math.floor(i / m.cols) < edge ? next[i] : from[i];
        } else {
          const edge = Math.floor(p * (m.cols + 1));
          for (let i = 0; i < mixed.length; i++) mixed[i] = i % m.cols < edge ? next[i] : from[i];
        }
        lit.setAttribute('d', pathOf(m, mixed, m.shape));
      }, () => draw(next));
      return true;
    },
    // Scrolls the text from right to left, one dot column at a time, the way a real ticker steps.
    scroll(text, speed = 24) {
      stop();
      const t = text ?? tickerText(m);
      const span = columnsOf(t).length + m.cols;
      let acc = 0, off = 0;
      draw(m.grid([t], 0, true));
      cancel = loop((dt) => {
        acc += dt * speed;
        if (acc < 1) return;
        off = (off + Math.floor(acc)) % span;
        acc %= 1;
        draw(m.grid([t], off, true));
      });
    },
    destroy: stop,
  };
}

export const matrix = { name: 'matrix', title: 'Dot matrix sign', skins: glowSkins, render: matrixRender, mount: matrixMount };

// ---------------------------------------------------------------- flip-dot boards

function flipdotModel(o) {
  const skin = discSkins[o.skin] || discSkins.yellow;
  const m = base(o, 'PARTENZA', num(o.size, 70) / LINE);
  m.color = o.color || skin[0];
  m.dark = skin[1];
  m.board = o.glass || skin[2];
  m.speed = num(o.speed, 16);
  m.bare = bool(o.bare);
  return m;
}

function flipdotRender(o) {
  const m = flipdotModel(o);
  const { P, id } = m;
  const w = m.cols * P, h = m.rows * P;
  const edge = m.bare ? 0 : P * 0.7;
  const W = w + edge * 2, H = h + edge * 2;
  const r = P * 0.455;
  const lightBoard = parseInt(m.board.slice(1, 3), 16) > 128;
  let defs =
    `<pattern id="${id}p" width="${n(P)}" height="${n(P)}" patternUnits="userSpaceOnUse">` +
    `<circle cx="${n(P / 2)}" cy="${n(P / 2)}" r="${n(r)}" fill="${m.dark}"/>` +
    `<path d="M${n(P / 2 - r * 0.86)} ${n(P / 2 - r * 0.5)}A${n(r)} ${n(r)} 0 0 1 ${n(P / 2 + r * 0.86)} ${n(P / 2 - r * 0.5)}" fill="none" stroke="#fff" stroke-opacity="${lightBoard ? 0.5 : 0.07}" stroke-width="${n(P * 0.035)}"/>` +
    `<circle cx="${n(P / 2)}" cy="${n(P / 2)}" r="${n(P * 0.035)}" fill="#000" fill-opacity="0.35"/></pattern>` +
    linearGradient(id + 'sh', [[0, '#fff', 0.16], [0.55, '#fff', 0], [1, '#000', 0.16]], 0, 0, 0.25, 1);
  const body =
    (m.bare ? '' : `<rect width="${n(W)}" height="${n(H)}" rx="${n(P * 0.35)}" fill="${m.board}"/>`) +
    `<g transform="translate(${n(edge)} ${n(edge)})">` +
    (m.bare ? `<rect width="${n(w)}" height="${n(h)}" fill="${m.board}"/>` : '') +
    `<rect width="${n(w)}" height="${n(h)}" fill="url(#${id}p)"/>` +
    `<path class="lit" d="${pathOf(m, m.grid(), 'disc')}" fill="${m.color}"/>` +
    `<path class="mid" d="M0 0" fill="${mix(m.color, m.dark, 0.45)}"/>` +
    `<rect width="${n(w)}" height="${n(h)}" fill="url(#${id}sh)" style="mix-blend-mode:overlay" opacity="0.6"/></g>`;
  return { w: W, h: H, defs, body, m };
}

function flipdotMount(svg, m) {
  const lit = svg.querySelector('path.lit');
  const mid = svg.querySelector('path.mid');
  let cancel = null;
  let current = m.grid();
  const stop = () => { if (cancel) cancel(); cancel = null; mid.setAttribute('d', 'M0 0'); };
  const draw = (g) => { current = g; lit.setAttribute('d', pathOf(m, g, 'disc')); };
  const sweep = (next, done) => {
    const from = current;
    const mixed = new Uint8Array(next.length);
    const turning = new Uint8Array(next.length);
    let lastEdge = -1;
    cancel = animate(m.cols * m.speed + 60, (p) => {
      const edge = Math.floor(p * (m.cols + 1));
      if (edge === lastEdge) return;
      lastEdge = edge;
      let changed = false;
      for (let i = 0; i < mixed.length; i++) {
        const c = i % m.cols;
        const flips = next[i] !== from[i];
        turning[i] = flips && c === edge ? 1 : 0;
        mixed[i] = c < edge ? next[i] : turning[i] ? 0 : from[i];
        if (turning[i]) changed = true;
      }
      lit.setAttribute('d', pathOf(m, mixed, 'disc'));
      mid.setAttribute('d', pathOf(m, null, 'edge', turning));
      if (changed && m.click) m.click();
    }, () => { mid.setAttribute('d', 'M0 0'); draw(next); cancel = null; if (done) done(); });
  };
  return {
    set(value, anim) {
      stop();
      const lines = String(value).split(m.count > 1 ? /\n|;/ : /\n/);
      m.lines = lines;
      const next = m.grid(lines);
      if (!anim) return draw(next), true;
      sweep(next);
      return true;
    },
    scroll(text, speed = 14) {
      stop();
      const t = text ?? tickerText(m);
      const span = columnsOf(t).length + m.cols;
      let acc = 0, off = 0;
      draw(m.grid([t], 0, true));
      cancel = loop((dt) => {
        acc += dt * speed;
        if (acc < 1) return;
        off = (off + Math.floor(acc)) % span;
        acc %= 1;
        draw(m.grid([t], off, true));
        if (m.click) m.click();
      });
    },
    destroy: stop,
  };
}

export const flipdot = { name: 'flipdot', title: 'Flip-dot board', skins: discSkins, render: flipdotRender, mount: flipdotMount };
