'use client';

import { type ComponentType, type ReactNode, type RefObject, useRef, useState } from 'react';
import { Button } from '@/components/ui/button';

export interface PanelProps {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  trigger: RefObject<HTMLButtonElement | null>;
}

interface PanelButtonProps {
  label: string;
  /** A component from next/dynamic, so its code arrives only when somebody needs it. */
  Panel: ComponentType<PanelProps>;
  preload: () => void;
  className?: string;
  children: ReactNode;
}

/** An icon button that loads its side panel on demand. */
export default function PanelButton({
  label,
  Panel,
  preload,
  className,
  children,
}: PanelButtonProps) {
  const trigger = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isRequested, setIsRequested] = useState(false);

  const handleClick = () => {
    setIsRequested(true);
    setIsOpen(!isOpen);
  };

  return (
    <>
      <Button
        ref={trigger}
        variant="ghost"
        size="icon"
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        className={className}
        onPointerEnter={preload}
        onFocus={preload}
        onClick={handleClick}
      >
        {children}
      </Button>
      {isRequested && <Panel isOpen={isOpen} onOpenChange={setIsOpen} trigger={trigger} />}
    </>
  );
}
