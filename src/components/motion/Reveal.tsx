'use client';

import { Slot } from '@radix-ui/react-slot';
import type { waapi } from 'animejs/waapi';
import { type ReactNode, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const EASE = 'cubic-bezier(0.25, 1, 0.5, 1)';
const RISE = { opacity: [0, 1], translate: ['0 20px', '0 0'], duration: 700, ease: EASE };
const MAX_STEPS = 11;
const LEAVE_MS = 220;

const EFFECTS = {
  /** The element itself. It must not move here, because its position decides when this plays. */
  self: {
    className: 'reveal',
    enter: { opacity: [0, 1], filter: ['blur(6px)', 'blur(0px)'], duration: 700, ease: EASE },
    gap: 0,
  },
  /** Its children rise one after another. */
  items: { className: 'reveal-items', enter: RISE, gap: 70 },
  /** Its children are drawn from left to right, one after another. */
  wipe: {
    className: 'reveal-wipe',
    enter: { clipPath: ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'], duration: 900, ease: EASE },
    gap: 120,
  },
};

// An element counts as arrived once it is clearly inside the screen, below the sticky header.
const VISIBLE_AREA = '-64px 0px -8% 0px';

let animate: typeof waapi.animate | undefined;
const loadAnime = () =>
  import('animejs/waapi').then(
    (anime) => {
      animate = anime.waapi.animate;
    },
    // Without the library, the CSS entrance in globals.css plays instead.
    () => undefined,
  );

type RevealProps = {
  effect?: keyof typeof EFFECTS;
  className?: string;
  /** One element. It receives the classes, so no wrapper is added. */
  children: ReactNode;
};

/**
 * Fades an element in when the reader reaches it, and out as it leaves the screen.
 * What is on the screen at load enters with plain CSS. This takes over from there, so nothing
 * stays hidden if the script fails.
 */
export default function Reveal({ effect = 'self', className, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const { enter, gap } = EFFECTS[effect];
    let running: ReturnType<typeof waapi.animate> | undefined;
    const stop = () => {
      running?.revert();
      running = undefined;
    };

    /** A fade must never hide the control that the keyboard is on. */
    const keepsFocus = () => element.contains(document.activeElement);

    const arrive = () => {
      stop();
      if (!animate || keepsFocus()) {
        // With the library missing, this lets the CSS entrance play.
        if (animate) element.dataset.arrival = 'here';
        else delete element.dataset.arrival;
        return;
      }
      element.dataset.arrival = 'here';
      const parts = Array.from(element.children) as HTMLElement[];
      running = animate(effect === 'self' ? element : parts, {
        ...enter,
        delay: (_target: unknown, i: number) => Math.min(i, MAX_STEPS) * gap,
        onComplete: stop,
      });
    };

    const leave = (isOnScreen: boolean) => {
      stop();
      if (!animate || !isOnScreen || keepsFocus()) {
        element.dataset.arrival = 'away';
        return;
      }
      running = animate(element, {
        opacity: 0,
        duration: LEAVE_MS,
        ease: 'ease-in',
        onComplete: () => {
          element.dataset.arrival = 'away';
          stop();
        },
      });
    };

    let isHere = true;
    let isFirstReport = true;
    const observer = new IntersectionObserver(
      (entries) => {
        // A busy browser can report several positions at once. Only the newest counts.
        const { isIntersecting, boundingClientRect: box } = entries[entries.length - 1];
        // A width of 0 means that the browser has not drawn this part of the page yet.
        const isOnScreen = box.width > 0 && box.top < window.innerHeight && box.bottom > 0;
        const wasHere = isHere;
        isHere = isIntersecting || (isFirstReport && isOnScreen);
        isFirstReport = false;
        if (isHere === wasHere) return;
        if (isHere) {
          arrive();
          return;
        }
        loadAnime();
        leave(isOnScreen);
      },
      { rootMargin: VISIBLE_AREA },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      stop();
      delete element.dataset.arrival;
    };
  }, [effect]);

  return (
    <Slot ref={ref} className={cn(EFFECTS[effect].className, className)}>
      {children}
    </Slot>
  );
}
