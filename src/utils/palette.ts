import { contrast, isInSrgb, hexToOklch as measure, type Oklch, oklchToHex } from './oklch';

export { contrast, type Oklch };

export const ROLES = ['deep', 'strong', 'base', 'soft', 'pale'] as const;
export const BASE_INDEX = 2;

/** Hue turns from the base color, one for each role. */
export const HARMONIES = {
  Analogous: [-40, -20, 0, 20, 40],
  Complementary: [0, 0, 0, 180, 180],
  Split: [150, 0, 0, 210, 150],
  Triad: [120, 0, 0, 240, 120],
  Monochrome: [0, 0, 0, 0, 0],
} as const;

export type Harmony = keyof typeof HARMONIES;
export type Grade = 'AAA' | 'AA' | 'Large' | 'Fail';

const DARK_INK = '#171717';
const HEX = /^#[0-9a-f]{6}$/;
const GRAY_CHROMA = 0.0005;

/** Accepts 3 or 6 hex digits with or without "#". Returns null for anything else. */
export const parseHex = (value: string): string | null => {
  const digits = value.trim().replace(/^#/, '').toLowerCase();
  const hex = `#${digits.length === 3 ? digits.replace(/./g, '$&$&') : digits}`;
  return HEX.test(hex) ? hex : null;
};

export const hexToOklch = (hex: string): Oklch => {
  const [l, c, h] = measure(hex);
  return [l, c, c < GRAY_CHROMA ? 0 : h];
};

/** Lightness and hue are kept; chroma is reduced until the color fits sRGB. */
export const oklchToHexInGamut = ([l, c, h]: Oklch): string => {
  const lightness = Math.min(Math.max(l, 0), 1);
  const at = (chroma: number): Oklch => [lightness, chroma, h];
  if (isInSrgb(at(c))) return oklchToHex(at(c));

  let low = 0;
  let high = c;
  for (let step = 0; step < 12; step++) {
    const middle = (low + high) / 2;
    if (isInSrgb(at(middle))) low = middle;
    else high = middle;
  }
  return oklchToHex(at(low));
};

export const formatOklch = (hex: string): string => {
  const [l, c, h] = hexToOklch(hex);
  return `oklch(${l.toFixed(3)} ${c.toFixed(3)} ${h.toFixed(1)})`;
};

/** Rounds down, so 4.46 never reads as a passing 4.5. */
export const formatRatio = (ratio: number): string => (Math.floor(ratio * 10) / 10).toFixed(1);

export const gradeContrast = (ratio: number): Grade => {
  if (ratio >= 7) return 'AAA';
  if (ratio >= 4.5) return 'AA';
  return ratio >= 3 ? 'Large' : 'Fail';
};

/** The text color to use on a swatch. */
export const inkOn = (background: string): string => {
  if (contrast(background, DARK_INK) >= 4.5) return DARK_INK;
  return contrast(background, '#ffffff') >= 4.5 ? '#ffffff' : '#000000';
};

/** Five colors around a base, which always keeps the middle place. */
export const buildPalette = (base: string, harmony: Harmony): string[] => {
  const [l, c, h] = hexToOklch(base);
  const lightness = [0.32, l > 0.55 ? 0.48 : 0.66, l, 0.8, 0.95];
  const chroma = [0.7, 1, 1, 0.8, 0.3];
  return HARMONIES[harmony].map((turn, i) =>
    i === BASE_INDEX
      ? base
      : oklchToHexInGamut([lightness[i], c * chroma[i], (h + turn + 360) % 360]),
  );
};

export const randomBase = (): string =>
  oklchToHexInGamut([0.45 + Math.random() * 0.3, 0.08 + Math.random() * 0.13, Math.random() * 360]);

const row = (colors: readonly string[], write: (role: string, color: string) => string) =>
  colors.map((color, i) => write(ROLES[i], color)).join('\n');

export const EXPORTS = {
  CSS: {
    file: 'palette.css',
    write: (colors: readonly string[]) =>
      `:root {\n${row(colors, (role, color) => `  --color-${role}: ${color};`)}\n}`,
  },
  Tailwind: {
    file: 'theme.css',
    write: (colors: readonly string[]) =>
      `@theme {\n${row(colors, (role, color) => `  --color-${role}: ${color};`)}\n}`,
  },
  SCSS: {
    file: '_palette.scss',
    write: (colors: readonly string[]) => row(colors, (role, color) => `$${role}: ${color};`),
  },
  JSON: {
    file: 'palette.json',
    write: (colors: readonly string[]) =>
      JSON.stringify(Object.fromEntries(colors.map((color, i) => [ROLES[i], color])), null, 2),
  },
} as const;

export type ExportFormat = keyof typeof EXPORTS;

export interface PaletteSeed {
  colors: string[];
  harmony: Harmony;
}

export const DEFAULT_SEED: PaletteSeed = {
  colors: buildPalette('#0f766e', 'Split'),
  harmony: 'Split',
};

export const buildPaletteHref = ({ colors, harmony }: PaletteSeed): string => {
  const list = colors.map((color) => color.slice(1)).join('-');
  return `/color-palettes?colors=${list}&harmony=${harmony}`;
};

/** Reads a shared palette link. A damaged link opens the default palette. */
export const parsePaletteParams = (params: Pick<URLSearchParams, 'get'>): PaletteSeed => {
  const colors = (params.get('colors') ?? '').split('-').map(parseHex);
  const harmony = params.get('harmony') ?? '';
  if (colors.length !== ROLES.length || !colors.every((color) => color !== null)) {
    return DEFAULT_SEED;
  }
  return {
    colors,
    harmony: Object.hasOwn(HARMONIES, harmony) ? (harmony as Harmony) : DEFAULT_SEED.harmony,
  };
};
