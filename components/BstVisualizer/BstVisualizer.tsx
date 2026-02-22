'use client';

import { useEffect, useMemo, useState } from 'react';

import type { BstEvent, BstTree } from '@/data-structures/trees/bst';
import {
  createBst,
  createEvent,
  deleteValue,
  findValue,
  insertValue,
} from '@/data-structures/trees/bst';
import { traverseBst } from '@/algorithms/trees/bst';
import BstCanvas from './BstCanvas';
import BstControls from './BstControls';
import { buildLayout, depthSpacing, getMaxDepth, horizontalSpacing } from './utils/bst-layout';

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

export default function BstVisualizer() {
  const [tree, setTree] = useState<BstTree<number>>(() => createBst<number>());
  const [inputValue, setInputValue] = useState('');
  const [events, setEvents] = useState<BstEvent[]>([]);
  const [selectedTraversal, setSelectedTraversal] = useState('in-order');
  const [speed, setSpeed] = useState(600);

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
  }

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

      <div className="grid gap-6 lg:grid-cols-[0.4fr_0.6fr]">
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
        />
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
        />
      </div>
    </section>
  );
}
