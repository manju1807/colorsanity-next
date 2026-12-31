'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-4 text-center">
      <h1 className="text-4xl font-bold tracking-tight">Something went wrong</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        This page failed to load. Please try again.
      </p>
      {error.digest && (
        <p className="mt-2 text-sm text-muted-foreground">Reference: {error.digest}</p>
      )}
      <Button size="lg" className="mt-8" onClick={() => reset()}>
        Try again
      </Button>
    </div>
  );
}
