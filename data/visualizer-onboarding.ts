export type VisualizerOnboardingStep = {
  element: string;
  popover: {
    title: string;
    description: string;
    side?: 'top' | 'right' | 'bottom' | 'left';
    align?: 'start' | 'center' | 'end';
  };
};

export const visualizerOnboardingSteps: VisualizerOnboardingStep[] = [
  {
    element: '[data-onboarding="algorithm-selector"]',
    popover: {
      title: 'Pick an algorithm',
      description: 'Start by choosing the data structure or algorithm you want to explore.',
      side: 'bottom',
      align: 'start',
    },
  },
  {
    element: '[data-onboarding="input-editor"]',
    popover: {
      title: 'Edit the input',
      description: 'Update the values or code snippet that drives the visualization.',
      side: 'right',
      align: 'start',
    },
  },
  {
    element: '[data-onboarding="run-controls"]',
    popover: {
      title: 'Control the animation',
      description: 'Use play, pause, and reset to step through the process at your own pace.',
      side: 'top',
      align: 'center',
    },
  },
  {
    element: '[data-onboarding="speed-layout-controls"]',
    popover: {
      title: 'Tune the experience',
      description: 'Adjust animation speed and layout settings to better understand each step.',
      side: 'top',
      align: 'end',
    },
  },
];

export const visualizerOnboardingStorageKey = 'ds-algo-visualizer:onboarding-completed';
