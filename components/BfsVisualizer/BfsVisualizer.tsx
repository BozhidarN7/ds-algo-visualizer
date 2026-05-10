"use client";

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { bfsPresets } from '@/data/visualizer-presets';

export default function BfsVisualizer() {
  const [graphInput, setGraphInput] = useState('A-B, A-C, B-D, B-E, C-F');

  const presetButtons = useMemo(
    () =>
      bfsPresets.presets.map((preset) => (
        <Button
          key={preset.id}
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setGraphInput(preset.values)}
          title={preset.description}
        >
          {preset.label}
        </Button>
      )),
    [],
  );

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-sm font-medium">{bfsPresets.title}</span>
          {presetButtons}
        </div>
        <p className="text-xs text-muted-foreground">
          Pick an example graph or edit the edges manually.
        </p>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium">Edges</span>
        <input
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={graphInput}
          onChange={(event) => setGraphInput(event.target.value)}
          placeholder="A-B, A-C, B-D, B-E, C-F"
        />
      </label>

      <div aria-label="bfs-visualization" />
    </div>
  );
}
