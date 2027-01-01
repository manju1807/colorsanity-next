'use client';

import { SlidersHorizontal } from 'lucide-react';
import dynamic from 'next/dynamic';
import PanelButton from '@/components/shared/PanelButton';
import { loadOnDemand, preload } from '@/utils/loadOnDemand';

const loadPanel = () => import('./ThemePanel');
const ThemePanel = dynamic(loadOnDemand(loadPanel), { ssr: false });

export default function ThemeMenu() {
  return (
    <PanelButton label="Customize theme" Panel={ThemePanel} preload={preload(loadPanel)}>
      <SlidersHorizontal />
    </PanelButton>
  );
}
