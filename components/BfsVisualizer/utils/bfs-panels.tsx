import type { ExploreCatalogEntry } from '@/data/explore-catalog';
import type { Layout } from 'react-grid-layout';

import BfsCodeEditor from '@/components/BfsCodeEditor';
import type { PanelDefinition } from '@/components/VisualizerLayout';
import BfsCanvas from '../BfsCanvas';
import BfsControls from '../BfsControls';
import BfsLearnMorePanel from '../BfsLearnMorePanel';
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

export const defaultLayout: Layout = [
  { i: 'controls', x: 0, y: 0, w: 4, h: 10 },
  { i: 'editor', x: 0, y: 6, w: 4, h: 10 },
  { i: 'canvas', x: 4, y: 0, w: 8, h: 12 },
  { i: 'learn-more', x: 4, y: 12, w: 8, h: 8 },
];

export default function buildBfsPanels(props: PanelBuilderProps): PanelDefinition[] {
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

  return [
    {
      id: 'controls',
      title: 'Controls',
      minW: 3,
      minH: 5,
      maxH: 16,
      maxContentHeight: 600,
      content: (
        <BfsControls
          startNode={startNode}
          onStartNodeChange={onStartNodeChange}
          onRun={onRun}
          speed={speed}
          onSpeedChange={onSpeedChange}
          isPlaying={isPlaying}
          onTogglePlay={onTogglePlay}
          onStep={onStep}
          onReset={onReset}
          isPlaybackDisabled={isPlaybackDisabled}
        />
      ),
    },
    {
      id: 'editor',
      title: 'Code editor',
      minW: 3,
      minH: 7,
      maxH: 22,
      maxContentHeight: 640,
      content: (
        <BfsCodeEditor
          code={code}
          onCodeChange={onCodeChange}
          onRun={onRun}
          onReset={onRunnerReset}
          onLoadPresetCode={onLoadPresetCode}
          selectedPresetTitle={selectedPresetTitle}
          error={error}
          markers={markers}
        />
      ),
    },
    {
      id: 'canvas',
      title: 'Canvas',
      minW: 6,
      minH: 8,
      maxH: 30,
      maxContentHeight: 720,
      content: (
        <BfsCanvas
          nodes={layout.nodes}
          edges={layout.edges}
          activeNodeId={activeNodeId}
          eventsCount={eventsCount}
          message={message}
          errorMessage={error}
        />
      ),
    },
    {
      id: 'learn-more',
      title: 'Learn more',
      minW: 4,
      minH: 4,
      maxH: 16,
      maxContentHeight: 400,
      content: (
        <BfsLearnMorePanel
          learnMore={learnMore}
          presets={presets}
          selectedPresetId={selectedPresetId}
          onPresetChange={onPresetChange}
          onPresetLoad={onPresetLoad}
        />
      ),
    },
  ];
}
