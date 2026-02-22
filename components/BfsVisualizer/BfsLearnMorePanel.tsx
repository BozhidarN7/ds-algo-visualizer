import type { ExploreCatalogEntry } from '@/data/explore-catalog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

type LearnMoreContent = NonNullable<ExploreCatalogEntry['learnMore']>;
type PresetDefinition = NonNullable<ExploreCatalogEntry['presets']>[number];

type BfsLearnMorePanelProps = {
  learnMore?: LearnMoreContent;
  presets: PresetDefinition[];
  selectedPresetId: string;
  onPresetChange: (value: string) => void;
  onPresetLoad: () => void;
};

export default function BfsLearnMorePanel({
  learnMore,
  presets,
  selectedPresetId,
  onPresetChange,
  onPresetLoad,
}: BfsLearnMorePanelProps) {
  const selectedPreset = presets.find((preset) => preset.id === selectedPresetId);

  return (
    <div
      className="rounded-3xl border border-border/70 bg-muted/20 p-6"
      data-tour="visualizer-learn-more"
    >
      <Tabs defaultValue="overview" className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col gap-1">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
              Learn more
            </p>
            <h2 className="text-lg font-semibold">Breadth-First Search Guide</h2>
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
              'Breadth-first search explores a graph level by level, using a queue to visit neighbors in order.'}
          </p>
        </TabsContent>

        <TabsContent value="concepts" className="mt-0">
          <ul className="flex list-disc flex-col gap-2 pl-4 text-sm text-muted-foreground">
            {(
              learnMore?.keyPoints ?? [
                'A queue tracks the frontier of nodes to explore next.',
                'Visited nodes are marked to avoid revisiting cycles.',
                'Exploration proceeds outward by distance from the start node.',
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
          <div
            className="flex flex-col gap-4 sm:flex-row sm:items-center"
            data-tour="visualizer-presets"
          >
            <div className="flex-1">
              <label className="text-sm font-semibold">Choose a preset</label>
              <select
                value={selectedPresetId}
                onChange={(event) => {
                  onPresetChange(event.target.value);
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
              onClick={onPresetLoad}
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
  );
}
