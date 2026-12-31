import type { Metadata } from 'next';
import { Suspense } from 'react';
import PageHeader from '@/components/shared/PageHeader';
import PaletteBuilder from './PaletteBuilder';

export const metadata: Metadata = {
  title: 'Palette generator | ColorSanity',
  description:
    'Build a five-color palette from one base color, check its contrast, and export the code.',
  alternates: { canonical: '/color-palettes' },
};

export default function ColorPalettesPage() {
  return (
    <div className="page-container pb-20">
      <PageHeader
        title="Palette generator"
        description="Build five matching colors from one base, check their contrast, and export the code."
      />
      <Suspense fallback={<div className="min-h-screen" />}>
        <PaletteBuilder />
      </Suspense>
    </div>
  );
}
