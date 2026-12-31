'use client';

import { useEffect } from 'react';
import StatusPage from '@/components/shared/StatusPage';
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
    <StatusPage
      title="Something went wrong"
      message="This page failed to load. Please try again."
      detail={error.digest && `Reference: ${error.digest}`}
    >
      <Button onClick={() => reset()}>Try again</Button>
    </StatusPage>
  );
}
