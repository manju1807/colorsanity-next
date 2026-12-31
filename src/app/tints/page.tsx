import type { Metadata } from 'next';
import PageHeader from '@/components/shared/PageHeader';
import TintsContent from './TintsContent';

export const metadata: Metadata = {
  title: 'Tints and shades | ColorSanity',
  description: 'Color families from light to dark. Copy any step as HEX, RGB, HSL or OKLCH.',
  alternates: { canonical: '/tints' },
};

export default function TintsPage() {
  return (
    <div className="page-container pb-20">
      <PageHeader
        title="Tints and shades"
        description="Each family runs from light to dark in 11 steps. Select a step to copy its value."
      />
      <TintsContent />
    </div>
  );
}
