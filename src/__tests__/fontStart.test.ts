import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { FONT_START_SCRIPT } from '../utils/fontStart';

const root = document.documentElement;
let finish: () => void;
// biome-ignore lint/security/noGlobalEval: this is how the browser runs it
const run = () => window.eval(FONT_START_SCRIPT);

beforeEach(() => {
  vi.useFakeTimers();
  const ready = new Promise<void>((resolve) => {
    finish = resolve;
  });
  Object.defineProperty(document, 'fonts', { configurable: true, value: { load: () => ready } });
});
afterEach(() => {
  vi.useRealTimers();
  localStorage.clear();
  root.removeAttribute('style');
  root.removeAttribute('data-font');
});

it('holds the entrances until the font is ready', async () => {
  run();
  expect(root).toHaveAttribute('data-font', 'loading');
  finish();
  await vi.advanceTimersByTimeAsync(0);
  expect(root).not.toHaveAttribute('data-font');
});

it('stops waiting when the font takes too long', async () => {
  run();
  await vi.advanceTimersByTimeAsync(800);
  expect(root).not.toHaveAttribute('data-font');
});

it('applies the saved font before the page is drawn, and ignores damaged data', () => {
  localStorage.setItem('themePreferences', '{"version":2,"fontFamily":"toString"}');
  run();
  expect(root.style.getPropertyValue('--font-family')).toBe('');
  localStorage.setItem('themePreferences', 'not json');
  run();
  expect(root.style.getPropertyValue('--font-family')).toBe('');
  localStorage.setItem('themePreferences', '{"version":2,"fontFamily":"lato"}');
  run();
  expect(root.style.getPropertyValue('--font-family')).toContain('--font-lato');
});
