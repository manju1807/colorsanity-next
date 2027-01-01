import type { Metadata } from 'next';
import Link from 'next/link';
import StatusPage from '@/components/shared/StatusPage';
import { Button } from '@/components/ui/button';

export const metadata: Metadata = { title: 'Page not found | ColorSanity' };

export default function NotFound() {
  return (
    <StatusPage
      title="Page not found"
      message="The address may be mistyped, or the page has moved."
      detail="404"
    >
      <Button asChild>
        <Link href="/">Go to the home page</Link>
      </Button>
      <Button asChild variant="outline">
        <Link href="/collections">Browse collections</Link>
      </Button>
    </StatusPage>
  );
}
