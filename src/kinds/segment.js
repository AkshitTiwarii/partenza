// Seven, fourteen and sixteen segment displays: LED, LCD, vacuum fluorescent, filament and flip vanes.
import { n, num, bool, lighten, darken, mix, linearGradient } from '../util.js';
import { glowSkins } from '../skins.js';
import { animate } from '../motion.js';

// Seven segments are named a to g, clockwise from the top, with g in the middle.
const SEVEN = {
  0: 'abcdef', 1: 'bc', 2: 'abdeg', 3: 'abcdg', 4: 'bcfg', 5: 'acdfg', 6: 'acdefg', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg',
  A: 'abcefg', B: 'cdefg', C: 'adef', D: 'bcdeg', E: 'adefg', F: 'aefg', G: 'acdef', H: 'bcefg', I: 'ef', J: 'bcde',
  K: 'acefg', L: 'def', M: 'ace', N: 'ceg', O: 'cdeg', P: 'abefg', Q: 'abcfg', R: 'eg', S: 'acdfg', T: 'defg',
  U: 'bcdef', V: 'cde', W: 'bdf', X: 'bcefg', Y: 'bcdfg', Z: 'abdeg',
  '-': 'g', _: 'd', '=': 'dg', '°': 'abfg', '"': 'bf', "'": 'f', '?': 'abeg', '[': 'adef', ']': 'abcd', '(': 'adef', ')': 'abcd', '/': 'beg', '^': 'abf', '*': 'abfg',
};

// Fourteen segments: a to f around the edge, g and h the two middle bars, i j k the upper spokes
// (left diagonal, vertical, right diagonal) and l m n the lower spokes (right diagonal, vertical, left diagonal).
const FOURTEEN = {
  0: 'abcdefkn', 1: 'bck', 2: 'abdegh', 3: 'abcdh', 4: 'bcfgh', 5: 'acdfgh', 6: 'acdefgh', 7: 'abc', 8: 'abcdefgh', 9: 'abcdfgh',
  A: 'abcefgh', B: 'abcdhjm', C: 'adef', D: 'abcdjm', E: 'adefg', F: 'aefg', G: 'acdefh', H: 'bcefgh', I: 'adjm', J: 'bcde',
  K: 'efgkl', L: 'def', M: 'bcefik', N: 'bcefil', O: 'abcdef', P: 'abefgh', Q: 'abcdefl', R: 'abefghl', S: 'acdfgh', T: 'ajm',
  U: 'bcdef', V: 'efkn', W: 'bcefln', X: 'ikln', Y: 'ikm', Z: 'adkn',
  '-': 'gh', '+': 'ghjm', '*': 'ghijklmn', '/': 'kn', '\\': 'il', '=': 'dgh', _: 'd', "'": 'j', '"': 'fj', '(': 'kl', ')': 'in',
  '<': 'kl', '>': 'in', '?': 'abhm', '%': 'cfikn', '&': 'adeginl', $: 'acdfghjm', '@': 'abdefhj', '°': 'abfgh', '^': 'ln', '#': 'bcdghjm', '|': 'jm', '[': 'adef', ']': 'abcd',
};

function geometry(count, S, W, t, shape) {
  const H = S;
  const g = t * 0.14;
  const xL = t / 2, xR = W - t / 2, xC = W / 2;
  const yA = t / 2, yG = H / 2, yD = H - t / 2;
  const bar = (x1, y1, x2, y2, tt = t) => {
    const horiz = y1 === y2;
    const h = tt / 2;
    if (shape === 'round') {
      return horiz
        ? `M${n(x1 + h)} ${n(y1 - h)}H${n(x2 - h)}A${n(h)} ${n(h)} 0 0 1 ${n(x2 - h)} ${n(y1 + h)}H${n(x1 + h)}A${n(h)} ${n(h)} 0 0 1 ${n(x1 + h)} ${n(y1 - h)}Z`
        : `M${n(x1 - h)} ${n(y1 + h)}A${n(h)} ${n(h)} 0 0 1 ${n(x1 + h)} ${n(y1 + h)}V${n(y2 - h)}A${n(h)} ${n(h)} 0 0 1 ${n(x1 - h)} ${n(y2 - h)}Z`;
    }
    if (shape === 'block') {
      return horiz
        ? `M${n(x1 + h * 0.9)} ${n(y1 - h)}H${n(x2 - h * 0.9)}V${n(y1 + h)}H${n(x1 + h * 0.9)}Z`
        : `M${n(x1 - h)} ${n(y1 + h * 0.9)}H${n(x1 + h)}V${n(y2 - h * 0.9)}H${n(x1 - h)}Z`;
    }
    return horiz
      ? `M${n(x1)} ${n(y1)}L${n(x1 + h)} ${n(y1 - h)}H${n(x2 - h)}L${n(x2)} ${n(y1)}L${n(x2 - h)} ${n(y1 + h)}H${n(x1 + h)}Z`
      : `M${n(x1)} ${n(y1)}L${n(x1 + h)} ${n(y1 + h)}V${n(y2 - h)}L${n(x1)} ${n(y2)}L${n(x1 - h)} ${n(y2 - h)}V${n(y1 + h)}Z`;
  };
  const segs = {
    b: bar(xR, yA + g, xR, yG - g),
    c: bar(xR, yG + g, xR, yD - g),
    e: bar(xL, yG + g, xL, yD - g),
    f: bar(xL, yA + g, xL, yG - g),
  };
  const order = [];
  if (count === 16) {
    segs.a = bar(xL + g, yA, xC - g, yA);
    segs.A = bar(xC + g, yA, xR - g, yA);
    segs.d = bar(xL + g, yD, xC - g, yD);
    segs.D = bar(xC + g, yD, xR - g, yD);
    order.push('a', 'A', 'b', 'c', 'd', 'D', 'e', 'f');
  } else {
    segs.a = bar(xL + g, yA, xR - g, yA);
    segs.d = bar(xL + g, yD, xR - g, yD);
    order.push('a', 'b', 'c', 'd', 'e', 'f');
  }
  if (count === 7) {
    segs.g = bar(xL + g, yG, xR - g, yG);
    order.push('g');
  } else {
    const ts = t * 0.82;
    segs.g = bar(xL + g, yG, xC - g * 0.5, yG);
    segs.h = bar(xC + g * 0.5, yG, xR - g, yG);
    segs.j = bar(xC, yA + (count === 16 ? g : t / 2 + g), xC, yG - g, ts);
    segs.m = bar(xC, yG + g, xC, yD - (count === 16 ? g : t / 2 + g), ts);
    const ix0 = xL + t / 2 + g, ix1 = xC - ts / 2 - g, jx0 = xC + ts / 2 + g, jx1 = xR - t / 2 - g;
    const iy0 = yA + t / 2 + g, iy1 = yG - t / 2 - g, ky0 = yG + t / 2 + g, ky1 = yD - t / 2 - g;
    const tw = ts * 0.95;
    const diag = (x0, y0, x1, y1, dir) =>
      dir > 0
        ? `M${n(x0)} ${n(y0)}L${n(x0 + tw * 0.5)} ${n(y0)}L${n(x1)} ${n(y1 - tw * 0.9)}V${n(y1)}H${n(x1 - tw * 0.5)}L${n(x0)} ${n(y0 + tw * 0.9)}Z`
        : `M${n(x1)} ${n(y0)}L${n(x1 - tw * 0.5)} ${n(y0)}L${n(x0)} ${n(y1 - tw * 0.9)}V${n(y1)}H${n(x0 + tw * 0.5)}L${n(x1)} ${n(y0 + tw * 0.9)}Z`;
    segs.i = diag(ix0, iy0, ix1, iy1, 1);
    segs.k = diag(jx0, iy0, jx1, iy1, -1);
    segs.l = diag(jx0, ky0, jx1, ky1, 1);
    segs.n = diag(ix0, ky0, ix1, ky1, -1);
    order.push('g', 'h', 'i', 'j', 'k', 'l', 'm', 'n');
  }
  return { segs, order };
}

function lit(count, ch) {
  const C = String(ch).toUpperCase();
  let s = count === 7 ? SEVEN[C] : FOURTEEN[C];
  if (s === undefined) s = '';
  if (count === 16) s = s.replace('a', 'aA').replace('d', 'dD');
  return s;
}

// Splits a value into cells: digits, colons, and decimal points that attach to the digit before them.
function cellsOf(value) {
  const cells = [];
  for (const ch of String(value)) {
    if ((ch === '.' || ch === ',') && cells.length && cells[cells.length - 1].type === 'digit' && !cells[cells.length - 1].dp) cells[cells.length - 1].dp = true;
    else if (ch === ':') cells.push({ type: 'colon', ch });
    else cells.push({ type: 'digit', ch: ch === '.' || ch === ',' ? ' ' : ch, dp: ch === '.' || ch === ',' });
  }
  return cells;
}

function fit(value, length, align) {
  if (!length) return String(value);
  let cells = cellsOf(value);
  const count = cells.filter((c) => c.type === 'digit').length;
  if (count >= length) return String(value);
  const fill = ' '.repeat(length - count);
  return align === 'left' ? value + fill : fill + value;
}

function model(o) {
  const skin = glowSkins[o.skin] || glowSkins.red;
  const count = [7, 14, 16].includes(Number(o.segments)) ? Number(o.segments) : 7;
  const S = num(o.size, 72);
  const lcd = skin[3] === 0;
  const vane = String(o.skin || '').startsWith('vane');
  const shape = o.shape || (o.skin === 'filament' ? 'round' : vane ? 'block' : lcd ? 'classic' : 'classic');
  const t = S * num(o.weight, o.skin === 'filament' ? 0.045 : count === 7 ? 0.105 : 0.085);
  const W = S * num(o.ratio, count === 7 ? 0.52 : 0.6);
  const color = o.color || skin[0];
  const glass = o.glass || skin[1];
  const m = {
    id: o.id, S, W, t, count, shape, color, glass, lcd, vane,
    ghost: num(o.ghost, skin[2]), glow: num(o.glow, skin[3]),
    slant: num(o.slant, lcd || vane ? 0 : 7), length: num(o.length, 0), align: o.align || 'right',
    fade: num(o.fade, vane ? 0 : lcd ? 110 : o.skin === 'filament' ? 90 : o.skin === 'vfd' ? 30 : 0),
    bare: bool(o.bare),
  };
  m.geo = geometry(count, S, W, t, shape);
  m.layout = (value) => {
    const cells = cellsOf(fit(value ?? '', m.length, m.align));
    let x = 0;
    const gap = S * num(o.gap, 0.2);
    for (const c of cells) {
      c.x = x;
      x += (c.type === 'colon' ? S * 0.16 : W) + gap;
    }
    return { cells, w: Math.max(0, x - gap) };
  };
  return m;
}

function render(o) {
  const m = model(o);
  const { S, W, t, id } = m;
  const { cells, w } = m.layout(o.value ?? '12:45');
  m.cells = cells;
  const pad = m.bare ? S * 0.06 : S * 0.24;
  const shift = Math.tan((m.slant * Math.PI) / 180) * S;
  const fullW = w + pad * 2 + shift;
  const fullH = S + pad * 2;
  const ghostCol = m.vane ? lighten(m.glass, 0.09) : m.color;
  const ghostOp = m.vane ? 1 : m.ghost;
  const litCol = m.lcd || m.vane ? m.color : lighten(m.color, 0.12);
  let ghost = '';
  let on = '';
  const r = t * 0.62;
  for (const c of cells) {
    if (c.type === 'colon') {
      const cx = c.x + S * 0.08;
      const lit = c.ch === ':';
      for (const cy of [S * 0.32, S * 0.68]) {
        const d = m.shape === 'round' || m.skin === 'filament'
          ? `M${n(cx - r)} ${n(cy)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`
          : `M${n(cx - r)} ${n(cy - r)}h${n(r * 2)}v${n(r * 2)}h${n(-r * 2)}Z`;
        ghost += `<path d="${d}"/>`;
        on += `<path class="s" d="${d}" opacity="${lit ? 1 : 0}"/>`;
      }
      continue;
    }
    const want = lit(m.count, c.ch);
    for (const name of m.geo.order) {
      const d = m.geo.segs[name];
      const tr = c.x ? ` transform="translate(${n(c.x)} 0)"` : '';
      ghost += `<path d="${d}"${tr}/>`;
      on += `<path class="s" d="${d}"${tr} opacity="${want.includes(name) ? 1 : 0}"/>`;
    }
    const dx = c.x + W + S * 0.085, dy = S - r;
    const dd = `M${n(dx - r)} ${n(dy)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0Z`;
    ghost += `<path d="${dd}"/>`;
    on += `<path class="s" d="${dd}" opacity="${c.dp ? 1 : 0}"/>`;
  }
  let defs = '';
  let filter = '';
  if (m.glow > 0) {
    const sd = S * 0.035 * m.glow;
    defs += `<filter id="${id}f" x="${n(-S)}" y="${n(-S)}" width="${n(w + shift + S * 2)}" height="${n(S * 3)}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">` +
      `<feGaussianBlur in="SourceGraphic" stdDeviation="${n(sd * 3.2)}" result="wide"/><feComponentTransfer in="wide" result="bloom"><feFuncA type="linear" slope="0.55"/></feComponentTransfer>` +
      `<feGaussianBlur in="SourceGraphic" stdDeviation="${n(sd)}" result="near"/><feMerge><feMergeNode in="bloom"/><feMergeNode in="near"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
    filter = ` filter="url(#${id}f)"`;
  } else if (m.lcd) {
    defs += `<filter id="${id}f" x="${n(-S)}" y="${n(-S)}" width="${n(w + shift + S * 2)}" height="${n(S * 3)}" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">` +
      `<feOffset in="SourceAlpha" dx="${n(S * 0.022)}" dy="${n(S * 0.028)}" result="o"/><feGaussianBlur in="o" stdDeviation="${n(S * 0.008)}" result="b"/><feComponentTransfer in="b" result="sh"><feFuncA type="linear" slope="0.22"/></feComponentTransfer>` +
      `<feMerge><feMergeNode in="sh"/><feMergeNode in="SourceGraphic"/></feMerge></filter>`;
    filter = ` filter="url(#${id}f)"`;
  }
  const style = m.fade ? ` style="--pz-fade:${m.fade}ms"` : '';
  let bg = '';
  if (!m.bare) {
    const light = m.lcd && !['lcd-negative', 'lcd-night', 'lcd-blue'].includes(o.skin);
    defs += linearGradient(id + 'bg', light
      ? [[0, lighten(m.glass, 0.1)], [1, darken(m.glass, 0.06)]]
      : [[0, lighten(m.glass, 0.045)], [0.5, m.glass], [1, darken(m.glass, 0.25)]]);
    defs += linearGradient(id + 'gl', [[0, '#fff', light ? 0.16 : 0.07], [0.45, '#fff', 0]], 0, 0, 0.35, 1);
    bg = `<rect width="${n(fullW)}" height="${n(fullH)}" rx="${n(S * 0.07)}" fill="url(#${id}bg)"/>`;
  }
  const skew = m.slant ? ` skewX(${-m.slant})` : '';
  const body = bg +
    `<g transform="translate(${n(pad + shift)} ${n(pad)})${skew}">` +
    `<g fill="${ghostCol}" fill-opacity="${ghostOp}">${ghost}</g>` +
    `<g class="on" fill="${litCol}"${filter}${style}>${on}</g></g>` +
    (m.bare ? '' : `<rect width="${n(fullW)}" height="${n(fullH)}" rx="${n(S * 0.07)}" fill="url(#${id}gl)"/>`);
  return { w: fullW, h: fullH, defs, body, m };
}

function mount(svg, m) {
  const els = [...svg.querySelectorAll('g.on > .s')];
  const per = m.geo.order.length + 1;
  const slots = [];
  let i = 0;
  for (const c of m.cells) {
    const count = c.type === 'colon' ? 2 : per;
    slots.push({ c, els: els.slice(i, i + count) });
    i += count;
  }
  const state = els.map((e) => e.getAttribute('opacity') === '1');
  if (m.fade) for (const e of els) e.style.transition = `opacity ${m.fade}ms linear`;
  const flipSeg = (el, onNow, delay) => {
    // A vane turns on its long axis, so it thins to nothing and comes back in the other colour.
    const box = el.getBBox ? el.getBBox() : null;
    const base = el.getAttribute('data-t') ?? el.getAttribute('transform') ?? '';
    el.setAttribute('data-t', base);
    setTimeout(() => {
      let swapped = false;
      animate(150, (p) => {
        const s = Math.abs(Math.cos(p * Math.PI));
        if (!swapped && p >= 0.5) { swapped = true; el.style.opacity = onNow ? 1 : 0; }
        if (box) {
          const cy = box.y + box.height / 2, cx = box.x + box.width / 2;
          const tall = box.height > box.width;
          el.setAttribute('transform', `${base} translate(${n(cx)} ${n(cy)}) scale(${tall ? Math.max(0.02, s).toFixed(3) : 1} ${tall ? 1 : Math.max(0.02, s).toFixed(3)}) translate(${n(-cx)} ${n(-cy)})`);
        }
      }, () => el.setAttribute('transform', base));
    }, delay);
  };
  return {
    set(value, anim) {
      const next = m.layout(value).cells;
      if (next.length !== m.cells.length || next.some((c, k) => c.type !== m.cells[k].type && !(m.cells[k].type === 'colon' && c.ch === ' '))) return false;
      let k = 0;
      let order = 0;
      slots.forEach((slot, si) => {
        const c = next[si];
        let want;
        if (slot.c.type === 'colon') want = [c.ch === ':', c.ch === ':'];
        else {
          const names = lit(m.count, c.ch);
          want = m.geo.order.map((name) => names.includes(name));
          want.push(!!c.dp);
        }
        slot.els.forEach((el, j) => {
          if (state[k] !== want[j]) {
            state[k] = want[j];
            if (m.vane && anim) flipSeg(el, want[j], order++ * 28);
            else el.style.opacity = want[j] ? 1 : 0;
          }
          k++;
        });
      });
      return true;
    },
    destroy() {},
  };
}

export const segment = {
  name: 'segment',
  title: 'Segment display',
  skins: glowSkins,
  render,
  mount,
};
