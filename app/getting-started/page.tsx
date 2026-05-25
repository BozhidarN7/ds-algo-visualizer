import Link from 'next/link';
import { ArrowLeft, CheckCircle2, CornerDownRight, PlayCircle } from 'lucide-react';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { gettingStartedBfsExample } from '@/data/getting-started-bfs';

export default function GettingStartedPage() {
  const { title, subtitle, sampleData, walkthrough, customizationTips } = gettingStartedBfsExample;

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col gap-8 px-6 py-10">
      <div className="flex items-center justify-between gap-4">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline">
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>
        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          <PlayCircle className="h-4 w-4" />
          Try the visualizer
        </Link>
      </div>

      <section className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-wide text-primary">Getting started</p>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h1>
        <p className="max-w-3xl text-muted-foreground">{subtitle}</p>
      </section>

      <section className="grid gap-6 lg:grid-cols-[1.3fr_0.9fr]">
        <Card>
          <CardHeader>
            <CardTitle>Sample input</CardTitle>
            <CardDescription>This is the small graph used in the walkthrough.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <p className="text-sm font-medium">Starting node</p>
              <p className="text-muted-foreground">{sampleData.startNode}</p>
            </div>
            <div>
              <p className="text-sm font-medium">Adjacency list</p>
              <pre className="mt-2 overflow-x-auto rounded-lg border bg-muted/50 p-4 text-sm leading-6">
{JSON.stringify(sampleData.graph, null, 2)}
              </pre>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>How to modify this example</CardTitle>
            <CardDescription>Use this page as a reference when creating other algorithm walkthroughs.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {customizationTips.map((tip) => (
                <li key={tip} className="flex gap-3">
                  <CornerDownRight className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </section>

      <section>
        <Card>
          <CardHeader>
            <CardTitle>Step-by-step walkthrough</CardTitle>
            <CardDescription>What the visualizer shows as BFS runs from the sample input to the final result.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4">
              {walkthrough.map((item) => (
                <div key={item.step} className="flex gap-4 rounded-lg border p-4">
                  <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-primary" />
                  <div>
                    <p className="font-medium">{item.step}</p>
                    <p className="mt-1 text-sm text-muted-foreground">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>What to look for in the visualization</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>The active node is highlighted first, showing the current BFS frontier.</p>
            <p>Neighbors are queued before deeper nodes, which demonstrates level-order exploration.</p>
            <p>When the traversal finishes, the completed order gives a clear result you can compare against the sample graph.</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Why this page exists</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-muted-foreground">
            <p>
              This walkthrough acts as an onboarding path for new users and a simple reference implementation for contributors.
            </p>
            <p>
              If you are building a new algorithm page, copy this structure, swap the sample data, and rewrite the step descriptions to match the algorithm’s behavior.
            </p>
          </CardContent>
        </Card>
      </section>
    </main>
  );
}
