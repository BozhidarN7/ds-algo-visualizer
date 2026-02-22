import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function HomePreview() {
  return (
    <Tabs defaultValue="graphs" className="w-full">
      <TabsList className="grid w-full grid-cols-3">
        <TabsTrigger value="graphs">Graphs</TabsTrigger>
        <TabsTrigger value="trees">Trees</TabsTrigger>
        <TabsTrigger value="sorting">Sorting</TabsTrigger>
      </TabsList>
      <TabsContent value="graphs">
        <Card className="mt-4 border-border/70 p-6">
          <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
            <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-border/70 bg-background">
              <div className="grid grid-cols-3 gap-4">
                {Array.from({ length: 6 }).map((_, index) => (
                  <div
                    key={`graph-node-${index}`}
                    className="h-10 w-10 rounded-full border border-border/60 bg-muted/60 shadow-inner"
                  />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-border/60 bg-muted/40 p-4">
                <p className="text-xs font-semibold uppercase text-muted-foreground">
                  Current Step
                </p>
                <p className="mt-2 text-sm font-medium">Relax edges from node C</p>
                <p className="text-xs text-muted-foreground">Distance updates: 2</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background p-4">
                <p className="text-xs font-semibold uppercase text-muted-foreground">Queue</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {['A', 'D', 'F'].map((label) => (
                    <span
                      key={`graph-queue-${label}`}
                      className="rounded-full border border-border/70 bg-muted px-3 py-1 text-xs"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>
      </TabsContent>
      <TabsContent value="trees">
        <Card className="mt-4 border-border/70 p-6">
          <div className="grid gap-4 sm:grid-cols-[1fr_1fr]">
            <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-border/70 bg-background">
              <div className="flex flex-col items-center gap-2">
                <div className="flex gap-6">
                  <div className="h-10 w-10 rounded-full bg-primary/70" />
                </div>
                <div className="flex gap-10">
                  <div className="h-9 w-9 rounded-full bg-primary/50" />
                  <div className="h-9 w-9 rounded-full bg-primary/50" />
                </div>
                <div className="flex gap-8">
                  <div className="h-7 w-7 rounded-full bg-primary/30" />
                  <div className="h-7 w-7 rounded-full bg-primary/30" />
                  <div className="h-7 w-7 rounded-full bg-primary/30" />
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-border/60 bg-muted/40 p-4">
                <p className="text-xs font-semibold uppercase text-muted-foreground">Operation</p>
                <p className="mt-2 text-sm font-medium">Insert node 42</p>
                <p className="text-xs text-muted-foreground">Balance factor: -1</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background p-4">
                <p className="text-xs font-semibold uppercase text-muted-foreground">Traversal</p>
                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  {['32', '40', '42', '56'].map((label) => (
                    <span
                      key={`tree-traversal-${label}`}
                      className="rounded-full border border-border/70 bg-muted px-3 py-1"
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Card>
      </TabsContent>
      <TabsContent value="sorting">
        <Card className="mt-4 border-border/70 p-6">
          <div className="grid gap-4 sm:grid-cols-[1.1fr_0.9fr]">
            <div className="flex h-48 items-center justify-center rounded-2xl border border-dashed border-border/70 bg-background p-4">
              <div className="flex w-full items-end gap-2">
                {[5, 8, 4, 10, 6, 12].map((height, index) => (
                  <div
                    key={`sort-bar-${index}`}
                    className="w-4 flex-1 rounded-full bg-primary/60"
                    style={{ height: `${height * 10}px` }}
                  />
                ))}
              </div>
            </div>
            <div className="space-y-4">
              <div className="rounded-2xl border border-border/60 bg-muted/40 p-4">
                <p className="text-xs font-semibold uppercase text-muted-foreground">
                  Active Algorithm
                </p>
                <p className="mt-2 text-sm font-medium">Merge Sort</p>
                <p className="text-xs text-muted-foreground">Split: 3 + 3</p>
              </div>
              <div className="rounded-2xl border border-border/60 bg-background p-4">
                <p className="text-xs font-semibold uppercase text-muted-foreground">Comparisons</p>
                <div className="mt-2 flex items-center justify-between text-sm">
                  <span>13</span>
                  <span className="text-muted-foreground">2.1x speed</span>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </TabsContent>
    </Tabs>
  );
}
