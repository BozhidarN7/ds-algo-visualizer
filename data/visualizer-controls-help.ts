export type ControlHelpItem = {
  label: string;
  description: string;
};

export const visualizerControlHelp: ControlHelpItem[] = [
  {
    label: 'Play / Pause',
    description: 'Starts or pauses the animation so you can watch the algorithm run at your own pace.',
  },
  {
    label: 'Step Forward',
    description: 'Advances the visualization by one action when you want to inspect the next state.',
  },
  {
    label: 'Step Backward',
    description: 'Moves back one step to review the previous state, when the visualizer supports it.',
  },
  {
    label: 'Speed',
    description: 'Adjusts how quickly the animation plays from slow and explanatory to fast and exploratory.',
  },
  {
    label: 'Reset',
    description: 'Returns the visualizer to its initial state and clears the current run.',
  },
  {
    label: 'Editor Actions',
    description: 'Use the editor to edit code, then apply or run changes to refresh the visualization.',
  },
];
