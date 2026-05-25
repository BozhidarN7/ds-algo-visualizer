import Link from 'next/link';

export default function Home() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-5xl flex-col items-start justify-center gap-6 px-6 py-10">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">Data structures & algorithms visualizer</p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Learn algorithms by watching them run.</h1>
      <p className="max-w-2xl text-muted-foreground">
        Explore interactive visualizations for graph traversal, sorting, and tree-based algorithms.
        Start with a guided walkthrough to understand how input becomes animation and how the final result is produced.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/getting-started"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:opacity-90"
        >
          Get started with BFS
        </Link>
        <Link
          href="/getting-started"
          className="rounded-md border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted"
        >
          Read the walkthrough
        </Link>
      </div>
    </main>
  );
}
