import type { PresetTheme, ThemeColors, ThemeSettings } from '@/types/theme';

/** The default theme. Keep in step with :root and .dark in globals.css; a test compares them. */
const SIGNATURE: { light: ThemeColors; dark: ThemeColors } = {
  light: {
    radius: '0.5rem',
    background: 'oklch(0.985 0.002 210)',
    foreground: 'oklch(0.22 0.018 220)',
    card: 'oklch(1 0 0)',
    'card-foreground': 'oklch(0.22 0.018 220)',
    popover: 'oklch(1 0 0)',
    'popover-foreground': 'oklch(0.22 0.018 220)',
    primary: 'oklch(0.41 0.068 210)',
    'primary-foreground': 'oklch(0.99 0.002 210)',
    secondary: 'oklch(0.95 0.005 210)',
    'secondary-foreground': 'oklch(0.28 0.02 220)',
    muted: 'oklch(0.96 0.004 210)',
    'muted-foreground': 'oklch(0.49 0.016 220)',
    accent: 'oklch(0.95 0.006 210)',
    'accent-foreground': 'oklch(0.22 0.018 220)',
    destructive: 'oklch(0.52 0.19 27)',
    'destructive-foreground': 'oklch(0.99 0.002 210)',
    border: 'oklch(0.91 0.006 210)',
    input: 'oklch(0.84 0.01 210)',
    ring: 'oklch(0.55 0.09 210)',
    'chart-1': 'oklch(0.55 0.09 210)',
    'chart-2': 'oklch(0.66 0.16 48)',
    'chart-3': 'oklch(0.6 0.12 150)',
    'chart-4': 'oklch(0.5 0.13 280)',
    'chart-5': 'oklch(0.75 0.13 85)',
    sidebar: 'oklch(0.96 0.004 210)',
    'sidebar-foreground': 'oklch(0.22 0.018 220)',
    'sidebar-primary': 'oklch(0.41 0.068 210)',
    'sidebar-primary-foreground': 'oklch(0.99 0.002 210)',
    'sidebar-accent': 'oklch(0.95 0.006 210)',
    'sidebar-accent-foreground': 'oklch(0.22 0.018 220)',
    'sidebar-border': 'oklch(0.91 0.006 210)',
    'sidebar-ring': 'oklch(0.55 0.09 210)',
  },
  dark: {
    radius: '0.5rem',
    background: 'oklch(0.175 0.009 220)',
    foreground: 'oklch(0.95 0.004 210)',
    card: 'oklch(0.21 0.01 220)',
    'card-foreground': 'oklch(0.95 0.004 210)',
    popover: 'oklch(0.235 0.011 220)',
    'popover-foreground': 'oklch(0.95 0.004 210)',
    primary: 'oklch(0.8 0.085 205)',
    'primary-foreground': 'oklch(0.2 0.03 215)',
    secondary: 'oklch(0.275 0.011 220)',
    'secondary-foreground': 'oklch(0.95 0.004 210)',
    muted: 'oklch(0.255 0.01 220)',
    'muted-foreground': 'oklch(0.72 0.013 215)',
    accent: 'oklch(0.285 0.012 220)',
    'accent-foreground': 'oklch(0.95 0.004 210)',
    destructive: 'oklch(0.72 0.16 25)',
    'destructive-foreground': 'oklch(0.2 0.03 25)',
    border: 'oklch(0.3 0.012 220)',
    input: 'oklch(0.4 0.014 220)',
    ring: 'oklch(0.68 0.09 205)',
    'chart-1': 'oklch(0.72 0.09 205)',
    'chart-2': 'oklch(0.75 0.15 50)',
    'chart-3': 'oklch(0.75 0.12 150)',
    'chart-4': 'oklch(0.7 0.12 285)',
    'chart-5': 'oklch(0.82 0.13 85)',
    sidebar: 'oklch(0.21 0.01 220)',
    'sidebar-foreground': 'oklch(0.95 0.004 210)',
    'sidebar-primary': 'oklch(0.8 0.085 205)',
    'sidebar-primary-foreground': 'oklch(0.2 0.03 215)',
    'sidebar-accent': 'oklch(0.285 0.012 220)',
    'sidebar-accent-foreground': 'oklch(0.95 0.004 210)',
    'sidebar-border': 'oklch(0.3 0.012 220)',
    'sidebar-ring': 'oklch(0.68 0.09 205)',
  },
};

export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  radius: 0.5,
  borderWidth: 1,
  fontFamily: 'inter',
  colors: SIGNATURE,
};

interface Seed {
  /** Hue shared by the surfaces and the primary color. */
  hue: number;
  /** How strongly the surfaces are tinted: 0 for a pure gray. */
  tint: number;
  /** Primary color in light mode. */
  lightness: number;
  chroma: number;
  /** Set when the light primary is too bright for white text. */
  darkText?: boolean;
}

const WHITE = 'oklch(0.99 0 0)';

/** Builds a full theme from one hue, on the same lightness steps as the default theme. */
const createPreset = ({ hue, tint, lightness, chroma, darkText }: Seed) => {
  const tone = (l: number, c: number) => `oklch(${l} ${c} ${hue})`;
  const base = SIGNATURE;
  const surfaces = (dark: boolean) => {
    const ink = dark ? tone(0.95, tint * 0.3) : tone(0.21, tint);
    const card = dark ? tone(0.21, tint * 0.8) : 'oklch(1 0 0)';
    const popover = dark ? tone(0.235, tint * 0.8) : 'oklch(1 0 0)';
    const primary = dark ? tone(0.8, Math.min(chroma, 0.12)) : tone(lightness, chroma);
    const onPrimary = dark || darkText ? tone(0.2, Math.min(chroma, 0.03)) : WHITE;
    const hover = dark ? tone(0.285, tint) : tone(0.95, tint * 0.4);
    const line = dark ? tone(0.3, tint) : tone(0.91, tint * 0.5);
    const ring = dark ? tone(0.68, Math.min(chroma, 0.12)) : tone(0.55, Math.min(chroma, 0.12));
    return {
      background: dark ? tone(0.175, tint * 0.8) : tone(0.985, tint * 0.2),
      foreground: ink,
      card,
      'card-foreground': ink,
      popover,
      'popover-foreground': ink,
      primary,
      'primary-foreground': onPrimary,
      secondary: dark ? tone(0.275, tint) : tone(0.95, tint * 0.4),
      'secondary-foreground': ink,
      muted: dark ? tone(0.255, tint) : tone(0.96, tint * 0.3),
      'muted-foreground': dark ? tone(0.72, tint) : tone(0.48, tint),
      accent: hover,
      'accent-foreground': ink,
      border: line,
      input: dark ? tone(0.4, tint) : tone(0.84, tint * 0.6),
      ring,
      'chart-1': primary,
      sidebar: dark ? tone(0.21, tint * 0.8) : tone(0.96, tint * 0.3),
      'sidebar-foreground': ink,
      'sidebar-primary': primary,
      'sidebar-primary-foreground': onPrimary,
      'sidebar-accent': hover,
      'sidebar-accent-foreground': ink,
      'sidebar-border': line,
      'sidebar-ring': ring,
    };
  };
  return {
    light: { ...base.light, ...surfaces(false) },
    dark: { ...base.dark, ...surfaces(true) },
  };
};

// Every text and background pair here passes WCAG AA; a test checks each preset.
export const THEME_PRESETS: Record<PresetTheme, { light: ThemeColors; dark: ThemeColors }> = {
  signature: SIGNATURE,
  zinc: createPreset({ hue: 286, tint: 0.012, lightness: 0.25, chroma: 0.008 }),
  slate: createPreset({ hue: 257, tint: 0.03, lightness: 0.42, chroma: 0.05 }),
  stone: createPreset({ hue: 60, tint: 0.012, lightness: 0.4, chroma: 0.03 }),
  gray: createPreset({ hue: 262, tint: 0.018, lightness: 0.34, chroma: 0.03 }),
  neutral: createPreset({ hue: 0, tint: 0, lightness: 0.27, chroma: 0 }),
  red: createPreset({ hue: 27, tint: 0.012, lightness: 0.53, chroma: 0.19 }),
  rose: createPreset({ hue: 8, tint: 0.012, lightness: 0.53, chroma: 0.19 }),
  orange: createPreset({ hue: 50, tint: 0.014, lightness: 0.72, chroma: 0.16, darkText: true }),
  yellow: createPreset({ hue: 90, tint: 0.014, lightness: 0.84, chroma: 0.16, darkText: true }),
  green: createPreset({ hue: 152, tint: 0.012, lightness: 0.47, chroma: 0.12 }),
  teal: createPreset({ hue: 185, tint: 0.012, lightness: 0.48, chroma: 0.08 }),
  blue: createPreset({ hue: 257, tint: 0.014, lightness: 0.52, chroma: 0.19 }),
  violet: createPreset({ hue: 292, tint: 0.014, lightness: 0.5, chroma: 0.2 }),
};
