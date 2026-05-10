"use client";

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { bstPresets } from '@/data/visualizer-presets';

export default function BstVisualizer() {
  const [valueInput, setValueInput] = useState('50, 25, 75, 10, 35, 60, 90');

  const presetButtons = useMemo(
    () =>
      bstPresets.presets.map((preset) => (
        <Button
          key={preset.id}
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setValueInput(preset.values)}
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
          <span className="text-sm font-medium">{bstPresets.title}</span>
          {presetButtons}
        </div>
        <p className="text-xs text-muted-foreground">
          Load a preset or keep typing your own values below.
        </p>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium">Values</span>
        <input
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={valueInput}
          onChange={(event) => setValueInput(event.target.value)}
          placeholder="50, 25, 75, 10, 35, 60, 90"
        />
      </label>

      <div aria-label="bst-visualization" />
    </div>
  );
}
