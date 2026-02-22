import ExploreCatalog from '@/components/ExploreCatalog';
import ThemeToggle from '@/components/ThemeToggle';
import exploreCatalog from '@/data/explore-catalog';

export default function ExplorePage() {
  return (
    <main className="bg-background text-foreground">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-12 px-6 py-12">
        <header className="flex flex-col gap-4">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-3">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
                Explore
              </p>
              <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl">
                Choose a data structure or algorithm.
              </h1>
              <p className="max-w-2xl text-sm text-muted-foreground sm:text-base">
                Jump into a visualizer to learn the core mechanics, or browse what is coming next.
              </p>
            </div>
            <ThemeToggle />
          </div>
        </header>
        <ExploreCatalog categories={exploreCatalog} />
      </div>
    </main>
  );
}
