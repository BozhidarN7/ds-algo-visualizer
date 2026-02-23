type TourStep = {
  element: string;
  popover: {
    title: string;
    description: string;
    side?: 'top' | 'bottom' | 'left' | 'right';
    align?: 'start' | 'center' | 'end';
  };
};

type VisualizerTourConfig = {
  storageKey: string;
  steps: TourStep[];
};

const visualizerTours: Record<string, VisualizerTourConfig> = {
  '/bst': {
    storageKey: 'visualizer-onboarding-v1:/bst',
    steps: [
      {
        element: '[data-tour="visualizer-layout"]',
        popover: {
          title: 'BST workspace',
          description: 'Drag and resize panels to create your ideal learning layout.',
          side: 'bottom',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-controls"]',
        popover: {
          title: 'Node operations',
          description: 'Enter a value to insert, search, or delete nodes in the tree.',
          side: 'right',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-traversal"]',
        popover: {
          title: 'Traversal tools',
          description: 'Choose an order and run a traversal to generate step events.',
          side: 'right',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-playback"]',
        popover: {
          title: 'Playback controls',
          description: 'Adjust speed, then play, step, or reset the animation.',
          side: 'right',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-canvas"]',
        popover: {
          title: 'Tree canvas',
          description: 'Watch each event highlight nodes as the algorithm runs.',
          side: 'left',
          align: 'center',
        },
      },
      {
        element: '[data-tour="visualizer-learn-more"]',
        popover: {
          title: 'Learn more',
          description: 'Review key concepts, operations, and complexity notes.',
          side: 'top',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-presets"]',
        popover: {
          title: 'Preset trees',
          description: 'Load curated datasets to explore different shapes quickly.',
          side: 'top',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-code-editor"]',
        popover: {
          title: 'Code editor',
          description: 'Run and tweak preset code to create your own event streams.',
          side: 'left',
          align: 'center',
        },
      },
    ],
  },
  '/bfs': {
    storageKey: 'visualizer-onboarding-v1:/bfs',
    steps: [
      {
        element: '[data-tour="visualizer-layout"]',
        popover: {
          title: 'BFS workspace',
          description: 'Drag and resize panels to create your ideal learning layout.',
          side: 'bottom',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-controls"]',
        popover: {
          title: 'Start node',
          description: 'Set the starting node label to begin the breadth-first traversal.',
          side: 'right',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-playback"]',
        popover: {
          title: 'Playback controls',
          description: 'Adjust speed, then play, step, or reset the animation.',
          side: 'right',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-canvas"]',
        popover: {
          title: 'Graph canvas',
          description: 'Watch BFS expand across the graph and highlight each visit.',
          side: 'left',
          align: 'center',
        },
      },
      {
        element: '[data-tour="visualizer-learn-more"]',
        popover: {
          title: 'Learn more',
          description: 'Review BFS concepts, operations, and complexity notes.',
          side: 'top',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-presets"]',
        popover: {
          title: 'Preset graphs',
          description: 'Load curated graphs to explore different structures quickly.',
          side: 'top',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-code-editor"]',
        popover: {
          title: 'Code editor',
          description: 'Run and tweak preset code to create your own event streams.',
          side: 'left',
          align: 'center',
        },
      },
    ],
  },
  '/dfs': {
    storageKey: 'visualizer-onboarding-v1:/dfs',
    steps: [
      {
        element: '[data-tour="visualizer-layout"]',
        popover: {
          title: 'DFS workspace',
          description: 'Drag and resize panels to create your ideal learning layout.',
          side: 'bottom',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-controls"]',
        popover: {
          title: 'Start node',
          description: 'Set the starting node label to begin the depth-first traversal.',
          side: 'right',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-playback"]',
        popover: {
          title: 'Playback controls',
          description: 'Adjust speed, then play, step, or reset the animation.',
          side: 'right',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-canvas"]',
        popover: {
          title: 'Graph canvas',
          description: 'Watch DFS dive deep and backtrack through the graph.',
          side: 'left',
          align: 'center',
        },
      },
      {
        element: '[data-tour="visualizer-learn-more"]',
        popover: {
          title: 'Learn more',
          description: 'Review DFS concepts, operations, and complexity notes.',
          side: 'top',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-presets"]',
        popover: {
          title: 'Preset graphs',
          description: 'Load curated graphs to explore different structures quickly.',
          side: 'top',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-code-editor"]',
        popover: {
          title: 'Code editor',
          description: 'Run and tweak preset code to create your own event streams.',
          side: 'left',
          align: 'center',
        },
      },
    ],
  },
  '/sorting/merge-sort': {
    storageKey: 'visualizer-onboarding-v1:/sorting/merge-sort',
    steps: [
      {
        element: '[data-tour="visualizer-layout"]',
        popover: {
          title: 'Merge Sort workspace',
          description: 'Drag and resize panels to create your ideal learning layout.',
          side: 'bottom',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-array-input"]',
        popover: {
          title: 'Array input',
          description: 'Enter numbers or generate a random array to visualize merge sort.',
          side: 'right',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-playback"]',
        popover: {
          title: 'Playback controls',
          description: 'Adjust speed, then play, step, or reset the animation.',
          side: 'right',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-canvas"]',
        popover: {
          title: 'Array canvas',
          description: 'Watch the divide-and-conquer algorithm split, sort, and merge arrays.',
          side: 'left',
          align: 'center',
        },
      },
      {
        element: '[data-tour="visualizer-learn-more"]',
        popover: {
          title: 'Learn more',
          description: 'Review merge sort concepts, operations, and complexity notes.',
          side: 'top',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-presets"]',
        popover: {
          title: 'Preset arrays',
          description: 'Load curated arrays to explore different sorting scenarios.',
          side: 'top',
          align: 'start',
        },
      },
      {
        element: '[data-tour="visualizer-code-editor"]',
        popover: {
          title: 'Code editor',
          description: 'Run and tweak preset code to create your own event streams.',
          side: 'left',
          align: 'center',
        },
      },
    ],
  },
};

export function getVisualizerTour(route: string | null): VisualizerTourConfig | null {
  if (!route) {
    return null;
  }

  return visualizerTours[route] ?? null;
}
