'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

type HelpItem = {
  label: string;
  description: string;
};

type ShortcutItem = {
  keys: string;
  description: string;
};

export type VisualizerHelpPanelProps = {
  title: string;
  description: string;
  controls: HelpItem[];
  shortcuts: ShortcutItem[];
};

export function VisualizerHelpPanel({ title, description, controls, shortcuts }: VisualizerHelpPanelProps) {
  return (
    <Card className="border-border/60 bg-background/80 shadow-sm">
      <CardHeader className="space-y-2 pb-3">
        <CardTitle className="text-base font-semibold">{title}</CardTitle>
        <p className="text-sm leading-6 text-muted-foreground">{description}</p>
      </CardHeader>
      <CardContent className="space-y-4 text-sm">
        <section aria-label="controls" className="space-y-2">
          <h3 className="font-medium">Controls</h3>
          <ul className="space-y-2">
            {controls.map((control) => (
              <li key={control.label} className="flex items-start gap-2 leading-6">
                <span className="min-w-24 shrink-0 font-medium">{control.label}:</span>
                <span className="text-muted-foreground">{control.description}</span>
              </li>
            ))}
          </ul>
        </section>

        <section aria-label="keyboard shortcuts" className="space-y-2">
          <h3 className="font-medium">Keyboard shortcuts</h3>
          <ul className="space-y-2">
            {shortcuts.map((shortcut) => (
              <li key={shortcut.keys} className="flex items-start gap-2 leading-6">
                <kbd className="min-w-20 shrink-0 rounded border bg-muted px-2 py-0.5 text-center text-xs font-semibold uppercase tracking-wide">
                  {shortcut.keys}
                </kbd>
                <span className="text-muted-foreground">{shortcut.description}</span>
              </li>
            ))}
          </ul>
        </section>
      </CardContent>
    </Card>
  );
}
