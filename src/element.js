// Custom elements. <pz-flap value="HELLO"> draws itself, reacts to attribute changes and runs live modes.
import { build } from './render.js';
import { kinds } from './kinds/index.js';
import { modeValue, modeInterval, MODES } from './modes.js';
import { reducedMotion } from './motion.js';

const store = new Map();

// Makes named presets available to <pz-display preset="...">.
export function usePresets(list) {
  for (const p of list) store.set(p.id, p);
}

export const ATTRS = (
  'value kind preset skin size scale font housing caption bare title color glass card ink plate labelcolor label labels dots face needle ' +
  'length lines columns aligns align header ratio gap rowgap digits charset speed stagger segments shape weight slant ghost glow fade ' +
  'cols rows padding linegap transition cursor scan base mesh accent pad bars thickness zones direction peak min max dial sweep ticks minor ' +
  'zone numbers colors count rate mode format tz to seconds from duration values interval decimals group text sound motion'
).split(' ');

const CSS =
  ':host{display:inline-block;max-width:100%;line-height:0;vertical-align:middle;contain:content}' +
  ':host([hidden]){display:none}svg{display:block;max-width:100%;height:auto}' +
  ':host([fit]){display:block}:host([fit]) svg{width:100%}';

// One timer serves every live display on the page.
const live = new Set();
let timer = null;
function sync() {
  if (live.size && !timer) timer = setInterval(() => { const now = Date.now(); for (const el of live) el._tick(now); }, 40);
  else if (!live.size && timer) { clearInterval(timer); timer = null; }
}

let watcher = null;
function watch(el) {
  if (typeof IntersectionObserver !== 'function') return;
  watcher ||= new IntersectionObserver((entries) => { for (const e of entries) e.target._seen(e.isIntersecting); }, { rootMargin: '120px' });
  watcher.observe(el);
}

// A short mechanical click, made on the fly. It only plays after the visitor has interacted with the page.
let audio = null, lastClick = 0;
function click(pitch) {
  try {
    if (typeof navigator === 'undefined' || !navigator.userActivation || !navigator.userActivation.hasBeenActive) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audio ||= new AC();
    const t = audio.currentTime;
    if (t - lastClick < 0.012) return;
    lastClick = t;
    const osc = audio.createOscillator(), gain = audio.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(pitch * (0.9 + Math.random() * 0.2), t);
    osc.frequency.exponentialRampToValueAtTime(pitch * 0.4, t + 0.02);
    gain.gain.setValueAtTime(0.035, t);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03);
    osc.connect(gain).connect(audio.destination);
    osc.start(t);
    osc.stop(t + 0.035);
  } catch {
    // Sound is a nicety. A browser that refuses it changes nothing else.
  }
}
const PITCH = { flap: 1500, flip: 700, flipdot: 2600, roller: 500, crt: 3200, nixie: 4200, lamp: 300 };

const Base = typeof HTMLElement === 'undefined' ? class {} : HTMLElement;

export class PartenzaElement extends Base {
  static kind = 'flap';
  static defaults = {};
  static get observedAttributes() { return ATTRS; }

  constructor() {
    super();
    this._root = this.attachShadow({ mode: 'open' });
    this._ctl = null;
    this._visible = true;
    this._paused = false;
    this._queued = false;
    this._state = { start: Date.now() };
    this._due = 0;
  }

  connectedCallback() {
    this._on = true;
    this._state = { start: Date.now() };
    this._draw();
    watch(this);
  }

  disconnectedCallback() {
    this._on = false;
    live.delete(this);
    sync();
    if (watcher) watcher.unobserve(this);
    if (this._ctl) this._ctl.destroy();
    this._ctl = null;
  }

  attributeChangedCallback(name, before, after) {
    if (!this._on || before === after) return;
    if (name === 'value' && this._ctl && !this._o.mode && after !== null) { this._show(after, true); return; }
    if (this._queued) return;
    this._queued = true;
    queueMicrotask(() => { this._queued = false; if (this._on) this._draw(); });
  }

  // The options this element was written with: class defaults, then its preset, then its own attributes.
  _options() {
    const C = this.constructor;
    let kind = C.kind;
    const o = { ...C.defaults };
    const preset = store.get(this.getAttribute('preset'));
    if (preset) { kind = preset.kind; Object.assign(o, preset.options); }
    for (const name of ATTRS) {
      if (name === 'preset' || name === 'kind' || !this.hasAttribute(name)) continue;
      o[name] = this.getAttribute(name);
    }
    if (this.hasAttribute('kind')) kind = this.getAttribute('kind');
    return { kind, o };
  }

  _draw() {
    const { kind, o } = this._options();
    this._o = o;
    this._kind = kind;
    if (o.mode && MODES.includes(o.mode)) {
      const v = modeValue(o, this._state);
      if (v !== null) o.value = v;
    }
    let built;
    try {
      built = build(kind, o);
    } catch (err) {
      console.warn(String(err.message || err));
      return;
    }
    const doc = new DOMParser().parseFromString(built.svg, 'image/svg+xml');
    const svg = document.importNode(doc.documentElement, true);
    const style = document.createElement('style');
    style.textContent = CSS;
    if (this._ctl) this._ctl.destroy();
    this._root.replaceChildren(style, svg);
    if (o.sound !== undefined && o.sound !== 'false' && built.m) built.m.click = () => click(PITCH[kind] || 1200);
    this._ctl = built.kind.mount(svg, built.m);
    this._value = o.value;
    this._begin();
  }

  _begin() {
    const o = this._o;
    live.delete(this);
    if (o.mode && this._visible && !this._paused) {
      const still = reducedMotion() && o.motion !== 'always';
      if (o.mode === 'demo') { if (!still && this._ctl.demo) this._ctl.demo(); }
      else if (o.mode === 'ticker' && this._ctl.scroll) { if (!still) this._ctl.scroll(o.text ?? o.value, o.speed ? Number(o.speed) : undefined); }
      else if (MODES.includes(o.mode)) live.add(this);
    }
    sync();
  }

  _halt() {
    live.delete(this);
    sync();
    const o = this._o;
    if (this._ctl && o && (o.mode === 'demo' || (o.mode === 'ticker' && this._ctl.scroll))) this._ctl.set(this._value ?? '', false);
  }

  _seen(visible) {
    if (visible === this._visible) return;
    this._visible = visible;
    if (!this._on || !this._o || !this._o.mode) return;
    if (visible) this._begin();
    else this._halt();
  }

  _tick(now) {
    if (now < this._due) return;
    this._due = now + modeInterval(this._o);
    const v = modeValue(this._o, this._state, now);
    if (v !== null && v !== this._value) this._show(v, true);
    if (this._state.done && !this._state.told) {
      this._state.told = true;
      this.dispatchEvent(new CustomEvent('pz-done', { bubbles: true }));
      if (this._o.mode === 'counter') { live.delete(this); sync(); }
    }
  }

  _show(value, animated) {
    const move = animated && !(reducedMotion() && this._o.motion !== 'always');
    const ok = this._ctl ? this._ctl.set(value, move) : false;
    this._value = value;
    if (ok === false) {
      // The new value does not fit the parts already drawn, so the display is drawn again.
      const keep = this.getAttribute('value');
      if (this._o.mode || keep === value) { this._o.value = value; this._redrawWith(value); }
      else this.setAttribute('value', value);
    }
    const svg = this._root.querySelector('svg');
    if (svg && !this._o.title) svg.setAttribute('aria-label', `${kinds[this._kind].title}: ${String(value).replace(/\s+/g, ' ')}`);
    this.dispatchEvent(new CustomEvent('pz-change', { detail: { value }, bubbles: true }));
  }

  _redrawWith(value) {
    const built = build(this._kind, { ...this._o, value });
    const doc = new DOMParser().parseFromString(built.svg, 'image/svg+xml');
    const svg = document.importNode(doc.documentElement, true);
    if (this._ctl) this._ctl.destroy();
    this._root.replaceChildren(this._root.firstChild, svg);
    this._ctl = built.kind.mount(svg, built.m);
  }

  get value() { return this._value ?? this.getAttribute('value') ?? ''; }
  set value(v) { this.setAttribute('value', String(v)); }

  // Shows a value, with or without movement, without touching the attribute.
  set(value, animated = true) { if (this._ctl) this._show(String(value), animated); }

  // Clears the display and lets the current value arrive again.
  play() {
    if (!this._ctl) return;
    const v = String(this._value ?? '');
    const kind = this._kind;
    if (kind === 'lamp') return;
    const blank = kind === 'bars' || kind === 'needle' ? String(this._o.min ?? 0) : [...v].map((ch) => (/[:.,;\s]/.test(ch) ? ch : ' ')).join('');
    this._ctl.set(blank, false);
    this._state = { start: Date.now() };
    setTimeout(() => { if (this._ctl) this._ctl.set(v, !(reducedMotion() && this._o.motion !== 'always')); }, 60);
  }

  pause() { this._paused = true; this._halt(); }
  resume() { this._paused = false; this._begin(); }
  restart() { this._state = { start: Date.now() }; this._due = 0; this._begin(); }
}

// Element names and the display each one draws. Some names are shortcuts with sensible defaults.
export const TAGS = {
  flap: ['flap', {}], flip: ['flip', {}], segment: ['segment', {}], matrix: ['matrix', {}], flipdot: ['flipdot', {}],
  crt: ['crt', {}], nixie: ['nixie', {}], roller: ['roller', {}], bars: ['bars', {}], needle: ['needle', {}], lamp: ['lamp', {}],
  display: ['flap', {}],
  board: ['flap', { skin: 'rail' }],
  clock: ['flip', { mode: 'clock' }],
  led: ['segment', { skin: 'red' }],
  lcd: ['segment', { skin: 'lcd' }],
  vfd: ['segment', { skin: 'vfd' }],
  ticker: ['matrix', { mode: 'ticker' }],
  odometer: ['roller', {}],
  vu: ['needle', { zone: 80 }],
  terminal: ['crt', {}],
};

// Registers the elements. Call it once; calling it again does nothing.
export function define(prefix = 'pz') {
  if (typeof customElements === 'undefined') return;
  for (const [name, [kind, defaults]] of Object.entries(TAGS)) {
    const tag = `${prefix}-${name}`;
    if (customElements.get(tag)) continue;
    customElements.define(tag, class extends PartenzaElement { static kind = kind; static defaults = defaults; });
  }
}
