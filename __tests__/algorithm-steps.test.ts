import { describe, expect, it } from 'vitest';

describe('algorithm step generators', () => {
  it('BFS emits the expected level-order visit sequence for a simple tree', () => {
    // Replace these imports with the repo's actual pure helpers if they live elsewhere.
    const { generateBfsSteps } = require('../lib/algorithms/bfs');

    const steps = generateBfsSteps({
      root: {
        value: 1,
        left: { value: 2, left: null, right: null },
        right: { value: 3, left: null, right: null },
      },
    });

    expect(steps.map((step: any) => step.currentValue)).toEqual([1, 2, 3]);
  });

  it('DFS emits depth-first preorder steps for a simple tree', () => {
    const { generateDfsSteps } = require('../lib/algorithms/dfs');

    const steps = generateDfsSteps({
      root: {
        value: 1,
        left: { value: 2, left: null, right: null },
        right: { value: 3, left: null, right: null },
      },
    });

    expect(steps.map((step: any) => step.currentValue)).toEqual([1, 2, 3]);
  });

  it('BST insertion handles empty input and duplicate values predictably', () => {
    const { buildBstSteps } = require('../lib/algorithms/bst');

    expect(buildBstSteps([])).toEqual([]);

    const duplicateSteps = buildBstSteps([5, 5]);
    expect(duplicateSteps.length).toBeGreaterThan(0);
  });

  it('merge sort emits sorted output and handles single-item input', () => {
    const { generateMergeSortSteps } = require('../lib/algorithms/merge-sort');

    expect(generateMergeSortSteps([7])).toEqual([{ array: [7], action: 'complete' }]);

    const steps = generateMergeSortSteps([3, 1, 2]);
    const finalStep = steps[steps.length - 1];
    expect(finalStep.array).toEqual([1, 2, 3]);
  });
});
