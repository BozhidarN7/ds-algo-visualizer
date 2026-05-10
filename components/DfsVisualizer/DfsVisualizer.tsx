"use client";

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { dfsPresets } from '@/data/visualizer-presets';

export default function DfsVisualizer() {
  const [graphInput, setGraphInput] = useState('A-B, B-C, C-D, D-E, B-F, F-G');

  const presetButtons = useMemo(
    () =>
      dfsPresets.presets.map((preset) => (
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
          <span className="text-sm font-medium">{dfsPresets.title}</span>
          {presetButtons}
        </div>
        <p className="text-xs text-muted-foreground">
          Start with a preset graph or enter your own edges.
        </p>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium">Edges</span>
        <input
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={graphInput}
          onChange={(event) => setGraphInput(event.target.value)}
          placeholder="A-B, B-C, C-D, D-E"
        />
      </label>

      <div aria-label="dfs-visualization" />
    </div>
  );
}
