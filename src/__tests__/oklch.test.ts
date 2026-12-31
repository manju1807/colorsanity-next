import Color from 'colorjs.io';
import { describe, expect, it } from 'vitest';
import solids from '../constants/data/solid-colors.json';
import tints from '../constants/data/tints.json';
import gradients from '../constants/data/ui-gradients.json';
import { contrast, hexToOklch, isInSrgb, oklchToHex } from '../utils/oklch';

const hexes = Object.values(tints).flatMap((shades) => Object.values(shades).map((s) => s.hex));

describe('color formulas match the color library', () => {
  it('for hex to OKLCH', () => {
    for (const hex of hexes) {
      const [l, c, h] = new Color(hex).to('oklch').coords;
      const [l2, c2, h2] = hexToOklch(hex);
      expect(l2).toBeCloseTo(l ?? 0, 5);
      expect(c2).toBeCloseTo(c ?? 0, 5);
      if ((c ?? 0) > 0.002) expect(h2).toBeCloseTo(h ?? 0, 1);
    }
  });

  it('for OKLCH to hex and for the edge of sRGB', () => {
    for (let l = 0.1; l < 1; l += 0.09) {
      for (let c = 0.01; c < 0.3; c += 0.043) {
        for (let h = 0; h < 360; h += 23) {
          const expected = new Color('oklch', [l, c, h]);
          expect(isInSrgb([l, c, h])).toBe(expected.inGamut('srgb'));
          if (!expected.inGamut('srgb')) continue;
          expect(oklchToHex([l, c, h])).toBe(
            expected.to('srgb').toString({ format: 'hex', collapse: false }),
          );
        }
      }
    }
  });

  it('for contrast', () => {
    for (const hex of hexes) {
      const expected = Color.contrast(new Color(hex), new Color('#171717'), 'WCAG21');
      expect(contrast(hex, '#171717')).toBeCloseTo(expected, 4);
    }
  });
});

it('keeps every collection color as hex, which the cards rely on', () => {
  const all = [...solids.map((s) => s.color), ...gradients.flatMap((g) => g.colors)];
  expect(all.filter((color) => !/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(color))).toEqual([]);
});
