'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from 'next-themes';
import { type MouseEvent, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Button } from '@/components/ui/button';

const REVEAL = { duration: 480, easing: 'cubic-bezier(0.25, 1, 0.5, 1)' };

let running: ViewTransition | null = null;

/** Runs the change, and lets the new theme spread out from the button where the browser can. */
const revealFrom = (button: HTMLElement, change: () => void): void => {
  const isStill = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isStill || !document.startViewTransition) {
    change();
    return;
  }

  const box = button.getBoundingClientRect();
  const [x, y] = [box.left + box.width / 2, box.top + box.height / 2];
  const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  const root = document.documentElement;

  root.dataset.themeReveal = '';
  const transition = document.startViewTransition(async () => {
    flushSync(change);
    // The preset colors follow in an effect. They must be in place before the new picture is taken.
    await new Promise((resolve) => setTimeout(resolve));
  });
  running = transition;
  transition.ready
    .then(() =>
      root.animate(
        { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { ...REVEAL, pseudoElement: '::view-transition-new(root)' },
      ),
    )
    // Another click ends the running transition early. The theme is still right.
    .catch(() => undefined);

  // During the reveal the browser gives every click to <html>. End it, then pass the click on.
  const clicks = new AbortController();
  const passOn = async (event: globalThis.MouseEvent) => {
    if (event.target !== root) return;
    clicks.abort();
    transition.skipTransition();
    await transition.finished;
    await new Promise(requestAnimationFrame);
    const target = document.elementFromPoint(event.clientX, event.clientY);
    target?.closest<HTMLElement>('a, button, input, label')?.click();
  };
  document.addEventListener('click', passOn, { signal: clicks.signal });

  transition.finished.finally(() => {
    clicks.abort();
    if (running === transition) delete root.dataset.themeReveal;
  });
};

/** One click changes between light and dark. */
export function ModeToggle() {
  const { resolvedTheme, systemTheme, setTheme } = useTheme();
  const [isMounted, setIsMounted] = useState(false);
  const isDark = resolvedTheme === 'dark';

  // A second click can come before the first change is drawn, so the wanted theme is kept here.
  const wanted = useRef(resolvedTheme);
  useEffect(() => {
    wanted.current = resolvedTheme;
  }, [resolvedTheme]);

  // The server cannot know the theme, so the state is announced only in the browser.
  useEffect(() => setIsMounted(true), []);

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    const next = wanted.current === 'dark' ? 'light' : 'dark';
    wanted.current = next;
    // Back on the device's own theme, the site follows the device again.
    revealFrom(event.currentTarget, () => setTheme(next === systemTheme ? 'system' : next));
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Dark mode"
      aria-pressed={isMounted ? isDark : undefined}
      onClick={handleClick}
    >
      <Sun className="animate-turn dark:hidden" />
      <Moon className="hidden animate-turn dark:block" />
    </Button>
  );
}
