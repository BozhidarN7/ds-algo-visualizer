import Link from 'next/link';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import type { ExploreCatalogCategory } from '@/data/explore-catalog';

type ExploreCatalogProps = {
  categories: ExploreCatalogCategory[];
};

export default function ExploreCatalog({ categories }: ExploreCatalogProps) {
  return (
    <div className="flex flex-col gap-12">
      {categories.map((category) => (
        <section key={category.title} className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold tracking-tight">{category.title}</h2>
            <p className="text-sm text-muted-foreground sm:text-base">{category.description}</p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {category.entries.map((entry) => (
              <Card key={entry.title} className="flex h-full flex-col gap-4 p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-lg font-semibold">{entry.title}</h3>
                    <p className="text-sm text-muted-foreground">{entry.description}</p>
                  </div>
                  <span
                    className={`rounded-full border px-2 py-0.5 text-xs font-semibold uppercase tracking-wide ${
                      entry.status === 'live'
                        ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                        : 'border-border/60 bg-muted text-muted-foreground'
                    }`}
                  >
                    {entry.status === 'live' ? 'Live' : 'Coming Soon'}
                  </span>
                </div>
                <div className="mt-auto flex flex-wrap items-center gap-2">
                  {entry.status === 'live' ? (
                    <Button asChild>
                      <Link href={entry.route}>Open Visualizer</Link>
                    </Button>
                  ) : (
                    <Button disabled>Coming Soon</Button>
                  )}
                  {entry.tags?.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-border/60 bg-muted/60 px-2 py-0.5 text-xs text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
