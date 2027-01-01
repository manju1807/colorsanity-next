import type { ReactNode } from 'react';
import Footer from '../shared/Footer';
import LazyToaster from '../shared/LazyToaster';
import Navbar from '../shared/Navbar';
import SmoothScroll from '../shared/SmoothScroll';

export default function MainLayout({ children }: { children: ReactNode }) {
  return (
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
      <LazyToaster />
      <SmoothScroll />
    </div>
  );
}
