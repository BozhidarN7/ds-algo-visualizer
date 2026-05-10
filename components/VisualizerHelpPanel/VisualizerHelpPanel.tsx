"use client";

import { useState } from 'react';
import { HelpCircle } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { visualizerControlHelp } from '@/data/visualizer-controls-help';

export function VisualizerHelpPanel() {
  const [open, setOpen] = useState(false);

  return (
    <div className="w-full">
      <div className="mb-3 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-foreground">Need a quick guide?</h2>
          <p className="text-xs text-muted-foreground">
            Learn the core controls used throughout the visualizers.
          </p>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="gap-2"
          onClick={() => setOpen((current) => !current)}
          aria-expanded={open}
          aria-controls="visualizer-help-panel"
        >
          <HelpCircle className="h-4 w-4" />
          {open ? 'Hide help' : 'Show help'}
        </Button>
      </div>

      {open ? (
        <Card id="visualizer-help-panel" className="border-dashed">
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Visualizer controls</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            {visualizerControlHelp.map((item) => (
              <div key={item.label} className="rounded-md bg-muted/40 p-3">
                <div className="text-sm font-medium text-foreground">{item.label}</div>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      ) : null}
    </div>
  );
}
