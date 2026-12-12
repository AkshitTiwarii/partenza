// Colour sets. Every display accepts a skin name, and any single colour can be overridden with an attribute.

// Cards for split-flap boards and flip clocks: [card colour, ink colour, plate colour behind the cards].
export const cardSkins = {
  carbon: ['#1d1e21', '#f3efe4', '#08080a'],
  airport: ['#17181b', '#ffd23f', '#060607'],
  rail: ['#0f2f5c', '#ffffff', '#07162c'],
  paper: ['#f1ede2', '#1a1a1c', '#b9b3a4'],
  cream: ['#e6d9bb', '#2a241f', '#8f8366'],
  signal: ['#c4122f', '#fff6ec', '#5d0412'],
  tangerine: ['#e8590c', '#fff4e6', '#7a2c03'],
  harvest: ['#dba11c', '#1f1608', '#7c5a08'],
  avocado: ['#5f6f2a', '#f4f0d8', '#2c3410'],
  forest: ['#12382b', '#e9f5db', '#071a13'],
  midnight: ['#101a3a', '#ffb703', '#060b1c'],
  slate: ['#3b434c', '#e9eff5', '#1b2026'],
  mint: ['#bfe3d0', '#12382b', '#6f9c86'],
  blush: ['#f3b5c1', '#40142a', '#a8697a'],
  kraft: ['#b08d57', '#20160b', '#6b532c'],
  lido: ['#1c6f7a', '#f4fbfa', '#0a3940'],
  bone: ['#d8d2c4', '#3a3a3a', '#8a8576'],
  cocoa: ['#4a2f1e', '#f2e2c4', '#21130a'],
  ice: ['#dfeaf2', '#16324a', '#8fa5b6'],
  violet: ['#3d2a66', '#f1e7ff', '#1b1030'],
};

// Lit displays (segments, dot matrix, bars): [lit colour, glass colour, strength of the unlit ghost, glow].
export const glowSkins = {
  red: ['#ff2a1f', '#120303', 0.1, 1],
  amber: ['#ffab1a', '#130b02', 0.1, 1],
  orange: ['#ff6a13', '#140702', 0.1, 1],
  green: ['#39ff6a', '#03110a', 0.09, 1],
  lime: ['#b6ff2e', '#0a1002', 0.09, 1],
  blue: ['#3aa0ff', '#030a16', 0.1, 1],
  ice: ['#bfe8ff', '#050b12', 0.08, 1],
  white: ['#fff6e5', '#0c0b0a', 0.07, 1],
  pink: ['#ff4fa3', '#14030c', 0.09, 1],
  violet: ['#a76bff', '#0b0516', 0.1, 1],
  vfd: ['#5ffbe0', '#041210', 0.07, 1.25],
  plasma: ['#ff5a1f', '#1a0502', 0.06, 1.4],
  filament: ['#ffb866', '#0d0906', 0.05, 0.8],
  lcd: ['#20261c', '#a9b39a', 0.07, 0],
  'lcd-grey': ['#1c1f22', '#c3c7c2', 0.06, 0],
  'lcd-green': ['#10210f', '#8fbf5a', 0.07, 0],
  'lcd-amber': ['#2a1a05', '#f2a93b', 0.07, 0],
  'lcd-blue': ['#eaf4ff', '#1746c9', 0.1, 0],
  'lcd-night': ['#7df9c9', '#0a2a27', 0.08, 0.4],
  'lcd-negative': ['#f2f2ea', '#111312', 0.05, 0],
  paper: ['#141414', '#e9e6dc', 0.04, 0],
  vane: ['#ffe62b', '#0b0b0b', 0.5, 0],
  'vane-white': ['#f6f3ea', '#0d0d0d', 0.5, 0],
  'vane-red': ['#ff4127', '#0b0b0b', 0.5, 0],
};

// Flip-dot discs: [bright side, dark side, board].
export const discSkins = {
  yellow: ['#f6e11b', '#161616', '#0c0c0c'],
  white: ['#f2efe6', '#171717', '#0c0c0c'],
  green: ['#b9f227', '#141612', '#0b0c0a'],
  orange: ['#ff8a1f', '#171514', '#0c0b0a'],
  red: ['#ff4534', '#171414', '#0c0a0a'],
  blue: ['#4fb3ff', '#12151a', '#0a0c0f'],
  ink: ['#17181a', '#e9e5da', '#cfcabd'],
  pink: ['#ff7ab8', '#17131a', '#0c0a0d'],
};

// Nixie tubes: [core, glow, haze].
export const tubeSkins = {
  neon: ['#ffd8a8', '#ff6a14', ''],
  haze: ['#ffd8a8', '#ff6a14', '#5a6bff'],
  ruby: ['#ffb199', '#ff2d12', ''],
  amber: ['#ffe9b0', '#ff9d14', ''],
  argon: ['#f0d9ff', '#a04dff', ''],
  frost: ['#e2f6ff', '#3fb6ff', ''],
  jade: ['#dcffe8', '#27e07a', ''],
};

// Phosphor screens: [text, screen dark, screen light].
export const tubeScreens = {
  green: ['#56ff8a', '#031207', '#0a2a14'],
  amber: ['#ffb52e', '#140a01', '#2e1a05'],
  white: ['#eef4f2', '#0a0c0d', '#1b2022'],
  blue: ['#7fd4ff', '#020b14', '#06223a'],
  plasma: ['#ff6a1f', '#1c0500', '#3a0e03'],
  paper: ['#1c1c1a', '#d8d6c9', '#efede2'],
  violet: ['#c79bff', '#0a0514', '#1c0f33'],
};

// Counter wheels: [wheel, digits, accent wheel, accent digits].
export const wheelSkins = {
  black: ['#161718', '#f3f0e6', '#f3f0e6', '#161718'],
  white: ['#f1eee5', '#161718', '#161718', '#f1eee5'],
  trip: ['#161718', '#f3f0e6', '#c81d25', '#ffffff'],
  cream: ['#e9dfc4', '#2a2118', '#b3261e', '#fff4dc'],
  brass: ['#b8963e', '#1b1405', '#1b1405', '#e6c670'],
  pump: ['#f4f1e8', '#111111', '#f4f1e8', '#c81d25'],
  reel: ['#f2e6c9', '#1c1a17', '#f2e6c9', '#b3261e'],
  slate: ['#39424b', '#e9eff5', '#e8590c', '#ffffff'],
  mint: ['#cfe9da', '#12382b', '#12382b', '#cfe9da'],
  night: ['#0d1b3d', '#ffd166', '#ffd166', '#0d1b3d'],
};

export const lampColors = {
  red: '#ff3b2f',
  amber: '#ffab1a',
  green: '#3dff7a',
  blue: '#4aa8ff',
  white: '#fff3dc',
  orange: '#ff7a1a',
  pink: '#ff5cab',
  violet: '#a97bff',
  cyan: '#5ffbe0',
  yellow: '#ffe62b',
};
