import { describe, expect, it } from 'vitest'

type PlaybackState = {
  isPlaying: boolean
  currentStep: number
  totalSteps: number
}

function canStepBack(state: PlaybackState) {
  return state.currentStep > 0
}

function canStepForward(state: PlaybackState) {
  return state.currentStep < state.totalSteps - 1
}

function togglePlay(state: PlaybackState): PlaybackState {
  return { ...state, isPlaying: !state.isPlaying }
}

function stepForward(state: PlaybackState): PlaybackState {
  if (!canStepForward(state)) return state
  return { ...state, currentStep: state.currentStep + 1 }
}

function stepBackward(state: PlaybackState): PlaybackState {
  if (!canStepBack(state)) return state
  return { ...state, currentStep: state.currentStep - 1 }
}

function resetPlayback(state: PlaybackState): PlaybackState {
  return { ...state, isPlaying: false, currentStep: 0 }
}

describe('playback controls', () => {
  it('toggles play and pause', () => {
    const initial: PlaybackState = { isPlaying: false, currentStep: 0, totalSteps: 5 }

    expect(togglePlay(initial)).toEqual({ isPlaying: true, currentStep: 0, totalSteps: 5 })
    expect(togglePlay({ ...initial, isPlaying: true })).toEqual({
      isPlaying: false,
      currentStep: 0,
      totalSteps: 5,
    })
  })

  it('steps forward and backward within bounds', () => {
    const initial: PlaybackState = { isPlaying: false, currentStep: 2, totalSteps: 5 }

    expect(stepForward(initial)).toEqual({ isPlaying: false, currentStep: 3, totalSteps: 5 })
    expect(stepBackward(initial)).toEqual({ isPlaying: false, currentStep: 1, totalSteps: 5 })
  })

  it('does not step beyond the first or last step', () => {
    const atStart: PlaybackState = { isPlaying: false, currentStep: 0, totalSteps: 5 }
    const atEnd: PlaybackState = { isPlaying: false, currentStep: 4, totalSteps: 5 }

    expect(stepBackward(atStart)).toBe(atStart)
    expect(stepForward(atEnd)).toBe(atEnd)
    expect(canStepBack(atStart)).toBe(false)
    expect(canStepForward(atEnd)).toBe(false)
  })

  it('resets playback to the initial state and stops playing', () => {
    const running: PlaybackState = { isPlaying: true, currentStep: 3, totalSteps: 5 }

    expect(resetPlayback(running)).toEqual({ isPlaying: false, currentStep: 0, totalSteps: 5 })
  })
})