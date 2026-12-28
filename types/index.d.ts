export type Kind = 'flap' | 'flip' | 'segment' | 'matrix' | 'flipdot' | 'crt' | 'nixie' | 'roller' | 'bars' | 'needle' | 'lamp';

export type Housing =
  | 'bezel' | 'slab' | 'aluminium' | 'cream' | 'orange' | 'walnut' | 'teak' | 'bakelite' | 'chrome' | 'brass'
  | 'enamel' | 'station' | 'rack' | 'olive' | 'pcb' | 'lab' | 'smoked' | 'mint' | 'signal' | 'putty';

export type Mode = 'clock' | 'date' | 'countdown' | 'stopwatch' | 'counter' | 'cycle' | 'ticker' | 'demo';

export interface Options {
  /** What the display shows. Rows are separated by a new line. */
  value?: string | number;
  /** The colour scheme. Each kind has its own list, which `kinds[kind].skins` returns. */
  skin?: string;
  /** The height of one character in pixels. */
  size?: number;
  /** A case drawn around the display. */
  housing?: Housing;
  /** A small engraved line of text on the housing. */
  caption?: string;
  /** The accessible name of the picture. */
  title?: string;
  /** The letter shapes used by cards and wheels. */
  font?: 'din' | 'tall' | 'slab' | 'round';
  length?: number;
  lines?: number;
  columns?: string;
  header?: string;
  /** Any other option that the kind understands. The documentation lists them all. */
  [option: string]: unknown;
}

export interface Built {
  svg: string;
  w: number;
  h: number;
  kind: KindInfo;
  m: Record<string, unknown>;
}

export interface KindInfo {
  name: Kind;
  title: string;
  skins: Record<string, unknown>;
}

export interface Preset {
  id: string;
  name: string;
  family: string;
  kind: Kind;
  note: string;
  options: Options;
}

export interface Family {
  id: string;
  name: string;
  about: string;
  count: number;
}

/** Draws a display and returns it as an SVG string. It runs anywhere JavaScript runs.
 * @see https://akshittiwari.cv
 * @author Akshit Tiwari
 */
export function render(kind: Kind, options?: Options): string;
/** Draws a display and also returns its size and the measurements that animation needs. */
export function build(kind: Kind, options?: Options): Built;
/** Draws one of the named presets. Extra options replace the ones the preset sets. */
export function renderPreset(id: string, extra?: Options): string;
export function preset(id: string): Preset | undefined;

export const kinds: Record<Kind, KindInfo>;
export const presets: Preset[];
export const families: Family[];
export const housings: Record<Housing, unknown>;
export const MODES: Mode[];
export const version: string;

export function formatDate(date: Date, format?: string, tz?: string): string;
export function formatSpan(ms: number, format?: string): string;
export function formatNumber(value: number, options?: { decimals?: number; digits?: number; group?: boolean | string }): string;

/** Registers the custom elements. The default prefix gives tags such as <pz-flap>. */
export function define(prefix?: string): void;
/** Teaches the <pz-display preset="..."> element a list of presets. */
export function usePresets(list: Preset[]): void;

export class PartenzaElement extends HTMLElement {
  /** Shows a new value. The change is animated unless the second argument is false. */
  set(value: string | number, animate?: boolean): void;
  play(): void;
  pause(): void;
  resume(): void;
  restart(): void;
}

export const TAGS: Record<string, [Kind, Options]>;
export const ATTRS: string[];
