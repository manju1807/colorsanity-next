'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { notify } from '@/utils/notify';

const FEEDBACK_MS = 2000;

/** Copies text, reports the result in a toast, and remembers the last copied text for a moment. */
export function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const copy = useCallback(async (text: string, name: string, description?: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(text);
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => setCopied(null), FEEDBACK_MS);
      notify('success', `Copied ${name}`, { description, duration: FEEDBACK_MS });
    } catch (error) {
      console.error('Failed to copy', error);
      notify('error', `Could not copy ${name}`, {
        description: 'The browser blocked the clipboard. Select the text and copy it by hand.',
      });
    }
  }, []);

  return { copied, copy };
}
