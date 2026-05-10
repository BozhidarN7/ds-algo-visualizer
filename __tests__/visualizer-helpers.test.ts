import { describe, expect, it } from 'vitest';

import { bfsCode } from '../data/bfs-code';
import { dfsCode } from '../data/dfs-code';
import { mergeSortCode } from '../data/merge-sort-code';
import { bstCode } from '../data/bst-code';

/**
 * These tests intentionally focus on stable, non-UI data structures that power
 * the visualizers. They verify that the educational examples remain present and
 * structurally consistent without depending on rendering details.
 */

describe('visualizer source data', () => {
  it('exposes BFS code with the expected educational structure', () => {
    expect(Array.isArray(bfsCode)).toBe(true);
    expect(bfsCode.length).toBeGreaterThan(0);

    const source = bfsCode.join('\n');
    expect(source).toContain('queue');
    expect(source).toContain('visited');
  });

  it('exposes DFS code with the expected educational structure', () => {
    expect(Array.isArray(dfsCode)).toBe(true);
    expect(dfsCode.length).toBeGreaterThan(0);

    const source = dfsCode.join('\n');
    expect(source).toContain('visited');
    expect(source).toContain('stack');
  });

  it('exposes merge sort code with recursive splitting and merging concepts', () => {
    expect(Array.isArray(mergeSortCode)).toBe(true);
    expect(mergeSortCode.length).toBeGreaterThan(0);

    const source = mergeSortCode.join('\n');
    expect(source).toContain('merge');
    expect(source).toContain('mid');
  });

  it('exposes BST code with insert/search behavior', () => {
    expect(Array.isArray(bstCode)).toBe(true);
    expect(bstCode.length).toBeGreaterThan(0);

    const source = bstCode.join('\n');
    expect(source).toContain('insert');
    expect(source).toContain('search');
  });
});
