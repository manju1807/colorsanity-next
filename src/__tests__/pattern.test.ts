import { describe, expect, it } from 'vitest';
import { PATTERN_IDS, PATTERNS } from '../constants/patterns';
import {
  buildPatternCss,
  buildPatternHref,
  buildPatternSvg,
  buildTileSvg,
  CANVASES,
  canRepeat,
  DEFAULT_PATTERN,
  FADES,
  type Fade,
  type PatternOptions,
  parsePatternParams,
  shufflePattern,
  toCssUrl,
} from '../utils/pattern';

const options = (change: Partial<PatternOptions> = {}): PatternOptions => ({
  ...DEFAULT_PATTERN,
  ...change,
});
const parseSvg = (markup: string) => new DOMParser().parseFromString(markup, 'image/svg+xml');
const read = (href: string) => parsePatternParams(new URL(href, 'https://x.test').searchParams);

describe('buildPatternSvg', () => {
  it.each(PATTERN_IDS)('draws %s as valid SVG at every size and fade', (pattern) => {
    for (const fade of Object.keys(FADES) as Fade[]) {
      for (const size of [0.5, 1, 3]) {
        const markup = buildPatternSvg(options({ pattern, fade, size }), CANVASES.hero);
        const document = parseSvg(markup);
        expect(document.querySelector('parsererror')).toBeNull();
        expect(document.querySelectorAll('path, circle').length).toBeGreaterThan(0);
        expect(markup).not.toMatch(/NaN|undefined|Infinity|class=|--/);
      }
    }
  });

  it('uses the canvas size', () => {
    const { documentElement } = parseSvg(buildPatternSvg(options(), CANVASES.social));
    expect(documentElement.getAttribute('viewBox')).toBe('0 0 1200 630');
  });

  it('leaves the background out when it is transparent', () => {
    const { background } = DEFAULT_PATTERN;
    const transparent = buildPatternSvg(options({ isTransparent: true }), CANVASES.hero);
    expect(buildPatternSvg(options(), CANVASES.hero)).toContain(background);
    expect(transparent).not.toContain(background);
  });

  it('keeps the line width the same at every size', () => {
    const small = buildPatternSvg(options({ pattern: 'grid', line: 2, size: 0.5 }), CANVASES.hero);
    expect(small).toContain('scale(0.5)');
    expect(small).toContain('stroke-width="4"');
  });

  it('never writes an unsafe color into the markup', () => {
    const ink = '"/><script>alert(1)</script>';
    const markup = buildPatternSvg(options({ ink, background: ink }), CANVASES.hero);
    expect(markup).not.toContain('script');
  });

  it('draws the same scene every time', () => {
    const maze = options({ pattern: 'maze' });
    expect(buildPatternSvg(maze, CANVASES.hero)).toBe(buildPatternSvg(maze, CANVASES.hero));
  });
});

describe('tiles', () => {
  it('repeats only a plain tile', () => {
    expect(canRepeat(options({ pattern: 'grid', fade: 'none' }))).toBe(true);
    expect(canRepeat(options({ pattern: 'grid', fade: 'middle' }))).toBe(false);
    expect(canRepeat(options({ pattern: 'grid', fade: 'none', angle: 10 }))).toBe(false);
    expect(canRepeat(options({ pattern: 'maze', fade: 'none' }))).toBe(false);
  });

  it('saves one tile at the chosen size', () => {
    const tile = parseSvg(buildTileSvg(options({ pattern: 'grid', size: 2 }))).documentElement;
    expect(tile.getAttribute('width')).toBe('80');
    expect(tile.getAttribute('viewBox')).toBe('0 0 40 40');
  });

  it('refuses to cut a tile from a scene', () => {
    expect(() => buildTileSvg(options({ pattern: 'maze' }))).toThrow('does not repeat');
  });
});

describe('buildPatternCss', () => {
  it('uses the small tile when it can', () => {
    const css = buildPatternCss(options({ pattern: 'dots', fade: 'none' }), CANVASES.hero);
    expect(css).toContain(`background-color: ${DEFAULT_PATTERN.background};`);
    expect(css).not.toContain('background-size');
    expect(css.length).toBeLessThan(500);
  });

  it('covers the section when the pattern fades', () => {
    expect(buildPatternCss(options(), CANVASES.hero)).toContain('background-size: cover;');
  });

  it('escapes what would break a CSS url, and still reads as SVG', () => {
    const url = toCssUrl(buildPatternSvg(options(), CANVASES.hero));
    const inner = url.slice('url("data:image/svg+xml,'.length, -'")'.length);
    expect(inner).not.toMatch(/["#<>\n]/);
    expect(parseSvg(decodeURIComponent(inner)).documentElement.tagName).toBe('svg');
  });
});

describe('links', () => {
  it('returns to the same pattern', () => {
    const shared = options({
      pattern: 'waves',
      ink: '#ff8800',
      background: '#ffffff',
      isTransparent: true,
      size: 1.75,
      line: 2.4,
      opacity: 0.33,
      angle: 45,
      fade: 'down',
    });
    expect(read(buildPatternHref(shared))).toEqual(shared);
  });

  it('opens the default for a damaged link', () => {
    const damaged = '/patterns?pattern=toString&ink=zz&background=&size=abc&fade=constructor&line=';
    expect(read(damaged)).toEqual(DEFAULT_PATTERN);
  });

  it('keeps numbers inside their limits', () => {
    expect(read('/patterns?size=99&opacity=-4&angle=500')).toMatchObject({
      size: 3,
      opacity: 0.05,
      angle: 90,
    });
  });
});

describe('shufflePattern', () => {
  it('changes the pattern and keeps the adjustments', () => {
    const before = options({ size: 2, fade: 'edges' });
    const after = shufflePattern(before);
    expect(after.pattern).not.toBe(before.pattern);
    expect(PATTERNS).toHaveProperty(after.pattern);
    expect(after.ink).toMatch(/^#[0-9a-f]{6}$/);
    expect(after).toMatchObject({ size: 2, fade: 'edges' });
  });
});
