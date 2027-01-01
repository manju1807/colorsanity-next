import type { ReactNode } from 'react';

interface HintProps {
  /** Shown to the eye only. The control inside needs its own accessible name. */
  text: string;
  children: ReactNode;
}

/** A small label above an icon button. Plain CSS, because a page can show dozens of them. */
export default function Hint({ text, children }: HintProps) {
  return (
    <span className="group/hint relative inline-flex">
      {children}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-full left-1/2 z-10 mb-1 -translate-x-1/2 translate-y-1 rounded-md bg-foreground px-2 py-1 text-caption whitespace-nowrap text-background opacity-0 transition-[opacity,translate] duration-150 ease-out-quart group-has-focus-visible/hint:translate-y-0 group-has-focus-visible/hint:opacity-100 [@media(hover:hover)]:group-hover/hint:translate-y-0 [@media(hover:hover)]:group-hover/hint:opacity-100 [@media(hover:hover)]:group-hover/hint:delay-200"
      >
        {text}
      </span>
    </span>
  );
}
