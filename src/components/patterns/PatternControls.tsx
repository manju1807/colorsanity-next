'use client';

import { ArrowUpDown } from 'lucide-react';
import { useId } from 'react';
import ColorField from '@/components/shared/ColorField';
import SliderField from '@/components/shared/SliderField';
import { Button } from '@/components/ui/button';
import { SegmentedControl, SegmentedControlItem } from '@/components/ui/segmented-control';
import { Switch } from '@/components/ui/switch';
import { PATTERNS } from '@/constants/patterns';
import { FADES, type Fade, LIMITS, type PatternOptions } from '@/utils/pattern';

interface PatternControlsProps {
  options: PatternOptions;
  onChange: (change: Partial<PatternOptions>) => void;
}

export default function PatternControls({ options, onChange }: PatternControlsProps) {
  const id = useId();
  const { ink, background, isTransparent, size, line, opacity, angle, fade } = options;

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="space-y-5 rounded-xl border bg-card p-5 shadow-xs"
    >
      <div className="flex h-8 items-center justify-between gap-3">
        <h2 id={`${id}-title`} className="text-subheading">
          Adjust
        </h2>
        <Button
          variant="outline"
          size="sm"
          onClick={() => onChange({ ink: background, background: ink })}
        >
          <ArrowUpDown className="turn-on-press" />
          Swap colors
        </Button>
      </div>
      <ColorField
        label="Pattern color"
        pickerLabel="Pick pattern color"
        value={ink}
        onDrag={(hex) => onChange({ ink: hex })}
        onChange={(hex) => onChange({ ink: hex })}
      />
      <ColorField
        label="Background color"
        pickerLabel="Pick background color"
        value={background}
        onDrag={(hex) => onChange({ background: hex })}
        onChange={(hex) => onChange({ background: hex })}
      />
      <div className="flex items-center justify-between gap-4">
        <label htmlFor={`${id}-transparent`} className="cursor-pointer text-label">
          Transparent background
        </label>
        <Switch
          id={`${id}-transparent`}
          checked={isTransparent}
          onCheckedChange={(checked) => onChange({ isTransparent: checked })}
        />
      </div>
      <SliderField
        label="Size"
        display={`${Math.round(size * 100)}%`}
        value={size}
        {...LIMITS.size}
        onChange={(value) => onChange({ size: value })}
      />
      <SliderField
        label="Line"
        display={`${line.toFixed(1)} px`}
        value={line}
        {...LIMITS.line}
        onChange={(value) => onChange({ line: value })}
      />
      <SliderField
        label="Opacity"
        display={`${Math.round(opacity * 100)}%`}
        value={opacity}
        {...LIMITS.opacity}
        onChange={(value) => onChange({ opacity: value })}
      />
      {PATTERNS[options.pattern].kind === 'tile' && (
        <SliderField
          label="Angle"
          display={`${angle}°`}
          value={angle}
          {...LIMITS.angle}
          onChange={(value) => onChange({ angle: value })}
        />
      )}
      <div>
        <span id={`${id}-fade`} className="text-label">
          Fade out
        </span>
        <SegmentedControl
          aria-labelledby={`${id}-fade`}
          className="mt-1.5 w-full"
          value={fade}
          onValueChange={(value) => onChange({ fade: value as Fade })}
        >
          {Object.entries(FADES).map(([value, name]) => (
            <SegmentedControlItem key={value} value={value} className="px-1.5">
              {name}
            </SegmentedControlItem>
          ))}
        </SegmentedControl>
      </div>
    </section>
  );
}
