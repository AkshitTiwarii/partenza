/*! partenza v0.1.1 | MIT License | https://akshittiwari.cv */
// React components. Each one renders the matching custom element and passes its props on as attributes.
import { createElement, forwardRef, useEffect } from 'react';
import { define, usePresets } from '../element.js';
import { presets } from '../catalogue.js';

let ready = false;
function setup() {
  if (ready) return;
  ready = true;
  usePresets(presets);
  define();
}

function attrs(props) {
  const out = {};
  for (const [key, value] of Object.entries(props)) {
    if (value === undefined || value === null || key === 'children') continue;
    if (key === 'className') out.class = value;
    else if (key === 'style' || key.startsWith('on') || key === 'id') out[key] = value;
    else out[key.toLowerCase()] = String(value);
  }
  return out;
}

function make(tag, name) {
  const Component = forwardRef(function Partenza(props, ref) {
    useEffect(setup, []);
    return createElement(tag, { ...attrs(props), ref });
  });
  Component.displayName = name;
  return Component;
}

export const Flap = make('pz-flap', 'Flap');
export const Flip = make('pz-flip', 'Flip');
export const Segment = make('pz-segment', 'Segment');
export const Matrix = make('pz-matrix', 'Matrix');
export const FlipDot = make('pz-flipdot', 'FlipDot');
export const Crt = make('pz-crt', 'Crt');
export const Nixie = make('pz-nixie', 'Nixie');
export const Roller = make('pz-roller', 'Roller');
export const Bars = make('pz-bars', 'Bars');
export const Needle = make('pz-needle', 'Needle');
export const Lamp = make('pz-lamp', 'Lamp');
export const Display = make('pz-display', 'Display');
