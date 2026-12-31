import { describe, expect, it } from 'vitest';
import { buildPreviewHref } from '../utils/previewLink';
import { parsePreviewParams, parsePreviewSwatch } from '../utils/previewParams';

const parse = (values: Record<string, string>) => parsePreviewParams(new URLSearchParams(values));

describe('parsePreviewParams', () => {
  it('builds a linear gradient from card parameters', () => {
    const result = parse({
      type: 'gradient',
      name: 'Dusk',
      colors: '["#000000","#ffffff"]',
      direction: 'linear',
      angle: '45',
      opacity: '0.5',
    });
    expect(result).toEqual({
      name: 'Dusk',
      background: 'linear-gradient(45deg, rgba(0, 0, 0, 0.5), rgba(255, 255, 255, 0.5))',
    });
  });

  it('builds a solid color', () => {
    expect(parse({ type: 'solid', color: '#ff0000' })?.background).toBe('rgba(255, 0, 0, 1)');
  });

  it('expands three-digit hex colors', () => {
    expect(parse({ type: 'solid', color: '#fa0' })?.background).toBe('rgba(255, 170, 0, 1)');
  });

  it('clamps opacity and angle to valid ranges', () => {
    const colors = '["#000000","#ffffff"]';
    expect(parse({ type: 'gradient', colors, angle: '999', opacity: '9' })?.background).toBe(
      'linear-gradient(360deg, rgba(0, 0, 0, 1), rgba(255, 255, 255, 1))',
    );
  });

  it('applies opacity to named and hsl colors', () => {
    const colors = '["red","hsl(120, 100%, 50%)"]';
    expect(parse({ type: 'gradient', colors, opacity: '0.5' })?.background).toBe(
      'linear-gradient(90deg, rgba(255, 0, 0, 0.5), rgba(0, 255, 0, 0.5))',
    );
  });

  it('rejects words that are not colors and hex values of the wrong length', () => {
    expect(parse({ type: 'solid', color: 'notacolor' })).toBeNull();
    expect(parse({ type: 'solid', color: '#abcd' })).toBeNull();
  });

  it('reads back the links the app builds', () => {
    const swatch = {
      data: { name: 'A & B', colors: ['#ABC4AA', '#675D50'] },
      options: { opacity: 0.4, direction: 'conic' as const, angle: 12 },
    };
    const query = new URLSearchParams(buildPreviewHref(swatch.data, swatch.options).split('?')[1]);
    expect(parsePreviewSwatch(query)).toEqual(swatch);
  });

  it('returns null for missing, malformed or unsafe values', () => {
    expect(parse({})).toBeNull();
    expect(parse({ type: 'gradient', colors: 'not json' })).toBeNull();
    expect(parse({ type: 'solid', color: 'url(https://example.com/x.png)' })).toBeNull();
    expect(parse({ type: 'gradient', colors: '["red","url(x)"]' })).toBeNull();
  });
});
