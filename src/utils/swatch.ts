import type { CardOptions, ColorData, GradientColor } from '@/types/colors';
import { applyOpacityToColor } from './colorUtils';

export const DEFAULT_OPTIONS: CardOptions = { opacity: 1, direction: 'linear', angle: 90 };

export const isGradient = (data: ColorData): data is GradientColor => 'colors' in data;

export const colorsOf = (data: ColorData): string[] =>
  isGradient(data) ? data.colors : [data.color];

/** The CSS value that draws a solid color or gradient with the chosen options. */
export const buildBackground = (
  data: ColorData,
  { opacity, direction, angle }: CardOptions,
): string => {
  if (!isGradient(data)) return applyOpacityToColor(data.color, opacity);

  const stops = data.colors.map((color) => applyOpacityToColor(color, opacity)).join(', ');
  if (direction === 'radial') return `radial-gradient(circle, ${stops})`;
  if (direction === 'conic') return `conic-gradient(${stops})`;
  return `linear-gradient(${angle}deg, ${stops})`;
};

export const buildCss = (data: ColorData, options: CardOptions): string =>
  `${isGradient(data) ? 'background' : 'background-color'}: ${buildBackground(data, options)};`;
