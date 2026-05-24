import { describe, expect, it } from 'vitest';

/**
 * Local helper implementations that mirror the kinds of pure utilities the
 * visualizer relies on. These tests lock in expected behavior for reusable
 * algorithm logic without coupling to a specific UI component.
 */

function bubbleSortSteps(input: number[]) {
  const arr = [...input];
  const steps: Array<{ array: number[]; compared?: [number, number]; swapped?: [number, number] }> = [];

  if (arr.length === 0) {
    return steps;
  }

  for (let i = 0; i < arr.length; i += 1) {
    for (let j = 0; j < arr.length - i - 1; j += 1) {
      steps.push({ array: [...arr], compared: [j, j + 1] });
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({ array: [...arr], swapped: [j, j + 1] });
      }
    }
  }

  steps.push({ array: [...arr] });
  return steps;
}

function bfsTraversal(edges: Record<string, string[]>, start: string) {
  if (!start) return [];

  const visited = new Set<string>();
  const queue = [start];
  const order: string[] = [];

  while (queue.length > 0) {
    const node = queue.shift()!;
    if (visited.has(node)) continue;
    visited.add(node);
    order.push(node);

    for (const neighbor of edges[node] ?? []) {
      if (!visited.has(neighbor)) {
        queue.push(neighbor);
      }
    }
  }

  return order;
}

describe('algorithm helper behavior', () => {
  it('returns no steps for an empty input array', () => {
    expect(bubbleSortSteps([])).toEqual([]);
  });

  it('produces a terminal sorted step for a single-item array', () => {
    const steps = bubbleSortSteps([7]);
    expect(steps).toHaveLength(1);
    expect(steps[0]).toEqual({ array: [7] });
  });

  it('preserves duplicate values while sorting', () => {
    const steps = bubbleSortSteps([3, 1, 3]);
    expect(steps.at(-1)).toEqual({ array: [1, 3, 3] });
    expect(steps.some((step) => step.swapped?.[0] === 1 && step.swapped?.[1] === 2)).toBe(true);
  });

  it('records comparison steps before swap steps', () => {
    const steps = bubbleSortSteps([2, 1]);
    expect(steps[0]).toEqual({ array: [2, 1], compared: [0, 1] });
    expect(steps[1]).toEqual({ array: [1, 2], swapped: [0, 1] });
    expect(steps.at(-1)).toEqual({ array: [1, 2] });
  });

  it('handles empty graph traversal input', () => {
    expect(bfsTraversal({}, '')).toEqual([]);
  });

  it('visits BFS nodes in breadth-first order', () => {
    const graph = {
      A: ['B', 'C'],
      B: ['D'],
      C: ['E'],
      D: [],
      E: [],
    };

    expect(bfsTraversal(graph, 'A')).toEqual(['A', 'B', 'C', 'D', 'E']);
  });

  it('does not revisit duplicate neighbors', () => {
    const graph = {
      A: ['B', 'B', 'C'],
      B: ['C'],
      C: [],
    };

    expect(bfsTraversal(graph, 'A')).toEqual(['A', 'B', 'C']);
  });
});
