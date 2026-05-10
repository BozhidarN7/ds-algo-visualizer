import { describe, expect, it } from 'vitest';

// NOTE:
// This test file is intentionally written to target pure step-generation helpers.
// If the repository currently exposes these helpers from different modules, adjust
// the import paths below to the actual source locations when wiring this in.
//
// The goal is to lock down the step sequences used by the visualizers without
// changing runtime UI behavior.

import { generateMergeSortSteps } from '../lib/algorithm-steps/merge-sort';
import { generateBfsSteps } from '../lib/algorithm-steps/bfs';
import { generateDfsSteps } from '../lib/algorithm-steps/dfs';

describe('algorithm step generation regression tests', () => {
  describe('merge sort', () => {
    it('returns no steps for empty input', () => {
      expect(generateMergeSortSteps([])).toEqual([]);
    });

    it('returns a stable sequence for already sorted input', () => {
      const steps = generateMergeSortSteps([1, 2, 3, 4]);

      expect(steps.length).toBeGreaterThan(0);
      expect(steps[steps.length - 1]).toMatchObject({
        array: [1, 2, 3, 4],
        sorted: true,
      });
    });

    it('produces a sequence that ends in sorted order for reversed input', () => {
      const steps = generateMergeSortSteps([4, 3, 2, 1]);

      expect(steps.length).toBeGreaterThan(0);
      expect(steps[steps.length - 1]).toMatchObject({
        array: [1, 2, 3, 4],
        sorted: true,
      });
    });
  });

  describe('breadth-first search', () => {
    it('visits nodes in expected BFS order for a representative graph', () => {
      const graph = {
        A: ['B', 'C'],
        B: ['D'],
        C: ['E'],
        D: [],
        E: [],
      };

      const steps = generateBfsSteps(graph, 'A');

      expect(steps.map((step) => step.current)).toEqual(['A', 'B', 'C', 'D', 'E']);
      expect(steps[steps.length - 1]).toMatchObject({
        visited: ['A', 'B', 'C', 'D', 'E'],
      });
    });
  });

  describe('depth-first search', () => {
    it('visits nodes in expected DFS order for a representative graph', () => {
      const graph = {
        A: ['B', 'C'],
        B: ['D'],
        C: ['E'],
        D: [],
        E: [],
      };

      const steps = generateDfsSteps(graph, 'A');

      expect(steps.map((step) => step.current)).toEqual(['A', 'B', 'D', 'C', 'E']);
      expect(steps[steps.length - 1]).toMatchObject({
        visited: ['A', 'B', 'D', 'C', 'E'],
      });
    });
  });
});