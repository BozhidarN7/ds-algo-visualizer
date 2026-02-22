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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import BstCanvas from './BstCanvas';
import BstControls from './BstControls';
import { buildLayout, depthSpacing, getMaxDepth, horizontalSpacing } from './utils/bst-layout';

type LearnMoreContent = NonNullable<ExploreCatalogEntry['learnMore']>;
type PresetDefinition = NonNullable<ExploreCatalogEntry['presets']>[number];

type BstVisualizerProps = {
  learnMore?: LearnMoreContent;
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
      <div className="rounded-3xl border border-border/70 bg-muted/20 p-6">
        <Tabs defaultValue="overview" className="flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                Learn more
              </p>
              <h2 className="text-lg font-semibold">Binary Search Tree Guide</h2>
            </div>
            <TabsList className="flex flex-wrap">
              <TabsTrigger value="overview">Overview</TabsTrigger>
              <TabsTrigger value="concepts">Key ideas</TabsTrigger>
              <TabsTrigger value="operations">Operations</TabsTrigger>
              <TabsTrigger value="complexity">Complexity</TabsTrigger>
              <TabsTrigger value="presets">Presets</TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview" className="mt-0">
            <p className="max-w-3xl text-sm text-muted-foreground">
              {learnMore?.summary ??
                'Binary search trees keep values ordered, making lookups, inserts, and deletes efficient.'}
            </p>
          </TabsContent>

          <TabsContent value="concepts" className="mt-0">
            <ul className="flex list-disc flex-col gap-2 pl-4 text-sm text-muted-foreground">
              {(
                learnMore?.keyPoints ?? [
                  'Values to the left are smaller; values to the right are larger.',
                  'Each operation compares and moves one level at a time.',
                  'Balanced trees keep lookups efficient.',
                ]
              ).map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </TabsContent>

          <TabsContent value="operations" className="mt-0">
            <div className="grid gap-4 sm:grid-cols-2">
              {(learnMore?.operations ?? []).map((operation) => (
                <div
                  key={operation.label}
                  className="rounded-2xl border border-border/70 bg-background/80 p-4"
                >
                  <p className="text-sm font-semibold text-foreground">{operation.label}</p>
                  <p className="text-sm text-muted-foreground">{operation.detail}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="complexity" className="mt-0">
            <div className="grid gap-4 sm:grid-cols-2">
              {(learnMore?.complexity ?? []).map((item) => (
                <div
                  key={item.label}
                  className="rounded-2xl border border-border/70 bg-background/80 p-4"
                >
                  <p className="text-sm font-semibold text-foreground">{item.label}</p>
                  <p className="text-sm text-muted-foreground">{item.detail}</p>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="presets" className="mt-0">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div className="flex-1">
                <label className="text-sm font-semibold">Choose a preset</label>
                <select
                  value={selectedPresetId}
                  onChange={(event) => {
                    setSelectedPresetId(event.target.value);
                  }}
                  className="mt-2 h-10 w-full rounded-xl border border-border/70 bg-background px-3 text-sm"
                  disabled={presets.length === 0}
                >
                  {presets.map((preset) => (
                    <option key={preset.id} value={preset.id}>
                      {preset.title}
                    </option>
                  ))}
                </select>
              </div>
              <button
                type="button"
                onClick={handlePresetLoad}
                className="h-10 rounded-xl bg-foreground px-5 text-sm font-semibold text-background transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                disabled={presets.length === 0}
              >
                Load preset
              </button>
            </div>
            <p className="mt-3 text-xs text-muted-foreground">
              {selectedPreset ? selectedPreset.description : 'No presets available yet.'}
            </p>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
}
