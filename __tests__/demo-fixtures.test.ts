import { describe, expect, it } from 'vitest';
import {
  linkedListDemoSteps,
  queueDemoSteps,
  stackDemoSteps,
  treeTraversalDemoSteps,
} from '../data/demo-fixtures';

describe('demo fixtures', () => {
  it('provide stable stack demo steps', () => {
    expect(stackDemoSteps.map((step) => step.label)).toEqual([
      'Start with an empty stack',
      'Push A',
      'Push B',
      'Pop B',
    ]);
    expect(stackDemoSteps.every((step) => typeof step.annotation === 'string')).toBe(true);
  });

  it('provide stable queue demo steps', () => {
    expect(queueDemoSteps.map((step) => step.state.items.join(','))).toEqual([
      '',
      '1',
      '1,2',
      '2',
    ]);
    expect(queueDemoSteps[3].state.operation).toBe('dequeue');
  });

  it('provide stable linked list demo steps', () => {
    expect(linkedListDemoSteps[0].state.values).toEqual(['A']);
    expect(linkedListDemoSteps[3].state.values).toEqual(['A', 'C']);
    expect(linkedListDemoSteps[3].state.operation).toBe('delete');
  });

  it('provide stable tree traversal demo steps', () => {
    expect(treeTraversalDemoSteps[0].state.currentNode).toBe('A');
    expect(treeTraversalDemoSteps[2].state.visited).toEqual(['A', 'B']);
    expect(treeTraversalDemoSteps[3].state.frontier).toEqual(['D', 'E']);
  });
});
