export type VisualizerPresetId = 'bfs-basic' | 'dfs-basic' | 'binary-search-basic';

export type VisualizerPresetCategory = 'graph' | 'array';

export interface VisualizerPreset {
  id: VisualizerPresetId;
  name: string;
  description: string;
  category: VisualizerPresetCategory;
  algorithm: 'bfs' | 'dfs' | 'binary-search';
  graph?: {
    nodes: Array<{ id: string; label: string; x: number; y: number }>;
    edges: Array<{ from: string; to: string }>;
    startNodeId?: string;
    targetNodeId?: string;
  };
  array?: {
    values: number[];
    targetValue?: number;
    lowIndex?: number;
    highIndex?: number;
    midIndex?: number;
  };
}

export const VISUALIZER_PRESETS: VisualizerPreset[] = [
  {
    id: 'bfs-basic',
    name: 'BFS starter graph',
    description: 'A small connected graph with a highlighted start node for breadth-first traversal.',
    category: 'graph',
    algorithm: 'bfs',
    graph: {
      startNodeId: 'A',
      nodes: [
        { id: 'A', label: 'A', x: 120, y: 80 },
        { id: 'B', label: 'B', x: 220, y: 40 },
        { id: 'C', label: 'C', x: 220, y: 120 },
        { id: 'D', label: 'D', x: 320, y: 40 },
        { id: 'E', label: 'E', x: 320, y: 120 },
      ],
      edges: [
        { from: 'A', to: 'B' },
        { from: 'A', to: 'C' },
        { from: 'B', to: 'D' },
        { from: 'C', to: 'E' },
      ],
    },
  },
  {
    id: 'dfs-basic',
    name: 'DFS starter graph',
    description: 'A branching graph that shows depth-first exploration paths clearly.',
    category: 'graph',
    algorithm: 'dfs',
    graph: {
      startNodeId: '1',
      nodes: [
        { id: '1', label: '1', x: 120, y: 100 },
        { id: '2', label: '2', x: 220, y: 50 },
        { id: '3', label: '3', x: 220, y: 150 },
        { id: '4', label: '4', x: 320, y: 30 },
        { id: '5', label: '5', x: 320, y: 90 },
        { id: '6', label: '6', x: 320, y: 170 },
      ],
      edges: [
        { from: '1', to: '2' },
        { from: '1', to: '3' },
        { from: '2', to: '4' },
        { from: '2', to: '5' },
        { from: '3', to: '6' },
      ],
    },
  },
  {
    id: 'binary-search-basic',
    name: 'Binary search starter array',
    description: 'A sorted array with a target value and midpoint indices preconfigured.',
    category: 'array',
    algorithm: 'binary-search',
    array: {
      values: [3, 8, 12, 19, 27, 34, 42, 56],
      targetValue: 27,
      lowIndex: 0,
      highIndex: 7,
      midIndex: 4,
    },
  },
];

export const VISUALIZER_PRESET_MAP = VISUALIZER_PRESETS.reduce<Record<VisualizerPresetId, VisualizerPreset>>(
  (acc, preset) => {
    acc[preset.id] = preset;
    return acc;
  },
  {} as Record<VisualizerPresetId, VisualizerPreset>,
);

export function getPresetsForAlgorithm(algorithm: VisualizerPreset['algorithm']) {
  return VISUALIZER_PRESETS.filter((preset) => preset.algorithm === algorithm);
}
