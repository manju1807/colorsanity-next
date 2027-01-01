'use client';

import { useTheme } from 'next-themes';
import { useEffect } from 'react';
import { Toaster as Sonner, type ToasterProps } from 'sonner';
import { markToasterReady } from '@/utils/notify';

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme();

  // Runs after the toaster's own effects, so it already listens.
  useEffect(markToasterReady, []);

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: '!shadow-lg',
          title: '!text-label',
          description: '!text-caption !text-muted-foreground',
          success: '[&_[data-icon]]:text-success',
          error: '[&_[data-icon]]:text-destructive',
        },
      }}
      style={
        {
          '--normal-bg': 'var(--popover)',
          '--normal-text': 'var(--popover-foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius-lg)',
          fontFamily: 'inherit',
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
