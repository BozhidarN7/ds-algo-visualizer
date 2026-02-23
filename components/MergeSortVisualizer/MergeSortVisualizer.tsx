'use client';

import { driver } from 'driver.js';
import 'driver.js/dist/driver.css';
import { useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';

import type { MergeSortEvent } from '@/data-structures/sorting/merge-sort';
import type { ExploreCatalogEntry } from '@/data/explore-catalog';
import { createEvent } from '@/data-structures/sorting/merge-sort';
import { mergeSort } from '@/algorithms/sorting/merge-sort';
import VisualizerLayout from '@/components/VisualizerLayout';
import { executeMergeSortRunner } from '@/components/MergeSortCodeEditor/utils/runner';
import { getVisualizerTour } from '@/data/visualizer-onboarding';
import buildMergeSortPanels, { defaultLayout } from './utils/merge-sort-panels';
import { parseArrayInput, generateRandomArray, useEventPlayback } from './utils/merge-sort-helpers';

// Helper to generate element IDs for array
function getElementIds(arr: number[]): number[] {
  return arr.map((_, index) => index);
}

type PresetDefinition = NonNullable<ExploreCatalogEntry['presets']>[number];

type MergeSortVisualizerProps = {
  learnMore?: ExploreCatalogEntry['learnMore'];
  presets?: PresetDefinition[];
};

export default function MergeSortVisualizer({ learnMore, presets = [] }: MergeSortVisualizerProps) {
  const [array, setArray] = useState<number[]>(() => presets[0]?.values ?? [5, 3, 8, 1, 2]);
  const [inputValue, setInputValue] = useState('');
  const [events, setEvents] = useState<MergeSortEvent[]>([]);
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

  // Ensure currentIndex is within bounds of events array
  const safeCurrentIndex = Math.min(currentIndex, Math.max(0, events.length - 1));

  const isPlaybackDisabled = runError !== null;

  function handleInputChange(value: string): void {
    setInputValue(value);
  }

  function handleGenerateRandom(): void {
    const newArray = generateRandomArray(8, 1, 50);
    setArray(newArray);
    setInputValue(newArray.join(', '));
    setEvents([
      createEvent(
        'split',
        newArray,
        0,
        newArray.length - 1,
        null,
        null,
        null,
        getElementIds(newArray),
        {
          message: 'Generated random array.',
        }
      ),
    ]);
    resetPlayback();
    setRunError(null);
    setRunnerMarkers([]);
  }

  function handleRun(): void {
    let arr: number[];

    if (inputValue.trim()) {
      const parsed = parseArrayInput(inputValue);
      if (!parsed || parsed.length === 0) {
        setRunError('Please enter valid numbers separated by commas.');
        return;
      }
      arr = parsed;
    } else {
      arr = array;
    }

    setArray(arr);
    const result = mergeSort(arr);
    setEvents(result.events);
    resetPlayback();
    setRunError(null);
    setRunnerMarkers([]);
  }

  function handlePresetChange(value: string): void {
    setSelectedPresetId(value);
    const nextPreset = presets.find((item) => item.id === value);
    if (!nextPreset) {
      return;
    }

    if (nextPreset.values) {
      setArray(nextPreset.values);
      setInputValue(nextPreset.values.join(', '));
      setEvents([
        createEvent(
          'split',
          nextPreset.values,
          0,
          nextPreset.values.length - 1,
          null,
          null,
          null,
          getElementIds(nextPreset.values),
          {
            message: `Selected preset: ${nextPreset.title}`,
          }
        ),
      ]);
    }
    resetPlayback();
    setRunError(null);
    setRunnerMarkers([]);
  }

  function handlePresetLoad(): void {
    if (!selectedPreset) {
      return;
    }

    if (selectedPreset.values) {
      setArray(selectedPreset.values);
      setInputValue(selectedPreset.values.join(', '));
      setEvents([
        createEvent(
          'split',
          selectedPreset.values,
          0,
          selectedPreset.values.length - 1,
          null,
          null,
          null,
          getElementIds(selectedPreset.values),
          {
            message: `Loaded preset: ${selectedPreset.title}`,
          }
        ),
      ]);
    }
    resetPlayback();
    setRunError(null);
    setRunnerMarkers([]);
  }

  function handleRunCode(): void {
    if (!selectedPreset) {
      return;
    }

    const arr = array.length > 0 ? array : (presets[0]?.values ?? [5, 3, 8, 1, 2]);

    const response = executeMergeSortRunner(editorCode, arr, {
      createEvent,
      mergeSort,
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

  return (
    <section className="flex w-full flex-col gap-6 px-6 py-10">
      <header className="flex flex-col gap-3">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
          Merge Sort Visualizer
        </p>
        <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
          Explore Merge Sort step-by-step.
        </h1>
        <p className="max-w-2xl text-muted-foreground">
          Watch the divide-and-conquer algorithm sort arrays by splitting them in half, sorting
          recursively, and merging back together.
        </p>
      </header>

      <VisualizerLayout
        storageKey="mergesort-layout-v1"
        defaultLayout={defaultLayout}
        panels={buildMergeSortPanels({
          inputValue,
          onInputChange: handleInputChange,
          onGenerateRandom: handleGenerateRandom,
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
          onRunCode: handleRunCode,
          onResetCode: handleResetToPreset,
          onLoadPresetCode: handleLoadPresetCode,
          selectedPresetTitle: selectedPreset?.title,
          error: runError,
          markers: runnerMarkers,
          array,
          currentEventIndex: safeCurrentIndex,
          events,
          eventsCount: events.length,
          message:
            String(events[safeCurrentIndex]?.meta?.message ?? '') ||
            'Run sort to see step-by-step event playback.',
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
