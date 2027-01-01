'use client';

import SliderField from '@/components/shared/SliderField';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { setBorderRadius, setBorderWidth } from '@/store/slices/themeSlice';

const PIXELS_PER_REM = 16;

export default function BorderCustomizer() {
  const dispatch = useAppDispatch();
  const { borderRadius, borderWidth } = useAppSelector((state) => state.theme);
  const radius = borderRadius * PIXELS_PER_REM;

  return (
    <div className="space-y-8">
      <SliderField
        label="Corner radius"
        display={`${radius}px`}
        value={radius}
        min={0}
        max={24}
        step={1}
        onChange={(value) => dispatch(setBorderRadius(value / PIXELS_PER_REM))}
        hint="Rounds buttons, fields and cards."
      />
      <SliderField
        label="Border width"
        display={`${borderWidth}px`}
        value={borderWidth}
        min={0}
        max={4}
        step={1}
        onChange={(value) => dispatch(setBorderWidth(value))}
        hint="Sets the line around fields and cards."
      />
      <section>
        <h3 className="mb-3 text-label">Preview</h3>
        <div className="space-y-3 rounded-lg border bg-card p-5">
          <Input aria-label="Sample field" defaultValue="#0f766e" className="tabular-nums" />
          <div className="flex gap-2">
            <Button size="sm">Primary</Button>
            <Button size="sm" variant="outline">
              Outline
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
