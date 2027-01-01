'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { mainNavigation } from '@/constants/navigation';
import { cn } from '@/lib/utils';
import type { PanelProps } from './PanelButton';

const links = [{ name: 'Home', link: '/' }, ...mainNavigation];

export default function MobileMenu({ isOpen, onOpenChange, trigger }: PanelProps) {
  const pathname = usePathname();

  return (
    <Sheet open={isOpen} onOpenChange={onOpenChange}>
      <SheetContent side="right" trigger={trigger} className="w-72 gap-2">
        <SheetHeader className="px-5 pt-5">
          <SheetTitle>Menu</SheetTitle>
          <SheetDescription className="sr-only">Pages in ColorSanity</SheetDescription>
        </SheetHeader>
        <nav aria-label="Main" className="flex flex-col px-3">
          {links.map(({ name, link }) => (
            <SheetClose asChild key={link}>
              <Link
                href={link}
                aria-current={pathname === link ? 'page' : undefined}
                className={cn(
                  'flex h-11 items-center rounded-md px-2 text-body font-medium transition-colors hover:bg-accent',
                  pathname === link ? 'bg-accent text-foreground' : 'text-muted-foreground',
                )}
              >
                {name}
              </Link>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  );
}
