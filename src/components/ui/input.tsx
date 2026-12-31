import * as React from 'react';

import { cn } from '@/lib/utils';

function Input({ className, type, ...props }: React.ComponentProps<'input'>) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        'flex h-9 w-full min-w-0 rounded-md border border-input bg-card px-3 py-1 text-base shadow-xs transition-colors duration-150 placeholder:text-muted-foreground hover:border-muted-foreground/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-45 md:text-label md:font-normal',
        'file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-label file:text-foreground',
        'aria-invalid:border-destructive aria-invalid:outline-destructive',
        className,
      )}
      {...props}
    />
  );
}

export { Input };
