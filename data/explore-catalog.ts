export type ExploreCatalogEntryStatus = 'live' | 'coming-soon';

export type ExploreCatalogEntry = {
  title: string;
  description: string;
  route: string;
  status: ExploreCatalogEntryStatus;
  tags?: string[];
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
