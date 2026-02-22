import Link from 'next/link';

import ThemeToggle from '@/components/ThemeToggle';
import { Button } from '@/components/ui/button';

type VisualizerHeaderProps = {
  title: string;
};

export default function VisualizerHeader({ title }: VisualizerHeaderProps) {
  return (
    <header className="border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <div className="flex items-center gap-3 text-lg font-semibold">
          <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-foreground text-background">
            AV
          </span>
          <span>{title}</span>
        </div>
        <nav className="flex items-center gap-3">
          <ThemeToggle />
          <Button variant="outline" asChild>
            <Link href="/">Home</Link>
          </Button>
          <Button asChild>
            <Link href="/explore">Back to Explore</Link>
          </Button>
        </nav>
      </div>
    </header>
  );
}
