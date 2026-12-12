// Split-flap boards and flip clocks. Both are cards hinged at the middle; they differ in how a card
// reaches its next face: a flap runs through its drum one card at a time, a flip clock falls once.
import { n, num, bool, lighten, darken, mix, luminance, linearGradient } from '../util.js';
import { face, glyph, textPath, textWidth } from '../text.js';
import { cardSkins } from '../skins.js';
import { animate } from '../motion.js';

export const FLAP_CHARSET = " ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,:-/'!?&+#%";

function colours(o) {
  const s = cardSkins[o.skin] || cardSkins.carbon;
  const card = o.card || s[0];
  const ink = o.ink || s[1];
  const plate = o.plate || (o.card ? darken(card, 0.6) : s[2]);
  return { card, ink, plate };
}

// Turns a value into the text of every card, row by row.
function parseFlap(o, value) {
  const cols = o.columns;
  let lines = String(value ?? '').toUpperCase().split(cols || o.lines > 1 ? /\n|;/ : /\n/);
  let out = [];
  if (cols) {
    lines = lines.map((line) => {
      const f = line.split(',');
      return cols.map((w, i) => pad(f[i] || '', w, o.aligns[i] || 'left')).join('');
    });
  }
  const length = cols ? cols.reduce((a, b) => a + b, 0) : o.length || Math.max(1, ...lines.map((l) => [...l].length));
  const rows = o.lines || lines.length;
  for (let r = 0; r < rows; r++) out.push(...pad(lines[r] || '', length, o.align));
  return { texts: out, length, rows };
}

function pad(str, len, align) {
  const chars = [...str].slice(0, len);
  const gap = len - chars.length;
  if (align === 'right') return ' '.repeat(gap) + chars.join('');
  if (align === 'center') return ' '.repeat(Math.floor(gap / 2)) + chars.join('') + ' '.repeat(Math.ceil(gap / 2));
  return chars.join('') + ' '.repeat(gap);
}

// A flip clock value is cut into cards at colons and spaces: "12:45", "SAT 12 DEC".
function parseFlip(o, value) {
  const parts = String(value ?? '').toUpperCase().split(/([: ])/);
  const texts = [];
  const seps = [];
  parts.forEach((p, i) => {
    if (i % 2) seps.push(p);
    else texts.push(p);
  });
  return { texts, seps };
}

function model(o, kind) {
  const flip = kind === 'flip';
  const S = num(o.size, flip ? 96 : 56);
  const c = colours(o);
  const font = o.font || (flip ? 'tall' : 'din');
  const f = face(font);
  const m = {
    kind, flip, S, font, id: o.id, ...c,
    cap: S * (flip ? 0.6 : 0.56),
    radius: S * (flip ? 0.085 : 0.055),
    speed: num(o.speed, flip ? 520 : 70),
    stagger: num(o.stagger, flip ? 0 : 22),
    charset: o.charset || FLAP_CHARSET,
    sound: bool(o.sound),
    opts: {
      lines: num(o.lines, 0), length: num(o.length, 0), align: o.align || 'left',
      columns: o.columns ? String(o.columns).split(',').map((v) => Math.max(1, parseInt(v, 10) || 1)) : null,
      aligns: o.aligns ? String(o.aligns).split(',') : [],
    },
  };
  m.k = m.cap / f.cap;
  m.base = S / 2 + m.cap / 2;
  m.cards = [];
  m.extra = '';
  const value = o.value ?? (flip ? '12:45' : 'PARTENZA');
  if (!flip) {
    const p = parseFlap(m.opts, value);
    m.parse = (v) => parseFlap({ ...m.opts, length: p.length, lines: p.rows }, v).texts;
    const cw = S * num(o.ratio, 0.64);
    const gap = S * num(o.gap, 0.075);
    const colGap = S * 0.42;
    const rowGap = S * num(o.rowgap, 0.16);
    const headers = o.header ? String(o.header).split(',') : null;
    const top = headers ? S * 0.42 : 0;
    const starts = [];
    let x = 0;
    if (m.opts.columns) {
      m.opts.columns.forEach((w, ci) => {
        if (ci) x += colGap - gap;
        if (headers && headers[ci]) m.extra += textPath(headers[ci].toUpperCase(), x + 1, top - S * 0.2, S * 0.15, { fill: o.labelcolor || '#8c8c8c', tracking: S * 0.02 });
        for (let i = 0; i < w; i++) { starts.push(x); x += cw + gap; }
      });
    } else {
      for (let i = 0; i < p.length; i++) { starts.push(x); x += cw + gap; }
    }
    x -= gap;
    for (let r = 0; r < p.rows; r++) {
      for (let i = 0; i < p.length; i++) m.cards.push({ x: starts[i], y: top + r * (S + rowGap), w: cw, h: S, text: p.texts[r * p.length + i] });
    }
    m.w = x;
    m.h = top + p.rows * S + (p.rows - 1) * rowGap;
  } else {
    const p = parseFlip(m.opts, value);
    m.parse = (v) => parseFlip(m.opts, v).texts;
    const dw = (glyph(font, '0') || [500])[0] * m.k;
    const padX = S * 0.14;
    const labels = o.labels ? String(o.labels).split(',') : null;
    let x = 0;
    p.texts.forEach((t, i) => {
      const len = Math.max([...t].length, num(o.digits, 1));
      const letters = /[A-Z]/.test(t);
      const w = Math.max(letters ? textWidth(t, m.cap, font) : len * dw, dw) + padX * 2;
      m.cards.push({ x, y: 0, w, h: S, text: t });
      if (labels && labels[i]) m.extra += textPath(labels[i].toUpperCase(), x + w / 2, S + S * 0.26, S * 0.085, { fill: o.labelcolor || '#8c8c8c', anchor: 'middle', tracking: S * 0.02, font: 'din' });
      x += w;
      const sep = p.seps[i];
      if (sep === ':') {
        const r = S * 0.045;
        const cx = x + S * 0.13;
        const dot = o.dots || mix(c.card, c.ink, luminance(c.card) > 0.4 ? 0.15 : 0.75);
        m.extra += `<g fill="${dot}"><circle cx="${n(cx)}" cy="${n(S * 0.36)}" r="${n(r)}"/><circle cx="${n(cx)}" cy="${n(S * 0.64)}" r="${n(r)}"/></g>`;
        x += S * 0.26;
      } else if (sep !== undefined) {
        x += S * 0.12;
      }
    });
    m.w = x;
    m.h = S + (labels ? S * 0.36 : 0);
  }
  return m;
}

const key = (w) => String(Math.round(w * 10));

function halves(m, w) {
  const S = m.S;
  const r = Math.min(m.radius, w / 2);
  const s = Math.max(0.6, S * 0.011);
  const mid = S / 2;
  const top = `M0 ${n(mid - s)}V${n(r)}A${n(r)} ${n(r)} 0 0 1 ${n(r)} 0H${n(w - r)}A${n(r)} ${n(r)} 0 0 1 ${n(w)} ${n(r)}V${n(mid - s)}Z`;
  const bot = `M0 ${n(mid + s)}V${n(S - r)}A${n(r)} ${n(r)} 0 0 0 ${n(r)} ${n(S)}H${n(w - r)}A${n(r)} ${n(r)} 0 0 0 ${n(w)} ${n(S - r)}V${n(mid + s)}Z`;
  return { top, bot, s, mid };
}

function uses(m, text, w) {
  const chars = [...text];
  const adv = chars.map((ch) => (glyph(m.font, ch) || [0])[0] * m.k);
  let x = (w - adv.reduce((a, b) => a + b, 0)) / 2;
  let out = '';
  chars.forEach((ch, i) => {
    const g = glyph(m.font, ch);
    if (g && g[1]) out += `<use href="#${m.id}g${ch.codePointAt(0)}" x="${n(x)}" y="${n(m.base)}"/>`;
    x += adv[i];
  });
  return out;
}

function glyphDef(m, ch) {
  const g = glyph(m.font, ch);
  if (!g || !g[1]) return '';
  return `<path id="${m.id}g${ch.codePointAt(0)}" d="${g[1]}" transform="scale(${Math.round(m.k * 10000) / 10000})"/>`;
}

function render(o, kind) {
  const m = model(o, kind);
  const { id, S } = m;
  const light = luminance(m.card) > 0.4;
  let defs =
    linearGradient(id + 'gt', [[0, lighten(m.card, light ? 0.3 : 0.1)], [0.08, lighten(m.card, light ? 0.12 : 0.05)], [1, m.card]]) +
    linearGradient(id + 'gb', [[0, darken(m.card, light ? 0.1 : 0.22)], [0.12, darken(m.card, 0.03)], [1, darken(m.card, light ? 0.1 : 0.2)]]);
  const seen = new Set();
  const widths = new Set();
  let body = '';
  for (const cd of m.cards) {
    const wk = key(cd.w);
    const hv = halves(m, cd.w);
    if (!widths.has(wk)) {
      widths.add(wk);
      defs += `<clipPath id="${id}ct${wk}"><rect x="0" y="0" width="${n(cd.w)}" height="${n(hv.mid - hv.s)}"/></clipPath><clipPath id="${id}cb${wk}"><rect x="0" y="${n(hv.mid + hv.s)}" width="${n(cd.w)}" height="${n(hv.mid - hv.s)}"/></clipPath>`;
    }
    for (const ch of cd.text) {
      if (!seen.has(ch)) { seen.add(ch); defs += glyphDef(m, ch); }
    }
    const u = uses(m, cd.text, cd.w);
    const pin = m.flip ? '' : `<path fill="${darken(m.card, 0.55)}" d="M0 ${n(hv.mid - S * 0.05)}h${n(S * 0.028)}v${n(S * 0.1)}h${n(-S * 0.028)}zM${n(cd.w)} ${n(hv.mid - S * 0.05)}h${n(-S * 0.028)}v${n(S * 0.1)}h${n(S * 0.028)}z"/>`;
    const p = S * 0.02;
    body += `<g class="c" transform="translate(${n(cd.x)} ${n(cd.y)})">` +
      `<rect x="${n(-p)}" y="${n(-p)}" width="${n(cd.w + p * 2)}" height="${n(S + p * 2)}" rx="${n(m.radius + p)}" fill="${m.plate}"/>` +
      `<g class="t"><path d="${hv.top}" fill="url(#${id}gt)"/><g class="tt" clip-path="url(#${id}ct${wk})" fill="${m.ink}">${u}</g></g>` +
      `<g class="b"><path d="${hv.bot}" fill="url(#${id}gb)"/><g class="bt" clip-path="url(#${id}cb${wk})" fill="${m.ink}">${u}</g></g>` +
      `<g class="x">${pin}</g></g>`;
  }
  body += m.extra;
  return { w: m.w, h: m.h, defs, body, m };
}

// The moving part, used only in a browser.
function mount(svg, m) {
  const NS = 'http://www.w3.org/2000/svg';
  const defs = svg.querySelector('defs');
  const have = new Set([...defs.querySelectorAll('path[id]')].map((p) => p.id));
  const need = (text) => {
    for (const ch of text) {
      const gid = m.id + 'g' + ch.codePointAt(0);
      if (!have.has(gid)) {
        have.add(gid);
        const g = glyph(m.font, ch);
        if (!g || !g[1]) continue;
        const p = document.createElementNS(NS, 'path');
        p.setAttribute('id', gid);
        p.setAttribute('d', g[1]);
        p.setAttribute('transform', `scale(${Math.round(m.k * 10000) / 10000})`);
        defs.appendChild(p);
      }
    }
  };
  const cells = [...svg.querySelectorAll('g.c')].map((g, i) => {
    const cd = m.cards[i];
    return { g, cd, tt: g.querySelector('.tt'), bt: g.querySelector('.bt'), cur: cd.text, target: cd.text, busy: false, hv: halves(m, cd.w), timer: 0 };
  });
  const put = (group, text, w) => { need(text); group.innerHTML = uses(m, text, w); };

  function flapOf(cell) {
    if (cell.fl) return cell.fl;
    const wk = key(cell.cd.w);
    const f = document.createElementNS(NS, 'g');
    f.setAttribute('class', 'f');
    f.innerHTML =
      `<g class="ft"><path d="${cell.hv.top}" fill="url(#${m.id}gt)"/><g class="ftt" clip-path="url(#${m.id}ct${wk})" fill="${m.ink}"></g><path class="fs" d="${cell.hv.top}" fill="#000" fill-opacity="0"/></g>` +
      `<g class="fb"><path d="${cell.hv.bot}" fill="url(#${m.id}gb)"/><g class="fbt" clip-path="url(#${m.id}cb${wk})" fill="${m.ink}"></g><path class="fs" d="${cell.hv.bot}" fill="#000" fill-opacity="0"/></g>`;
    cell.g.insertBefore(f, cell.g.querySelector('.x'));
    const [ft, fb] = f.children;
    cell.fl = { f, ft, fb, ftt: ft.children[1], fbt: fb.children[1], st: ft.children[2], sb: fb.children[2] };
    return cell.fl;
  }

  function flipOnce(cell, from, to, dur, done) {
    const fl = flapOf(cell);
    const w = cell.cd.w;
    const mid = cell.hv.mid;
    put(fl.ftt, from, w);
    put(fl.fbt, to, w);
    put(cell.tt, to, w);
    fl.f.removeAttribute('display');
    fl.fb.setAttribute('display', 'none');
    fl.ft.removeAttribute('display');
    let half = false;
    cell.stop = animate(dur, (t) => {
      // The card speeds up as it falls, and a flip clock card settles with a small bounce.
      let a = m.flip ? (t < 0.82 ? Math.pow(t / 0.82, 1.9) : 1 - Math.sin(((t - 0.82) / 0.18) * Math.PI) * 0.035) : Math.pow(t, 1.35);
      const ang = a * Math.PI;
      if (ang < Math.PI / 2) {
        const s = Math.max(0.001, Math.cos(ang));
        fl.ft.setAttribute('transform', `translate(0 ${n(mid)}) scale(1 ${s.toFixed(4)}) translate(0 ${n(-mid)})`);
        fl.st.setAttribute('fill-opacity', ((1 - s) * 0.45).toFixed(3));
      } else {
        if (!half) {
          half = true;
          fl.ft.setAttribute('display', 'none');
          fl.fb.removeAttribute('display');
        }
        const s = Math.max(0.001, -Math.cos(ang));
        fl.fb.setAttribute('transform', `translate(0 ${n(mid)}) scale(1 ${s.toFixed(4)}) translate(0 ${n(-mid)})`);
        fl.sb.setAttribute('fill-opacity', ((1 - s) * 0.5).toFixed(3));
      }
    }, () => {
      put(cell.bt, to, w);
      fl.f.setAttribute('display', 'none');
      cell.cur = to;
      if (m.click) m.click();
      done();
    });
  }

  function nextFace(cell) {
    if (m.flip) return cell.target;
    const cs = m.charset;
    const i = cs.indexOf(cell.cur);
    const j = cs.indexOf(cell.target);
    if (i < 0 || j < 0) return cell.target;
    return cs[(i + 1) % cs.length];
  }

  function run(cell) {
    if (cell.cur === cell.target) { cell.busy = false; return; }
    cell.busy = true;
    flipOnce(cell, cell.cur, nextFace(cell), m.speed, () => run(cell));
  }

  return {
    set(value, anim) {
      const texts = m.parse(value);
      cells.forEach((cell, i) => {
        const t = texts[i] ?? (m.flip ? cell.cur : ' ');
        if (t === cell.target && cell.busy) return;
        cell.target = t;
        if (!anim) {
          if (cell.stop) cell.stop();
          clearTimeout(cell.timer);
          cell.busy = false;
          cell.cur = t;
          put(cell.tt, t, cell.cd.w);
          put(cell.bt, t, cell.cd.w);
          if (cell.fl) cell.fl.f.setAttribute('display', 'none');
        } else if (!cell.busy && cell.cur !== t) {
          cell.busy = true;
          cell.timer = setTimeout(() => run(cell), m.flip ? 0 : (i % 40) * m.stagger);
        }
      });
    },
    destroy() {
      cells.forEach((cell) => { clearTimeout(cell.timer); if (cell.stop) cell.stop(); });
    },
  };
}

export const flap = {
  name: 'flap',
  title: 'Split-flap board',
  skins: cardSkins,
  render: (o) => render(o, 'flap'),
  mount,
};

export const flip = {
  name: 'flip',
  title: 'Flip clock',
  skins: cardSkins,
  render: (o) => render(o, 'flip'),
  mount,
};
