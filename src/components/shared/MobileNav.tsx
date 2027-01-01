'use client';

import { Menu } from 'lucide-react';
import dynamic from 'next/dynamic';
import { loadOnDemand, preload } from '@/utils/loadOnDemand';
import PanelButton from './PanelButton';

const loadMenu = () => import('./MobileMenu');
const MobileMenu = dynamic(loadOnDemand(loadMenu), { ssr: false });

export default function MobileNav() {
  return (
    <PanelButton
      label="Open menu"
      Panel={MobileMenu}
      preload={preload(loadMenu)}
      className="md:hidden"
    >
      <Menu />
    </PanelButton>
  );
}
