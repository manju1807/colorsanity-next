'use client';

import * as SliderPrimitive from '@radix-ui/react-slider';
import type * as React from 'react';

import { cn } from '@/lib/utils';

type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** A CSS gradient showing what each position gives. Replaces the filled range. */
  trackBackground?: string;
  /** The value as a screen reader should say it. */
  valueText?: string;
};

function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  trackBackground,
  valueText,
  'aria-label': ariaLabel,
  'aria-labelledby': ariaLabelledby,
  ...props
}: SliderProps) {
  const thumbs = value ?? defaultValue ?? [min];

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        'relative flex h-6 w-full touch-none items-center select-none data-[disabled]:opacity-45',
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          'relative w-full grow overflow-hidden rounded-full',
          trackBackground ? 'swatch-edge h-3' : 'h-1.5 bg-input',
        )}
        style={trackBackground ? { background: trackBackground } : undefined}
      >
        {!trackBackground && (
          <SliderPrimitive.Range data-slot="slider-range" className="absolute h-full bg-primary" />
        )}
      </SliderPrimitive.Track>
      {thumbs.map((_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          // biome-ignore lint/suspicious/noArrayIndexKey: thumbs have no identity but their order
          key={index}
          aria-label={ariaLabel}
          aria-labelledby={ariaLabelledby}
          aria-valuetext={valueText}
          className="block size-4.5 shrink-0 rounded-full border-[1.5px] border-foreground bg-card shadow-sm transition-shadow duration-150 hover:shadow-md disabled:pointer-events-none"
        />
      ))}
    </SliderPrimitive.Root>
  );
}

export { Slider };
