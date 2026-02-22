import type { ExploreCatalogEntry } from '@/data/explore-catalog';
import type { Layout } from 'react-grid-layout';

import type { ControlSection } from '../ControlsPanel/types';

export type PresetDefinition = NonNullable<ExploreCatalogEntry['presets']>[number];

export type EditorConfig = {
  code: string;
  onCodeChange: (value: string) => void;
  onRun: () => void;
  onReset: () => void;
  onLoadPresetCode: () => void;
  selectedPresetTitle?: string;
  error?: string | null;
  markers?: Array<{ message: string; lineNumber: number; column: number }>;
  markerOwner: string;
};

export type CanvasConfig = {
  title: string;
  eventsCount: number;
  message: string | number | boolean;
  errorMessage?: string | null;
  minHeight?: number;
  content: React.ReactNode;
};

export type LearnMoreConfig = {
  title: string;
  learnMore?: ExploreCatalogEntry['learnMore'];
  presets: PresetDefinition[];
  selectedPresetId: string;
  onPresetChange: (value: string) => void;
  onPresetLoad: () => void;
};

export type ControlsConfig = {
  title: string;
  sections: ControlSection[];
  footerActions?: ControlSection['actions'];
};

export type PanelConfig = {
  controls: ControlsConfig;
  editor: EditorConfig;
  canvas: CanvasConfig;
  learnMore: LearnMoreConfig;
};

export type PanelLayoutConfig = {
  defaultLayout: Layout;
  storageKey: string;
};
