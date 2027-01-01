import type { ReactNode } from 'react';

interface PageHeaderProps {
  title: string;
  description: string;
  children?: ReactNode;
}

/** The opening of every inner page: title and one line on the left, page actions on the right. */
export default function PageHeader({ title, description, children }: PageHeaderProps) {
  return (
    <div className="flex flex-col gap-5 pt-10 pb-8 md:flex-row md:items-end md:justify-between md:pt-14">
      <div className="reveal-intro max-w-2xl">
        <h1 className="text-title">{title}</h1>
        <p className="mt-2.5 text-lead text-muted-foreground">{description}</p>
      </div>
      {children && <div className="reveal flex flex-wrap items-center gap-2">{children}</div>}
    </div>
  );
}
