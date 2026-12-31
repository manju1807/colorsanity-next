import { readFileSync } from 'node:fs';
import Color from 'colorjs.io';
import { describe, expect, it } from 'vitest';
import { THEME_PRESETS } from '../constants/theme';
import type { ThemeColors } from '../types/theme';

const css = readFileSync('src/app/globals.css', 'utf8');
const blockOf = (selector: string) =>
  css.slice(css.indexOf(`\n${selector} {`), css.indexOf('\n}', css.indexOf(`\n${selector} {`)));

const TEXT_PAIRS: [keyof ThemeColors, keyof ThemeColors][] = [
  ['foreground', 'background'],
  ['card-foreground', 'card'],
  ['popover-foreground', 'popover'],
  ['primary-foreground', 'primary'],
  ['secondary-foreground', 'secondary'],
  ['accent-foreground', 'accent'],
  ['destructive-foreground', 'destructive'],
  ['destructive', 'card'],
  ['muted-foreground', 'background'],
  ['muted-foreground', 'card'],
  ['muted-foreground', 'muted'],
];

const ratio = (a: string, b: string) =>
  Color.contrast(new Color(a).to('srgb').toGamut(), new Color(b).to('srgb').toGamut(), 'WCAG21');

describe('default theme', () => {
  it.each([
    [':root', 'light'],
    ['.dark', 'dark'],
  ] as const)('%s in globals.css matches the signature preset', (selector, scheme) => {
    const block = blockOf(selector);
    const { radius: _radius, ...colors } = THEME_PRESETS.signature[scheme];
    for (const [name, value] of Object.entries(colors)) {
      expect(block).toContain(`\n  --${name}: ${value};`);
    }
  });

  it.each([
    [':root', 'light'],
    ['.dark', 'dark'],
  ] as const)('%s semantic colors are readable as text', (selector, scheme) => {
    const block = blockOf(selector);
    for (const name of ['success', 'warning', 'info']) {
      const value = block.match(new RegExp(`--${name}: ([^;]+);`))?.[1] ?? '';
      expect(ratio(value, THEME_PRESETS.signature[scheme].card)).toBeGreaterThanOrEqual(4.5);
    }
  });
});

describe('theme presets', () => {
  const cases = Object.entries(THEME_PRESETS).flatMap(([name, preset]) => [
    { name: `${name} light`, colors: preset.light },
    { name: `${name} dark`, colors: preset.dark },
  ]);

  it.each(cases)('$name passes AA for every text pair', ({ colors }) => {
    const failing = TEXT_PAIRS.map(([text, surface]) => ({
      pair: `${text} on ${surface}`,
      ratio: ratio(colors[text], colors[surface]),
    })).filter((result) => result.ratio < 4.5);
    expect(failing).toEqual([]);
  });
});
