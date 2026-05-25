'use client';

import * as React from 'react';

import { VisualizerHeader } from '@/components/VisualizerHeader';
import { getPresetsForAlgorithm, type VisualizerPreset } from '@/data/visualizer-presets';

import { DfsCanvas } from './DfsCanvas';

type DfsNode = {
  id: string;
  label: string;
  x: number;
  y: number;
};

type DfsEdge = {
  from: string;
  to: string;
};

const defaultNodes: DfsNode[] = [
  { id: '1', label: '1', x: 120, y: 100 },
  { id: '2', label: '2', x: 220, y: 50 },
  { id: '3', label: '3', x: 220, y: 150 },
];

const defaultEdges: DfsEdge[] = [
  { from: '1', to: '2' },
  { from: '1', to: '3' },
];

export function DfsVisualizer() {
  const presets = getPresetsForAlgorithm('dfs');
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
        title="Depth-first Search"
        subtitle="Explore depth-first traversal with a ready-made example preset."
        presets={presets}
        selectedPresetId={selectedPresetId}
        onPresetChange={setSelectedPresetId}
      />
      <div className="flex-1 p-4">
        <DfsCanvas nodes={nodes} edges={edges} startNodeId={startNodeId} />
      </div>
    </section>
  );
}
