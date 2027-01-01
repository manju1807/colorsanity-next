'use client';

import { Slot } from '@radix-ui/react-slot';
import { type ReactNode, useEffect, useRef } from 'react';
import { cn } from '@/lib/utils';

const EFFECTS = {
  /** The element itself rises into place. */
  rise: 'reveal',
  /** Its children rise one after another. */
  items: 'reveal-items',
  /** Its children are drawn from left to right, one after another. */
  wipe: 'reveal-wipe',
} as const;

// An element starts once it is clearly inside the screen, not at its very edge.
const VISIBLE_AREA = '0px 0px -10% 0px';

type RevealProps = {
  effect?: keyof typeof EFFECTS;
  className?: string;
  /** One element. It receives the classes, so no wrapper is added. */
  children: ReactNode;
};

/**
 * Plays an entrance once, when the reader reaches the element.
 * The CSS animation runs by itself on load. This only holds it back for elements further down,
 * so nothing stays hidden if the script fails.
 */
export default function Reveal({ effect = 'rise', className, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let isFirstReport = true;
    const observer = new IntersectionObserver(
      (entries) => {
        // A busy browser can report several positions at once. Only the newest counts.
        const entry = entries[entries.length - 1];
        const { top, width } = entry.boundingClientRect;
        // A width of 0 means that the browser has not drawn this part of the page yet.
        const isBelow = width === 0 || top >= window.innerHeight;
        if (isFirstReport && isBelow) {
          isFirstReport = false;
          element.dataset.waiting = '';
          return;
        }
        if (!isFirstReport && !entry.isIntersecting) return;
        delete element.dataset.waiting;
        observer.disconnect();
      },
      { rootMargin: VISIBLE_AREA },
    );
    observer.observe(element);
    return () => {
      observer.disconnect();
      delete element.dataset.waiting;
    };
  }, []);

  return (
    <Slot ref={ref} className={cn(EFFECTS[effect], className)}>
      {children}
    </Slot>
  );
}
