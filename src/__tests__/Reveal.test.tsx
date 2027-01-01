import { render, screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import Reveal from '../components/motion/Reveal';

const { animate, revert } = vi.hoisted(() => {
  const revert = vi.fn();
  return { revert, animate: vi.fn((..._args: unknown[]) => ({ revert })) };
});
vi.mock('animejs/waapi', () => ({ waapi: { animate } }));

let report: (entries: unknown[]) => void;
const at = (top: number, isIntersecting: boolean, width = 300) => ({
  isIntersecting,
  boundingClientRect: { top, bottom: top + 200, width },
});
const setReducedMotion = (matches: boolean) => vi.stubGlobal('matchMedia', () => ({ matches }));
const renderReveal = () => {
  render(
    <Reveal effect="items">
      <ul aria-label="List" className="grid">
        <li>One</li>
        <li>Two</li>
      </ul>
    </Reveal>,
  );
  return screen.getByRole('list', { name: 'List' });
};
/** Scrolls the list away and back until the library has loaded. */
const arrive = (list: HTMLElement) =>
  waitFor(() => {
    report([at(2000, false)]);
    report([at(300, true)]);
    expect(list).toHaveAttribute('data-arrival', 'here');
  });

beforeEach(() => {
  report = () => {};
  animate.mockClear();
  setReducedMotion(false);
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
});
afterEach(() => vi.unstubAllGlobals());

it('adds its class to the child without a wrapper', () => {
  expect(renderReveal().className).toBe('reveal-items grid');
});

it('hides an element below the screen until the reader reaches it', async () => {
  const list = renderReveal();
  report([at(2000, false)]);
  expect(list).toHaveAttribute('data-arrival', 'away');

  await arrive(list);
  const [targets, { delay }] = animate.mock.calls.at(-1) as unknown as [
    Element[],
    { delay: (target: unknown, i: number) => number },
  ];
  expect(targets).toHaveLength(2);
  expect([delay(null, 0), delay(null, 1), delay(null, 50)]).toEqual([0, 70, 770]);
});

it('fades out while it leaves the screen, and hides only when that is done', async () => {
  const list = renderReveal();
  await arrive(list);
  report([at(-150, false)]);
  const [target, options] = animate.mock.calls.at(-1) as unknown as [
    Element,
    { opacity: number; onComplete: () => void },
  ];
  expect(target).toBe(list);
  expect(options.opacity).toBe(0);
  expect(list).toHaveAttribute('data-arrival', 'here');

  options.onComplete();
  expect(list).toHaveAttribute('data-arrival', 'away');
});

it('never fades the part of the page that holds the keyboard focus', async () => {
  const list = renderReveal();
  await arrive(list);
  const plays = animate.mock.calls.length;
  list.tabIndex = -1;
  list.focus();
  report([at(-150, false)]);
  report([at(300, true)]);
  expect(animate).toHaveBeenCalledTimes(plays);
  expect(list).toHaveAttribute('data-arrival', 'here');
});

it('hides an element that the browser has not drawn yet', () => {
  const list = renderReveal();
  report([at(0, false, 0)]);
  expect(list).toHaveAttribute('data-arrival', 'away');
});

it('never hides an element that is on the screen at load', () => {
  const list = renderReveal();
  report([at(window.innerHeight - 20, false)]);
  expect(list).not.toHaveAttribute('data-arrival');
});

it('leaves everything visible when the reader asks for less motion', () => {
  setReducedMotion(true);
  const list = renderReveal();
  report([at(2000, false)]);
  expect(list).not.toHaveAttribute('data-arrival');
});
