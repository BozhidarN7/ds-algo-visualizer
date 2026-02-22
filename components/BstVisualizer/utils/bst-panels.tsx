import type { ExploreCatalogEntry } from '@/data/explore-catalog';

import { buildPanels, defaultLayout } from '@/components/VisualizerPanels';
import type { PanelConfig } from '@/components/VisualizerPanels';
import BstCanvas from '../BstCanvas';
import { buildLayout } from './bst-layout';

type PresetDefinition = NonNullable<ExploreCatalogEntry['presets']>[number];

type PanelBuilderProps = {
  inputValue: string;
  onInputChange: (value: string) => void;
  onInsert: () => void;
  onSearch: () => void;
  onDelete: () => void;
  selectedTraversal: string;
  onTraversalChange: (value: string) => void;
  onTraversal: () => void;
  speed: number;
  onSpeedChange: (value: number) => void;
  isPlaying: boolean;
  onTogglePlay: () => void;
  onStep: () => void;
  onReset: () => void;
  isPlaybackDisabled: boolean;
  code: string;
  onCodeChange: (value: string) => void;
  onRun: () => void;
  onResetCode: () => void;
  onLoadPresetCode: () => void;
  selectedPresetTitle?: string;
  error: string | null;
  markers: Array<{ message: string; lineNumber: number; column: number }>;
  layout: ReturnType<typeof buildLayout>;
  activeNodeId: string | null;
  eventsCount: number;
  message: string;
  svgHeight: number;
  learnMore?: ExploreCatalogEntry['learnMore'];
  presets: PresetDefinition[];
  selectedPresetId: string;
  onPresetChange: (value: string) => void;
  onPresetLoad: () => void;
};

export { defaultLayout };

export default function buildBstPanels(props: PanelBuilderProps) {
  const {
    inputValue,
    onInputChange,
    onInsert,
    onSearch,
    onDelete,
    selectedTraversal,
    onTraversalChange,
    onTraversal,
    speed,
    onSpeedChange,
    isPlaying,
    onTogglePlay,
    onStep,
    onReset,
    isPlaybackDisabled,
    code,
    onCodeChange,
    onRun,
    onResetCode,
    onLoadPresetCode,
    selectedPresetTitle,
    error,
    markers,
    layout,
    activeNodeId,
    eventsCount,
    message,
    svgHeight,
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
          id: 'node-input',
          title: 'Node value',
          fields: [
            {
              type: 'text',
              id: 'node-value',
              label: 'Node value',
              value: inputValue,
              placeholder: 'Enter a number',
              inputMode: 'numeric',
              onChange: onInputChange,
            },
          ],
          actions: [
            { id: 'insert', label: 'Insert', onClick: onInsert },
            { id: 'search', label: 'Search', onClick: onSearch, variant: 'secondary' },
            { id: 'delete', label: 'Delete', onClick: onDelete, variant: 'outline' },
          ],
        },
        {
          id: 'traversal',
          title: 'Traversal',
          dataTour: 'visualizer-traversal',
          fields: [
            {
              type: 'select',
              id: 'traversal-select',
              label: 'Traversal',
              value: selectedTraversal,
              options: [
                { label: 'In-order', value: 'in-order' },
                { label: 'Pre-order', value: 'pre-order' },
                { label: 'Post-order', value: 'post-order' },
              ],
              onChange: onTraversalChange,
            },
          ],
          actions: [
            {
              id: 'run-traversal',
              label: 'Run traversal',
              onClick: onTraversal,
              variant: 'secondary',
            },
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
      onReset: onResetCode,
      onLoadPresetCode,
      selectedPresetTitle,
      error,
      markers,
      markerOwner: 'bst-runner',
    },
    canvas: {
      title: 'Tree canvas',
      eventsCount,
      message,
      errorMessage: error,
      minHeight: Math.max(svgHeight, 240),
      content: <BstCanvas layout={layout} activeNodeId={activeNodeId} svgHeight={svgHeight} />,
    },
    learnMore: {
      title: 'Binary Search Tree Guide',
      learnMore,
      presets,
      selectedPresetId,
      onPresetChange,
      onPresetLoad,
    },
  };

  return buildPanels(panelConfig);
}
