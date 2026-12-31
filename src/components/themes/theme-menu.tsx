'use client';

import { AlignJustify, RotateCw, Sun, Moon } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import ThemeSelector from './ThemeSelector';
import FontSelector from './FontSelector';
import BorderCustomizer from './BorderCustomizer';
import { useAppDispatch } from '@/hooks/useStore';
import { resetTheme } from '@/store/slices/themeSlice';

export default function ThemeMenu() {
  const dispatch = useAppDispatch();
  const { resolvedTheme: currentTheme, setTheme: setNextTheme } = useTheme();
  const [isResetting, setIsResetting] = useState(false);

  const handleReset = () => {
    setIsResetting(true);
    dispatch(resetTheme());
    setTimeout(() => setIsResetting(false), 1000);
  };

  const handleToggleTheme = () => {
    setNextTheme(currentTheme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Sheet modal={false}>
      <SheetTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          aria-label="Open theme customization menu"
          className="cursor-pointer hover:bg-accent/80 transition-colors"
        >
          <AlignJustify className="h-[1.2rem] w-[1.2rem]" />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="w-full max-w-[480px] sm:w-[480px] pt-6 pb-4 transition-all duration-200"
      >
        {/* Wrapped content with consistent horizontal padding */}
        <div className="px-6 space-y-6">
          <SheetHeader className="space-y-3">
            {/* First row: Title */}
            <SheetTitle className="text-lg font-semibold min-h-[1.75rem] whitespace-nowrap overflow-hidden text-ellipsis">
              Theme Customization
            </SheetTitle>

            {/* Second row: Reset + Toggle */}
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleReset}
                disabled={isResetting}
                className="flex-1 justify-center gap-2 text-muted-foreground hover:text-foreground"
                aria-label="Reset theme to defaults"
              >
                <RotateCw className={`h-4 w-4 ${isResetting ? 'animate-spin' : ''}`} />
                <span>{isResetting ? 'Resetting…' : 'Reset to Defaults'}</span>
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={handleToggleTheme}
                aria-label="Toggle dark mode"
                className="hover:bg-muted"
              >
                {currentTheme === 'dark' ? (
                  <Sun className="h-5 w-5" />
                ) : (
                  <Moon className="h-5 w-5" />
                )}
              </Button>
            </div>
          </SheetHeader>

          <Tabs defaultValue="colors" className="w-full space-y-6">
            <TabsList className="flex w-full gap-2 bg-muted/60 rounded-lg">
              <TabsTrigger
                value="colors"
                className="flex-1 rounded-md text-sm py-3 px-4 text-center data-[state=active]:bg-background data-[state=active]:shadow-sm transition-colors cursor-pointer"
              >
                Colors
              </TabsTrigger>
              <TabsTrigger
                value="fonts"
                className="flex-1 rounded-md text-sm py-3 px-4 text-center data-[state=active]:bg-background data-[state=active]:shadow-sm transition-colors cursor-pointer"
              >
                Fonts
              </TabsTrigger>
              <TabsTrigger
                value="border"
                className="flex-1 rounded-md text-sm py-3 px-4 text-center data-[state=active]:bg-background data-[state=active]:shadow-sm transition-colors cursor-pointer"
              >
                Border
              </TabsTrigger>
            </TabsList>

            <TabsContent value="colors" className="focus-visible:outline-none">
              <ThemeSelector />
            </TabsContent>
            <TabsContent value="fonts" className="focus-visible:outline-none">
              <FontSelector />
            </TabsContent>
            <TabsContent value="border" className="focus-visible:outline-none">
              <BorderCustomizer />
            </TabsContent>
          </Tabs>
        </div>
      </SheetContent>
    </Sheet>
  );
}
