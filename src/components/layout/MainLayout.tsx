import type { ReactNode } from 'react';
import Footer from '../shared/Footer';
import Navbar from '../shared/Navbar';
import { Toaster } from '../ui/sonner';
import { TooltipProvider } from '../ui/tooltip';

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider>
      <div className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only rounded-md bg-primary px-4 py-2 text-label text-primary-foreground focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" tabIndex={-1} className="flex flex-1 flex-col outline-none">
          {children}
        </main>
        <Footer />
        <Toaster position="bottom-right" />
      </div>
    </TooltipProvider>
  );
}
