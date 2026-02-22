import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

type BfsControlsProps = {
  startNode: string;
  onStartNodeChange: (value: string) => void;
  onRun: () => void;
  speed: number;
  onSpeedChange: (value: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onStep: () => void;
  onReset: () => void;
  isPlaybackDisabled?: boolean;
};

export default function BfsControls({
  startNode,
  onStartNodeChange,
  onRun,
  speed,
  onSpeedChange,
  isPlaying,
  onTogglePlay,
  onStep,
  onReset,
  isPlaybackDisabled = false,
}: BfsControlsProps) {
  return (
    <Card className="flex flex-col gap-6 border-border/70 p-6" data-tour="visualizer-controls">
      <div className="flex flex-col gap-2">
        <label className="text-sm font-semibold">Start node</label>
        <input
          value={startNode}
          onChange={(event) => {
            onStartNodeChange(event.target.value);
          }}
          className="h-10 rounded-xl border border-border/70 bg-background px-3 text-sm"
          placeholder="Enter node label"
        />
      </div>

      <div className="flex flex-wrap gap-3">
        <Button onClick={onRun}>Run BFS</Button>
        <Button variant="outline" onClick={onReset}>
          Reset
        </Button>
      </div>

      <div className="flex flex-col gap-3" data-tour="visualizer-playback">
        <div className="flex items-center justify-between text-sm">
          <span className="font-semibold">Playback speed</span>
          <span className="text-muted-foreground">{speed} ms</span>
        </div>
        <input
          type="range"
          min={200}
          max={1200}
          step={100}
          value={speed}
          onChange={(event) => {
            onSpeedChange(Number(event.target.value));
          }}
          className="h-2 w-full accent-foreground"
          disabled={isPlaybackDisabled}
        />
        <div className="flex flex-wrap gap-3">
          <Button variant="secondary" onClick={onTogglePlay} disabled={isPlaybackDisabled}>
            {isPlaying ? 'Pause' : 'Play'}
          </Button>
          <Button variant="outline" onClick={onStep} disabled={isPlaybackDisabled}>
            Step
          </Button>
          <Button variant="ghost" onClick={onReset} disabled={isPlaybackDisabled}>
            Reset
          </Button>
        </div>
      </div>
    </Card>
  );
}
