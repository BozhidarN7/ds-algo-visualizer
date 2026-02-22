'use client';

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { Layout } from 'react-grid-layout';
import { Responsive } from 'react-grid-layout/legacy';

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
  maxH?: number;
  maxContentHeight?: number;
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

function applyMinConstraints(
  nextLayout: Layout,
  panelIds: string[],
  panelById: Map<PanelId, PanelDefinition>
): Layout | null {
  if (!Array.isArray(nextLayout)) {
    return null;
  }

  const hasAllPanels = panelIds.every((panelId) => {
    return nextLayout.some((item) => item.i === panelId);
  });
  if (!hasAllPanels) {
    return null;
  }

  const normalized = nextLayout
    .map((item) => {
      const panel = panelById.get(item.i as PanelId);
      if (!panel) {
        return null;
      }
      const minW = panel.minW ?? 2;
      const minH = panel.minH ?? 2;
      const maxH = panel.maxH;
      const w = Math.max(item.w, minW);
      const h = Math.max(item.h, minH);
      const boundedH = typeof maxH === 'number' ? Math.min(h, maxH) : h;

      return {
        ...item,
        minW,
        minH,
        maxH,
        w,
        h: boundedH,
      };
    })
    .filter((item): item is Layout[number] => item !== null);

  if (normalized.length !== nextLayout.length) {
    return null;
  }

  return normalized;
}

function normalizeLayout(
  nextLayout: Layout,
  panelIds: string[],
  panelById: Map<PanelId, PanelDefinition>,
  fallback: Layout
): Layout {
  const normalized = applyMinConstraints(nextLayout, panelIds, panelById);
  if (!normalized) {
    return fallback;
  }

  return normalized;
}

export default function VisualizerLayout({
  panels,
  storageKey,
  defaultLayout,
}: VisualizerLayoutProps) {
  const panelIds = useMemo(() => panels.map((panel) => panel.id), [panels]);
  const panelById = useMemo(() => new Map(panels.map((panel) => [panel.id, panel])), [panels]);
  const [layout, setLayout] = useState<Layout>(() => {
    const loaded = loadLayout(storageKey, defaultLayout, panelIds);
    return normalizeLayout(loaded, panelIds, panelById, defaultLayout);
  });
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState(0);
  const [activeBreakpoint, setActiveBreakpoint] = useState<'lg' | 'md' | 'sm'>('lg');

  useEffect(() => {
    saveLayout(storageKey, layout);
  }, [layout, storageKey]);

  const layouts = useMemo<Record<'lg' | 'md' | 'sm', Layout>>(() => {
    return {
      lg: layout,
      md: layout,
      sm: layout,
    };
  }, [layout]);

  const isResizable = activeBreakpoint !== 'sm';

  useLayoutEffect(() => {
    const element = containerRef.current;
    if (!element) {
      return undefined;
    }

    const initialSize = element.getBoundingClientRect();
    if (initialSize.width > 0) {
      setContainerWidth(initialSize.width);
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
    <section className="flex w-full flex-col gap-4" data-tour="visualizer-layout">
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
      <div ref={containerRef} className="h-full w-full">
        {containerWidth > 0 ? (
          <Responsive
            className="layout"
            width={containerWidth}
            layouts={layouts}
            breakpoints={{ lg: 1280, md: 768, sm: 640 }}
            cols={{ lg: 12, md: 12, sm: 12 }}
            rowHeight={40}
            compactType="vertical"
            isBounded
            allowOverlap={false}
            isDraggable
            // draggableHandle="[data-panel-handle]"
            draggableCancel="input, textarea, select, option, button, [data-no-drag]"
            isResizable={isResizable}
            resizeHandles={['s', 'w', 'e', 'n', 'sw', 'nw', 'se', 'ne']}
            onBreakpointChange={(breakpoint) => {
              if (breakpoint === 'lg' || breakpoint === 'md' || breakpoint === 'sm') {
                setActiveBreakpoint(breakpoint);
              }
            }}
            onLayoutChange={(nextLayout) => {
              const constrained = applyMinConstraints(nextLayout as Layout, panelIds, panelById);
              if (constrained) {
                setLayout(constrained);
              }
            }}
            onResize={(nextLayout) => {
              const constrained = applyMinConstraints(nextLayout as Layout, panelIds, panelById);
              if (constrained) {
                setLayout(constrained);
              }
            }}
            onDragStop={(nextLayout) => {
              const normalized = normalizeLayout(
                nextLayout as Layout,
                panelIds,
                panelById,
                defaultLayout
              );
              setLayout(normalized);
            }}
            onResizeStop={(nextLayout) => {
              const normalized = normalizeLayout(
                nextLayout as Layout,
                panelIds,
                panelById,
                defaultLayout
              );
              setLayout(normalized);
            }}
          >
            {layout.map((item) => {
              const panel = panelById.get(item.i as PanelId);
              if (!panel) {
                return null;
              }

              return (
                <div
                  key={item.i}
                  className="flex h-full w-full flex-col overflow-visible rounded-3xl border border-border/70 bg-muted/10 p-3"
                >
                  <div className="flex items-center justify-between pb-3">
                    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
                      <span
                        data-panel-handle
                        className="h-5 w-5 cursor-move rounded-md border border-border/70"
                      />
                      {panel.title}
                    </div>
                  </div>
                  <div
                    className="h-full min-h-0 w-full flex-1 overflow-auto"
                    style={{ maxHeight: panel.maxContentHeight }}
                  >
                    {panel.content}
                  </div>
                </div>
              );
            })}
          </Responsive>
        ) : null}
      </div>
    </section>
  );
}
