import { Card } from '@/components/ui/card';

type CanvasPanelProps = {
  title: string;
  eventsCount: number;
  message: string | number | boolean;
  errorMessage?: string | null;
  children: React.ReactNode;
  minHeight?: number;
};

export default function CanvasPanel({
  title,
  eventsCount,
  message,
  errorMessage,
  children,
  minHeight,
}: CanvasPanelProps) {
  return (
    <Card
      className="flex h-full w-full flex-col gap-4 border-border/70 p-6"
      data-tour="visualizer-canvas"
    >
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>{title}</span>
        <span>{eventsCount} events</span>
      </div>
      <div
        className="relative w-full flex-1 overflow-auto rounded-2xl border border-border/70 bg-muted/20"
        style={minHeight ? { minHeight } : undefined}
      >
        {children}
        {errorMessage ? (
          <div className="absolute inset-0 flex items-center justify-center bg-destructive/10 px-6">
            <div className="rounded-2xl border border-destructive/30 bg-background px-4 py-3 text-sm text-destructive">
              {errorMessage}
            </div>
          </div>
        ) : null}
      </div>
      <div className="rounded-2xl border border-border/70 bg-background/80 p-4 text-sm text-muted-foreground">
        {message}
      </div>
    </Card>
  );
}
