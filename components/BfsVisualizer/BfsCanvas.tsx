'use client';

import { useMemo } from 'react';
import ReactFlow, { Background, Controls, type Edge, type Node } from 'reactflow';
import 'reactflow/dist/style.css';

import { Card } from '@/components/ui/card';
import type { RenderEdge, RenderNode } from './utils/bfs-layout';
import { nodeRadius } from './utils/bfs-layout';

type BfsCanvasProps = {
  nodes: RenderNode[];
  edges: RenderEdge[];
  activeNodeId: string | null;
  eventsCount: number;
  message: string | number | boolean;
  errorMessage?: string | null;
};

export default function BfsCanvas({
  nodes,
  edges,
  activeNodeId,
  eventsCount,
  message,
  errorMessage,
}: BfsCanvasProps) {
  const flowNodes = useMemo<Node[]>(() => {
    return nodes.map((node) => {
      const isActive = node.id === activeNodeId;

      return {
        id: node.id,
        position: { x: node.x, y: node.y },
        data: { label: node.label },
        className: `!rounded-full !border !border-border/70 !bg-background !text-xs !font-semibold !text-foreground ${
          isActive ? '!ring-2 !ring-foreground' : ''
        }`,
        style: {
          width: nodeRadius * 2,
          height: nodeRadius * 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        },
        draggable: false,
        selectable: false,
      } satisfies Node;
    });
  }, [activeNodeId, nodes]);

  const flowEdges = useMemo<Edge[]>(() => {
    return edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
      type: 'smoothstep',
      style: { stroke: 'currentColor', strokeOpacity: 0.3 },
    }));
  }, [edges]);

  return (
    <Card
      className="flex h-full w-full flex-col gap-4 border-border/70 p-6"
      data-tour="visualizer-canvas"
    >
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Graph canvas</span>
        <span>{eventsCount} events</span>
      </div>
      <div className="relative w-full flex-1 overflow-auto rounded-2xl border border-border/70 bg-muted/20">
        <ReactFlow
          nodes={flowNodes}
          edges={flowEdges}
          fitView
          minZoom={0.5}
          maxZoom={1.5}
          proOptions={{ hideAttribution: true }}
          aria-label="Breadth-first search visualization"
          nodesConnectable={false}
          elementsSelectable={false}
          zoomOnDoubleClick={false}
          panOnScroll
          className="h-full w-full text-foreground"
        >
          <Background gap={24} className="text-muted-foreground/40" />
          <Controls showInteractive={false} />
        </ReactFlow>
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
