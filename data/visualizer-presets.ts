export type VisualizerPreset = {
  id: string;
  label: string;
  description: string;
  values: string;
};

export type VisualizerPresetGroup = {
  title: string;
  presets: VisualizerPreset[];
};

export const bstPresets: VisualizerPresetGroup = {
  title: 'BST presets',
  presets: [
    {
      id: 'balanced-tree',
      label: 'Balanced Tree',
      description: 'A small balanced set that produces a compact tree.',
      values: '50, 25, 75, 10, 35, 60, 90',
    },
    {
      id: 'right-skewed-tree',
      label: 'Right-Skewed Tree',
      description: 'Ascending values to show a degenerate tree.',
      values: '10, 20, 30, 40, 50, 60',
    },
    {
      id: 'search-friendly-tree',
      label: 'Search Practice',
      description: 'A mix of nodes that makes traversal and search clearer.',
      values: '40, 20, 60, 10, 30, 50, 70, 25, 65',
    },
  ],
};

export const bfsPresets: VisualizerPresetGroup = {
  title: 'BFS presets',
  presets: [
    {
      id: 'small-graph',
      label: 'Small Graph',
      description: 'A compact graph with several branches.',
      values: 'A-B, A-C, B-D, B-E, C-F',
    },
    {
      id: 'layered-graph',
      label: 'Layered Graph',
      description: 'A graph that demonstrates level-by-level traversal.',
      values: '1-2, 1-3, 2-4, 2-5, 3-6, 3-7',
    },
    {
      id: 'wide-graph',
      label: 'Wide Graph',
      description: 'A broader neighborhood to make queue behavior visible.',
      values: 'Home-A, Home-B, Home-C, A-D, A-E, B-F, C-G',
    },
  ],
};

export const dfsPresets: VisualizerPresetGroup = {
  title: 'DFS presets',
  presets: [
    {
      id: 'deep-branch',
      label: 'Deep Branch',
      description: 'A graph that encourages a long recursive path.',
      values: 'A-B, B-C, C-D, D-E, B-F, F-G',
    },
    {
      id: 'balanced-graph',
      label: 'Balanced Graph',
      description: 'A graph with multiple branches for backtracking practice.',
      values: '1-2, 1-3, 2-4, 2-5, 3-6, 3-7',
    },
    {
      id: 'cycle-demo',
      label: 'Cycle Demo',
      description: 'Shows why visited tracking matters in DFS.',
      values: 'A-B, B-C, C-A, C-D',
    },
  ],
};

export const mergeSortPresets: VisualizerPresetGroup = {
  title: 'Merge Sort presets',
  presets: [
    {
      id: 'nearly-sorted-array',
      label: 'Nearly Sorted Array',
      description: 'Useful for observing small merges and swaps.',
      values: '3, 4, 5, 1, 2, 6, 7, 8',
    },
    {
      id: 'reversed-array',
      label: 'Reversed Array',
      description: 'A worst-case style example for visual comparison.',
      values: '8, 7, 6, 5, 4, 3, 2, 1',
    },
    {
      id: 'mixed-array',
      label: 'Mixed Array',
      description: 'A varied array with different merge outcomes.',
      values: '12, 4, 19, 8, 2, 15, 6, 10',
    },
  ],
};
