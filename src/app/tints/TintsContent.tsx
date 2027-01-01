'use client';

import { useState } from 'react';
import ColorPalette from '@/components/customs/ColorPalette';
import BackToTop from '@/components/shared/BackToTop';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';
import tints from '@/constants/data/tints.json';
import { COLOR_FORMATS, type ColorFormat } from '@/utils/formatTint';

export default function TintsContent() {
  const [format, setFormat] = useState<ColorFormat>('hex');

  return (
    <div className="relative">
      <BackToTop />
      <div className="reveal flex flex-col gap-4 pb-9 lg:flex-row lg:items-center lg:justify-between">
        <nav aria-label="Color families" className="-mx-1.5 flex flex-wrap gap-y-1">
          {Object.entries(tints).map(([family, shades]) => (
            <a
              key={family}
              href={`#${family}`}
              className="flex h-8 items-center gap-1.5 rounded-sm px-1.5 text-label font-normal text-muted-foreground capitalize transition-colors hover:text-foreground"
            >
              <span
                aria-hidden="true"
                className="size-2.5 rounded-full"
                style={{ background: shades['500'].hex }}
              />
              {family}
            </a>
          ))}
        </nav>
        <SegmentedControl
          aria-label="Color format"
          value={format}
          onValueChange={(value) => setFormat(value as ColorFormat)}
          className="w-full shrink-0 sm:w-auto"
        >
          {COLOR_FORMATS.map((name) => (
            <SegmentedControlItem key={name} value={name}>
              {name.toUpperCase()}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
      <ColorPalette colors={tints} format={format} />
    </div>
  );
}
