'use client';

// Blur Fade from Magic UI (magicui.design), MIT License. Changed for this site: the server sends
// the content visible, it fades out again when it leaves the screen, and Motion loads on demand.
import { LazyMotion, useReducedMotion } from 'motion/react';
import * as m from 'motion/react-m';
import { type ReactNode, useEffect, useRef, useState } from 'react';

const loadFeatures = () => import('./motion-features').then((features) => features.default);

// The same area as in Reveal.tsx.
const VISIBLE_AREA = '-64px 0px -8% 0px';
const EASE_OUT = [0.25, 1, 0.5, 1] as const;

type BlurFadeProps = {
  children: ReactNode;
  className?: string;
  /** Seconds to wait before it fades in. */
  delay?: number;
};

export function BlurFade({ children, className, delay = 0 }: BlurFadeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isReduced = useReducedMotion();
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    if (!ref.current) return;
    let isFirstReport = true;
    const observer = new IntersectionObserver(
      (entries) => {
        const { isIntersecting, boundingClientRect: box } = entries[entries.length - 1];
        // What is on the screen at load stays visible, even at the very edge.
        const isOnScreen = box.width > 0 && box.top < window.innerHeight && box.bottom > 0;
        setIsInView(isIntersecting || (isFirstReport && isOnScreen));
        isFirstReport = false;
      },
      { rootMargin: VISIBLE_AREA },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    // The outer box stays still, so the fade cannot change its own trigger.
    <div ref={ref} className={className}>
      <LazyMotion features={loadFeatures} strict>
        <m.div
          initial={false}
          animate={isInView || isReduced ? 'visible' : 'hidden'}
          variants={{
            hidden: {
              opacity: 0,
              y: 16,
              filter: 'blur(6px)',
              transition: { duration: 0.22, ease: 'easeIn' },
            },
            visible: {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              transition: { duration: 0.7, delay, ease: EASE_OUT },
              transitionEnd: { filter: 'none' },
            },
          }}
          className="blur-fade"
        >
          {children}
        </m.div>
      </LazyMotion>
    </div>
  );
}
