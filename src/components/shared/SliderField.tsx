'use client';

import { useId } from 'react';
import { Slider } from '@/components/ui/slider';

interface SliderFieldProps {
  label: string;
  /** The value as people read it, for example "45°". */
  display: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  onCommit?: () => void;
  hint?: string;
  trackBackground?: string;
}

export default function SliderField({
  label,
  display,
  value,
  onChange,
  onCommit,
  hint,
  ...slider
}: SliderFieldProps) {
  const id = useId();

  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <span id={id} className="text-label">
          {label}
        </span>
        <span className="font-mono text-caption tabular-nums">{display}</span>
      </div>
      <Slider
        aria-labelledby={id}
        valueText={display}
        value={[value]}
        onValueChange={([next]) => onChange(next)}
        onValueCommit={onCommit}
        className="mt-1.5"
        {...slider}
      />
      {hint && <p className="mt-1 text-caption text-muted-foreground">{hint}</p>}
    </div>
  );
}
