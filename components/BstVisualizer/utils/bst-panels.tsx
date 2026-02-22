import type { ExploreCatalogEntry } from '@/data/explore-catalog';
import type { Layout } from 'react-grid-layout';

import BstCodeEditor from '@/components/BstCodeEditor';
import type { PanelDefinition } from '@/components/VisualizerLayout';
import BstCanvas from '../BstCanvas';
import BstControls from '../BstControls';
import BstLearnMorePanel from '../BstLearnMorePanel';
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
  svgWidth: number;
  svgHeight: number;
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

export default function buildBstPanels(props: PanelBuilderProps): PanelDefinition[] {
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
    svgWidth,
    svgHeight,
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
        <BstControls
          inputValue={inputValue}
          onInputChange={onInputChange}
          onInsert={onInsert}
          onSearch={onSearch}
          onDelete={onDelete}
          selectedTraversal={selectedTraversal}
          onTraversalChange={onTraversalChange}
          onTraversal={onTraversal}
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
        <BstCodeEditor
          code={code}
          onCodeChange={onCodeChange}
          onRun={onRun}
          onReset={onResetCode}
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
        <BstCanvas
          layout={layout}
          activeNodeId={activeNodeId}
          eventsCount={eventsCount}
          message={message}
          svgWidth={svgWidth}
          svgHeight={svgHeight}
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
        <BstLearnMorePanel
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
