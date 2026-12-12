// LED bar meters: one bar for a level, two for stereo, many for a spectrum.
import { n, num, bool, clamp, lighten, glowFilter } from '../util.js';
import { lampColors } from '../skins.js';
import { loop } from '../motion.js';

// Zone colours from the quiet end to the loud end.
export const barSkins = {
  vu: ['#3dff7a', '#ffc62b', '#ff3b2f'],
  studio: ['#5ffbe0', '#5ffbe0', '#ff3b2f'],
  ember: ['#ffab1a', '#ff7a1a', '#ff3b2f'],
  mono: ['#fff3dc', '#fff3dc', '#fff3dc'],
  ice: ['#4aa8ff', '#9ad0ff', '#ffffff'],
  rose: ['#ff5cab', '#ff5cab', '#fff3dc'],
  signal: ['#3dff7a', '#3dff7a', '#3dff7a'],
  amber: ['#ffab1a', '#ffab1a', '#ffab1a'],
  red: ['#ff3b2f', '#ff3b2f', '#ff3b2f'],
  violet: ['#a97bff', '#a97bff', '#ff5cab'],
};

function model(o) {
  const values = String(o.value ?? '62').split(',').map((v) => num(v.trim(), 0));
  const bars = Math.max(values.length, Math.round(num(o.bars, 1)));
  while (values.length < bars) values.push(values[values.length - 1] ?? 0);
  const S = num(o.size, 120);
  const segs = Math.max(2, Math.round(num(o.segments, 12)));
  const shape = o.shape || 'bar';
  const T = num(o.thickness, shape === 'dot' ? (S / segs) * 0.78 : bars > 2 ? S * 0.085 : S * 0.2);
  const mono = o.color ? lampColors[o.color] || o.color : null;
  const skin = mono ? [mono, mono, mono] : barSkins[o.skin] || barSkins.vu;
  const zones = String(o.zones ?? '0.6,0.85').split(',').map(Number);
  return {
    id: o.id, S, segs, bars, values, shape, T, skin, zones,
    gap: num(o.gap, shape === 'dot' ? T * 0.28 : bars > 2 ? T * 0.42 : T * 0.3),
    pitch: S / segs, min: num(o.min, 0), max: num(o.max, 100),
    across: o.direction === 'right', peak: bool(o.peak), bare: bool(o.bare),
    glow: num(o.glow, 1),
  };
}

const level = (m, v) => clamp(Math.round(((v - m.min) / (m.max - m.min)) * m.segs), 0, m.segs);

function render(o) {
  const m = model(o);
  const { S, T, id, pitch } = m;
  const cut = pitch * (m.shape === 'slim' ? 0.5 : 0.76);
  const paths = ['', '', ''];
  for (let b = 0; b < m.bars; b++) {
    const x = b * (T + m.gap);
    for (let s = 0; s < m.segs; s++) {
      const f = (s + 0.5) / m.segs;
      const z = f > m.zones[1] ? 2 : f > m.zones[0] ? 1 : 0;
      const y = S - (s + 1) * pitch + (pitch - cut) / 2;
      if (m.shape === 'dot') {
        const r = Math.min(T, cut) / 2;
        paths[z] += `M${n(x + T / 2 - r)} ${n(y + cut / 2)}a${n(r)} ${n(r)} 0 1 0 ${n(r * 2)} 0a${n(r)} ${n(r)} 0 1 0 ${n(-r * 2)} 0z`;
      } else paths[z] += `M${n(x)} ${n(y)}h${n(T)}v${n(cut)}h${n(-T)}z`;
    }
  }
  const all = (extra) => paths.map((d, z) => (d ? `<path d="${d}" fill="${extra ? lighten(m.skin[z], 0.12) : m.skin[z]}"/>` : '')).join('');
  const w = m.bars * (T + m.gap) - m.gap;
  let clip = '';
  let peaks = '';
  for (let b = 0; b < m.bars; b++) {
    const lv = level(m, m.values[b]);
    clip += `<rect class="lv" x="${n(b * (T + m.gap) - 1)}" y="${n(S - lv * pitch)}" width="${n(T + 2)}" height="${n(lv * pitch)}"/>`;
    if (m.peak) peaks += `<rect class="pk" x="${n(b * (T + m.gap))}" y="${n(S - lv * pitch + (pitch - cut) / 2)}" width="${n(T)}" height="${n(cut)}" fill="${lighten(m.skin[2], 0.2)}" opacity="${lv ? 1 : 0}"/>`;
  }
  const pad = m.bare ? S * 0.02 : S * 0.1;
  const W = (m.across ? S : w) + pad * 2, H = (m.across ? w : S) + pad * 2;
  const defs = `<clipPath id="${id}c">${clip}</clipPath>` + (m.glow > 0 ? glowFilter(id + 'f', pitch * 0.2 * m.glow, -S, -S, w + S * 2, S * 3, 0.5) : '');
  // A sideways meter is the upright one turned a quarter turn.
  const body =
    (m.bare ? '' : `<rect width="${n(W)}" height="${n(H)}" rx="${n(S * 0.04)}" fill="#0b0b0c"/>`) +
    `<g transform="${m.across ? `translate(${n(pad + S)} ${n(pad)}) rotate(90)` : `translate(${n(pad)} ${n(pad)})`}">` +
    `<g opacity="0.13">${all(false)}</g>` +
    `<g${m.glow > 0 ? ` filter="url(#${id}f)"` : ''}><g clip-path="url(#${id}c)">${all(true)}</g>${peaks}</g></g>`;
  m.cut = cut;
  return { w: W, h: H, defs, body, m };
}

function mount(svg, m) {
  const rects = [...svg.querySelectorAll('rect.lv')];
  const peaks = [...svg.querySelectorAll('rect.pk')];
  const shown = m.values.map((v) => level(m, v));
  const hold = shown.map((v) => ({ at: v, t: 0 }));
  let cancel = null;
  const put = (b, lv) => {
    shown[b] = lv;
    rects[b].setAttribute('y', n(m.S - lv * m.pitch));
    rects[b].setAttribute('height', n(lv * m.pitch));
  };
  const peak = (b, dt) => {
    if (!peaks[b]) return;
    const h = hold[b];
    if (shown[b] >= h.at) { h.at = shown[b]; h.t = 0.7; }
    else if ((h.t -= dt) < 0) h.at = Math.max(shown[b], h.at - dt * m.segs * 0.9);
    const at = Math.round(h.at);
    peaks[b].setAttribute('y', n(m.S - at * m.pitch + (m.pitch - m.cut) / 2));
    peaks[b].setAttribute('opacity', at > 0 ? 1 : 0);
  };
  const stop = () => { if (cancel) cancel(); cancel = null; };
  const chase = (target) => {
    stop();
    const pos = shown.map(Number);
    cancel = loop((dt) => {
      let moving = false;
      for (let b = 0; b < m.bars; b++) {
        const t = target(b, dt);
        const d = t - pos[b];
        // Meters rise quickly and fall slowly.
        pos[b] += d * Math.min(1, dt * (d > 0 ? 28 : 7));
        if (Math.abs(d) > 0.05) moving = true;
        const lv = Math.round(pos[b]);
        if (lv !== shown[b]) put(b, lv);
        peak(b, dt);
      }
      return target.live || moving || peaks.some((p, b) => Math.round(hold[b].at) > shown[b]);
    });
  };
  return {
    set(value, anim) {
      const vals = String(value).split(',').map((v) => num(v.trim(), 0));
      while (vals.length < m.bars) vals.push(vals[vals.length - 1] ?? 0);
      const goal = vals.map((v) => level(m, v));
      if (!anim) { stop(); goal.forEach((lv, b) => { put(b, lv); hold[b].at = lv; peak(b, 0); }); return true; }
      chase((b) => goal[b]);
      return true;
    },
    // Moves like music is playing, for demos and idle states.
    demo(kind = m.bars > 2 ? 'spectrum' : 'vu') {
      let t = Math.random() * 100;
      const seeds = shown.map((_, b) => 1 + ((b * 7919) % 13) / 5);
      const target = (b, dt) => {
        if (b === 0) t += dt;
        const beat = Math.pow(Math.max(0, Math.sin(t * 7.2)), 6);
        const wave = 0.5 + 0.5 * Math.sin(t * seeds[b] * 1.7 + b);
        const tilt = kind === 'spectrum' ? 1 - (b / m.bars) * 0.55 : 1;
        return m.segs * clamp((0.22 + wave * 0.45 + beat * 0.4 + (Math.random() - 0.5) * 0.25) * tilt, 0, 1);
      };
      target.live = true;
      chase(target);
    },
    destroy: stop,
  };
}

export const bars = { name: 'bars', title: 'Bar meter', skins: barSkins, render, mount };
