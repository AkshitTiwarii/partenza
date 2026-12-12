# Fonts

Partenza draws its letters and numbers from outlines stored in `src/glyphs`. The outlines were taken from four open fonts, and each one is used under the SIL Open Font License 1.1. No font file is shipped or downloaded.

| Name in Partenza | Font | Designer | License |
| --- | --- | --- | --- |
| `din` | Barlow Condensed SemiBold | Jeremy Tribby | SIL Open Font License 1.1 |
| `tall` | Oswald SemiBold | Vernon Adams, Kalapi Gajjar, Cyreal | SIL Open Font License 1.1 |
| `slab` | Bitter Bold | Sol Matas, Huerta Tipografica | SIL Open Font License 1.1 |
| `round` | Nunito ExtraBold | Vernon Adams, Cyreal, Jacques Le Bailly | SIL Open Font License 1.1 |

The full text of the license is at https://openfontlicense.org. The five by seven dot font and the wire numerals for the number tubes were drawn for this library.

To rebuild the outlines, install the four `@fontsource` packages and `opentype.js`, then run `node tools/fonts.mjs`.
