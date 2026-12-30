/*! partenza v0.1.1 | MIT License | https://akshittiwari.cv */
// Vue components. Each one renders the matching custom element and passes its attributes on.
// Tell the Vue compiler that tags starting with "pz-" are custom elements if you write them in templates yourself.
import { defineComponent, h, onMounted } from 'vue';
import { define, usePresets } from '../element.js';
import { presets } from '../catalogue.js';

let ready = false;
function setup() {
  if (ready) return;
  ready = true;
  usePresets(presets);
  define();
}

const make = (tag, name) =>
  defineComponent({
    name,
    inheritAttrs: false,
    setup(_, { attrs }) {
      onMounted(setup);
      return () => {
        const out = {};
        for (const [key, value] of Object.entries(attrs)) {
          if (value === undefined || value === null) continue;
          out[key] = typeof value === 'function' || key === 'style' || key === 'class' ? value : String(value);
        }
        return h(tag, out);
      };
    },
  });

export const Flap = make('pz-flap', 'PzFlap');
export const Flip = make('pz-flip', 'PzFlip');
export const Segment = make('pz-segment', 'PzSegment');
export const Matrix = make('pz-matrix', 'PzMatrix');
export const FlipDot = make('pz-flipdot', 'PzFlipDot');
export const Crt = make('pz-crt', 'PzCrt');
export const Nixie = make('pz-nixie', 'PzNixie');
export const Roller = make('pz-roller', 'PzRoller');
export const Bars = make('pz-bars', 'PzBars');
export const Needle = make('pz-needle', 'PzNeedle');
export const Lamp = make('pz-lamp', 'PzLamp');
export const Display = make('pz-display', 'PzDisplay');
