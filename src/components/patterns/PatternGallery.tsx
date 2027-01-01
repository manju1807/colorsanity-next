'use client';

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { memo } from 'react';
import { PATTERN_IDS, PATTERNS, type PatternId } from '@/constants/patterns';
import { buildPatternSvg, toCssUrl } from '@/utils/pattern';

const THUMBNAIL = { width: 280, height: 160 };
const THUMBNAIL_LOOK = {
  isTransparent: false,
  size: 0.6,
  line: 1.2,
  opacity: 0.8,
  angle: 0,
  fade: 'none',
} as const;
const CARD_DELAY_MS = 18;

interface PatternGalleryProps {
  selected: PatternId;
  ink: string;
  background: string;
  onSelect: (pattern: PatternId) => void;
}

/** Every pattern in the chosen colors, so the choice is made by eye. */
function PatternGallery({ selected, ink, background, onSelect }: PatternGalleryProps) {
  return (
    <section aria-labelledby="gallery-heading">
      <h2 id="gallery-heading" className="text-heading">
        Patterns
      </h2>
      <p className="mt-1.5 text-body text-muted-foreground">
        {PATTERN_IDS.length} drawings in your colors. Select one to edit it.
      </p>
      <RadioGroupPrimitive.Root
        aria-labelledby="gallery-heading"
        value={selected}
        onValueChange={(value) => onSelect(value as PatternId)}
        className="mt-5 grid grid-cols-2 gap-x-3 gap-y-4 sm:grid-cols-3 md:gap-x-4 lg:grid-cols-6"
      >
        {PATTERN_IDS.map((pattern, i) => (
          <RadioGroupPrimitive.Item
            key={pattern}
            value={pattern}
            className="group animate-enter rounded-lg text-left"
            style={{ animationDelay: `${i * CARD_DELAY_MS}ms` }}
          >
            <span className="block h-24 overflow-hidden rounded-lg ring-ring ring-offset-2 ring-offset-background transition-shadow duration-200 group-data-[state=checked]:ring-2">
              <span
                className="swatch-zoom swatch-edge block size-full bg-cover bg-center"
                style={{
                  backgroundImage: toCssUrl(
                    buildPatternSvg({ ...THUMBNAIL_LOOK, pattern, ink, background }, THUMBNAIL),
                  ),
                }}
              />
            </span>
            <span className="mt-2 block text-label font-normal text-muted-foreground transition-colors group-hover:text-foreground group-data-[state=checked]:font-medium group-data-[state=checked]:text-foreground">
              {PATTERNS[pattern].name}
            </span>
          </RadioGroupPrimitive.Item>
        ))}
      </RadioGroupPrimitive.Root>
    </section>
  );
}

export default memo(PatternGallery);
