'use client';

import { ArrowUp } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/** Place at the top of a long page. The button appears once this point has scrolled away. */
export default function BackToTop() {
  const marker = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (!marker.current) return;
    const observer = new IntersectionObserver((entries) => {
      // Fast scrolling can report several changes at once. The last one is the current state.
      const latest = entries[entries.length - 1];
      setIsVisible(!latest.isIntersecting && latest.boundingClientRect.top < 0);
    });
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={marker}
        aria-hidden="true"
        className="pointer-events-none absolute top-0 h-96 w-px"
      />
      <Button
        variant="outline"
        size="icon"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0 })}
        className={cn(
          'fixed right-5 bottom-5 z-30 shadow-md transition-[opacity,visibility] md:right-8 md:bottom-8',
          isVisible ? 'visible opacity-100' : 'invisible opacity-0',
        )}
      >
        <ArrowUp />
      </Button>
    </>
  );
}
