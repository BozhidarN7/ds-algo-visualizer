import { describe, expect, it } from 'vitest';
import {
  advanceStep,
  resetVisualization,
  stepBackward,
  togglePlayback,
  type VisualizationPlaybackState,
} from '../lib/visualizationControls';

describe('visualizationControls', () => {
  const baseState: VisualizationPlaybackState = {
    isPlaying: false,
    currentStep: 0,
    totalSteps: 5,
  };

  it('toggles play/pause state', () => {
    const playing = togglePlayback(baseState);
    expect(playing.isPlaying).toBe(true);
    expect(playing.currentStep).toBe(0);

    const paused = togglePlayback(playing);
    expect(paused.isPlaying).toBe(false);
    expect(paused.currentStep).toBe(0);
  });

  it('advances one step without exceeding the last step', () => {
    const next = advanceStep(baseState);
    expect(next.currentStep).toBe(1);

    const lastStepState: VisualizationPlaybackState = {
      ...baseState,
      currentStep: 4,
    };

    const clamped = advanceStep(lastStepState);
    expect(clamped.currentStep).toBe(4);
  });

  it('steps backward without going below zero', () => {
    const previous = stepBackward({ ...baseState, currentStep: 2 });
    expect(previous.currentStep).toBe(1);

    const clamped = stepBackward(baseState);
    expect(clamped.currentStep).toBe(0);
  });

  it('resets playback to the initial position and pauses', () => {
    const reset = resetVisualization({
      isPlaying: true,
      currentStep: 3,
      totalSteps: 5,
    });

    expect(reset.isPlaying).toBe(false);
    expect(reset.currentStep).toBe(0);
    expect(reset.totalSteps).toBe(5);
  });
});
