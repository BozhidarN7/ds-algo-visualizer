import driver from 'driver.js';
import 'driver.js/dist/driver.min.css';

export function createGettingStartedWalkthrough() {
  return driver({
    showProgress: true,
    animate: true,
    steps: [
      {
        element: '[data-testid="algorithm-selector"]',
        popover: {
          title: 'Choose an algorithm',
          description: 'Pick the algorithm you want to visualize from the selector.',
        },
      },
      {
        element: '[data-testid="input-editor"]',
        popover: {
          title: 'Edit the input',
          description: 'Change the array, graph, or tree data to see how the algorithm behaves.',
        },
      },
      {
        element: '[data-testid="playback-controls"]',
        popover: {
          title: 'Start and stop the animation',
          description: 'Use the playback controls to run, pause, or reset the visualization.',
        },
      },
      {
        element: '[data-testid="speed-layout-controls"]',
        popover: {
          title: 'Adjust speed and layout',
          description: 'Fine-tune the animation speed and layout to match your preference.',
        },
      },
    ],
  });
}
