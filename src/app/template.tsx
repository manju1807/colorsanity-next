'use client';

import { type ReactNode, useEffect, useState } from 'react';

let hasOpenedPage = false;

/** Fades each page in after a link. The first page shows at once, so it is never held back. */
export default function Template({ children }: { children: ReactNode }) {
  const [isEntering] = useState(hasOpenedPage);

  useEffect(() => {
    hasOpenedPage = true;
  }, []);

  return (
    <div className={isEntering ? 'animate-page flex flex-1 flex-col' : 'flex flex-1 flex-col'}>
      {children}
    </div>
  );
}
