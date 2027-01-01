'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState } from 'react';
import { registerToaster } from '@/utils/notify';

const Toaster = dynamic(() => import('../ui/sonner').then((module) => module.Toaster), {
  ssr: false,
});

const FIRST_SIGNS = ['pointermove', 'pointerdown', 'keydown'] as const;

/**
 * Loads after the first sign of a reader, so it does not slow the page. Screen readers announce
 * a message only if its region was there before, so waiting for the first message is too late.
 */
export default function LazyToaster() {
  const [isNeeded, setIsNeeded] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    const show = () => {
      controller.abort();
      setIsNeeded(true);
    };
    const unregister = registerToaster(show);
    for (const sign of FIRST_SIGNS) {
      window.addEventListener(sign, show, { passive: true, signal: controller.signal });
    }
    return () => {
      controller.abort();
      unregister();
    };
  }, []);

  return isNeeded ? <Toaster position="bottom-right" /> : null;
}
