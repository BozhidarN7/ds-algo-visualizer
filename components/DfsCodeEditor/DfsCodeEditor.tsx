'use client';

import { useCallback } from 'react';
import Editor from '@monaco-editor/react';

import { Button } from '@/components/ui/button';

type DfsCodeEditorProps = {
  code: string;
  onCodeChange: (value: string) => void;
  onRun: () => void;
  onReset: () => void;
  onLoadPresetCode: () => void;
  selectedPresetTitle?: string;
  error: string | null;
  markers: Array<{ message: string; lineNumber: number; column: number }>;
  markerOwner: string;
};

export default function DfsCodeEditor({
  code,
  onCodeChange,
  onRun,
  onReset,
  onLoadPresetCode,
  selectedPresetTitle,
  error,
}: DfsCodeEditorProps) {
  const handleCodeChange = useCallback(
    (value: string | undefined) => {
      onCodeChange(value ?? '');
    },
    [onCodeChange]
  );

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b px-4 py-2">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium">Code Editor</span>
          {selectedPresetTitle && (
            <span className="text-xs text-muted-foreground">({selectedPresetTitle})</span>
          )}
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={onLoadPresetCode}>
            Load Preset
          </Button>
          <Button variant="outline" size="sm" onClick={onReset}>
            Reset
          </Button>
          <Button size="sm" onClick={onRun}>
            Run Code
          </Button>
        </div>
      </div>
      <div className="flex-1">
        <Editor
          height="100%"
          defaultLanguage="javascript"
          value={code}
          onChange={handleCodeChange}
          theme="vs-dark"
          options={{
            minimap: { enabled: false },
            fontSize: 13,
            lineNumbers: 'on',
            scrollBeyondLastLine: false,
            automaticLayout: true,
            tabSize: 2,
          }}
          loading={<div className="flex h-full items-center justify-center">Loading editor...</div>}
        />
      </div>
      {error && (
        <div className="border-t bg-destructive/10 px-4 py-2 text-sm text-destructive">{error}</div>
      )}
    </div>
  );
}
