'use client';

import { SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import CodeBlock from '@/components/shared/CodeBlock';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import type { CardOptions } from '@/types/colors';
import SwatchControls from './SwatchControls';

interface AdjustPopoverProps {
  name: string;
  css: string;
  previewHref: string;
  isGradient: boolean;
  options: CardOptions;
  onChange: (options: CardOptions) => void;
}

/** Loaded by the first click on "Adjust", so it starts open. */
export default function AdjustPopover({
  name,
  css,
  previewHref,
  isGradient,
  options,
  onChange,
}: AdjustPopoverProps) {
  return (
    <Popover modal={false} defaultOpen>
      <PopoverTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={`Adjust ${name}`}>
          <SlidersHorizontal />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        aria-label={`Adjust ${name}`}
        align="end"
        sideOffset={8}
        collisionPadding={12}
        className="w-80 max-w-[calc(100vw-1.5rem)] space-y-4"
      >
        <h3 className="text-subheading">{name}</h3>
        <SwatchControls options={options} onChange={onChange} isGradient={isGradient} />
        <CodeBlock code={css} label="CSS" />
        <Button asChild variant="outline" className="w-full">
          <Link href={previewHref}>Open preview</Link>
        </Button>
      </PopoverContent>
    </Popover>
  );
}
