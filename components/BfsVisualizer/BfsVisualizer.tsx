'use client';

import * as React from 'react';

import { VisualizerHeader } from '@/components/VisualizerHeader';
import { getPresetsForAlgorithm, type VisualizerPreset } from '@/data/visualizer-presets';

import { BfsCanvas } from './BfsCanvas';

type BfsNode = {
  id: string;
  label: string;
  x: number;
  y: number;
};

type BfsEdge = {
  from: string;
  to: string;
};

const defaultNodes: BfsNode[] = [
  { id: 'A', label: 'A', x: 120, y: 80 },
  { id: 'B', label: 'B', x: 220, y: 40 },
  { id: 'C', label: 'C', x: 220, y: 120 },
];

const defaultEdges: BfsEdge[] = [
  { from: 'A', to: 'B' },
  { from: 'A', to: 'C' },
];

export function BfsVisualizer() {
  const presets = getPresetsForAlgorithm('bfs');
  const [selectedPresetId, setSelectedPresetId] = React.useState<string>(presets[0]?.id ?? '');
  const selectedPreset = React.useMemo<VisualizerPreset | undefined>(
    () => presets.find((preset) => preset.id === selectedPresetId),
    [presets, selectedPresetId],
  );

  const nodes = selectedPreset?.graph?.nodes ?? defaultNodes;
  const edges = selectedPreset?.graph?.edges ?? defaultEdges;
  const startNodeId = selectedPreset?.graph?.startNodeId ?? defaultNodes[0].id;

  return (
    <section className="flex h-full flex-col">
      <VisualizerHeader
        title="Breadth-first Search"
        subtitle="Explore level-by-level traversal with a ready-made example preset."
        presets={presets}
        selectedPresetId={selectedPresetId}
        onPresetChange={setSelectedPresetId}
      />
      <div className="flex-1 p-4">
        <BfsCanvas nodes={nodes} edges={edges} startNodeId={startNodeId} />
      </div>
    </section>
  );
}
