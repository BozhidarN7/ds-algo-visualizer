'use client';

import Editor from '@monaco-editor/react';
import { useTheme } from 'next-themes';
import { useEffect, useMemo, useRef } from 'react';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

type EditorMarker = {
  message: string;
  lineNumber: number;
  column: number;
};

type EditorPanelProps = {
  code: string;
  onCodeChange: (value: string) => void;
  onRun: () => void;
  onReset: () => void;
  onLoadPresetCode: () => void;
  selectedPresetTitle?: string;
  error?: string | null;
  markers?: EditorMarker[];
  markerOwner: string;
};

const editorOptions = {
  fontSize: 13,
  minimap: { enabled: false },
  scrollBeyondLastLine: false,
  wordWrap: 'on' as const,
  automaticLayout: true,
};

export default function EditorPanel({
  code,
  onCodeChange,
  onRun,
  onReset,
  onLoadPresetCode,
  selectedPresetTitle,
  error,
  markers = [],
  markerOwner,
}: EditorPanelProps) {
  const editorRef = useRef<import('monaco-editor').editor.IStandaloneCodeEditor | null>(null);
  const { resolvedTheme } = useTheme();

  const formattedTitle = selectedPresetTitle ? `${selectedPresetTitle} preset` : 'Custom code';

  const computedMarkers = useMemo(() => {
    return markers.map((marker) => ({
      message: marker.message,
      startLineNumber: marker.lineNumber,
      startColumn: marker.column,
      endLineNumber: marker.lineNumber,
      endColumn: marker.column + 1,
      severity: 8,
    }));
  }, [markers]);

  useEffect(() => {
    const editorInstance = editorRef.current;
    if (!editorInstance) {
      return;
    }

    const model = editorInstance.getModel();
    if (!model) {
      return;
    }

    const monacoApi = (window as typeof window & { monaco?: typeof import('monaco-editor') })
      .monaco;
    if (!monacoApi) {
      return;
    }

    monacoApi.editor.setModelMarkers(model, markerOwner, computedMarkers);
  }, [computedMarkers, markerOwner]);

  const editorTheme = resolvedTheme === 'dark' ? 'vs-dark' : 'light';

  return (
    <Card
      className="flex h-full w-full flex-col gap-4 border-border/70 p-6"
      data-tour="visualizer-code-editor"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-col">
          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
            Code editor
          </span>
          <span className="text-sm font-semibold">{formattedTitle}</span>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" onClick={onLoadPresetCode}>
            Load preset code
          </Button>
          <Button variant="outline" onClick={onReset}>
            Reset to preset
          </Button>
          <Button onClick={onRun}>Run</Button>
        </div>
      </div>
      <div className="flex-1 overflow-hidden rounded-2xl border border-border/70">
        <Editor
          height="100%"
          defaultLanguage="typescript"
          value={code}
          theme={editorTheme}
          onChange={(value) => {
            onCodeChange(value ?? '');
          }}
          onMount={(editor, monaco) => {
            editorRef.current = editor;
            (window as typeof window & { monaco?: typeof import('monaco-editor') }).monaco = monaco;
          }}
          options={editorOptions}
        />
      </div>
      <div className="min-h-10 rounded-2xl border border-border/70 bg-background/80 px-4 py-3 text-sm">
        {error ? (
          <span className="text-destructive">{error}</span>
        ) : (
          <span className="text-muted-foreground">Run your code to update the visualization.</span>
        )}
      </div>
    </Card>
  );
}
