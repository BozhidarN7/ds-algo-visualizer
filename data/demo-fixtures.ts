export type DemoStep<TState> = {
  label: string;
  annotation?: string;
  state: TState;
};

export type StackDemoState = {
  items: string[];
  operation: 'push' | 'pop';
  activeValue?: string;
};

export type QueueDemoState = {
  items: string[];
  operation: 'enqueue' | 'dequeue';
  activeValue?: string;
};

export type LinkedListDemoState = {
  values: string[];
  operation: 'insert' | 'delete';
  index: number;
  activeValue?: string;
};

export type TreeTraversalDemoState = {
  currentNode: string | null;
  visited: string[];
  frontier: string[];
};

export const stackDemoSteps: DemoStep<StackDemoState>[] = [
  {
    label: 'Start with an empty stack',
    annotation: 'The stack begins with no items.',
    state: {
      items: [],
      operation: 'push',
      activeValue: 'A',
    },
  },
  {
    label: 'Push A',
    annotation: 'A is added to the top of the stack.',
    state: {
      items: ['A'],
      operation: 'push',
      activeValue: 'A',
    },
  },
  {
    label: 'Push B',
    annotation: 'B is added on top of A.',
    state: {
      items: ['A', 'B'],
      operation: 'push',
      activeValue: 'B',
    },
  },
  {
    label: 'Pop B',
    annotation: 'B is removed from the top of the stack.',
    state: {
      items: ['A'],
      operation: 'pop',
      activeValue: 'B',
    },
  },
];

export const queueDemoSteps: DemoStep<QueueDemoState>[] = [
  {
    label: 'Start with an empty queue',
    annotation: 'The queue begins with no items.',
    state: {
      items: [],
      operation: 'enqueue',
      activeValue: '1',
    },
  },
  {
    label: 'Enqueue 1',
    annotation: '1 enters the queue at the back.',
    state: {
      items: ['1'],
      operation: 'enqueue',
      activeValue: '1',
    },
  },
  {
    label: 'Enqueue 2',
    annotation: '2 is placed behind 1.',
    state: {
      items: ['1', '2'],
      operation: 'enqueue',
      activeValue: '2',
    },
  },
  {
    label: 'Dequeue 1',
    annotation: '1 leaves the front of the queue first.',
    state: {
      items: ['2'],
      operation: 'dequeue',
      activeValue: '1',
    },
  },
];

export const linkedListDemoSteps: DemoStep<LinkedListDemoState>[] = [
  {
    label: 'Start with a single node list',
    annotation: 'A simple list keeps the example easy to follow.',
    state: {
      values: ['A'],
      operation: 'insert',
      index: 1,
      activeValue: 'B',
    },
  },
  {
    label: 'Insert B at index 1',
    annotation: 'B is inserted after A.',
    state: {
      values: ['A', 'B'],
      operation: 'insert',
      index: 1,
      activeValue: 'B',
    },
  },
  {
    label: 'Insert C at index 2',
    annotation: 'C is appended to the end of the list.',
    state: {
      values: ['A', 'B', 'C'],
      operation: 'insert',
      index: 2,
      activeValue: 'C',
    },
  },
  {
    label: 'Delete B at index 1',
    annotation: 'B is removed and the list reconnects.',
    state: {
      values: ['A', 'C'],
      operation: 'delete',
      index: 1,
      activeValue: 'B',
    },
  },
];

export const treeTraversalDemoSteps: DemoStep<TreeTraversalDemoState>[] = [
  {
    label: 'Start traversal at the root',
    annotation: 'The traversal begins at node A.',
    state: {
      currentNode: 'A',
      visited: [],
      frontier: ['A'],
    },
  },
  {
    label: 'Visit A and enqueue children',
    annotation: 'A is visited and its children are added to the frontier.',
    state: {
      currentNode: 'A',
      visited: ['A'],
      frontier: ['B', 'C'],
    },
  },
  {
    label: 'Visit B',
    annotation: 'B is processed next in traversal order.',
    state: {
      currentNode: 'B',
      visited: ['A', 'B'],
      frontier: ['C', 'D', 'E'],
    },
  },
  {
    label: 'Visit C',
    annotation: 'C is visited after B.',
    state: {
      currentNode: 'C',
      visited: ['A', 'B', 'C'],
      frontier: ['D', 'E'],
    },
  },
];
