'use client';

import * as RadioGroupPrimitive from '@radix-ui/react-radio-group';
import { Check } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';

interface OptionCardProps {
  value: string;
  children: ReactNode;
  style?: CSSProperties;
}

/** One choice in the theme panel. Use inside a RadioGroup. */
export default function OptionCard({ value, children, style }: OptionCardProps) {
  return (
    <RadioGroupPrimitive.Item
      value={value}
      style={style}
      className="flex h-10 min-w-0 items-center gap-2.5 rounded-md border bg-card px-3 text-left text-label font-normal transition-colors duration-150 hover:bg-accent data-[state=checked]:border-primary data-[state=checked]:font-medium"
    >
      {children}
      <RadioGroupPrimitive.Indicator className="ml-auto">
        <Check className="size-4 text-primary" />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  );
}
