// Counter wheels: the rolling digits of an odometer, a fuel pump or a tally counter.
import { n, num, bool, darken, luminance, linearGradient } from '../util.js';
import { face, glyph } from '../text.js';
import { wheelSkins } from '../skins.js';
import { animate } from '../motion.js';

const sep = (ch) => ch === '.' || ch === ',' || ch === ':' || ch === ' ';

function model(o) {
  const skin = wheelSkins[o.skin] || wheelSkins.black;
  const S = num(o.size, 72);
  const font = o.font || 'din';
  let value = String(o.value ?? '004217').toUpperCase();
  const length = num(o.length, 0);
  const wheels = [...value].filter((c) => !sep(c)).length;
  if (length > wheels) value = String(o.pad ?? '0').repeat(length - wheels) + value;
  return {
    id: o.id, S, font, value,
    W: S * num(o.ratio, 0.66), gap: S * num(o.gap, 0.05),
    wheel: o.card || skin[0], ink: o.ink || skin[1], awheel: skin[2], aink: skin[3],
    accent: num(o.accent, o.skin === 'trip' || o.skin === 'slate' || o.skin === 'pump' ? 1 : 0),
    speed: num(o.speed, 420), bare: bool(o.bare), pad: String(o.pad ?? '0'), length,
    charset: '0123456789' + (o.charset || ''),
  };
}

function render(o) {
  const m = model(o);
  const { S, W, id } = m;
  const f = face(m.font);
  const cap = S * 0.58;
  const k = cap / f.cap;
  const chars = [...m.value];
  const used = new Set([...m.charset, ...chars.filter((c) => !sep(c))]);
  let defs = '';
  for (const ch of used) {
    const g = glyph(m.font, ch);
    if (g && g[1]) defs += `<path id="${id}g${ch.codePointAt(0)}" d="${g[1]}" transform="scale(${n(k * 1000) / 1000})"/>`;
  }
  m.adv = (ch) => (glyph(m.font, ch) || [0])[0] * k;
  defs +=
    linearGradient(id + 'sh', [[0, '#000', 0.62], [0.2, '#000', 0.12], [0.42, '#fff', 0.1], [0.5, '#fff', 0.14], [0.6, '#000', 0], [0.82, '#000', 0.18], [1, '#000', 0.66]]) +
    `<clipPath id="${id}c"><rect width="${n(W)}" height="${n(S)}" rx="${n(S * 0.04)}"/></clipPath>`;
  const wheelsTotal = chars.filter((c) => !sep(c)).length;
  let x = 0, wi = 0, body = '';
  const cells = [];
  const base = S / 2 + cap / 2;
  const dotc = luminance(m.wheel) > luminance(m.ink) ? m.wheel : m.ink;
  for (const ch of chars) {
    if (sep(ch)) {
      const w = ch === ' ' ? S * 0.3 : S * 0.2;
      if (ch !== ' ') {
        const r = S * 0.05;
        body += ch === ':'
          ? `<circle cx="${n(x + w / 2 - m.gap / 2)}" cy="${n(S * 0.36)}" r="${n(r)}" fill="${dotc}"/><circle cx="${n(x + w / 2 - m.gap / 2)}" cy="${n(S * 0.64)}" r="${n(r)}" fill="${dotc}"/>`
          : `<circle cx="${n(x + w / 2 - m.gap / 2)}" cy="${n(S * 0.88)}" r="${n(r)}" fill="${dotc}"/>`;
      }
      cells.push({ sep: true, ch });
      x += w;
      continue;
    }
    const accent = wheelsTotal - wi <= m.accent;
    const wheel = accent ? m.awheel : m.wheel;
    const ink = accent ? m.aink : m.ink;
    const gx = (W - m.adv(ch)) / 2;
    body +=
      `<g transform="translate(${n(x)} 0)" clip-path="url(#${id}c)"><rect width="${n(W)}" height="${n(S)}" fill="${wheel}"/>` +
      `<g class="s" fill="${ink}"><use class="a" href="#${id}g${ch.codePointAt(0)}" x="${n(gx)}" y="${n(base)}"/><use class="b" href="#${id}g${ch.codePointAt(0)}" x="${n(gx)}" y="${n(base + S)}"/></g>` +
      `<rect width="${n(W)}" height="${n(S)}" fill="url(#${id}sh)"/></g>`;
    cells.push({ ch });
    x += W + m.gap;
    wi++;
  }
  m.cells = cells;
  m.base = base;
  const w = x - m.gap;
  const pad = m.bare ? 0 : S * 0.14;
  const frame = m.bare ? '' : `<rect width="${n(w + pad * 2)}" height="${n(S + pad * 2)}" rx="${n(S * 0.1)}" fill="${darken(m.wheel, 0.82)}"/>`;
  return { w: w + pad * 2, h: S + pad * 2, defs, body: frame + `<g transform="translate(${n(pad)} ${n(pad)})">${body}</g>`, m };
}

function mount(svg, m) {
  const strips = [...svg.querySelectorAll('g.s')];
  const wheels = m.cells.filter((c) => !c.sep);
  const cancels = [];
  const has = (ch) => !!svg.querySelector(`#${m.id}g${ch.codePointAt(0)}`);
  const place = (use, ch) => {
    use.setAttribute('href', `#${m.id}g${ch.codePointAt(0)}`);
    use.setAttribute('x', n((m.W - m.adv(ch)) / 2));
  };
  return {
    set(value, anim) {
      let v = String(value).toUpperCase();
      const count = [...v].filter((c) => !sep(c)).length;
      if (count < wheels.length) v = m.pad.repeat(wheels.length - count) + v;
      const chars = [...v];
      if (chars.length !== m.cells.length || chars.some((c, i) => sep(c) !== !!m.cells[i].sep || (sep(c) && c !== m.cells[i].ch))) return false;
      const next = chars.filter((c) => !sep(c));
      if (next.some((c) => !has(c))) return false;
      next.forEach((ch, i) => {
        const cell = wheels[i];
        if (cell.ch === ch) return;
        const strip = strips[i];
        const a = strip.querySelector('.a'), b = strip.querySelector('.b');
        if (cancels[i]) cancels[i]();
        cell.ch = ch;
        if (!anim) { place(a, ch); strip.removeAttribute('transform'); return; }
        place(b, ch);
        const delay = (wheels.length - 1 - i) * 45;
        cancels[i] = animate(m.speed + delay, (q) => {
          const t = Math.max(0, (q * (m.speed + delay) - delay) / m.speed);
          // Ease out with a small overshoot, like a wheel that seats itself.
          const e = 1 - Math.pow(1 - t, 3) + Math.sin(t * Math.PI) * 0.04;
          strip.setAttribute('transform', `translate(0 ${n(-m.S * Math.min(1.04, e))})`);
        }, () => { place(a, ch); strip.removeAttribute('transform'); if (m.click) m.click(); });
      });
      return true;
    },
    destroy() { cancels.forEach((c) => c && c()); },
  };
}

export const roller = { name: 'roller', title: 'Counter wheels', skins: wheelSkins, render, mount };
