import { describe, expect, it } from 'vitest';
import reducer, { resetTheme, setColorScheme, setTheme } from '../store/slices/themeSlice';

describe('resetTheme', () => {
  it('restores the default preset and keeps the current color scheme', () => {
    const initial = reducer(undefined, { type: 'init' });
    const customised = [setColorScheme('dark'), setTheme('rose')].reduce(reducer, initial);

    expect(reducer(customised, resetTheme())).toEqual({ ...initial, colorScheme: 'dark' });
  });
});
