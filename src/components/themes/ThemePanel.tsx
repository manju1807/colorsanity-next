'use client';

import { RotateCcw } from 'lucide-react';
import type { PanelProps } from '@/components/shared/PanelButton';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch } from '@/hooks/useStore';
import { resetTheme } from '@/store/slices/themeSlice';
import { notify } from '@/utils/notify';
import BorderCustomizer from './BorderCustomizer';
import FontSelector from './FontSelector';
import ThemeSelector from './ThemeSelector';

const panels = [
  { value: 'colors', name: 'Colors', Panel: ThemeSelector },
  { value: 'fonts', name: 'Fonts', Panel: FontSelector },
  { value: 'border', name: 'Borders', Panel: BorderCustomizer },
];

export default function ThemePanel({ isOpen, onOpenChange, trigger }: PanelProps) {
  const dispatch = useAppDispatch();

  const handleReset = () => {
    dispatch(resetTheme());
    notify('success', 'Theme reset to defaults');
  };

  return (
    <Sheet modal={false} open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="right" trigger={trigger} className="w-full gap-0 sm:max-w-md">
        <SheetHeader className="border-b px-6 py-5">
          <SheetTitle>Customize theme</SheetTitle>
          <SheetDescription>Changes apply at once and are saved in this browser.</SheetDescription>
        </SheetHeader>
        <Tabs defaultValue="colors" className="min-h-0 flex-1 gap-0">
          <div className="px-6 pt-5">
            <TabsList className="w-full">
              {panels.map(({ value, name }) => (
                <TabsTrigger key={value} value={value}>
                  {name}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>
          {panels.map(({ value, Panel }) => (
            <TabsContent key={value} value={value} className="min-h-0 overflow-y-auto px-6 py-6">
              <Panel />
            </TabsContent>
          ))}
        </Tabs>
        <div className="border-t px-6 py-4">
          <Button variant="outline" className="w-full" onClick={handleReset}>
            <RotateCcw className="turn-on-press" />
            Reset to defaults
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
