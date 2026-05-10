import type { ReactNode } from 'react';

import VisualizerHeader from '@/components/VisualizerHeader';

type VisualizerLayoutProps = {
  walkthrough?: ReactNode;
  onRequestWalkthrough?: () => void;
  hasSeenWalkthrough?: boolean;
};

export default function VisualizerLayout({
  walkthrough,
  onRequestWalkthrough,
}: VisualizerLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <VisualizerHeader onOpenGettingStarted={onRequestWalkthrough} />
      <main className="mx-auto max-w-7xl px-4 py-6">{walkthrough}</main>
    </div>
  );
}
