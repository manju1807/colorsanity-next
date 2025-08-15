import React, { type ReactNode } from 'react';
import { TooltipProvider } from '../ui/tooltip';
import Footer from '../shared/Footer';
import Navbar from '../shared/Navbar';
import { Toaster } from '../ui/sonner';

const MainLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <TooltipProvider>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <Toaster position="bottom-right" richColors expand={true} />
      </div>
    </TooltipProvider>
  );
};

export default MainLayout;
