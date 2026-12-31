'use client';

import { ChevronDownIcon } from 'lucide-react';
import { useEffect, useState } from 'react';
import ColorPalette from '@/components/customs/ColorPalette';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import TintColors from '@/constants/data/tints.json';

type ColorFormat = 'hex' | 'rgb' | 'hsl' | 'oklch';
type DropdownSide = 'left' | 'right' | 'top' | 'bottom';
type DropdownAlign = 'start' | 'center' | 'end';

export default function TintsPage() {
  // Simple format state
  const [selectedFormat, setSelectedFormat] = useState<ColorFormat>('hex');

  // Reactive props for dropdown positioning
  const [dropdownSide, setDropdownSide] = useState<DropdownSide>('right');
  const [dropdownAlign, setDropdownAlign] = useState<DropdownAlign>('start');
  const [dropdownSideOffset, setDropdownSideOffset] = useState(5);

  // Update position on mount and window resize
  useEffect(() => {
    // Function to update dropdown position based on screen size
    const updateDropdownPosition = () => {
      if (window.innerWidth < 768) {
        setDropdownSide('left'); // Position dropdown to the left on small screens
        setDropdownAlign('start');
        setDropdownSideOffset(10); // Add some spacing
      } else {
        setDropdownSide('right'); // Default to right on larger screens
        setDropdownAlign('start');
        setDropdownSideOffset(5);
      }
    };
    updateDropdownPosition();
    window.addEventListener('resize', updateDropdownPosition);

    return () => {
      window.removeEventListener('resize', updateDropdownPosition);
    };
  }, []);

  return (
    <div className="w-full min-h-screen bg-background overflow-x-hidden">
      {/* Main Content Container */}
      <div className="flex-1 flex flex-col max-w-7xl mx-auto px-4 md:px-6 py-12 w-full relative">
        {/* Header Section */}
        <div className="flex flex-col items-center gap-4 mb-8">
          <h1 className="text-5xl font-extrabold tracking-tight text-center">Tints Collections</h1>
          <p className="text-sm text-center max-w-md">
            Discover our handpicked selection of tints and shades to elevate your designs
          </p>
          <p className="text-xs">Made with ❤️ by Manjunath R</p>
        </div>

        {/* Format Selector */}
        <div className="flex justify-end mb-8 relative">
          <DropdownMenu modal={false}>
            <DropdownMenuTrigger className="flex items-center gap-2 px-4 py-2 text-sm border rounded-md bg-background hover:bg-background/50 transition-colors duration-200">
              {selectedFormat.toUpperCase()}
              <ChevronDownIcon className="h-4 w-4" />
            </DropdownMenuTrigger>
            <DropdownMenuContent
              className="w-48"
              side={dropdownSide}
              align={dropdownAlign}
              sideOffset={dropdownSideOffset}
              collisionPadding={10}
            >
              <DropdownMenuLabel>Color Format</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={() => setSelectedFormat('hex')} className="cursor-pointer">
                HEX
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedFormat('rgb')} className="cursor-pointer">
                RGB
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setSelectedFormat('hsl')} className="cursor-pointer">
                HSL
              </DropdownMenuItem>
              <DropdownMenuItem
                onClick={() => setSelectedFormat('oklch')}
                className="cursor-pointer"
              >
                OKLCH
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Color Palette Container */}
        <div className="w-full">
          <ColorPalette colors={TintColors} format={selectedFormat} />
        </div>
      </div>
    </div>
  );
}
