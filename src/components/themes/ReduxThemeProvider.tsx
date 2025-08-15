// src/components/themes/ReduxThemeProvider.tsx
'use client';

import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import {
  setTheme,
  setFontFamily,
  setBorderRadius,
  setBorderWidth,
} from '@/store/slices/themeSlice';
import { FONT_FAMILIES } from '@/constants/fonts';
import { THEME_PRESETS } from '@/constants/theme';

// Function to apply font to all text elements
const applyFontToAllElements = (fontFamily: string) => {
  const root = document.documentElement;
  const body = document.body;

  // Apply to root and body
  root.style.setProperty('--font-family', fontFamily);
  root.style.fontFamily = fontFamily;
  body.style.fontFamily = fontFamily;

  // Apply to all elements that might have text
  const textElements = document.querySelectorAll(
    'p, h1, h2, h3, h4, h5, h6, span, div, button, input, textarea, label',
  );
  textElements.forEach((element) => {
    if (element instanceof HTMLElement) {
      element.style.fontFamily = fontFamily;
    }
  });

  // Force multiple reflows
  root.offsetHeight;
  body.offsetHeight;
  document.documentElement.getBoundingClientRect();
};

export default function ReduxThemeProvider({ children }: { children: React.ReactNode }) {
  const dispatch = useAppDispatch();
  const themeState = useAppSelector((state) => state.theme);

  // Initialize theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('themePreferences');
    if (savedTheme) {
      try {
        const preferences = JSON.parse(savedTheme);
        if (preferences.currentTheme) {
          dispatch(setTheme(preferences.currentTheme));
        }
        if (preferences.fontFamily) {
          dispatch(setFontFamily(preferences.fontFamily));
        }
        if (preferences.borderRadius !== undefined) {
          dispatch(setBorderRadius(preferences.borderRadius));
        }
        if (preferences.borderWidth !== undefined) {
          dispatch(setBorderWidth(preferences.borderWidth));
        }
      } catch (e) {
        console.error('Failed to parse theme preferences', e);
      }
    }
  }, [dispatch]);

  // Save theme preferences to localStorage
  useEffect(() => {
    localStorage.setItem('themePreferences', JSON.stringify(themeState));
  }, [themeState]);

  // Apply theme to document
  useEffect(() => {
    const root = document.documentElement;
    const body = document.body;

    // Apply border radius and width
    root.style.setProperty('--radius', `${themeState.borderRadius}rem`);
    root.style.setProperty('--border-width', `${themeState.borderWidth}px`);

    // Apply font family comprehensively
    const fontFamily = FONT_FAMILIES[themeState.fontFamily];
    applyFontToAllElements(fontFamily);

    // Also apply font class for compatibility
    root.classList.remove(...Object.keys(FONT_FAMILIES).map((font) => `font-${font}`));
    root.classList.add(`font-${themeState.fontFamily}`);

    // Apply theme colors
    const currentTheme = THEME_PRESETS[themeState.currentTheme];
    const colorScheme = themeState.colorScheme || 'light';
    const colors = currentTheme[colorScheme];

    // Apply all theme colors as CSS custom properties
    Object.entries(colors).forEach(([key, value]) => {
      if (key !== 'radius') {
        // Skip radius as it's handled separately
        root.style.setProperty(`--${key}`, value);
      }
    });
  }, [themeState]);

  return <>{children}</>;
}
