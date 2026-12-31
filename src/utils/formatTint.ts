import { formatOklch } from './palette';

export const COLOR_FORMATS = ['hex', 'rgb', 'hsl', 'oklch'] as const;
export type ColorFormat = (typeof COLOR_FORMATS)[number];

export interface Tint {
  hex: string;
  rgb: string;
  hsl: string;
}

/** The CSS value of a tint. OKLCH is worked out from the hex value. */
export const formatTint = (tint: Tint, format: ColorFormat): string => {
  switch (format) {
    case 'rgb':
      return `rgb(${tint.rgb})`;
    case 'hsl':
      return `hsl(${tint.hsl})`;
    case 'oklch':
      return formatOklch(tint.hex);
    default:
      return tint.hex;
  }
};
