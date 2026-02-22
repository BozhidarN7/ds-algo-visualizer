import type { Layout } from 'react-grid-layout';

import type { PanelDefinition } from '@/components/VisualizerLayout';
import {
  CanvasPanel,
  ControlsPanel,
  EditorPanel,
  LearnMorePanel,
} from '@/components/VisualizerPanels';
import type { PanelConfig } from './types';

export const defaultLayout: Layout = [
  { i: 'controls', x: 0, y: 0, w: 4, h: 10 },
  { i: 'editor', x: 0, y: 6, w: 4, h: 10 },
  { i: 'canvas', x: 4, y: 0, w: 8, h: 12 },
  { i: 'learn-more', x: 4, y: 12, w: 8, h: 8 },
];

export default function buildPanels(config: PanelConfig): PanelDefinition[] {
  return [
    {
      id: 'controls',
      title: 'Controls',
      minW: 3,
      minH: 5,
      maxH: 16,
      maxContentHeight: 600,
      content: (
        <ControlsPanel
          title={config.controls.title}
          sections={config.controls.sections}
          footerActions={config.controls.footerActions}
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
        <EditorPanel
          code={config.editor.code}
          onCodeChange={config.editor.onCodeChange}
          onRun={config.editor.onRun}
          onReset={config.editor.onReset}
          onLoadPresetCode={config.editor.onLoadPresetCode}
          selectedPresetTitle={config.editor.selectedPresetTitle}
          error={config.editor.error}
          markers={config.editor.markers}
          markerOwner={config.editor.markerOwner}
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
        <CanvasPanel
          title={config.canvas.title}
          eventsCount={config.canvas.eventsCount}
          message={config.canvas.message}
          errorMessage={config.canvas.errorMessage}
          minHeight={config.canvas.minHeight}
        >
          {config.canvas.content}
        </CanvasPanel>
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
        <LearnMorePanel
          title={config.learnMore.title}
          learnMore={config.learnMore.learnMore}
          presets={config.learnMore.presets}
          selectedPresetId={config.learnMore.selectedPresetId}
          onPresetChange={config.learnMore.onPresetChange}
          onPresetLoad={config.learnMore.onPresetLoad}
        />
      ),
    },
  ];
}
