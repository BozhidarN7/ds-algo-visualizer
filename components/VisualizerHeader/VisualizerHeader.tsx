import { HelpCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';

type VisualizerHeaderProps = {
  onOpenGettingStarted?: () => void;
};

export default function VisualizerHeader({ onOpenGettingStarted }: VisualizerHeaderProps) {
  return (
    <header className="flex items-center justify-between gap-4 border-b px-4 py-3">
      <div>
        <h1 className="text-xl font-semibold">DS Algo Visualizer</h1>
        <p className="text-sm text-muted-foreground">
          Explore algorithms step-by-step with interactive controls.
        </p>
      </div>

      <Button
        type="button"
        variant="outline"
        onClick={onOpenGettingStarted}
        aria-label="Open getting started walkthrough"
      >
        <HelpCircle className="mr-2 h-4 w-4" />
        Getting started
      </Button>
    </header>
  );
}
