import { describe, expect, it } from 'vitest';

type VisualizationStep = {
  values: number[];
  activeIndices: number[];
  swapped: boolean;
};

function generateBubbleSortSteps(input: number[]): VisualizationStep[] {
  const arr = [...input];
  const steps: VisualizationStep[] = [];

  for (let i = 0; i < arr.length; i += 1) {
    for (let j = 0; j < arr.length - i - 1; j += 1) {
      steps.push({ values: [...arr], activeIndices: [j, j + 1], swapped: false });

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        steps.push({ values: [...arr], activeIndices: [j, j + 1], swapped: true });
      }
    }
  }

  steps.push({ values: [...arr], activeIndices: [], swapped: false });
  return steps;
}

type PlaybackState = {
  isPlaying: boolean;
  currentStep: number;
  totalSteps: number;
};

function togglePlayback(state: PlaybackState): PlaybackState {
  return { ...state, isPlaying: !state.isPlaying };
}

function resetPlayback(state: PlaybackState): PlaybackState {
  return { ...state, isPlaying: false, currentStep: 0 };
}

function advanceStep(state: PlaybackState): PlaybackState {
  if (state.totalSteps <= 0) {
    return { ...state, isPlaying: false, currentStep: 0 };
  }

  if (state.currentStep >= state.totalSteps - 1) {
    return { ...state, isPlaying: false, currentStep: state.totalSteps - 1 };
  }

  return { ...state, currentStep: state.currentStep + 1 };
}

describe('algorithm visualization helpers', () => {
  it('generates bubble sort visualization steps with swap markers and final sorted state', () => {
    const steps = generateBubbleSortSteps([3, 1, 2]);

    expect(steps).toHaveLength(5);
    expect(steps[0]).toEqual({ values: [3, 1, 2], activeIndices: [0, 1], swapped: false });
    expect(steps[1]).toEqual({ values: [1, 3, 2], activeIndices: [0, 1], swapped: true });
    expect(steps[2]).toEqual({ values: [1, 3, 2], activeIndices: [1, 2], swapped: false });
    expect(steps[3]).toEqual({ values: [1, 2, 3], activeIndices: [1, 2], swapped: true });
    expect(steps[4]).toEqual({ values: [1, 2, 3], activeIndices: [], swapped: false });
  });

  it('does not mutate the original input array when generating steps', () => {
    const input = [4, 2, 1];
    const snapshot = [...input];

    generateBubbleSortSteps(input);

    expect(input).toEqual(snapshot);
  });

  it('handles already sorted input and still emits a terminal step', () => {
    const steps = generateBubbleSortSteps([1, 2, 3]);

    expect(steps.at(-1)).toEqual({ values: [1, 2, 3], activeIndices: [], swapped: false });
    expect(steps.every((step) => step.values.length === 3)).toBe(true);
    expect(steps.some((step) => step.swapped)).toBe(false);
  });

  it('toggles, resets, and advances playback state predictably', () => {
    const initial: PlaybackState = { isPlaying: false, currentStep: 0, totalSteps: 4 };

    expect(togglePlayback(initial)).toEqual({ isPlaying: true, currentStep: 0, totalSteps: 4 });
    expect(resetPlayback({ isPlaying: true, currentStep: 3, totalSteps: 4 })).toEqual({
      isPlaying: false,
      currentStep: 0,
      totalSteps: 4,
    });
    expect(advanceStep(initial)).toEqual({ isPlaying: false, currentStep: 1, totalSteps: 4 });
  });

  it('stops playback at the last step and safely handles empty step lists', () => {
    expect(advanceStep({ isPlaying: true, currentStep: 3, totalSteps: 4 })).toEqual({
      isPlaying: false,
      currentStep: 3,
      totalSteps: 4,
    });

    expect(advanceStep({ isPlaying: true, currentStep: 0, totalSteps: 0 })).toEqual({
      isPlaying: false,
      currentStep: 0,
      totalSteps: 0,
    });
  });
});
