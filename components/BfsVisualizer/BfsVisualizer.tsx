import { useMemo, useState } from 'react';

type BfsVisualizerProps = {
  isPlaying?: boolean;
  canStep?: boolean;
  onPlayPause?: () => void;
  onStep?: () => void;
  onReset?: () => void;
};

export function BfsVisualizer({
  isPlaying: controlledIsPlaying,
  canStep = true,
  onPlayPause,
  onStep,
  onReset,
}: BfsVisualizerProps) {
  const [internalIsPlaying, setInternalIsPlaying] = useState(false);

  const isPlaying = controlledIsPlaying ?? internalIsPlaying;

  const controls = useMemo(
    () => ({
      handlePlayPause: () => {
        setInternalIsPlaying((current) => !current);
        onPlayPause?.();
      },
      handleStep: () => {
        if (isPlaying || !canStep) return;
        onStep?.();
      },
      handleReset: () => {
        setInternalIsPlaying(false);
        onReset?.();
      },
    }),
    [canStep, isPlaying, onPlayPause, onReset, onStep]
  );

  return (
    <div>
      <div role="group" aria-label="BFS playback controls">
        <button type="button" onClick={controls.handlePlayPause} aria-pressed={isPlaying}>
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button type="button" onClick={controls.handleStep} disabled={isPlaying || !canStep}>
          Step
        </button>
        <button type="button" onClick={controls.handleReset}>
          Reset
        </button>
      </div>
    </div>
  );
}

export default BfsVisualizer;
