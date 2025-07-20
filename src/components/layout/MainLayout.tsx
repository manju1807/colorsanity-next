import React, { type ReactNode } from 'react';
import { TooltipProvider } from '../ui/tooltip';
import Footer from '../shared/Footer';
import Navbar from '../shared/Navbar';

const MainLayout: React.FC<{ children: ReactNode }> = ({ children }) => {
  return (
    <TooltipProvider>
      <div className="min-h-screen flex flex-col bg-background text-foreground">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </div>
    </TooltipProvider>
  );
};

export default MainLayout;
