import { describe, expect, it } from 'vitest';
import { buildBst, inorderTraversal, postorderTraversal, preorderTraversal } from '../lib/algorithms/bst';
import { breadthFirstSearch, depthFirstSearch } from '../lib/algorithms/graph';
import { mergeSortWithSteps } from '../lib/algorithms/mergeSort';

describe('BST helpers', () => {
  it('inserts values into the expected tree shape and traversals', () => {
    const root = buildBst([8, 3, 10, 1, 6, 14, 4, 7, 13]);

    expect(preorderTraversal(root)).toEqual([8, 3, 1, 6, 4, 7, 10, 14, 13]);
    expect(inorderTraversal(root)).toEqual([1, 3, 4, 6, 7, 8, 10, 13, 14]);
    expect(postorderTraversal(root)).toEqual([1, 4, 7, 6, 3, 13, 14, 10, 8]);
  });
});

describe('graph traversal helpers', () => {
  const graph = {
    A: ['B', 'C'],
    B: ['D', 'E'],
    C: ['F'],
    D: [],
    E: ['F'],
    F: [],
  };

  it('produces breadth-first visit order', () => {
    expect(breadthFirstSearch(graph, 'A')).toEqual(['A', 'B', 'C', 'D', 'E', 'F']);
  });

  it('produces depth-first visit order', () => {
    expect(depthFirstSearch(graph, 'A')).toEqual(['A', 'B', 'D', 'E', 'F', 'C']);
  });
});

describe('merge sort helpers', () => {
  it('sorts values and records comparison/merge steps', () => {
    const { sorted, steps } = mergeSortWithSteps([5, 2, 4, 6, 1, 3]);

    expect(sorted).toEqual([1, 2, 3, 4, 5, 6]);
    expect(steps.length).toBeGreaterThan(0);
    expect(steps.some((step) => step.type === 'compare')).toBe(true);
    expect(steps.at(-1)).toMatchObject({ type: 'merge', array: [1, 2, 3, 4, 5, 6] });
  });
});
