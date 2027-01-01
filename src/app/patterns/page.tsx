import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageHeader from '@/components/shared/PageHeader';
import PatternStudio from './PatternStudio';

export const metadata: Metadata = {
  title: 'SVG hero patterns | ColorSanity',
  description:
    'SVG background patterns for hero sections. Set the colors, size and fade, then download the SVG or copy the CSS.',
  alternates: { canonical: '/patterns' },
};

export default function PatternsPage() {
  return (
    <div className="page-container pb-20">
      <PageHeader
        title="Hero patterns"
        description="SVG backgrounds for hero sections. Set the colors and fade, then save the file or copy the CSS."
      />
      <Suspense fallback={<div className="min-h-screen" />}>
        <PatternStudio />
      </Suspense>
    </div>
  );
}
