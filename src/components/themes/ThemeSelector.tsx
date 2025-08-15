'use client';

import { THEME_PRESETS } from '@/constants/theme';
import { useAppDispatch, useAppSelector } from '@/hooks/useStore';
import { setTheme } from '@/store/slices/themeSlice';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '../ui/tooltip';

export default function ThemeSelector() {
  const dispatch = useAppDispatch();
  const themeState = useAppSelector((state) => state.theme);
  const { borderRadius, borderWidth } = themeState;

  const handleThemeChange = (theme: keyof typeof THEME_PRESETS) => {
    dispatch(setTheme(theme));
  };

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        {/* Presets */}
        <div>
          <Label>Color Presets</Label>
          <div className="mt-2 grid grid-cols-3 gap-2">
            {Object.keys(THEME_PRESETS).map((theme) => (
              <Button
                key={theme}
                variant="outline"
                size="sm"
                onClick={() => handleThemeChange(theme as keyof typeof THEME_PRESETS)}
                className="gap-2 px-2 py-1.5 flex flex-row items-center w-full justify-start text-sm border"
                style={{
                  borderRadius: `${borderRadius}rem`,
                  borderWidth: `${borderWidth}px`,
                }}
              >
                <div
                  className="h-4 w-4 rounded-full"
                  style={{
                    backgroundColor:
                      THEME_PRESETS[theme as keyof typeof THEME_PRESETS]['light'].primary,
                  }}
                />
                <span className="capitalize">{theme}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Theme Colors */}
        <Card>
          <CardHeader>
            <CardTitle>Theme Colors</CardTitle>
            <CardDescription>View the color variables in this preset</CardDescription>
          </CardHeader>
          <CardContent>
            <TooltipProvider>
              <div className="grid grid-cols-6 sm:grid-cols-8 gap-2 max-h-[200px] overflow-y-auto pr-1">
                {Object.entries(THEME_PRESETS[themeState.currentTheme]['light']).map(
                  ([key, value]) => (
                    <Tooltip key={key}>
                      <TooltipTrigger asChild>
                        <div
                          className="h-8 w-8 rounded border border-border cursor-pointer"
                          style={{ backgroundColor: value }}
                        />
                      </TooltipTrigger>
                      <TooltipContent side="top" align="center">
                        <span className="capitalize text-sm">{key}</span>
                      </TooltipContent>
                    </Tooltip>
                  ),
                )}
              </div>
            </TooltipProvider>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
