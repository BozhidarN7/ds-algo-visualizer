import { bstFullSource } from './bst-code';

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
    values: number[];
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
        route: '/graphs/bfs',
        status: 'coming-soon',
        tags: ['graph', 'traversal'],
      },
      {
        title: 'Depth-First Search (DFS)',
        description: 'Stack-driven traversal that dives deep before backtracking.',
        route: '/graphs/dfs',
        status: 'coming-soon',
        tags: ['graph', 'traversal'],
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
        status: 'coming-soon',
        tags: ['sorting'],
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
