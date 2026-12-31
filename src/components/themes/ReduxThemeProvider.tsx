'use client';

import { useEffect, useState } from 'react';
import { FONT_FAMILIES } from '@/constants/fonts';
import { THEME_PRESETS } from '@/constants/theme';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { loadPreferences, type ThemeState } from '@/store/slices/themeSlice';
import {
  readThemePreferences,
  THEME_STORAGE_KEY,
  writeThemePreferences,
} from '@/utils/themePreferences';

const applyTheme = (theme: ThemeState) => {
  const { style } = document.documentElement;
  style.setProperty('--radius', `${theme.borderRadius}rem`);
  style.setProperty('--border-width', `${theme.borderWidth}px`);
  style.setProperty('--font-family', FONT_FAMILIES[theme.fontFamily]);

  const colors = THEME_PRESETS[theme.currentTheme][theme.colorScheme];
  for (const [name, value] of Object.entries(colors)) {
    if (name === 'radius') continue;
    // The stylesheet already holds the default theme for light and dark.
    if (theme.currentTheme === 'signature') style.removeProperty(`--${name}`);
    else style.setProperty(`--${name}`, value);
  }
};

export default function ReduxThemeProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const theme = useAppSelector((state) => state.theme);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    try {
      dispatch(loadPreferences(readThemePreferences(localStorage.getItem(THEME_STORAGE_KEY))));
    } catch (error) {
      console.error('Failed to read theme preferences', error);
    }
    setIsLoaded(true);
  }, [dispatch]);

  useEffect(() => {
    if (!isLoaded) return;
    applyTheme(theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, writeThemePreferences(theme));
    } catch (error) {
      console.error('Failed to save theme preferences', error);
    }
  }, [theme, isLoaded]);

  return <>{children}</>;
}
