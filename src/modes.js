// Live modes: what a display should read right now when it is a clock, a countdown, a counter and so on.
import { num } from './util.js';

const DAYS = ['SUNDAY', 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY'];
const MONTHS = ['JANUARY', 'FEBRUARY', 'MARCH', 'APRIL', 'MAY', 'JUNE', 'JULY', 'AUGUST', 'SEPTEMBER', 'OCTOBER', 'NOVEMBER', 'DECEMBER'];
const two = (v) => String(v).padStart(2, '0');

function parts(date, tz) {
  if (tz) {
    try {
      const f = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric', weekday: 'short' });
      const p = {};
      for (const { type, value } of f.formatToParts(date)) p[type] = value;
      return { Y: +p.year, M: +p.month - 1, D: +p.day, h: +p.hour % 24, m: +p.minute, s: +p.second, w: DAYS.findIndex((d) => d.startsWith(p.weekday.toUpperCase())) };
    } catch {
      // An unknown time zone falls back to local time.
    }
  }
  return { Y: date.getFullYear(), M: date.getMonth(), D: date.getDate(), h: date.getHours(), m: date.getMinutes(), s: date.getSeconds(), w: date.getDay() };
}

// Formats a date with tokens: YYYY YY MMMM MMM MM M DD D dddd ddd HH H hh h mm ss A a.
export function formatDate(date, format = 'HH:mm', tz) {
  const p = parts(date, tz);
  const h12 = p.h % 12 || 12;
  const map = {
    YYYY: p.Y, YY: two(p.Y % 100), MMMM: MONTHS[p.M], MMM: MONTHS[p.M].slice(0, 3), MM: two(p.M + 1), M: p.M + 1,
    DD: two(p.D), D: p.D, dddd: DAYS[p.w], ddd: DAYS[p.w].slice(0, 3),
    HH: two(p.h), H: p.h, hh: two(h12), h: h12, mm: two(p.m), ss: two(p.s), A: p.h < 12 ? 'AM' : 'PM', a: p.h < 12 ? 'am' : 'pm',
  };
  return String(format).replace(/YYYY|YY|MMMM|MMM|MM|M|DD|D|dddd|ddd|HH|H|hh|h|mm|ss|A|a/g, (t) => map[t]);
}

// Formats a length of time with tokens: DD D HH H mm m ss s. A unit that is left out rolls into the next smaller one.
export function formatSpan(ms, format = 'HH:mm:ss') {
  const f = String(format);
  let s = Math.max(0, Math.floor(ms / 1000));
  const hasD = /D/.test(f), hasH = /H/.test(f), hasM = /m/.test(f);
  const d = hasD ? Math.floor(s / 86400) : 0;
  s -= d * 86400;
  const h = hasH ? Math.floor(s / 3600) : 0;
  s -= h * 3600;
  const m = hasM ? Math.floor(s / 60) : 0;
  s -= m * 60;
  const map = { DD: two(d), D: d, HH: two(h), H: h, mm: two(m), m, ss: two(s), s };
  return f.replace(/DD|D|HH|H|mm|m|ss|s/g, (t) => map[t]);
}

export function formatNumber(v, { decimals = 0, digits = 0, group = false } = {}) {
  let [whole, frac] = Math.abs(v).toFixed(decimals).split('.');
  if (group) whole = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  else whole = whole.padStart(digits, '0');
  return (v < 0 ? '-' : '') + whole + (frac ? '.' + frac : '');
}

export const MODES = ['clock', 'date', 'countdown', 'stopwatch', 'counter', 'cycle', 'ticker', 'demo'];

// How often, in milliseconds, each mode needs to be asked for a new value.
export const modeInterval = (o) =>
  o.mode === 'counter' ? 40 : o.mode === 'ticker' ? num(o.interval, 280) : o.mode === 'cycle' ? 100 : 200;

// The text a display should show at time `now`. `state.start` is when the mode began.
export function modeValue(o, state, now = Date.now()) {
  switch (o.mode) {
    case 'clock':
      return formatDate(new Date(now), o.format || 'HH:mm', o.tz);
    case 'date':
      return formatDate(new Date(now), o.format || 'ddd DD MMM', o.tz);
    case 'countdown': {
      const target = o.to ? Date.parse(o.to) : state.start + num(o.seconds, 60) * 1000;
      const left = Math.max(0, (Number.isFinite(target) ? target : now) - now);
      state.done = left <= 0;
      return formatSpan(Math.ceil(left / 1000) * 1000, o.format || 'HH:mm:ss');
    }
    case 'stopwatch':
      return formatSpan(now - state.start, o.format || 'mm:ss');
    case 'counter': {
      const from = num(o.from, 0), to = num(o.to, 100), dur = num(o.duration, 2400);
      const p = Math.min(1, (now - state.start) / dur);
      state.done = p >= 1;
      const eased = 1 - Math.pow(1 - p, 3);
      return formatNumber(from + (to - from) * eased, { decimals: num(o.decimals, 0), digits: num(o.digits, 0), group: o.group !== undefined && o.group !== 'false' && o.group !== false });
    }
    case 'cycle': {
      const values = String(o.values ?? o.value ?? '').split('|');
      const i = Math.floor((now - state.start) / num(o.interval, 3000)) % values.length;
      return values[i];
    }
    case 'ticker': {
      // For displays without dot columns the text moves one character at a time.
      const text = String(o.text ?? o.value ?? '');
      const length = num(o.length, [...text].length);
      const loopText = [...(text + '   ')];
      const off = Math.floor((now - state.start) / num(o.interval, 280)) % loopText.length;
      let out = '';
      for (let i = 0; i < length; i++) out += loopText[(off + i) % loopText.length];
      return out;
    }
    default:
      return null;
  }
}
