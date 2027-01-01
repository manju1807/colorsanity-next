'use client';

import type Lenis from 'lenis';
import { useEffect } from 'react';

// Phones keep their own scrolling, which is already smooth, and never load the library.
const WHEEL_AND_MOTION =
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)';
const EASE = 0.12;

/** Smooths the mouse wheel. Links, keys and the scrollbar keep the browser's own behavior. */
export default function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia(WHEEL_AND_MOTION);
    let lenis: Lenis | null = null;
    let isActive = true;

    const start = async () => {
      if (!query.matches || lenis) return;
      try {
        const { default: LenisScroll } = await import('lenis');
        if (!isActive || !query.matches || lenis) return;
        lenis = new LenisScroll({
          lerp: EASE,
          autoRaf: true,
          allowNestedScroll: true,
          stopInertiaOnNavigate: true,
          // An open menu or dialog locks the page behind it.
          virtualScroll: () => !document.body.hasAttribute('data-scroll-locked'),
        });
      } catch (error) {
        // The page still scrolls without it.
        console.error('Failed to load smooth scrolling', error);
      }
    };
    const stop = () => {
      lenis?.destroy();
      lenis = null;
    };
    // A jump link, a button or a key may scroll the page itself. The glide must not fight it.
    const endGlide = () => {
      if (lenis?.isScrolling !== 'smooth') return;
      lenis.stop();
      lenis.start();
    };
    const handleChange = () => (query.matches ? start() : stop());

    start();
    query.addEventListener('change', handleChange);
    window.addEventListener('pointerdown', endGlide);
    window.addEventListener('keydown', endGlide);
    return () => {
      isActive = false;
      query.removeEventListener('change', handleChange);
      window.removeEventListener('pointerdown', endGlide);
      window.removeEventListener('keydown', endGlide);
      stop();
    };
  }, []);

  return null;
}
