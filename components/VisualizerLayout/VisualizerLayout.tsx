'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import type { Layout } from 'react-grid-layout';
import { Responsive } from 'react-grid-layout';

import { Button } from '@/components/ui/button';

import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

export type PanelId = 'canvas' | 'controls' | 'editor' | 'learn-more';

export type PanelDefinition = {
  id: PanelId;
  title: string;
  content: React.ReactNode;
  minW?: number;
  minH?: number;
};

type LayoutState = {
  version: 1;
  layout: Layout;
};

type VisualizerLayoutProps = {
  panels: PanelDefinition[];
  storageKey: string;
  defaultLayout: Layout;
};

function loadLayout(storageKey: string, fallback: Layout, panelIds: string[]): Layout {
  if (typeof window === 'undefined') {
    return fallback;
  }

  const stored = window.localStorage.getItem(storageKey);
  if (!stored) {
    return fallback;
  }

  try {
    const parsed = JSON.parse(stored) as LayoutState;
    if (parsed.version !== 1) {
      return fallback;
    }
    if (!Array.isArray(parsed.layout)) {
      return fallback;
    }
    const hasAllPanels = panelIds.every((panelId) => {
      return parsed.layout.some((item) => item.i === panelId);
    });
    if (!hasAllPanels) {
      return fallback;
    }
    return parsed.layout;
  } catch {
    return fallback;
  }
}

function saveLayout(storageKey: string, layout: Layout): void {
  if (typeof window === 'undefined') {
    return;
  }

  const payload: LayoutState = { version: 1, layout };
  window.localStorage.setItem(storageKey, JSON.stringify(payload));
}

export default function VisualizerLayout({
  panels,
  storageKey,
  defaultLayout,
}: VisualizerLayoutProps) {
  const panelIds = useMemo(() => panels.map((panel) => panel.id), [panels]);
  const [layout, setLayout] = useState<Layout>(() =>
    loadLayout(storageKey, defaultLayout, panelIds)
  );
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const panelById = useMemo(() => new Map(panels.map((panel) => [panel.id, panel])), [panels]);

  useEffect(() => {
    saveLayout(storageKey, layout);
  }, [layout, storageKey]);

  const layouts = useMemo<Record<'lg' | 'md', Layout>>(() => {
    return {
      lg: layout,
      md: layout,
    };
  }, [layout]);

  useEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return undefined;
    }

    const observer = new ResizeObserver((entries) => {
      entries.forEach((entry) => {
        setContainerWidth(entry.contentRect.width);
      });
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section className="flex w-full flex-col gap-4">
      <div className="flex items-center justify-between">
        <div className="text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
          Workspace layout
        </div>
        <Button
          variant="ghost"
          onClick={() => {
            setLayout(defaultLayout);
            saveLayout(storageKey, defaultLayout);
          }}
        >
          Reset layout
        </Button>
      </div>
      <div ref={containerRef} className="w-full">
        {containerWidth > 0 ? (
          <Responsive
            className="layout"
            width={containerWidth}
            layouts={layouts}
            breakpoints={{ lg: 1280, md: 768 }}
            cols={{ lg: 12, md: 12 }}
            rowHeight={40}
            onLayoutChange={(nextLayout) => {
              setLayout(nextLayout as Layout);
            }}
          >
            {layout.map((item) => {
              const panel = panelById.get(item.i as PanelId);
              if (!panel) {
                return null;
              }

              return (
                <div key={item.i} className="rounded-3xl border border-border/70 bg-muted/10 p-3">
                  <div className="flex items-center justify-between pb-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                      <span
                        data-panel-handle
                        className="h-5 w-5 cursor-move rounded-md border border-border/70"
                      />
                      {panel.title}
                    </div>
                  </div>
                  <div className="h-full min-h-0">{panel.content}</div>
                </div>
              );
            })}
          </Responsive>
        ) : null}
      </div>
    </section>
  );
}
