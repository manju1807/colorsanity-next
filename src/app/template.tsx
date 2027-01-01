import { type ReactNode, ViewTransition } from 'react';

/** Fades the old page out and the next one in. The styles are in globals.css. */
export default function Template({ children }: { children: ReactNode }) {
  return (
    <ViewTransition default="none" enter="page" exit="page">
      <div className="flex flex-1 flex-col">{children}</div>
    </ViewTransition>
  );
}
