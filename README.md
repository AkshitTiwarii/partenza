<p align="center">
  <img src=".github/assets/banner.svg" alt="Partenza. Split-flap boards and retro displays as animated SVG." width="100%">
</p>

<p align="center">
  <a href="https://github.com/AkshitTiwarii/partenza/blob/main/package.json"><img alt="zero dependencies" src="https://img.shields.io/badge/dependencies-0-ff6a2c?style=flat-square&labelColor=0d0d0c"></a>
  <a href="https://github.com/AkshitTiwarii/partenza/tree/main/types"><img alt="TypeScript types included" src="https://img.shields.io/badge/types-included-ff6a2c?style=flat-square&labelColor=0d0d0c&logo=typescript&logoColor=white"></a>
  <a href="https://github.com/AkshitTiwarii/partenza/blob/main/LICENSE"><img alt="MIT licence" src="https://img.shields.io/github/license/AkshitTiwarii/partenza?style=flat-square&labelColor=0d0d0c&color=ff6a2c"></a>
  <a href="https://github.com/AkshitTiwarii/partenza/stargazers"><img alt="GitHub stars" src="https://img.shields.io/github/stars/AkshitTiwarii/partenza?style=flat-square&labelColor=0d0d0c&color=ff6a2c&logo=github&logoColor=white"></a>
  <a href="https://github.com/sponsors/AkshitTiwarii"><img alt="Sponsor on GitHub" src="https://img.shields.io/badge/sponsor-%E2%99%A5-ff6a2c?style=flat-square&labelColor=0d0d0c&logo=githubsponsors&logoColor=white"></a>
</p>

<p align="center">
  <a href="https://github.com/AkshitTiwarii/partenza/issues"><b>Issues</b></a>&nbsp;&nbsp;&middot;&nbsp;&nbsp;
  <a href="https://github.com/sponsors/AkshitTiwarii"><b>Sponsor</b></a>
</p>

Split-flap boards, flip clocks, LED digits and every other retro display, drawn as animated SVG.

*Partenza* is the Italian word for departure. It is the word printed at the top of the split-flap boards in Italian railway stations.

```html
<script src="https://unpkg.com/partenza"></script>

<pz-flap value="HELLO WORLD" skin="airport"></pz-flap>
<pz-clock></pz-clock>
<pz-led value="12:45" skin="red"></pz-led>
```

Partenza has no dependencies. It needs no canvas, no images and no font files, because every letter is drawn from outlines that ship with the library. The same code draws a display in a browser, on a server and in a build script.

## What is inside

There are eleven kinds of display.

| Kind | Tag | What it is |
| --- | --- | --- |
| `flap` | `<pz-flap>` | A split-flap board with rows, columns and a header |
| `flip` | `<pz-flip>` | A flip clock with large cards |
| `segment` | `<pz-segment>` | Seven, fourteen and sixteen segment digits as LED, LCD or VFD |
| `matrix` | `<pz-matrix>` | A dot matrix sign that can scroll |
| `flipdot` | `<pz-flipdot>` | A board of discs that flip between two colours |
| `crt` | `<pz-crt>` | A phosphor terminal screen with scan lines |
| `nixie` | `<pz-nixie>` | Glowing number tubes |
| `roller` | `<pz-roller>` | Counter wheels, as in an odometer |
| `bars` | `<pz-bars>` | A bar meter, upright or lying down |
| `needle` | `<pz-needle>` | A needle meter with a printed dial |
| `lamp` | `<pz-lamp>` | Indicator lamps and lit tiles |

On top of those there are 288 named presets in thirteen families, twenty housings, and more than a hundred skins. A preset is a display that has already been set up, such as `departures-hall`, `bedside-flip` or `geiger-counter`.

```html
<pz-display preset="departures-hall"></pz-display>
```

## Install

```sh
npm install partenza
```

### Plain HTML

```html
<script type="module">
  import 'partenza/auto';
</script>

<pz-flap value="GATE B12" skin="carbon" housing="aluminium"></pz-flap>
```

### React

```jsx
import { Flap, Segment } from 'partenza/react';

export function Board() {
  return (
    <>
      <Flap value="HELLO" skin="airport" />
      <Segment mode="clock" skin="amber" />
    </>
  );
}
```

### Vue

```vue
<script setup>
import { Flap } from 'partenza/vue';
</script>

<template>
  <Flap value="HELLO" skin="rail" />
</template>
```

### Svelte

```svelte
<script>
  import { display } from 'partenza/svelte';
</script>

<div use:display={{ kind: 'nixie', value: '1984' }}></div>
```

### On a server or in a build script

```js
import { render } from 'partenza';

const svg = render('flap', { value: 'HELLO', skin: 'airport' });
```

`render` returns a complete SVG string. You can write it to a file, put it in a page before it is sent, or use it as an image in a README.

### From the command line

```sh
npx partenza flap "HELLO" --skin airport > hello.svg
npx partenza preset departures-hall -o board.svg
npx partenza list
```

## Live modes

A display can keep itself up to date. Set the `mode` attribute and the element does the rest.

| Mode | What it shows | Useful options |
| --- | --- | --- |
| `clock` | The time now | `format`, `tz` |
| `date` | The date today | `format`, `tz` |
| `countdown` | The time left until a moment | `to`, `seconds`, `format` |
| `stopwatch` | The time since it started | `format` |
| `counter` | A number that runs from one value to another | `from`, `to`, `duration`, `decimals`, `group` |
| `cycle` | A list of values, one after another | `values`, `interval` |
| `ticker` | A long line of text that moves along | `text`, `speed`, `length` |
| `demo` | A meter that moves by itself | |

```html
<pz-flip mode="countdown" to="2027-01-01T00:00:00" format="DD:HH:mm:ss" labels="DAYS,HOURS,MINUTES,SECONDS"></pz-flip>
<pz-roller mode="counter" from="0" to="128450" duration="3000"></pz-roller>
<pz-matrix mode="ticker" text="THE NEXT TRAIN LEAVES FROM PLATFORM TWO" cols="60"></pz-matrix>
```

## Changing a value

Set the `value` attribute, or call `set`. The display animates from the old value to the new one in the way the real machine would: cards flap through the alphabet, wheels roll, discs flip and needles swing.

```js
const board = document.querySelector('pz-flap');
board.set('BOARDING');

board.addEventListener('pz-change', (event) => console.log(event.detail.value));
```

Every element also has `play`, `pause`, `resume` and `restart`. Displays stop animating while they are off screen, and they respect the reduced motion setting of the visitor unless you add `motion="always"`. Add the `sound` attribute if you want a quiet click when the cards move.

## Options

These options work on every kind.

| Option | Meaning |
| --- | --- |
| `value` | What the display shows. Rows are separated by a new line or a semicolon. |
| `skin` | The colour scheme. Run `npx partenza skins flap` to see the list for a kind. |
| `size` | The height of one character in pixels. |
| `housing` | A case around the display, such as `aluminium`, `walnut` or `bakelite`. |
| `caption` | A small engraved line of text on the housing. |
| `fit` | Makes the display fill the width of its container. |
| `title` | The accessible name of the picture. |

Each kind has options of its own, such as `columns` and `header` for a split-flap board, `segments` for segment digits and `zones` for a meter. The type definitions in [types/index.d.ts](./types/index.d.ts) list them all.

Any colour can be replaced without writing a skin: `card`, `ink`, `color`, `glass`, `face`, `needle` and `accent` each take a CSS colour.

## Accessibility

Every display is one picture with a readable name, such as "Split-flap board: HELLO". The name is updated when the value changes. Animation is switched off for visitors who ask for reduced motion.

## Fonts

The letters are outlines taken from Barlow Condensed, Oswald, Bitter and Nunito, which are published under the SIL Open Font License. See [FONTS.md](./FONTS.md).

## Development

```sh
npm test          # draws every kind, skin, housing and preset
npm run build     # writes dist/partenza.min.js
```

## Support

If Partenza puts a departure board in your project, you can support the work by [sponsoring me on GitHub](https://github.com/sponsors/AkshitTiwarii). A star on this repository also helps other people find it, and bug reports and ideas are welcome in the [issues](https://github.com/AkshitTiwarii/partenza/issues).

## License

MIT. Copyright 2026 Akshit Tiwari.
