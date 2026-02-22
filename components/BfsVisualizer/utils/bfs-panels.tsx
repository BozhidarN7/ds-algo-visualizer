import type { ExploreCatalogEntry } from '@/data/explore-catalog';

import { buildPanels, defaultLayout } from '@/components/VisualizerPanels';
import type { PanelConfig } from '@/components/VisualizerPanels';
import BfsCanvas from '../BfsCanvas';
import { buildLayout } from './bfs-layout';

type PresetDefinition = NonNullable<ExploreCatalogEntry['presets']>[number];

type PanelBuilderProps = {
  startNode: string;
  onStartNodeChange: (value: string) => void;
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
  onRunnerReset: () => void;
  onLoadPresetCode: () => void;
  selectedPresetTitle?: string;
  error: string | null;
  markers: Array<{ message: string; lineNumber: number; column: number }>;
  layout: ReturnType<typeof buildLayout>;
  activeNodeId: string | null;
  eventsCount: number;
  message: string;
  learnMore?: ExploreCatalogEntry['learnMore'];
  presets: PresetDefinition[];
  selectedPresetId: string;
  onPresetChange: (value: string) => void;
  onPresetLoad: () => void;
};

export { defaultLayout };

export default function buildBfsPanels(props: PanelBuilderProps) {
  const {
    startNode,
    onStartNodeChange,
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
    onRunnerReset,
    onLoadPresetCode,
    selectedPresetTitle,
    error,
    markers,
    layout,
    activeNodeId,
    eventsCount,
    message,
    learnMore,
    presets,
    selectedPresetId,
    onPresetChange,
    onPresetLoad,
  } = props;

  const panelConfig: PanelConfig = {
    controls: {
      title: 'Controls',
      sections: [
        {
          id: 'start-node',
          title: 'Start node',
          fields: [
            {
              type: 'text',
              id: 'start-node',
              label: 'Start node',
              value: startNode,
              placeholder: 'Enter node label',
              onChange: onStartNodeChange,
            },
          ],
          actions: [
            { id: 'run', label: 'Run BFS', onClick: onRun },
            { id: 'reset', label: 'Reset', onClick: onReset, variant: 'outline' },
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
      onRun,
      onReset: onRunnerReset,
      onLoadPresetCode,
      selectedPresetTitle,
      error,
      markers,
      markerOwner: 'bfs-runner',
    },
    canvas: {
      title: 'Graph canvas',
      eventsCount,
      message,
      errorMessage: error,
      content: <BfsCanvas nodes={layout.nodes} edges={layout.edges} activeNodeId={activeNodeId} />,
    },
    learnMore: {
      title: 'Breadth-First Search Guide',
      learnMore,
      presets,
      selectedPresetId,
      onPresetChange,
      onPresetLoad,
    },
  };

  return buildPanels(panelConfig);
}
