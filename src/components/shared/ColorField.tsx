'use client';

import { useEffect, useId, useRef, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { parseHex } from '@/utils/palette';

interface ColorFieldProps {
  label: string;
  /** Names the color well, for example "Pick base color". */
  pickerLabel: string;
  value: string;
  /** Every movement in the browser's color picker. */
  onDrag: (hex: string) => void;
  /** The end of one pick. */
  onDrop?: () => void;
  /** A finished hex value from the keyboard. */
  onChange: (hex: string) => void;
}

/** A color well and a hex field that stay in step. */
export default function ColorField({
  label,
  pickerLabel,
  value,
  onDrag,
  onDrop,
  onChange,
}: ColorFieldProps) {
  const id = useId();
  const picker = useRef<HTMLInputElement>(null);
  const [typed, setTyped] = useState(value);
  const isInvalid = parseHex(typed) === null;

  useEffect(() => setTyped(value), [value]);

  // React's onChange fires for every movement. The native event marks one finished pick.
  useEffect(() => {
    const input = picker.current;
    if (!input || !onDrop) return;
    input.addEventListener('change', onDrop);
    return () => input.removeEventListener('change', onDrop);
  }, [onDrop]);

  const finishTyping = () => {
    const hex = parseHex(typed);
    if (hex) onChange(hex);
    setTyped(hex ?? value);
  };

  return (
    <div>
      <Label htmlFor={`${id}-hex`} className="mb-1.5">
        {label}
      </Label>
      <div className="flex gap-2">
        <input
          ref={picker}
          type="color"
          aria-label={pickerLabel}
          value={value}
          onChange={(event) => onDrag(event.target.value)}
          onBlur={onDrop}
          className="size-9 shrink-0 cursor-pointer appearance-none overflow-hidden rounded-md border border-input bg-transparent p-0 transition-[scale] duration-150 hover:scale-105 active:scale-95 [&::-moz-color-swatch]:border-0 [&::-webkit-color-swatch-wrapper]:p-0 [&::-webkit-color-swatch]:border-0"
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
          className="tabular-nums"
        />
      </div>
      {isInvalid && (
        <p id={`${id}-error`} className="mt-1.5 text-caption text-destructive">
          Enter 3 or 6 hex digits, for example #0f766e.
        </p>
      )}
    </div>
  );
}
