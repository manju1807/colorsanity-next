// src/components/themes/ThemeSync.tsx
'use client';

import { useEffect } from 'react';
import { useTheme } from 'next-themes';
import { useAppDispatch } from '@/hooks/useStore';
import { setColorScheme } from '@/store/slices/themeSlice';

export default function ThemeSync() {
  const { resolvedTheme } = useTheme();
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (resolvedTheme) {
      dispatch(setColorScheme(resolvedTheme as 'light' | 'dark'));
    }
  }, [resolvedTheme, dispatch]);

  return null;
}
