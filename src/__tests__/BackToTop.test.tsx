import { act, render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import BackToTop from '../components/shared/BackToTop';

afterEach(() => vi.unstubAllGlobals());

it('follows the newest position when the browser reports several at once', () => {
  let report: (entries: unknown[]) => void = () => {};
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: typeof report) {
        report = callback;
      }
      observe() {}
      disconnect() {}
    },
  );
  render(<BackToTop />);
  const inView = { isIntersecting: true, boundingClientRect: { top: 0 } };
  const scrolledPast = { isIntersecting: false, boundingClientRect: { top: -900 } };

  act(() => report([inView, scrolledPast]));
  expect(screen.getByLabelText('Back to top').className).toContain('opacity-100');

  act(() => report([scrolledPast, inView]));
  expect(screen.getByLabelText('Back to top').className).toContain('opacity-0');
});
