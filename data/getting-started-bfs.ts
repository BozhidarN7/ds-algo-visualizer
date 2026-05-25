export const gettingStartedBfsExample = {
  title: 'Getting started with Breadth-First Search',
  subtitle: 'A guided example that shows how the visualizer explores a graph level by level.',
  sampleData: {
    startNode: 'A',
    graph: {
      A: ['B', 'C'],
      B: ['D', 'E'],
      C: ['F'],
      D: [],
      E: ['G'],
      F: [],
      G: []
    }
  },
  walkthrough: [
    {
      step: '1. Pick the starting node',
      detail:
        'The visualizer begins from node A, highlights it as visited, and places its neighbors into the queue.'
    },
    {
      step: '2. Explore one level at a time',
      detail:
        'Nodes B and C are processed before any deeper nodes, which makes the breadth-first pattern easy to see.'
    },
    {
      step: '3. Watch the queue update',
      detail:
        'As each node is removed from the queue, its unvisited neighbors are added to the back so the next layer can be visited in order.'
    },
    {
      step: '4. Compare the result',
      detail:
        'The final traversal order shows how BFS reaches nearby nodes first, which is useful for shortest-path style problems on unweighted graphs.'
    }
  ],
  customizationTips: [
    'Change sampleData.startNode to begin the walkthrough from a different node.',
    'Edit the sampleData.graph adjacency list to match your own graph shape.',
    'Use the walkthrough copy as a template when building a similar page for DFS, BFS variants, or shortest-path algorithms.'
  ]
} as const;
