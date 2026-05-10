"use client";

import { HelpCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import ThemeToggle from '@/components/ThemeToggle';

type VisualizerHeaderProps = {
  title: string;
  subtitle?: string;
  onOpenOnboarding?: () => void;
};

export default function VisualizerHeader({ title, subtitle, onOpenOnboarding }: VisualizerHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 border-b bg-background/80 px-4 py-3 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="min-w-0">
        <h1 className="truncate text-lg font-semibold">{title}</h1>
        {subtitle ? <p className="truncate text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>

      <div className="flex items-center gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={onOpenOnboarding}
          aria-label="Open getting started walkthrough"
        >
          <HelpCircle className="mr-2 h-4 w-4" />
          Help
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
