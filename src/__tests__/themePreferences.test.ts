import { describe, expect, it } from 'vitest';
import { readThemePreferences, writeThemePreferences } from '../utils/themePreferences';

describe('readThemePreferences', () => {
  it('round-trips what was saved', () => {
    const saved = {
      currentTheme: 'zinc',
      fontFamily: 'manrope',
      borderRadius: 0.625,
      borderWidth: 2,
    } as const;
    expect(readThemePreferences(writeThemePreferences(saved))).toEqual(saved);
  });

  it('moves untouched old defaults to the new default theme but keeps real choices', () => {
    const old = { currentTheme: 'rose', fontFamily: 'manrope', borderRadius: 0.625, borderWidth: 3 };
    expect(readThemePreferences(JSON.stringify(old))).toEqual({
      currentTheme: 'rose',
      borderWidth: 3,
    });
  });

  it('ignores unknown or damaged values', () => {
    expect(readThemePreferences(null)).toEqual({});
    expect(readThemePreferences('{oops')).toEqual({});
    expect(
      readThemePreferences(JSON.stringify({ currentTheme: 'neon', borderWidth: 99, borderRadius: 1 })),
    ).toEqual({ borderRadius: 1 });
  });
});
