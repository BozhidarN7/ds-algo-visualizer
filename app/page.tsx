import { useEffect, useMemo, useState } from 'react';

import VisualizerLayout from '@/components/VisualizerLayout';
import { createGettingStartedWalkthrough } from '@/data/visualizer-onboarding';

export default function Home({
  openGettingStartedWalkthrough,
}: {
  openGettingStartedWalkthrough?: () => void;
}) {
  const [hasSeenWalkthrough, setHasSeenWalkthrough] = useState(false);

  const walkthrough = useMemo(() => createGettingStartedWalkthrough(), []);

  useEffect(() => {
    const key = 'ds-algo-visualizer-walkthrough-seen';
    const seen = window.localStorage.getItem(key) === 'true';
    setHasSeenWalkthrough(seen);

    if (!seen) {
      openGettingStartedWalkthrough?.();
      window.localStorage.setItem(key, 'true');
    }
  }, [openGettingStartedWalkthrough]);

  return (
    <VisualizerLayout
      walkthrough={walkthrough}
      onRequestWalkthrough={openGettingStartedWalkthrough}
      hasSeenWalkthrough={hasSeenWalkthrough}
    />
  );
}
