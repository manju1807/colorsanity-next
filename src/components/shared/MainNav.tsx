'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { mainNavigation } from '@/constants/navigation';
import { cn } from '@/lib/utils';

export default function MainNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Main" className="hidden h-full items-stretch md:flex">
      {mainNavigation.map(({ name, link }) => {
        const isCurrent = pathname === link;
        return (
          <Link
            key={link}
            href={link}
            aria-current={isCurrent ? 'page' : undefined}
            className={cn(
              'relative flex items-center px-3 text-label transition-colors duration-150 after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-highlight after:transition-transform after:duration-300 after:ease-out-quart -outline-offset-2',
              isCurrent
                ? 'text-foreground after:scale-x-100'
                : 'text-muted-foreground hover:text-foreground hover:after:scale-x-100',
            )}
          >
            {name}
          </Link>
        );
      })}
    </nav>
  );
}
