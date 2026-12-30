/*! partenza v0.1.1 | MIT License | https://akshittiwari.cv */
// A Svelte action: <div use:display={{ kind: 'flap', value: 'HELLO', skin: 'airport' }} />
// It works in Svelte 3, 4 and 5. You can also write the <pz-flap> tags directly in a Svelte file.
import { define, usePresets } from '../element.js';
import { presets } from '../catalogue.js';

let ready = false;
function setup() {
  if (ready) return;
  ready = true;
  usePresets(presets);
  define();
}

export function display(node, options = {}) {
  setup();
  const tag = options.preset ? 'pz-display' : `pz-${options.kind || 'flap'}`;
  const el = document.createElement(tag);
  const apply = (o) => {
    for (const name of [...el.getAttributeNames()]) if (!(name in o)) el.removeAttribute(name);
    for (const [key, value] of Object.entries(o)) {
      if (key === 'kind' || value === undefined || value === null) continue;
      el.setAttribute(key, String(value));
    }
  };
  apply(options);
  node.appendChild(el);
  return {
    update(next = {}) { apply(next); },
    destroy() { el.remove(); },
  };
}
