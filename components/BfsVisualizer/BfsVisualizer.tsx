'use client';

import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';
import { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';

import type { ExploreCatalogEntry } from '@/data/explore-catalog';
import type { BfsEvent, Graph } from '@/data-structures/graphs/bfs';
import { createEvent } from '@/data-structures/graphs/bfs';
import { traverseBfs } from '@/algorithms/graphs/bfs';
import VisualizerLayout from '@/components/VisualizerLayout';
import { executeBfsRunner } from '@/components/BfsCodeEditor/utils/runner';
import { getVisualizerTour } from '@/data/visualizer-onboarding';
import { buildLayout } from './utils/bfs-layout';
import { parseNodeInput, useEventPlayback } from './utils/bfs-helpers';
import buildBfsPanels, { defaultLayout } from './utils/bfs-panels';

type PresetDefinition = NonNullable<ExploreCatalogEntry['presets']>[number];

type BfsVisualizerProps = {
  learnMore?: ExploreCatalogEntry['learnMore'];
  presets?: PresetDefinition[];
};

export default function BfsVisualizer({ learnMore, presets = [] }: BfsVisualizerProps) {
  const [graph, setGraph] = useState<Graph>(() => presets[0]?.graph ?? { nodes: [], edges: [] });
  const [startNode, setStartNode] = useState(
    presets[0]?.startNodeLabel ?? presets[0]?.graph?.nodes[0]?.label ?? ''
  );
  const [events, setEvents] = useState<BfsEvent[]>([]);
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

  function handlePresetChange(value: string): void {
    setSelectedPresetId(value);
    const nextPreset = presets.find((item) => item.id === value);
    if (!nextPreset) {
      return;
    }
    if (nextPreset.graph) {
      setGraph(nextPreset.graph);
    }
    setStartNode(nextPreset.startNodeLabel ?? nextPreset.graph?.nodes[0]?.label ?? '');
    setEvents([
      createEvent('visit', null, null, {
        message: `Selected preset: ${nextPreset.title}`,
      }),
    ]);
    resetPlayback();
  }

  const [currentIndex, isPlaying, setIsPlaying, resetPlayback, stepForward] = useEventPlayback(
    events,
    speed
  );

  const layout = useMemo(() => buildLayout(graph), [graph]);
  const activeNodeId = events[currentIndex]?.nodeId ?? null;

  function handleRun(): void {
    const normalizedStart = parseNodeInput(startNode);
    if (!normalizedStart) {
      setRunError('Enter a start node label to run BFS.');
      setRunnerMarkers([]);
      return;
    }

    const startNodeId = graph.nodes.find((node) => node.label === normalizedStart)?.id;
    if (!startNodeId) {
      setRunError(`Node "${normalizedStart}" not found in the current graph.`);
      setRunnerMarkers([]);
      return;
    }

    const traversal = traverseBfs(graph, startNodeId);
    setEvents(traversal.events);
    resetPlayback();
    setRunError(null);
    setRunnerMarkers([]);
  }

  function handlePresetLoad(): void {
    if (!selectedPreset) {
      return;
    }

    if (selectedPreset.graph) {
      setGraph(selectedPreset.graph);
    }
    setEvents([
      createEvent('visit', null, null, {
        message: `Loaded preset: ${selectedPreset.title}`,
      }),
    ]);
    setStartNode(selectedPreset.startNodeLabel ?? selectedPreset.graph?.nodes[0]?.label ?? '');
    resetPlayback();
    setRunError(null);
    setRunnerMarkers([]);
  }

  function handleRunCode(): void {
    const response = executeBfsRunner(editorCode, graph, {
      createEvent,
      traverseBfs,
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
          BFS Visualizer
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Explore Breadth-First Search step-by-step.
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Traverse graph layers with a queue and follow each visit in the playback timeline.
        </p>
      </header>

      <VisualizerLayout
        storageKey="bfs-layout-v1"
        defaultLayout={defaultLayout}
        panels={buildBfsPanels({
          startNode,
          onStartNodeChange: setStartNode,
          onRun: handleRun,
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
          onRunnerReset: handleResetToPreset,
          onLoadPresetCode: handleLoadPresetCode,
          selectedPresetTitle: selectedPreset?.title,
          error: runError,
          markers: runnerMarkers,
          layout,
          activeNodeId,
          eventsCount: events.length,
          message:
            String(events[currentIndex]?.meta?.message ?? '') ||
            'Run BFS to see step-by-step event playback.',
          learnMore,
          presets,
          selectedPresetId,
          onPresetChange: handlePresetChange,
          onPresetLoad: handlePresetLoad,
        })}
      />
    </section>
  );
}
