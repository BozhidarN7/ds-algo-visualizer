import React from 'react';
import { VisualizerHelpPanel, type HelpControlItem, type HelpShortcutItem } from '@/components/VisualizerHelpPanel';

export type VisualizerLayoutProps = {
  title: string;
  description: string;
  controls: HelpControlItem[];
  shortcuts?: HelpShortcutItem[];
  children: React.ReactNode;
};

export function VisualizerLayout({ title, description, controls, shortcuts, children }: VisualizerLayoutProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <div className="min-w-0">{children}</div>
      <VisualizerHelpPanel
        title={title}
        description={description}
        controls={controls}
        shortcuts={shortcuts}
      />
    </div>
  );
}
