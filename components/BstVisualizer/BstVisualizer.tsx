'use client';

import { useEffect, useMemo, useState } from 'react';

import type { BstEvent, BstTree } from '@/data-structures/trees/bst';
import type { ExploreCatalogEntry } from '@/data/explore-catalog';
import {
  createBst,
  createEvent,
  deleteValue,
  findValue,
  insertValue,
} from '@/data-structures/trees/bst';
import { traverseBst } from '@/algorithms/trees/bst';
import BstCodeEditor from '@/components/BstCodeEditor';
import { executeBstRunner } from '@/components/BstCodeEditor/utils/runner';
import BstCanvas from './BstCanvas';
import BstControls from './BstControls';
import BstLearnMorePanel from './BstLearnMorePanel';
import { buildLayout, depthSpacing, getMaxDepth, horizontalSpacing } from './utils/bst-layout';

type PresetDefinition = NonNullable<ExploreCatalogEntry['presets']>[number];

type BstVisualizerProps = {
  learnMore?: ExploreCatalogEntry['learnMore'];
  presets?: PresetDefinition[];
};

function compareNumbers(left: number, right: number): number {
  return left - right;
}

function parseInputValue(value: string): number | null {
  const parsed = Number(value);

  if (Number.isNaN(parsed)) {
    return null;
  }

  return parsed;
}

function useEventPlayback(
  events: BstEvent[],
  speed: number
): [number, boolean, (value: boolean) => void, () => void, () => void] {
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    if (!isPlaying) {
      return undefined;
    }

    const interval = window.setInterval(() => {
      setIndex((current) => {
        const next = current + 1;
        if (next >= events.length) {
          setIsPlaying(false);
          return current;
        }

        return next;
      });
    }, speed);

    return () => {
      window.clearInterval(interval);
    };
  }, [events.length, isPlaying, speed]);

  function reset(): void {
    setIndex(0);
    setIsPlaying(false);
  }

  function stepForward(): void {
    setIndex((current) => Math.min(current + 1, Math.max(events.length - 1, 0)));
  }

  return [index, isPlaying, setIsPlaying, reset, stepForward];
}

export default function BstVisualizer({ learnMore, presets = [] }: BstVisualizerProps) {
  const [tree, setTree] = useState<BstTree<number>>(() => createBst<number>());
  const [inputValue, setInputValue] = useState('');
  const [events, setEvents] = useState<BstEvent[]>([]);
  const [selectedTraversal, setSelectedTraversal] = useState('in-order');
  const [speed, setSpeed] = useState(600);
  const [selectedPresetId, setSelectedPresetId] = useState(presets[0]?.id ?? '');
  const [editorCode, setEditorCode] = useState(presets[0]?.code ?? '');
  const [runError, setRunError] = useState<string | null>(null);
  const [runnerMarkers, setRunnerMarkers] = useState<
    Array<{ message: string; lineNumber: number; column: number }>
  >([]);

  const selectedPreset = useMemo(() => {
    return presets.find((item) => item.id === selectedPresetId) ?? presets[0];
  }, [presets, selectedPresetId]);

  const [currentIndex, isPlaying, setIsPlaying, resetPlayback, stepForward] = useEventPlayback(
    events,
    speed
  );

  const layout = useMemo(() => buildLayout(tree), [tree]);
  const activeNodeId = events[currentIndex]?.nodeId ?? null;
  const maxDepth = useMemo(() => getMaxDepth(tree.root, 0), [tree.root]);

  const svgWidth = Math.max(layout.length * horizontalSpacing, 320);
  const svgHeight = Math.max(maxDepth * depthSpacing + 120, 240);

  function syncTree(): void {
    setTree((current) => ({ ...current }));
  }

  function handleInsert(): void {
    const value = parseInputValue(inputValue);
    if (value === null) {
      return;
    }

    const result = insertValue(tree, value, compareNumbers);
    const insertedNode = result.node;

    setEvents([
      createEvent('insert', insertedNode?.id ?? null, value, {
        message: 'Inserted value',
      }),
    ]);
    setInputValue('');
    resetPlayback();
    syncTree();
  }

  function handleSearch(): void {
    const value = parseInputValue(inputValue);
    if (value === null) {
      return;
    }

    const result = findValue(tree, value, compareNumbers);
    setEvents([
      createEvent('visit', result.node?.id ?? null, value, {
        message: result.node ? 'Found value' : 'Value not found',
      }),
    ]);
    resetPlayback();
  }

  function handleDelete(): void {
    const value = parseInputValue(inputValue);
    if (value === null) {
      return;
    }

    const result = deleteValue(tree, value, compareNumbers);
    setEvents([
      createEvent('delete', null, value, {
        message: result.deleted ? 'Deleted value' : 'Value not found',
      }),
    ]);
    resetPlayback();
    syncTree();
  }

  function handleTraversal(): void {
    const traversal = traverseBst(
      tree,
      selectedTraversal as 'in-order' | 'pre-order' | 'post-order'
    );

    setEvents(traversal.events);
    resetPlayback();
    setRunError(null);
    setRunnerMarkers([]);
  }

  function handlePresetLoad(): void {
    if (!selectedPreset) {
      return;
    }

    const nextTree = createBst<number>();
    selectedPreset.values.forEach((value) => {
      insertValue(nextTree, value, compareNumbers);
    });

    setTree(nextTree);
    setEvents([
      createEvent('insert', null, null, {
        message: `Loaded preset: ${selectedPreset.title}`,
      }),
    ]);
    resetPlayback();
    setRunError(null);
    setRunnerMarkers([]);
  }

  function handleRunCode(): void {
    if (!selectedPreset) {
      return;
    }

    const response = executeBstRunner(editorCode, tree, {
      createEvent,
      insertValue,
      deleteValue,
      findValue,
      traverseBst,
    });

    if (!response.ok) {
      setRunError(response.error.message);
      setRunnerMarkers([
        {
          message: response.error.message,
          lineNumber: 1,
          column: 1,
        },
      ]);
      return;
    }

    setRunError(null);
    setRunnerMarkers([]);
    setEvents(response.result.events);
    resetPlayback();
    syncTree();
  }

  function handleLoadPresetCode(): void {
    if (!selectedPreset) {
      return;
    }

    setEditorCode(selectedPreset.code);
    setRunError(null);
    setRunnerMarkers([]);
  }

  function handleResetToPreset(): void {
    handleLoadPresetCode();
    handlePresetLoad();
  }

  const isPlaybackDisabled = runError !== null;

  return (
    <section className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 py-10">
      <header className="flex flex-col gap-3">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          BST Visualizer
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Explore Binary Search Trees step-by-step.
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Insert, search, delete, and traverse nodes while the visual playback highlights every step
          in the algorithm.
        </p>
      </header>

      <div className="grid gap-6 lg:grid-cols-[0.5fr_0.5fr]">
        <div className="flex flex-col gap-6">
          <BstControls
            inputValue={inputValue}
            onInputChange={setInputValue}
            onInsert={handleInsert}
            onSearch={handleSearch}
            onDelete={handleDelete}
            selectedTraversal={selectedTraversal}
            onTraversalChange={setSelectedTraversal}
            onTraversal={handleTraversal}
            speed={speed}
            onSpeedChange={setSpeed}
            isPlaying={isPlaying}
            onTogglePlay={() => {
              setIsPlaying(!isPlaying);
            }}
            onStep={stepForward}
            onReset={resetPlayback}
            isPlaybackDisabled={isPlaybackDisabled}
          />
          <BstCodeEditor
            code={editorCode}
            onCodeChange={setEditorCode}
            onRun={handleRunCode}
            onReset={handleResetToPreset}
            onLoadPresetCode={handleLoadPresetCode}
            selectedPresetTitle={selectedPreset?.title}
            error={runError}
            markers={runnerMarkers}
          />
        </div>
        <BstCanvas
          layout={layout}
          activeNodeId={activeNodeId}
          eventsCount={events.length}
          message={
            events[currentIndex]?.meta?.message ??
            'Run an operation to see step-by-step event playback.'
          }
          svgWidth={svgWidth}
          svgHeight={svgHeight}
          errorMessage={runError}
        />
      </div>
      <BstLearnMorePanel
        learnMore={learnMore}
        presets={presets}
        selectedPresetId={selectedPresetId}
        onPresetChange={setSelectedPresetId}
        onPresetLoad={handlePresetLoad}
      />
    </section>
  );
}
