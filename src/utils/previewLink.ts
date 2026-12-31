import type { CardOptions, ColorData } from '@/types/colors';
import { isGradient } from './swatch';

/** The preview link for a color with its current options. previewParams.ts reads it back. */
export const buildPreviewHref = (data: ColorData, options: CardOptions): string => {
  const params = isGradient(data)
    ? new URLSearchParams({
        type: 'gradient',
        colors: JSON.stringify(data.colors),
        direction: options.direction,
        angle: String(options.angle),
      })
    : new URLSearchParams({ type: 'solid', color: data.color });
  params.set('opacity', String(options.opacity));
  params.set('name', data.name);
  return `/preview?${params.toString()}`;
};
