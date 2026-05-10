import * as React from 'react';
import { VisualizerHelpPanel, type VisualizerHelpPanelProps } from '@/components/VisualizerHelpPanel';

type VisualizerLayoutProps = {
  title: string;
  description: string;
  help?: VisualizerHelpPanelProps;
  children: React.ReactNode;
};

export function VisualizerLayout({ title, description, help, children }: VisualizerLayoutProps) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 md:px-6">
      <header className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">{description}</p>
      </header>

      {help ? <VisualizerHelpPanel {...help} /> : null}

      <div className="min-h-0">{children}</div>
    </div>
  );
}
