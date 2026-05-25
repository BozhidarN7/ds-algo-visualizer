import { describe, expect, it } from 'vitest';

import { getPresetsForAlgorithm, VISUALIZER_PRESETS } from '@/data/visualizer-presets';

describe('visualizer presets', () => {
  it('exposes BFS, DFS, and binary search presets', () => {
    const algorithms = new Set(VISUALIZER_PRESETS.map((preset) => preset.algorithm));

    expect(algorithms.has('bfs')).toBe(true);
    expect(algorithms.has('dfs')).toBe(true);
    expect(algorithms.has('binary-search')).toBe(true);
  });

  it('returns only presets for the requested algorithm', () => {
    const bfsPresets = getPresetsForAlgorithm('bfs');
    const dfsPresets = getPresetsForAlgorithm('dfs');
    const binarySearchPresets = getPresetsForAlgorithm('binary-search');

    expect(bfsPresets.every((preset) => preset.algorithm === 'bfs')).toBe(true);
    expect(dfsPresets.every((preset) => preset.algorithm === 'dfs')).toBe(true);
    expect(binarySearchPresets.every((preset) => preset.algorithm === 'binary-search')).toBe(true);
  });

  it('provides representative demo data for graph and array visualizations', () => {
    const bfsPreset = VISUALIZER_PRESETS.find((preset) => preset.id === 'bfs-basic');
    const binaryPreset = VISUALIZER_PRESETS.find((preset) => preset.id === 'binary-search-basic');

    expect(bfsPreset?.graph?.nodes.length).toBeGreaterThan(0);
    expect(bfsPreset?.graph?.edges.length).toBeGreaterThan(0);
    expect(binaryPreset?.array?.values.length).toBeGreaterThan(0);
    expect(binaryPreset?.array?.targetValue).toBeDefined();
  });
});
