'use client';

import { Download, SlidersHorizontal } from 'lucide-react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import { type CSSProperties, useState } from 'react';
import CopyIcon from '@/components/shared/CopyIcon';
import Hint from '@/components/shared/Hint';
import { Button } from '@/components/ui/button';
import { useCopy } from '@/hooks/useCopy';
import { cn } from '@/lib/utils';
import type { CardOptions, ColorData } from '@/types/colors';
import { downloadSwatch } from '@/utils/downloadSwatch';
import { loadOnDemand, preload } from '@/utils/loadOnDemand';
import { buildPreviewHref } from '@/utils/previewLink';
import { buildBackground, buildCss, DEFAULT_OPTIONS, isGradient } from '@/utils/swatch';

const adjustButton = (
  <Button variant="ghost" size="icon-sm" aria-label="Loading the controls" aria-busy="true">
    <SlidersHorizontal />
  </Button>
);
const loadAdjust = () => import('./AdjustPopover');
const preloadAdjust = preload(loadAdjust);
const AdjustPopover = dynamic(loadOnDemand(loadAdjust), {
  ssr: false,
  loading: () => adjustButton,
});

interface ColorCardProps {
  colorData: ColorData;
  className?: string;
  style?: CSSProperties;
}

export default function ColorCard({ colorData, className, style }: ColorCardProps) {
  const [options, setOptions] = useState<CardOptions>(DEFAULT_OPTIONS);
  const [isAdjusting, setIsAdjusting] = useState(false);
  const { copied, copy } = useCopy();
  const css = buildCss(colorData, options);
  const previewHref = buildPreviewHref(colorData, options);
  const gradient = isGradient(colorData);

  return (
    <article
      className={cn('overflow-hidden rounded-lg border bg-card shadow-xs', className)}
      style={style}
    >
      {/* Every card has its own address, so loading them all ahead would cost a request each. */}
      <Link
        href={previewHref}
        prefetch={false}
        aria-label={`Preview ${colorData.name}`}
        className="group checkerboard relative block h-40 overflow-hidden -outline-offset-2"
      >
        <span
          className="swatch-zoom swatch-edge absolute inset-0"
          style={{ background: buildBackground(colorData, options) }}
        />
        <span
          aria-hidden="true"
          className="absolute right-2.5 bottom-2.5 translate-y-1 rounded-sm bg-card px-2 py-1 text-caption font-medium text-card-foreground opacity-0 shadow-sm transition-[opacity,translate] duration-200 ease-out-quart group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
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
          <Hint text="Copy CSS">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Copy CSS"
              onClick={() => copy(css, `CSS for ${colorData.name}`)}
            >
              <CopyIcon isCopied={copied === css} />
            </Button>
          </Hint>
          <Hint text="Download PNG">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Download PNG"
              onClick={() => downloadSwatch(colorData, options)}
            >
              <Download className="nudge-down" />
            </Button>
          </Hint>
          {isAdjusting ? (
            <AdjustPopover
              name={colorData.name}
              css={css}
              previewHref={previewHref}
              isGradient={gradient}
              options={options}
              onChange={setOptions}
            />
          ) : (
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label={`Adjust ${colorData.name}`}
              aria-haspopup="dialog"
              onPointerEnter={preloadAdjust}
              onFocus={preloadAdjust}
              onClick={() => setIsAdjusting(true)}
            >
              <SlidersHorizontal />
            </Button>
          )}
        </div>
      </div>
    </article>
  );
}
