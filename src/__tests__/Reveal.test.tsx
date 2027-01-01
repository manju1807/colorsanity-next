import { render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import Reveal from '../components/motion/Reveal';

let report: (entries: unknown[]) => void;
const disconnect = vi.fn();
const at = (top: number, isIntersecting: boolean, width = 300) => ({
  isIntersecting,
  boundingClientRect: { top, width },
});
const setReducedMotion = (matches: boolean) => vi.stubGlobal('matchMedia', () => ({ matches }));
const renderReveal = () => {
  render(
    <Reveal effect="items">
      <ul aria-label="List" className="grid" />
    </Reveal>,
  );
  return screen.getByRole('list', { name: 'List' });
};

beforeEach(() => {
  report = () => {};
  disconnect.mockClear();
  setReducedMotion(false);
  vi.stubGlobal(
    'IntersectionObserver',
    class {
      constructor(callback: typeof report) {
        report = callback;
      }
      observe() {}
      disconnect = disconnect;
    },
  );
});
afterEach(() => vi.unstubAllGlobals());

it('adds its class to the child without a wrapper', () => {
  expect(renderReveal().className).toBe('reveal-items grid');
});

it('holds an element below the screen back until the reader reaches it', () => {
  const list = renderReveal();
  report([at(2000, false)]);
  expect(list).toHaveAttribute('data-waiting');

  report([at(500, true)]);
  expect(list).not.toHaveAttribute('data-waiting');
  expect(disconnect).toHaveBeenCalledOnce();
});

it('holds back an element that the browser has not drawn yet', () => {
  const list = renderReveal();
  report([at(0, false, 0)]);
  expect(list).toHaveAttribute('data-waiting');
});

it('never hides an element that is already on the screen', () => {
  const list = renderReveal();
  report([at(window.innerHeight - 20, false)]);
  expect(list).not.toHaveAttribute('data-waiting');
});

it('leaves everything visible when the reader asks for less motion', () => {
  setReducedMotion(true);
  const list = renderReveal();
  report([at(2000, false)]);
  expect(list).not.toHaveAttribute('data-waiting');
});
