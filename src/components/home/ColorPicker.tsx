'use client';

import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { type KeyboardEvent, type MouseEvent, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import tints from '@/constants/data/tints.json';
import { useCopy } from '@/hooks/useCopy';
import { capitalize } from '@/utils/capitalize';
import { BASE_INDEX, buildPalette, buildPaletteHref, inkOn, ROLES } from '@/utils/palette';

const HARMONY = 'Split';
const families = Object.entries(tints).map(([family, shades]) => ({
  family,
  shades: Object.entries(shades).map(([shade, { hex }]) => ({ shade, hex, ink: inkOn(hex) })),
}));
const ROWS = families[0].shades.length;

type Cell = readonly [column: number, row: number];

const START: Cell = [families.findIndex(({ family }) => family === 'orange'), 6];
const MOVES: Record<string, Cell> = {
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
};

const SPREAD_MS = 45;

const clamp = (value: number, length: number) => Math.min(Math.max(value, 0), length - 1);

/** The tint chart as a color picker: every step builds a palette around itself. */
export default function ColorPicker() {
  const [[column, row], setCell] = useState<Cell>(START);
  const chart = useRef<HTMLFieldSetElement>(null);
  const { copy } = useCopy();
  const { hex, shade } = families[column].shades[row];
  const colors = buildPalette(hex, HARMONY);

  const handleKeyDown = (event: KeyboardEvent) => {
    const move = MOVES[event.key];
    if (!move) return;
    event.preventDefault();
    const next: Cell = [clamp(column + move[0], families.length), clamp(row + move[1], ROWS)];
    setCell(next);
    chart.current?.querySelector<HTMLElement>(`[data-cell="${next.join('-')}"]`)?.focus();
  };

  // One listener for the whole chart. A listener on each of the 242 steps slows the first load.
  const handleClick = (event: MouseEvent) => {
    const cell = (event.target as HTMLElement).closest<HTMLElement>('[data-cell]')?.dataset.cell;
    if (!cell) return;
    const [x, y] = cell.split('-').map(Number);
    setCell([x, y]);
  };

  return (
    <div className="rounded-xl border bg-card p-3 shadow-md sm:p-4">
      <fieldset
        ref={chart}
        onKeyDown={handleKeyDown}
        onClick={handleClick}
        className="flex h-60 overflow-hidden rounded-md sm:h-80"
      >
        <legend className="sr-only">Pick a base color. Use the arrow keys to move.</legend>
        {families.map(({ family, shades }, x) => (
          <div
            key={family}
            className="flex min-w-0 flex-1 origin-top animate-pour flex-col"
            style={{ animationDelay: `${x * 16}ms` }}
          >
            {shades.map((step, y) => {
              const isPicked = x === column && y === row;
              return (
                <button
                  key={step.shade}
                  type="button"
                  data-cell={`${x}-${y}`}
                  tabIndex={isPicked ? 0 : -1}
                  aria-pressed={isPicked}
                  aria-label={`${family} ${step.shade}`}
                  className="picker-step grid min-h-0 flex-1 place-items-center focus-visible:-outline-offset-2 focus-visible:outline-current"
                  style={{ background: step.hex, color: step.ink }}
                />
              );
            })}
          </div>
        ))}
      </fieldset>
      <div className="flex items-baseline justify-between gap-4 pt-4 pb-3">
        <h2 className="text-label">
          Palette from {families[column].family} {shade}
        </h2>
        <p className="text-caption text-muted-foreground max-sm:hidden">
          Select a color to copy it
        </p>
      </div>
      <ul className="flex overflow-hidden rounded-md">
        {colors.map((color, i) => (
          <li key={ROLES[i]} className="min-w-0 flex-1">
            <button
              type="button"
              aria-label={`Copy ${ROLES[i]}, ${color}`}
              onClick={() => copy(color, color)}
              className="swatch-edge flex h-20 w-full flex-col justify-between p-2 text-left transition-colors duration-300 focus-visible:-outline-offset-4 focus-visible:outline-current sm:p-3"
              // The change spreads out from the base color.
              style={{
                background: color,
                color: inkOn(color),
                transitionDelay: `${Math.abs(i - BASE_INDEX) * SPREAD_MS}ms`,
              }}
            >
              <span className="text-caption font-medium">{capitalize(ROLES[i])}</span>
              <span className="font-mono text-[0.6875rem] max-sm:hidden">{color}</span>
            </button>
          </li>
        ))}
      </ul>
      <Button asChild variant="outline" className="mt-3 w-full">
        <Link href={buildPaletteHref({ colors, harmony: HARMONY })}>
          Edit this palette
          <ArrowRight className="nudge-forward" />
        </Link>
      </Button>
    </div>
  );
}
