'use client';

import { Link2, Redo2, Shuffle, Undo2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { HARMONIES, type Harmony } from '@/utils/palette';
import { VISIONS, type Vision } from './VisionFilters';

interface PaletteToolbarProps {
  harmony: Harmony;
  vision: Vision;
  canUndo: boolean;
  canRedo: boolean;
  onShuffle: () => void;
  onHarmonyChange: (harmony: Harmony) => void;
  onVisionChange: (vision: Vision) => void;
  onUndo: () => void;
  onRedo: () => void;
  onCopyLink: () => void;
}

export default function PaletteToolbar({
  harmony,
  vision,
  canUndo,
  canRedo,
  onShuffle,
  onHarmonyChange,
  onVisionChange,
  onUndo,
  onRedo,
  onCopyLink,
}: PaletteToolbarProps) {
  return (
    <div className="flex flex-wrap items-center gap-2 pb-4">
      <Button onClick={onShuffle}>
        <Shuffle className="turn-on-press" />
        Shuffle
      </Button>
      <Select value={harmony} onValueChange={(value) => onHarmonyChange(value as Harmony)}>
        <SelectTrigger
          aria-label="Color harmony"
          className="min-w-52 max-sm:order-1 max-sm:basis-full"
        >
          <span className="text-muted-foreground">Harmony</span>
          <span className="mr-auto">
            <SelectValue />
          </span>
        </SelectTrigger>
        <SelectContent>
          {Object.keys(HARMONIES).map((name) => (
            <SelectItem key={name} value={name}>
              {name}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
      <div className="flex max-sm:ml-auto">
        <Button variant="ghost" size="icon" aria-label="Undo" disabled={!canUndo} onClick={onUndo}>
          <Undo2 />
        </Button>
        <Button variant="ghost" size="icon" aria-label="Redo" disabled={!canRedo} onClick={onRedo}>
          <Redo2 />
        </Button>
      </div>
      <div className="flex gap-2 max-sm:order-2 max-sm:basis-full md:ml-auto">
        <Select value={vision} onValueChange={(value) => onVisionChange(value as Vision)}>
          <SelectTrigger aria-label="Color vision" className="min-w-0 sm:min-w-44 max-sm:flex-1">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(VISIONS).map(([value, name]) => (
              <SelectItem key={value} value={value}>
                {name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Button variant="outline" onClick={onCopyLink}>
          <Link2 />
          Copy link
        </Button>
      </div>
    </div>
  );
}
