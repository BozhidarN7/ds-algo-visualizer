import { describe, expect, it } from 'vitest';
import { bfsPresets, bstPresets, dfsPresets, mergeSortPresets } from '@/data/visualizer-presets';

describe('visualizer presets', () => {
  it('exposes BST presets', () => {
    expect(bstPresets.presets.map((preset) => preset.label)).toEqual([
      'Balanced Tree',
      'Right-Skewed Tree',
      'Search Practice',
    ]);
  });

  it('exposes BFS presets', () => {
    expect(bfsPresets.presets.map((preset) => preset.label)).toEqual([
      'Small Graph',
      'Layered Graph',
      'Wide Graph',
    ]);
  });

  it('exposes DFS presets', () => {
    expect(dfsPresets.presets.map((preset) => preset.label)).toEqual([
      'Deep Branch',
      'Balanced Graph',
      'Cycle Demo',
    ]);
  });

  it('exposes Merge Sort presets', () => {
    expect(mergeSortPresets.presets.map((preset) => preset.label)).toEqual([
      'Nearly Sorted Array',
      'Reversed Array',
      'Mixed Array',
    ]);
  });
});
