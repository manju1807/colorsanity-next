'use client';

import { Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useCopy } from '@/hooks/useCopy';
import { cn } from '@/lib/utils';

interface CodeBlockProps {
  code: string;
  /** Names the code for the button and for screen readers, for example "CSS". */
  label: string;
  className?: string;
}

export default function CodeBlock({ code, label, className }: CodeBlockProps) {
  const { copied, copy } = useCopy();
  const isCopied = copied === code;

  return (
    <div className={cn('rounded-lg border bg-muted', className)}>
      <div className="flex h-10 items-center justify-between border-b pr-1 pl-3.5">
        <span className="text-caption text-muted-foreground">{label}</span>
        <Button variant="ghost" size="sm" className="px-2.5" onClick={() => copy(code, label)}>
          {isCopied ? <Check className="text-success" /> : <Copy />}
          {isCopied ? 'Copied' : 'Copy'}
        </Button>
      </div>
      {/* biome-ignore lint/a11y/noNoninteractiveTabindex: a scrolling region must be reachable by keyboard */}
      <pre tabIndex={0} className="overflow-x-auto p-3.5 font-mono text-caption leading-relaxed">
        <code className="break-words whitespace-pre-wrap">{code}</code>
      </pre>
    </div>
  );
}
