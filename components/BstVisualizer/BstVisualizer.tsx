'use client';

import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';
import { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';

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
import VisualizerLayout from '@/components/VisualizerLayout';
import { executeBstRunner } from '@/components/BstCodeEditor/utils/runner';
import { getVisualizerTour } from '@/data/visualizer-onboarding';
import { buildLayout, depthSpacing, getMaxDepth, horizontalSpacing } from './utils/bst-layout';
import { compareNumbers, parseInputValue, useEventPlayback } from './utils/bst-helpers';
import buildBstPanels, { defaultLayout } from './utils/bst-panels';

type PresetDefinition = NonNullable<ExploreCatalogEntry['presets']>[number];

type BstVisualizerProps = {
  learnMore?: ExploreCatalogEntry['learnMore'];
  presets?: PresetDefinition[];
};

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
  const pathname = usePathname();

  useEffect(() => {
    const tourConfig = getVisualizerTour(pathname);
    if (!tourConfig) {
      return;
    }

    const stored = window.localStorage.getItem(tourConfig.storageKey);
    if (stored === 'completed') {
      return;
    }

    const tour = driver({
      showProgress: true,
      allowClose: true,
      stagePadding: 8,
      stageRadius: 16,
      steps: tourConfig.steps,
      onDestroyed: () => {
        window.localStorage.setItem(tourConfig.storageKey, 'completed');
      },
    });

    const startTour = window.requestAnimationFrame(() => {
      tour.drive();
    });

    return () => {
      window.cancelAnimationFrame(startTour);
      tour.destroy();
    };
  }, [pathname]);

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
    (selectedPreset.values ?? []).forEach((value) => {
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
    <section className="flex w-full flex-col gap-6 px-6 py-10">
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

      <VisualizerLayout
        storageKey="bst-layout-v1"
        defaultLayout={defaultLayout}
        panels={buildBstPanels({
          inputValue,
          onInputChange: setInputValue,
          onInsert: handleInsert,
          onSearch: handleSearch,
          onDelete: handleDelete,
          selectedTraversal,
          onTraversalChange: setSelectedTraversal,
          onTraversal: handleTraversal,
          speed,
          onSpeedChange: setSpeed,
          isPlaying,
          onTogglePlay: () => {
            setIsPlaying(!isPlaying);
          },
          onStep: stepForward,
          onReset: resetPlayback,
          isPlaybackDisabled,
          code: editorCode,
          onCodeChange: setEditorCode,
          onRun: handleRunCode,
          onResetCode: handleResetToPreset,
          onLoadPresetCode: handleLoadPresetCode,
          selectedPresetTitle: selectedPreset?.title,
          error: runError,
          markers: runnerMarkers,
          layout,
          activeNodeId,
          eventsCount: events.length,
          message:
            String(events[currentIndex]?.meta?.message ?? '') ||
            'Run an operation to see step-by-step event playback.',
          svgWidth,
          svgHeight,
          learnMore,
          presets,
          selectedPresetId,
          onPresetChange: setSelectedPresetId,
          onPresetLoad: handlePresetLoad,
        })}
      />
    </section>
  );
}
