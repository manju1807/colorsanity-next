'use client';

import { RotateCcw, SlidersHorizontal } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppDispatch } from '@/hooks/useStore';
import { resetTheme } from '@/store/slices/themeSlice';
import BorderCustomizer from './BorderCustomizer';
import FontSelector from './FontSelector';
import ThemeSelector from './ThemeSelector';

const panels = [
  { value: 'colors', name: 'Colors', Panel: ThemeSelector },
  { value: 'fonts', name: 'Fonts', Panel: FontSelector },
  { value: 'border', name: 'Borders', Panel: BorderCustomizer },
];

export default function ThemeMenu() {
  const dispatch = useAppDispatch();

  const handleReset = () => {
    dispatch(resetTheme());
    toast.success('Theme reset to defaults');
  };

  return (
    <Sheet modal={false}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Customize theme">
          <SlidersHorizontal />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-full gap-0 sm:max-w-md">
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
            <RotateCcw />
            Reset to defaults
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
