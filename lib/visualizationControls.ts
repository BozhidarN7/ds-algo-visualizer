export type VisualizationPlaybackState = {
  isPlaying: boolean;
  currentStep: number;
  totalSteps: number;
};

export function togglePlayback(state: VisualizationPlaybackState): VisualizationPlaybackState {
  return {
    ...state,
    isPlaying: !state.isPlaying,
  };
}

export function advanceStep(state: VisualizationPlaybackState): VisualizationPlaybackState {
  return {
    ...state,
    currentStep: Math.min(state.currentStep + 1, Math.max(state.totalSteps - 1, 0)),
  };
}

export function stepBackward(state: VisualizationPlaybackState): VisualizationPlaybackState {
  return {
    ...state,
    currentStep: Math.max(state.currentStep - 1, 0),
  };
}

export function resetVisualization(state: VisualizationPlaybackState): VisualizationPlaybackState {
  return {
    ...state,
    isPlaying: false,
    currentStep: 0,
  };
}
