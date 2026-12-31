import { describe, expect, it } from 'vitest';
import tints from '../constants/data/tints.json';
import {
  buildPalette,
  buildPaletteHref,
  contrast,
  DEFAULT_SEED,
  EXPORTS,
  formatRatio,
  gradeContrast,
  HARMONIES,
  type Harmony,
  hexToOklch,
  inkOn,
  oklchToHexInGamut,
  parseHex,
  parsePaletteParams,
} from '../utils/palette';

const everyTint = Object.values(tints).flatMap((shades) => Object.values(shades).map((s) => s.hex));

describe('color conversion', () => {
  it('returns the same hex after a round trip through OKLCH', () => {
    const changed = everyTint.filter((hex) => oklchToHexInGamut(hexToOklch(hex)) !== hex);
    expect(changed).toEqual([]);
  });

  it('keeps white and black as six digits', () => {
    expect(oklchToHexInGamut([1, 0, 0])).toBe('#ffffff');
    expect(oklchToHexInGamut([0, 0.3, 90])).toBe('#000000');
  });

  it('reads short and long hex and rejects the rest', () => {
    expect(parseHex('FA0')).toBe('#ffaa00');
    expect(parseHex(' #0F766E ')).toBe('#0f766e');
    expect(parseHex('#12')).toBeNull();
    expect(parseHex('red')).toBeNull();
  });
});

describe('contrast', () => {
  it('matches known WCAG values', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21);
    expect(contrast('#767676', '#ffffff')).toBeCloseTo(4.54, 2);
  });

  it('never rounds a failing ratio up to a pass', () => {
    expect(formatRatio(4.46)).toBe('4.4');
    expect([7, 4.5, 3, 2.99].map(gradeContrast)).toEqual(['AAA', 'AA', 'Large', 'Fail']);
  });

  it('gives readable text on every tint', () => {
    expect(everyTint.filter((hex) => contrast(hex, inkOn(hex)) < 4.5)).toEqual([]);
  });
});

describe('buildPalette', () => {
  it.each(Object.keys(HARMONIES) as Harmony[])('%s keeps the base in the middle', (harmony) => {
    const palette = buildPalette('#0f766e', harmony);
    expect(palette).toHaveLength(5);
    expect(palette[2]).toBe('#0f766e');
    expect(palette.every((color) => parseHex(color) === color)).toBe(true);
  });
});

describe('palette links', () => {
  it('opens the palette it was made from', () => {
    const seed = { colors: buildPalette('#dc2626', 'Triad'), harmony: 'Triad' as const };
    const query = new URLSearchParams(buildPaletteHref(seed).split('?')[1]);
    expect(parsePaletteParams(query)).toEqual(seed);
  });

  it.each(['', 'colors=111111-222222', 'colors=zz-1-2-3-4&harmony=Triad'])(
    'opens the default palette for "%s"',
    (query) => {
      expect(parsePaletteParams(new URLSearchParams(query))).toEqual(DEFAULT_SEED);
    },
  );
});

describe('exports', () => {
  const colors = ['#111111', '#222222', '#333333', '#444444', '#555555'];

  it('writes valid JSON with one entry for each role', () => {
    expect(JSON.parse(EXPORTS.JSON.write(colors))).toEqual({
      deep: '#111111',
      strong: '#222222',
      base: '#333333',
      soft: '#444444',
      pale: '#555555',
    });
  });

  it('writes CSS variables, a Tailwind theme and SCSS', () => {
    expect(EXPORTS.CSS.write(colors)).toContain(':root {\n  --color-deep: #111111;');
    expect(EXPORTS.Tailwind.write(colors)).toContain('@theme {\n  --color-deep: #111111;');
    expect(EXPORTS.SCSS.write(colors)).toContain('$pale: #555555;');
  });
});
