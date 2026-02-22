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
};

export function getVisualizerTour(route: string | null): VisualizerTourConfig | null {
  if (!route) {
    return null;
  }

  return visualizerTours[route] ?? null;
}
