'use client';

import { Check, Copy, Download, SlidersHorizontal } from 'lucide-react';
import Link from 'next/link';
import { type ReactNode, useState } from 'react';
import CodeBlock from '@/components/shared/CodeBlock';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useCopy } from '@/hooks/useCopy';
import { cn } from '@/lib/utils';
import type { CardOptions, ColorData } from '@/types/colors';
import { downloadSwatch } from '@/utils/downloadSwatch';
import { buildPreviewHref } from '@/utils/previewLink';
import { buildBackground, buildCss, DEFAULT_OPTIONS, isGradient } from '@/utils/swatch';
import SwatchControls from './SwatchControls';

interface ColorCardProps {
  colorData: ColorData;
  className?: string;
}

interface CardActionProps {
  label: string;
  onClick: () => void;
  children: ReactNode;
}

function CardAction({ label, onClick, children }: CardActionProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label={label} onClick={onClick}>
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

export default function ColorCard({ colorData, className }: ColorCardProps) {
  const [options, setOptions] = useState<CardOptions>(DEFAULT_OPTIONS);
  const { copied, copy } = useCopy();
  const css = buildCss(colorData, options);
  const previewHref = buildPreviewHref(colorData, options);
  const gradient = isGradient(colorData);

  return (
    <article className={cn('overflow-hidden rounded-lg border bg-card shadow-xs', className)}>
      <Link
        href={previewHref}
        aria-label={`Preview ${colorData.name}`}
        className="group checkerboard relative block h-40 -outline-offset-2"
      >
        <span
          className="swatch-edge absolute inset-0"
          style={{ background: buildBackground(colorData, options) }}
        />
        <span
          aria-hidden="true"
          className="absolute right-2.5 bottom-2.5 rounded-sm bg-card px-2 py-1 text-caption font-medium text-card-foreground opacity-0 shadow-sm transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100"
        >
          Preview
        </span>
      </Link>
      <div className="flex items-center justify-between gap-2 border-t py-2 pr-1.5 pl-3.5">
        <div className="min-w-0">
          <h2 className="truncate text-label">{colorData.name}</h2>
          <p className="truncate text-caption text-muted-foreground">
            {gradient ? (
              `${colorData.colors.length} colors`
            ) : (
              <span className="font-mono">{colorData.color.toLowerCase()}</span>
            )}
          </p>
        </div>
        <div className="flex shrink-0">
          <CardAction label="Copy CSS" onClick={() => copy(css, `CSS for ${colorData.name}`)}>
            {copied === css ? <Check className="text-success" /> : <Copy />}
          </CardAction>
          <CardAction label="Download PNG" onClick={() => downloadSwatch(colorData, options)}>
            <Download />
          </CardAction>
          <Popover modal={false}>
            <PopoverTrigger asChild>
              <Button variant="ghost" size="icon-sm" aria-label={`Adjust ${colorData.name}`}>
                <SlidersHorizontal />
              </Button>
            </PopoverTrigger>
            <PopoverContent
              aria-label={`Adjust ${colorData.name}`}
              align="end"
              sideOffset={8}
              collisionPadding={12}
              className="w-80 max-w-[calc(100vw-1.5rem)] space-y-4"
            >
              <h3 className="text-subheading">{colorData.name}</h3>
              <SwatchControls options={options} onChange={setOptions} isGradient={gradient} />
              <CodeBlock code={css} label="CSS" />
              <Button asChild variant="outline" className="w-full">
                <Link href={previewHref}>Open preview</Link>
              </Button>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </article>
  );
}
