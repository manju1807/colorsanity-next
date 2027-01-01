'use client';

import { Check } from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import { useCopy } from '@/hooks/useCopy';
import { type ColorFormat, formatTint, type Tint } from '@/utils/formatTint';
import { inkOn } from '@/utils/palette';

interface ColorPaletteProps {
  colors: Record<string, Record<string, Tint>>;
  format: ColorFormat;
}

export default function ColorPalette({ colors, format }: ColorPaletteProps) {
  const { copied, copy } = useCopy();

  return (
    <div className="space-y-12">
      {Object.entries(colors).map(([family, shades]) => (
        <section
          key={family}
          id={family}
          aria-labelledby={`${family}-name`}
          className="scroll-mt-20"
        >
          <Reveal>
            <h2 id={`${family}-name`} className="mb-3 text-subheading capitalize">
              {family}
            </h2>
          </Reveal>
          <Reveal effect="items">
            <ul className="[--reveal-gap:35ms] grid grid-cols-3 gap-y-3 sm:grid-cols-6 lg:grid-cols-11">
              {Object.entries(shades).map(([shade, tint]) => {
                const value = formatTint(tint, format);
                return (
                  <li key={shade}>
                    <button
                      type="button"
                      onClick={() => copy(value, `${family}-${shade}`, value)}
                      aria-label={`Copy ${family}-${shade}, ${value}`}
                      className="tint-step group block w-full text-left"
                    >
                      <span
                        className="swatch-edge flex h-20 items-end justify-between p-2.5 text-caption font-medium"
                        style={{ background: tint.hex, color: inkOn(tint.hex) }}
                      >
                        {shade}
                        {copied === value ? (
                          <Check className="size-3.5 animate-pop" />
                        ) : (
                          <span className="font-normal opacity-0 transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                            Copy
                          </span>
                        )}
                      </span>
                      <span className="mt-1.5 block pr-2 font-mono text-[0.6875rem] leading-snug text-muted-foreground transition-colors group-hover:text-foreground">
                        {value.replace(/^\w+\((.*)\)$/, '$1')}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </section>
      ))}
    </div>
  );
}
