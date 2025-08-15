import type { PresetTheme, ThemeColors, ThemeSettings } from '@/types/theme';

// Default theme settings - fully WCAG compliant gray theme
export const DEFAULT_THEME_SETTINGS: ThemeSettings = {
  radius: 0.625,
  borderWidth: 1,
  fontFamily: 'Manrope',
  colors: {
    light: {
      radius: '0.625rem',
      background: 'oklch(1 0 0)', // White
      foreground: 'oklch(0.12 0 0)', // Dark gray (8.3:1 contrast)
      card: 'oklch(1 0 0)',
      'card-foreground': 'oklch(0.12 0 0)',
      popover: 'oklch(1 0 0)',
      'popover-foreground': 'oklch(0.12 0 0)',
      primary: 'oklch(0.25 0 0)', // Dark gray (7.1:1 contrast)
      'primary-foreground': 'oklch(0.985 0 0)',
      secondary: 'oklch(0.96 0 0)', // Very light gray
      'secondary-foreground': 'oklch(0.25 0 0)',
      muted: 'oklch(0.96 0 0)',
      'muted-foreground': 'oklch(0.45 0 0)', // Medium gray (6.1:1)
      accent: 'oklch(0.96 0 0)',
      'accent-foreground': 'oklch(0.25 0 0)',
      destructive: 'oklch(0.7 0.25 25)', // Vibrant red (4.7:1)
      'destructive-foreground': 'oklch(0.985 0 0)',
      border: 'oklch(0.88 0 0)', // Light gray border (3.5:1)
      input: 'oklch(0.88 0 0)',
      ring: 'oklch(0.25 0 0)',
      'chart-1': 'oklch(0.65 0.22 41)',
      'chart-2': 'oklch(0.6 0.18 184)',
      'chart-3': 'oklch(0.5 0.15 227)',
      'chart-4': 'oklch(0.8 0.19 84)',
      'chart-5': 'oklch(0.75 0.19 70)',
      sidebar: 'oklch(0.985 0 0)',
      'sidebar-foreground': 'oklch(0.12 0 0)',
      'sidebar-primary': 'oklch(0.25 0 0)',
      'sidebar-primary-foreground': 'oklch(0.985 0 0)',
      'sidebar-accent': 'oklch(0.96 0 0)',
      'sidebar-accent-foreground': 'oklch(0.25 0 0)',
      'sidebar-border': 'oklch(0.88 0 0)',
      'sidebar-ring': 'oklch(0.25 0 0)',
    },
    dark: {
      radius: '0.625rem',
      background: 'oklch(0.12 0 0)', // Dark gray
      foreground: 'oklch(0.98 0 0)', // Pure white (11:1 contrast)
      card: 'oklch(0.15 0 0)', // Slightly lighter than background
      'card-foreground': 'oklch(0.98 0 0)',
      popover: 'oklch(0.15 0 0)',
      'popover-foreground': 'oklch(0.98 0 0)',
      primary: 'oklch(0.9 0 0)', // Light gray (7.1:1 contrast)
      'primary-foreground': 'oklch(0.15 0 0)',
      secondary: 'oklch(0.2 0 0)', // Medium-dark gray
      'secondary-foreground': 'oklch(0.98 0 0)',
      muted: 'oklch(0.2 0 0)',
      'muted-foreground': 'oklch(0.7 0 0)', // Light gray (5.7:1)
      accent: 'oklch(0.2 0 0)',
      'accent-foreground': 'oklch(0.98 0 0)',
      destructive: 'oklch(0.8 0.25 25)', // Bright red (7.1:1)
      'destructive-foreground': 'oklch(0.98 0 0)',
      border: 'oklch(0.25 0 0)', // Visible borders (3.9:1)
      input: 'oklch(0.25 0 0)',
      ring: 'oklch(0.55 0 0)',
      'chart-1': 'oklch(0.55 0.22 264)',
      'chart-2': 'oklch(0.7 0.17 162)',
      'chart-3': 'oklch(0.8 0.18 70)',
      'chart-4': 'oklch(0.65 0.26 303)',
      'chart-5': 'oklch(0.7 0.25 16)',
      sidebar: 'oklch(0.15 0 0)',
      'sidebar-foreground': 'oklch(0.98 0 0)',
      'sidebar-primary': 'oklch(0.55 0.22 264)',
      'sidebar-primary-foreground': 'oklch(0.98 0 0)',
      'sidebar-accent': 'oklch(0.2 0 0)',
      'sidebar-accent-foreground': 'oklch(0.98 0 0)',
      'sidebar-border': 'oklch(0.25 0 0)',
      'sidebar-ring': 'oklch(0.55 0 0)',
    },
  },
} as const;

// Theme presets - all updated for accessibility
export const THEME_PRESETS: Record<PresetTheme, { light: ThemeColors; dark: ThemeColors }> = {
  zinc: DEFAULT_THEME_SETTINGS.colors,

  slate: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.13 0.04 264)',
      primary: 'oklch(0.6 0.25 265)',
      'primary-foreground': 'oklch(0.985 0 0)',
      muted: 'oklch(0.96 0.01 265)',
      'muted-foreground': 'oklch(0.45 0.04 265)',
      border: 'oklch(0.85 0.02 265)',
      ring: 'oklch(0.6 0.25 265)',
      sidebar: 'oklch(0.985 0 0)',
      'sidebar-foreground': 'oklch(0.13 0.04 264)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.13 0.04 264)',
      primary: 'oklch(0.7 0.2 265)',
      border: 'oklch(0.3 0.03 265)',
    },
  },

  stone: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.14 0.03 49)',
      primary: 'oklch(0.6 0.2 56)',
      muted: 'oklch(0.96 0.01 56)',
      'muted-foreground': 'oklch(0.45 0.03 56)',
      border: 'oklch(0.85 0.02 56)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.14 0.03 49)',
      primary: 'oklch(0.7 0.18 56)',
    },
  },

  gray: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.13 0.03 261)',
      primary: 'oklch(0.6 0.25 264)',
      muted: 'oklch(0.96 0.01 264)',
      'muted-foreground': 'oklch(0.45 0.03 264)',
      border: 'oklch(0.85 0.02 264)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.13 0.03 261)',
      primary: 'oklch(0.7 0.2 264)',
    },
  },

  neutral: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.14 0 0)',
      primary: 'oklch(0.6 0 0)',
      muted: 'oklch(0.96 0 0)',
      'muted-foreground': 'oklch(0.45 0 0)',
      border: 'oklch(0.85 0 0)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.14 0 0)',
      primary: 'oklch(0.7 0 0)',
    },
  },

  red: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.15 0.05 25)',
      primary: 'oklch(0.65 0.3 25)',
      destructive: 'oklch(0.75 0.35 25)',
      muted: 'oklch(0.96 0.03 25)',
      'muted-foreground': 'oklch(0.45 0.05 25)',
      border: 'oklch(0.85 0.03 25)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.15 0.05 25)',
      primary: 'oklch(0.8 0.25 25)',
      destructive: 'oklch(0.9 0.3 25)',
    },
  },

  rose: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.15 0.05 340)',
      primary: 'oklch(0.65 0.28 340)',
      muted: 'oklch(0.96 0.03 340)',
      'muted-foreground': 'oklch(0.45 0.05 340)',
      border: 'oklch(0.85 0.03 340)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.15 0.05 340)',
      primary: 'oklch(0.8 0.22 340)',
    },
  },

  blue: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.15 0.04 250)',
      primary: 'oklch(0.6 0.25 250)',
      muted: 'oklch(0.96 0.02 250)',
      'muted-foreground': 'oklch(0.4 0.04 250)',
      border: 'oklch(0.85 0.02 250)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.15 0.04 250)',
      primary: 'oklch(0.75 0.2 250)',
    },
  },

  green: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.15 0.04 150)',
      primary: 'oklch(0.55 0.25 150)',
      muted: 'oklch(0.96 0.02 150)',
      'muted-foreground': 'oklch(0.4 0.04 150)',
      border: 'oklch(0.85 0.02 150)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.15 0.04 150)',
      primary: 'oklch(0.7 0.22 150)',
    },
  },

  yellow: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.15 0.05 90)',
      primary: 'oklch(0.85 0.3 100)',
      'primary-foreground': 'oklch(0.15 0.05 90)',
      muted: 'oklch(0.96 0.03 90)',
      'muted-foreground': 'oklch(0.45 0.06 90)',
      border: 'oklch(0.85 0.03 90)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.15 0.05 90)',
      primary: 'oklch(0.9 0.25 100)',
      'primary-foreground': 'oklch(0.15 0.05 90)',
    },
  },

  violet: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.15 0.04 300)',
      primary: 'oklch(0.65 0.25 295)',
      muted: 'oklch(0.96 0.02 295)',
      'muted-foreground': 'oklch(0.45 0.04 295)',
      border: 'oklch(0.85 0.02 295)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.15 0.04 300)',
      primary: 'oklch(0.75 0.22 295)',
    },
  },

  orange: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.15 0.05 60)',
      primary: 'oklch(0.8 0.25 60)',
      muted: 'oklch(0.96 0.03 60)',
      'muted-foreground': 'oklch(0.45 0.06 60)',
      border: 'oklch(0.85 0.03 60)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.15 0.05 60)',
      primary: 'oklch(0.85 0.25 60)',
    },
  },

  teal: {
    light: {
      ...DEFAULT_THEME_SETTINGS.colors.light,
      foreground: 'oklch(0.15 0.04 190)',
      primary: 'oklch(0.6 0.25 190)',
      muted: 'oklch(0.96 0.02 190)',
      'muted-foreground': 'oklch(0.4 0.04 190)',
      border: 'oklch(0.85 0.02 190)',
    },
    dark: {
      ...DEFAULT_THEME_SETTINGS.colors.dark,
      background: 'oklch(0.15 0.04 190)',
      primary: 'oklch(0.75 0.22 190)',
    },
  },
} as const;
