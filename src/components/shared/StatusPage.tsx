import type { ReactNode } from 'react';
import tints from '@/constants/data/tints.json';

interface StatusPageProps {
  title: string;
  message: string;
  detail?: string;
  children: ReactNode;
}

const strip = Object.values(tints).map((shades) => shades['400'].hex);

/** Not found, failed and empty pages share this layout. */
export default function StatusPage({ title, message, detail, children }: StatusPageProps) {
  return (
    <div className="page-container flex flex-1 flex-col justify-center py-20 md:py-28">
      <div className="reveal-items max-w-xl">
        <div aria-hidden="true" className="mb-8 flex h-2 max-w-56 overflow-hidden rounded-full">
          {strip.map((hex) => (
            <span key={hex} className="flex-1" style={{ background: hex }} />
          ))}
        </div>
        <h1 className="text-title">{title}</h1>
        <p className="mt-3 text-lead text-muted-foreground">{message}</p>
        {detail && <p className="mt-2 tabular-nums text-caption text-muted-foreground">{detail}</p>}
        <div className="mt-7 flex flex-wrap gap-2">{children}</div>
      </div>
    </div>
  );
}
