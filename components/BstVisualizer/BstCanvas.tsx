'use client';

import { useMemo } from 'react';
import ReactFlow, { Background, Controls, type Edge, type Node } from 'reactflow';
import 'reactflow/dist/style.css';

import { Card } from '@/components/ui/card';
import type { RenderNode } from './utils/bst-layout';
import { nodeRadius } from './utils/bst-layout';

type BstCanvasProps = {
  layout: RenderNode[];
  activeNodeId: string | null;
  eventsCount: number;
  message: string | number | boolean;
  svgWidth: number;
  svgHeight: number;
  errorMessage?: string | null;
};

export default function BstCanvas({
  layout,
  activeNodeId,
  eventsCount,
  message,
  svgHeight,
  errorMessage,
}: BstCanvasProps) {
  const nodeById = useMemo(() => {
    return Object.fromEntries(layout.map((node) => [node.id, node]));
  }, [layout]);

  const nodes = useMemo<Node[]>(() => {
    return layout.map((node) => {
      const isActive = node.id === activeNodeId;

      return {
        id: node.id,
        position: { x: node.x, y: node.y },
        data: { label: node.value },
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
  }, [activeNodeId, layout]);

  const edges = useMemo<Edge[]>(() => {
    const results: Edge[] = [];

    layout.forEach((node) => {
      if (node.leftId) {
        const leftNode = nodeById[node.leftId];
        if (leftNode) {
          results.push({
            id: `${node.id}-left-${leftNode.id}`,
            source: node.id,
            target: leftNode.id,
            type: 'smoothstep',
            style: { stroke: 'currentColor', strokeOpacity: 0.3 },
          });
        }
      }

      if (node.rightId) {
        const rightNode = nodeById[node.rightId];
        if (rightNode) {
          results.push({
            id: `${node.id}-right-${rightNode.id}`,
            source: node.id,
            target: rightNode.id,
            type: 'smoothstep',
            style: { stroke: 'currentColor', strokeOpacity: 0.3 },
          });
        }
      }
    });

    return results;
  }, [layout, nodeById]);

  return (
    <Card
      className="flex h-full w-full flex-col gap-4 border-border/70 p-6"
      data-tour="visualizer-canvas"
    >
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Tree canvas</span>
        <span>{eventsCount} events</span>
      </div>
      <div
        className="relative w-full flex-1 overflow-auto rounded-2xl border border-border/70 bg-muted/20"
        style={{ minHeight: Math.max(svgHeight, 240) }}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          fitView
          minZoom={0.5}
          maxZoom={1.5}
          proOptions={{ hideAttribution: true }}
          aria-label="Binary search tree visualization"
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
