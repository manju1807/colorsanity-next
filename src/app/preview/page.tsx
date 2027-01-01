import type { Metadata } from 'next';
import { Suspense } from 'react';
import PreviewContent from './PreviewContent';

export const metadata: Metadata = {
  title: 'Preview | ColorSanity',
  description: 'See a color or gradient at full size, adjust it, and copy the CSS.',
  // Every color makes its own address here, so search engines follow the links but list none.
  robots: { index: false, follow: true },
};

export default function PreviewPage() {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" />}>
      <PreviewContent />
    </Suspense>
  );
}
