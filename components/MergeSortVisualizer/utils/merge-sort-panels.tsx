import type { ExploreCatalogEntry } from '@/data/explore-catalog';
import type { MergeSortEvent } from '@/data-structures/sorting/merge-sort';

import { buildPanels, defaultLayout } from '@/components/VisualizerPanels';
import type { PanelConfig } from '@/components/VisualizerPanels';
import MergeSortCanvas from '../MergeSortCanvas';

type PresetDefinition = NonNullable<ExploreCatalogEntry['presets']>[number];

type PanelBuilderProps = {
  inputValue: string;
  onInputChange: (value: string) => void;
  onGenerateRandom: () => void;
  onRun: () => void;
  speed: number;
  onSpeedChange: (value: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onStep: () => void;
  onReset: () => void;
  isPlaybackDisabled: boolean;
  code: string;
  onCodeChange: (value: string) => void;
  onRunCode: () => void;
  onResetCode: () => void;
  onLoadPresetCode: () => void;
  selectedPresetTitle?: string;
  error: string | null;
  markers: Array<{ message: string; lineNumber: number; column: number }>;
  array: number[];
  currentEventIndex: number;
  events: MergeSortEvent[];
  eventsCount: number;
  message: string;
  learnMore?: ExploreCatalogEntry['learnMore'];
  presets: PresetDefinition[];
  selectedPresetId: string;
  onPresetChange: (value: string) => void;
  onPresetLoad: () => void;
};

export { defaultLayout };

export default function buildMergeSortPanels(props: PanelBuilderProps) {
  const {
    inputValue,
    onInputChange,
    onGenerateRandom,
    onRun,
    speed,
    onSpeedChange,
    isPlaying,
    onTogglePlay,
    onStep,
    onReset,
    isPlaybackDisabled,
    code,
    onCodeChange,
    onRunCode,
    onResetCode,
    onLoadPresetCode,
    selectedPresetTitle,
    error,
    markers,
    array,
    currentEventIndex,
    events,
    eventsCount,
    message,
    learnMore,
    presets,
    selectedPresetId,
    onPresetChange,
    onPresetLoad,
  } = props;

  // Get current event for canvas
  const currentEvent: MergeSortEvent | null = events[currentEventIndex] ?? null;
  const elementIds: number[] = currentEvent?.elementIds ?? [];

  const panelConfig: PanelConfig = {
    controls: {
      title: 'Controls',
      sections: [
        {
          id: 'array-input',
          title: 'Array input',
          dataTour: 'visualizer-array-input',
          fields: [
            {
              type: 'text',
              id: 'array-values',
              label: 'Array values',
              value: inputValue,
              placeholder: 'Enter numbers (e.g., 5, 3, 8, 1)',
              onChange: onInputChange,
            },
          ],
          actions: [
            {
              id: 'random',
              label: 'Generate Random',
              onClick: onGenerateRandom,
              variant: 'secondary',
            },
            { id: 'run', label: 'Run Sort', onClick: onRun },
          ],
        },
        {
          id: 'playback',
          dataTour: 'visualizer-playback',
          fields: [
            {
              type: 'range',
              id: 'speed',
              label: 'Playback speed',
              value: speed,
              min: 200,
              max: 1200,
              step: 100,
              disabled: isPlaybackDisabled,
              onChange: onSpeedChange,
              valueFormatter: (value) => `${value} ms`,
            },
          ],
          actions: [
            {
              id: 'toggle-play',
              label: isPlaying ? 'Pause' : 'Play',
              onClick: onTogglePlay,
              variant: 'secondary',
              disabled: isPlaybackDisabled,
            },
            {
              id: 'step',
              label: 'Step',
              onClick: onStep,
              variant: 'outline',
              disabled: isPlaybackDisabled,
            },
            {
              id: 'reset-playback',
              label: 'Reset',
              onClick: onReset,
              variant: 'ghost',
              disabled: isPlaybackDisabled,
            },
          ],
        },
      ],
    },
    editor: {
      code,
      onCodeChange,
      onRun: onRunCode,
      onReset: onResetCode,
      onLoadPresetCode,
      selectedPresetTitle,
      error,
      markers,
      markerOwner: 'mergesort-runner',
    },
    canvas: {
      title: 'Array canvas',
      eventsCount,
      message,
      errorMessage: error,
      minHeight: 240,
      content: (
        <MergeSortCanvas array={array} currentEvent={currentEvent} elementIds={elementIds} />
      ),
    },
    learnMore: {
      title: 'Merge Sort Guide',
      learnMore,
      presets,
      selectedPresetId,
      onPresetChange,
      onPresetLoad,
    },
  };

  return buildPanels(panelConfig);
}
