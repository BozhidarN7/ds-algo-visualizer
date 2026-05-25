import { describe, expect, it } from 'vitest';

function generateBubbleSortSteps(input: number[]) {
  const arr = [...input];
  const steps: { values: number[]; activeIndices: number[]; swapped: boolean }[] = [];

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
  if (state.currentStep >= state.totalSteps - 1) {
    return { ...state, isPlaying: false, currentStep: state.totalSteps - 1 };
  }

  return { ...state, currentStep: state.currentStep + 1 };
}

describe('algorithm visualization helpers', () => {
  it('generates sorted bubble sort steps with swap markers', () => {
    const steps = generateBubbleSortSteps([3, 1, 2]);

    expect(steps.length).toBeGreaterThan(0);
    expect(steps[0]).toEqual({ values: [3, 1, 2], activeIndices: [0, 1], swapped: false });
    expect(steps.some((step) => step.swapped)).toBe(true);
    expect(steps[steps.length - 1]).toEqual({ values: [1, 2, 3], activeIndices: [], swapped: false });
  });

  it('keeps the final step stable for already sorted input', () => {
    const steps = generateBubbleSortSteps([1, 2, 3]);

    expect(steps[steps.length - 1]).toEqual({ values: [1, 2, 3], activeIndices: [], swapped: false });
    expect(steps.filter((step) => step.swapped)).toHaveLength(0);
  });

  it('toggles, advances, and resets playback state predictably', () => {
    const initial: PlaybackState = { isPlaying: false, currentStep: 0, totalSteps: 4 };

    expect(togglePlayback(initial)).toEqual({ isPlaying: true, currentStep: 0, totalSteps: 4 });
    expect(advanceStep(initial)).toEqual({ isPlaying: false, currentStep: 1, totalSteps: 4 });
    expect(resetPlayback({ isPlaying: true, currentStep: 3, totalSteps: 4 })).toEqual({
      isPlaying: false,
      currentStep: 0,
      totalSteps: 4,
    });
  });

  it('stops advancing when the last step is reached', () => {
    const terminal: PlaybackState = { isPlaying: true, currentStep: 3, totalSteps: 4 };

    expect(advanceStep(terminal)).toEqual({ isPlaying: false, currentStep: 3, totalSteps: 4 });
  });
});
