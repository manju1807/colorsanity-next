'use client';

import { Copy } from 'lucide-react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { parsePreviewParams } from '@/utils/previewParams';

export default function PreviewContent() {
  const preview = parsePreviewParams(useSearchParams());

  if (!preview) {
    return (
      <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Nothing to preview</h1>
        <p className="mt-4 max-w-md text-muted-foreground">
          Pick a color or gradient from the collections and select its preview button.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/collections">Browse collections</Link>
        </Button>
      </div>
    );
  }

  const cssCode = `background: ${preview.background};`;

  const copyCss = async () => {
    try {
      await navigator.clipboard.writeText(cssCode);
      toast.success('Successfully copied CSS code!');
    } catch (error) {
      console.error('Failed to copy CSS code', error);
      toast.error('Failed to copy CSS code!');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 md:px-8">
      <div className="mb-6 flex items-center justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight md:text-4xl">{preview.name}</h1>
        <Button asChild variant="outline">
          <Link href="/collections">Back to collections</Link>
        </Button>
      </div>
      <div
        data-testid="preview-swatch"
        className="h-[60vh] w-full rounded-lg border border-border"
        style={{ background: preview.background }}
      />
      <div className="mt-6 flex items-center justify-between gap-4 rounded-lg bg-muted p-4">
        <code className="break-all text-sm">{cssCode}</code>
        <Button variant="secondary" size="icon" onClick={copyCss} aria-label="Copy CSS">
          <Copy className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
