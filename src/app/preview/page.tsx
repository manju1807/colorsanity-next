import { Suspense } from 'react';
import PreviewContent from './PreviewContent';

export default function PreviewPage() {
  return (
    <Suspense fallback={<div className="min-h-[80vh]" />}>
      <PreviewContent />
    </Suspense>
  );
}
