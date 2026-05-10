"use client";

import { useMemo, useState } from 'react';
import { Button } from '@/components/ui/button';
import { mergeSortPresets } from '@/data/visualizer-presets';

export default function MergeSortVisualizer() {
  const [arrayInput, setArrayInput] = useState('3, 4, 5, 1, 2, 6, 7, 8');

  const presetButtons = useMemo(
    () =>
      mergeSortPresets.presets.map((preset) => (
        <Button
          key={preset.id}
          type="button"
          variant="outline"
          size="sm"
          onClick={() => setArrayInput(preset.values)}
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
          <span className="text-sm font-medium">{mergeSortPresets.title}</span>
          {presetButtons}
        </div>
        <p className="text-xs text-muted-foreground">
          Use a preset array or type your own comma-separated values.
        </p>
      </div>

      <label className="block space-y-2">
        <span className="text-sm font-medium">Array</span>
        <input
          className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
          value={arrayInput}
          onChange={(event) => setArrayInput(event.target.value)}
          placeholder="3, 4, 5, 1, 2, 6, 7, 8"
        />
      </label>

      <div aria-label="merge-sort-visualization" />
    </div>
  );
}
