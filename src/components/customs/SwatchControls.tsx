'use client';

import SliderField from '@/components/shared/SliderField';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';
import type { CardOptions, GradientDirection } from '@/types/colors';
import { capitalize } from '@/utils/capitalize';

interface SwatchControlsProps {
  options: CardOptions;
  onChange: (options: CardOptions) => void;
  /** Solid colors have no type or angle. */
  isGradient: boolean;
}

const directions: GradientDirection[] = ['linear', 'radial', 'conic'];

/** The gradient type, angle and opacity controls, shared by the cards and the preview page. */
export default function SwatchControls({ options, onChange, isGradient }: SwatchControlsProps) {
  return (
    <div className="space-y-4">
      {isGradient && (
        <SegmentedControl
          aria-label="Gradient type"
          className="w-full"
          value={options.direction}
          onValueChange={(value) => onChange({ ...options, direction: value as GradientDirection })}
        >
          {directions.map((direction) => (
            <SegmentedControlItem key={direction} value={direction}>
              {capitalize(direction)}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      )}
      {isGradient && options.direction === 'linear' && (
        <SliderField
          label="Angle"
          display={`${options.angle}°`}
          value={options.angle}
          min={0}
          max={360}
          step={1}
          onChange={(angle) => onChange({ ...options, angle })}
        />
      )}
      <SliderField
        label="Opacity"
        display={`${Math.round(options.opacity * 100)}%`}
        value={options.opacity}
        min={0}
        max={1}
        step={0.01}
        onChange={(opacity) => onChange({ ...options, opacity: Number(opacity.toFixed(2)) })}
      />
    </div>
  );
}
