'use client';

import { useEffect, useId, useRef, useState } from 'react';
import SliderField from '@/components/shared/SliderField';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  BASE_INDEX,
  hexToOklch,
  type Oklch,
  oklchToHexInGamut,
  parseHex,
  ROLES,
} from '@/utils/palette';

const MAX_CHROMA = 0.32;
const MIN_TRACK_CHROMA = 0.06;
const TRACK_STEPS = 13;

interface ColorEditorProps {
  index: number;
  color: string;
  /** While dragging. The whole drag is one undo step, closed by onDrop. */
  onDrag: (hex: string) => void;
  onDrop: () => void;
  onChange: (hex: string) => void;
  onUseAsBase: () => void;
}

const track = (at: (position: number) => Oklch): string => {
  const stops = Array.from({ length: TRACK_STEPS }, (_, i) =>
    oklchToHexInGamut(at(i / (TRACK_STEPS - 1))),
  );
  return `linear-gradient(90deg, ${stops.join(', ')})`;
};

export default function ColorEditor({
  index,
  color,
  onDrag,
  onDrop,
  onChange,
  onUseAsBase,
}: ColorEditorProps) {
  const id = useId();
  const role = ROLES[index];
  const [typed, setTyped] = useState(color);
  // The exact slider position behind a color. The rounded hex would make the sliders jump.
  const [draft, setDraft] = useState<{ hex: string; value: Oklch } | null>(null);
  const [l, c, h] = draft?.hex === color ? draft.value : hexToOklch(color);
  const isInvalid = parseHex(typed) === null;

  const picker = useRef<HTMLInputElement>(null);

  useEffect(() => setTyped(color), [color]);

  // React's onChange fires for every movement. The native event marks one finished pick.
  useEffect(() => {
    const input = picker.current;
    input?.addEventListener('change', onDrop);
    return () => input?.removeEventListener('change', onDrop);
  }, [onDrop]);

  const moveTo = (value: Oklch) => {
    const hex = oklchToHexInGamut(value);
    setDraft({ hex, value });
    onDrag(hex);
  };
  const finishTyping = () => {
    const hex = parseHex(typed);
    if (hex) onChange(hex);
    setTyped(hex ?? color);
  };

  return (
    <section aria-labelledby={`${id}-title`} className="rounded-xl border bg-card p-5 shadow-xs">
      <div className="flex h-8 items-center justify-between gap-3">
        <h2 id={`${id}-title`} className="text-subheading">
          Edit {role}
        </h2>
        {index !== BASE_INDEX && (
          <Button variant="outline" size="sm" onClick={onUseAsBase}>
            Use as base
          </Button>
        )}
      </div>
      <Label htmlFor={`${id}-hex`} className="mt-4 mb-1.5">
        Hex
      </Label>
      <div className="flex gap-2">
        <input
          ref={picker}
          type="color"
          aria-label={`Pick ${role} color`}
          value={color}
          onChange={(event) => onDrag(event.target.value)}
          onBlur={onDrop}
          className="size-9 shrink-0 cursor-pointer appearance-none overflow-hidden rounded-md border border-input bg-transparent p-0 [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-0"
        />
        <Input
          id={`${id}-hex`}
          value={typed}
          spellCheck={false}
          autoComplete="off"
          aria-invalid={isInvalid}
          aria-describedby={isInvalid ? `${id}-error` : undefined}
          onChange={(event) => setTyped(event.target.value)}
          onKeyDown={(event) => {
            // A wrong value stays in the field, with its message, until it is fixed.
            if (event.key === 'Enter' && !isInvalid) finishTyping();
          }}
          onBlur={finishTyping}
          className="font-mono"
        />
      </div>
      {isInvalid && (
        <p id={`${id}-error`} className="mt-1.5 text-caption text-destructive">
          Enter 3 or 6 hex digits, for example #0f766e.
        </p>
      )}
      <div className="mt-6 space-y-5">
        <SliderField
          label="Lightness"
          display={`${Math.round(l * 100)}%`}
          value={l}
          min={0}
          max={1}
          step={0.01}
          onChange={(value) => moveTo([value, c, h])}
          onCommit={onDrop}
          trackBackground={track((t) => [t, c, h])}
        />
        <SliderField
          label="Chroma"
          display={c.toFixed(3)}
          value={c}
          min={0}
          max={MAX_CHROMA}
          step={0.002}
          onChange={(value) => moveTo([l, value, h])}
          onCommit={onDrop}
          trackBackground={track((t) => [l, t * MAX_CHROMA, h])}
        />
        <SliderField
          label="Hue"
          display={`${Math.round(h)}°`}
          value={h}
          min={0}
          max={360}
          step={1}
          onChange={(value) => moveTo([l, c, value])}
          onCommit={onDrop}
          trackBackground={track((t) => [l, Math.max(c, MIN_TRACK_CHROMA), t * 360])}
        />
      </div>
    </section>
  );
}
