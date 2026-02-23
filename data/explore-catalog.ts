import { bfsFullSource } from './bfs-code';
import { bstFullSource } from './bst-code';
import { dfsFullSource } from './dfs-code';
import { mergeSortFullSource } from './merge-sort-code';

export type ExploreCatalogEntryStatus = 'live' | 'coming-soon';

export type ExploreCatalogEntry = {
  title: string;
  description: string;
  route: string;
  status: ExploreCatalogEntryStatus;
  tags?: string[];
  learnMore?: {
    summary: string;
    keyPoints: string[];
    operations: Array<{ label: string; detail: string }>;
    complexity: Array<{ label: string; detail: string }>;
    references?: Array<{ label: string; href: string }>;
  };
  presets?: Array<{
    id: string;
    title: string;
    description: string;
    values?: number[];
    graph?: {
      nodes: Array<{ id: string; label: string; x: number; y: number }>;
      edges: Array<{ id: string; source: string; target: string }>;
    };
    startNodeLabel?: string;
    code: string;
  }>;
};

export type ExploreCatalogCategory = {
  title: string;
  description: string;
  entries: ExploreCatalogEntry[];
};

const exploreCatalog: ExploreCatalogCategory[] = [
  {
    title: 'Trees',
    description: 'Interactive data structures that model hierarchy and ordered data.',
    entries: [
      {
        title: 'Binary Search Tree (BST)',
        description: 'Insert, delete, and traverse nodes while watching the tree rebalance itself.',
        route: '/bst',
        status: 'live',
        tags: ['tree'],
        learnMore: {
          summary:
            'Binary search trees keep values ordered so every lookup, insert, and delete follows a predictable path from the root.',
          keyPoints: [
            'Left subtree values are smaller than the node; right subtree values are larger.',
            'Traversal order reveals sorted output (in-order) or root-first paths (pre/post).',
            'Tree shape determines performance, so balanced trees stay fast.',
          ],
          operations: [
            { label: 'Insert', detail: 'Walk left/right until an empty child is found.' },
            { label: 'Search', detail: 'Compare and move down one branch at a time.' },
            {
              label: 'Delete',
              detail: 'Replace node with child or in-order successor, then rewire links.',
            },
          ],
          complexity: [
            { label: 'Average', detail: 'O(log n) for search/insert/delete when balanced.' },
            { label: 'Worst case', detail: 'O(n) when the tree becomes a chain.' },
            { label: 'Traversal', detail: 'O(n) to visit every node.' },
          ],
          references: [
            {
              label: 'BST basics (Wikipedia)',
              href: 'https://en.wikipedia.org/wiki/Binary_search_tree',
            },
          ],
        },
        presets: [
          {
            id: 'balanced',
            title: 'Balanced starter',
            description: 'A symmetric tree with even depth for quick lookups.',
            values: [8, 4, 12, 2, 6, 10, 14],
            code: `${bstFullSource}

export function run(tree) {
  const traversal = traverseBst(tree, 'in-order');
  return traversal.events;
}`,
          },
          {
            id: 'skewed',
            title: 'Skewed chain',
            description: 'Ascending inserts create a degenerate, list-like tree.',
            values: [2, 4, 6, 8, 10, 12, 14],
            code: `${bstFullSource}

export function run(tree) {
  const traversal = traverseBst(tree, 'pre-order');
  return traversal.events;
}`,
          },
          {
            id: 'random',
            title: 'Random mix',
            description: 'A deterministic random-looking set to compare shapes.',
            values: [9, 3, 11, 1, 6, 13, 4],
            code: `${bstFullSource}

export function run(tree) {
  const traversal = traverseBst(tree, 'post-order');
  return traversal.events;
}`,
          },
        ],
      },
    ],
  },
  {
    title: 'Graphs',
    description: 'Explore graph traversal and pathfinding with step-by-step visual playback.',
    entries: [
      {
        title: 'Breadth-First Search (BFS)',
        description: 'Level-order exploration of graph nodes with queue-based expansion.',
        route: '/bfs',
        status: 'live',
        tags: ['graph', 'traversal'],
        learnMore: {
          summary:
            'Breadth-first search explores a graph layer by layer, using a queue to keep track of the frontier.',
          keyPoints: [
            'A queue ensures the earliest discovered nodes are explored first.',
            'Visited tracking prevents cycles from looping forever.',
            'Level-by-level expansion reveals shortest paths in unweighted graphs.',
          ],
          operations: [
            { label: 'Enqueue', detail: 'Add newly discovered neighbors to the queue.' },
            { label: 'Visit', detail: 'Process nodes in the order they leave the queue.' },
            { label: 'Explore edges', detail: 'Inspect outgoing edges from each visited node.' },
          ],
          complexity: [
            { label: 'Time', detail: 'O(V + E) for vertices and edges.' },
            { label: 'Space', detail: 'O(V) for the queue and visited set.' },
          ],
          references: [
            {
              label: 'Breadth-first search (Wikipedia)',
              href: 'https://en.wikipedia.org/wiki/Breadth-first_search',
            },
          ],
        },
        presets: [
          {
            id: 'layered',
            title: 'Layered city map',
            description: 'A layered graph that highlights BFS level expansion.',
            startNodeLabel: 'A',
            graph: {
              nodes: [
                { id: 'bfs-node-a', label: 'A', x: 80, y: 80 },
                { id: 'bfs-node-b', label: 'B', x: 260, y: 40 },
                { id: 'bfs-node-c', label: 'C', x: 260, y: 140 },
                { id: 'bfs-node-d', label: 'D', x: 440, y: 20 },
                { id: 'bfs-node-e', label: 'E', x: 440, y: 100 },
                { id: 'bfs-node-f', label: 'F', x: 440, y: 180 },
              ],
              edges: [
                { id: 'edge-a-b', source: 'bfs-node-a', target: 'bfs-node-b' },
                { id: 'edge-a-c', source: 'bfs-node-a', target: 'bfs-node-c' },
                { id: 'edge-b-d', source: 'bfs-node-b', target: 'bfs-node-d' },
                { id: 'edge-b-e', source: 'bfs-node-b', target: 'bfs-node-e' },
                { id: 'edge-c-e', source: 'bfs-node-c', target: 'bfs-node-e' },
                { id: 'edge-c-f', source: 'bfs-node-c', target: 'bfs-node-f' },
              ],
            },
            code: `${bfsFullSource}

export function run(graph) {
  const startNodeId = graph.nodes[0]?.id ?? '';
  return traverseBfs(graph, startNodeId).events;
}`,
          },
          {
            id: 'loop',
            title: 'Looped neighborhood',
            description: 'A small loop to show visited tracking in action.',
            startNodeLabel: '1',
            graph: {
              nodes: [
                { id: 'bfs-node-1', label: '1', x: 120, y: 60 },
                { id: 'bfs-node-2', label: '2', x: 280, y: 30 },
                { id: 'bfs-node-3', label: '3', x: 280, y: 150 },
                { id: 'bfs-node-4', label: '4', x: 440, y: 90 },
              ],
              edges: [
                { id: 'edge-1-2', source: 'bfs-node-1', target: 'bfs-node-2' },
                { id: 'edge-1-3', source: 'bfs-node-1', target: 'bfs-node-3' },
                { id: 'edge-2-3', source: 'bfs-node-2', target: 'bfs-node-3' },
                { id: 'edge-3-4', source: 'bfs-node-3', target: 'bfs-node-4' },
                { id: 'edge-4-2', source: 'bfs-node-4', target: 'bfs-node-2' },
              ],
            },
            code: `${bfsFullSource}

export function run(graph) {
  const startNodeId = graph.nodes[0]?.id ?? '';
  return traverseBfs(graph, startNodeId).events;
}`,
          },
          {
            id: 'hub',
            title: 'Hub and spokes',
            description: 'A central hub fans out to multiple nodes in one wave.',
            startNodeLabel: 'H',
            graph: {
              nodes: [
                { id: 'bfs-node-h', label: 'H', x: 140, y: 100 },
                { id: 'bfs-node-a', label: 'A', x: 320, y: 20 },
                { id: 'bfs-node-b', label: 'B', x: 320, y: 80 },
                { id: 'bfs-node-c', label: 'C', x: 320, y: 140 },
                { id: 'bfs-node-d', label: 'D', x: 320, y: 200 },
              ],
              edges: [
                { id: 'edge-h-a', source: 'bfs-node-h', target: 'bfs-node-a' },
                { id: 'edge-h-b', source: 'bfs-node-h', target: 'bfs-node-b' },
                { id: 'edge-h-c', source: 'bfs-node-h', target: 'bfs-node-c' },
                { id: 'edge-h-d', source: 'bfs-node-h', target: 'bfs-node-d' },
              ],
            },
            code: `${bfsFullSource}

export function run(graph) {
  const startNodeId = graph.nodes[0]?.id ?? '';
  return traverseBfs(graph, startNodeId).events;
}`,
          },
        ],
      },
      {
        title: 'Depth-First Search (DFS)',
        description: 'Stack-driven traversal that dives deep before backtracking.',
        route: '/dfs',
        status: 'live',
        tags: ['graph', 'traversal'],
        learnMore: {
          summary:
            'Depth-first search explores a graph by going deep before backtracking, using a stack to track the path.',
          keyPoints: [
            'A stack ensures the most recently discovered nodes are explored first.',
            'Backtracking reveals the depth-first nature of the traversal.',
            'Useful for detecting cycles, topological sorting, and pathfinding.',
          ],
          operations: [
            { label: 'Push', detail: 'Add newly discovered neighbors to the stack.' },
            { label: 'Visit', detail: 'Process nodes as they are popped from the stack.' },
            {
              label: 'Backtrack',
              detail: 'Return to previous node when no more unvisited neighbors.',
            },
          ],
          complexity: [
            { label: 'Time', detail: 'O(V + E) for vertices and edges.' },
            { label: 'Space', detail: 'O(V) for the stack and visited set.' },
          ],
          references: [
            {
              label: 'Depth-first search (Wikipedia)',
              href: 'https://en.wikipedia.org/wiki/Depth-first_search',
            },
          ],
        },
        presets: [
          {
            id: 'linear',
            title: 'Linear path',
            description: 'A simple path to show push/pop sequence.',
            startNodeLabel: 'A',
            graph: {
              nodes: [
                { id: 'dfs-node-a', label: 'A', x: 80, y: 100 },
                { id: 'dfs-node-b', label: 'B', x: 220, y: 100 },
                { id: 'dfs-node-c', label: 'C', x: 360, y: 100 },
                { id: 'dfs-node-d', label: 'D', x: 500, y: 100 },
              ],
              edges: [
                { id: 'edge-a-b', source: 'dfs-node-a', target: 'dfs-node-b' },
                { id: 'edge-b-c', source: 'dfs-node-b', target: 'dfs-node-c' },
                { id: 'edge-c-d', source: 'dfs-node-c', target: 'dfs-node-d' },
              ],
            },
            code: `${dfsFullSource}

export function run(graph) {
  const startNodeId = graph.nodes[0]?.id ?? '';
  return traverseDfs(graph, startNodeId).events;
}`,
          },
          {
            id: 'branching',
            title: 'Branching tree',
            description: 'Show how DFS dives deep then backtracks.',
            startNodeLabel: 'A',
            graph: {
              nodes: [
                { id: 'dfs-node-a', label: 'A', x: 140, y: 40 },
                { id: 'dfs-node-b', label: 'B', x: 60, y: 140 },
                { id: 'dfs-node-c', label: 'C', x: 220, y: 140 },
                { id: 'dfs-node-d', label: 'D', x: 20, y: 240 },
                { id: 'dfs-node-e', label: 'E', x: 100, y: 240 },
              ],
              edges: [
                { id: 'edge-a-b', source: 'dfs-node-a', target: 'dfs-node-b' },
                { id: 'edge-a-c', source: 'dfs-node-a', target: 'dfs-node-c' },
                { id: 'edge-b-d', source: 'dfs-node-b', target: 'dfs-node-d' },
                { id: 'edge-b-e', source: 'dfs-node-b', target: 'dfs-node-e' },
              ],
            },
            code: `${dfsFullSource}

export function run(graph) {
  const startNodeId = graph.nodes[0]?.id ?? '';
  return traverseDfs(graph, startNodeId).events;
}`,
          },
          {
            id: 'cycle',
            title: 'Cycle detection',
            description: 'A small cycle to show visited tracking.',
            startNodeLabel: '1',
            graph: {
              nodes: [
                { id: 'dfs-node-1', label: '1', x: 120, y: 60 },
                { id: 'dfs-node-2', label: '2', x: 280, y: 30 },
                { id: 'dfs-node-3', label: '3', x: 280, y: 150 },
                { id: 'dfs-node-4', label: '4', x: 440, y: 90 },
              ],
              edges: [
                { id: 'edge-1-2', source: 'dfs-node-1', target: 'dfs-node-2' },
                { id: 'edge-1-3', source: 'dfs-node-1', target: 'dfs-node-3' },
                { id: 'edge-2-3', source: 'dfs-node-2', target: 'dfs-node-3' },
                { id: 'edge-3-4', source: 'dfs-node-3', target: 'dfs-node-4' },
                { id: 'edge-4-2', source: 'dfs-node-4', target: 'dfs-node-2' },
              ],
            },
            code: `${dfsFullSource}

export function run(graph) {
  const startNodeId = graph.nodes[0]?.id ?? '';
  return traverseDfs(graph, startNodeId).events;
}`,
          },
        ],
      },
    ],
  },
  {
    title: 'Sorting',
    description: 'Watch arrays transform as each sorting algorithm progresses.',
    entries: [
      {
        title: 'Merge Sort',
        description: 'Divide, conquer, and merge with visual subarray tracking.',
        route: '/sorting/merge-sort',
        status: 'live',
        tags: ['sorting'],
        learnMore: {
          summary:
            'Merge sort divides the array into halves, recursively sorts them, and merges the sorted halves back together.',
          keyPoints: [
            'Divides the array into halves until single elements remain.',
            'Recursively sorts each half, then merges them back together.',
            'The merge step compares elements from both halves and places the smaller one first.',
          ],
          operations: [
            { label: 'Split', detail: 'Divide array into two halves at the midpoint.' },
            { label: 'Recurse', detail: 'Sort each half recursively until single elements.' },
            { label: 'Merge', detail: 'Combine sorted halves by comparing elements.' },
          ],
          complexity: [
            { label: 'Time', detail: 'O(n log n) - always, regardless of input.' },
            { label: 'Space', detail: 'O(n) - needs temporary arrays for merging.' },
            { label: 'Stable', detail: 'Yes - equal elements maintain their relative order.' },
          ],
          references: [
            {
              label: 'Merge sort (Wikipedia)',
              href: 'https://en.wikipedia.org/wiki/Merge_sort',
            },
          ],
        },
        presets: [
          {
            id: 'small',
            title: 'Small array',
            description: 'A simple 5-element array.',
            values: [5, 3, 8, 1, 2],
            code: `${mergeSortFullSource}

export function run(array) {
  const result = mergeSort(array);
  return result.events;
}`,
          },
          {
            id: 'medium',
            title: 'Medium array',
            description: 'An 8-element array for more complex sorting.',
            values: [12, 7, 18, 5, 15, 1, 3, 9],
            code: `${mergeSortFullSource}

export function run(array) {
  const result = mergeSort(array);
  return result.events;
}`,
          },
          {
            id: 'reversed',
            title: 'Reversed array',
            description: 'Worst-case scenario - completely reversed.',
            values: [9, 7, 5, 3, 1],
            code: `${mergeSortFullSource}

export function run(array) {
  const result = mergeSort(array);
  return result.events;
}`,
          },
          {
            id: 'nearly-sorted',
            title: 'Nearly sorted',
            description: 'Only a few elements are out of place.',
            values: [1, 3, 2, 5, 4, 7, 6, 9, 8],
            code: `${mergeSortFullSource}

export function run(array) {
  const result = mergeSort(array);
  return result.events;
}`,
          },
        ],
      },
      {
        title: 'Quick Sort',
        description: 'Partition-based sorting with pivots and swaps highlighted.',
        route: '/sorting/quick-sort',
        status: 'coming-soon',
        tags: ['sorting'],
      },
    ],
  },
];

export default exploreCatalog;
