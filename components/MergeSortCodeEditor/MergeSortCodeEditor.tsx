'use client';

import EditorPanel from '@/components/VisualizerPanels/EditorPanel/EditorPanel';

type MergeSortCodeEditorProps = {
  code: string;
  onCodeChange: (value: string) => void;
  onRun: () => void;
  onReset: () => void;
  onLoadPresetCode: () => void;
  selectedPresetTitle?: string;
  error: string | null;
  markers: Array<{ message: string; lineNumber: number; column: number }>;
};

export default function MergeSortCodeEditor(props: MergeSortCodeEditorProps) {
  return (
    <EditorPanel
      code={props.code}
      onCodeChange={props.onCodeChange}
      onRun={props.onRun}
      onReset={props.onReset}
      onLoadPresetCode={props.onLoadPresetCode}
      selectedPresetTitle={props.selectedPresetTitle}
      error={props.error}
      markers={props.markers}
      markerOwner="mergesort-runner"
    />
  );
}
