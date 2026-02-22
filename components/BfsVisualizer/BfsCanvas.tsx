'use client';

import { useMemo } from 'react';
import ReactFlow, { Background, Controls, type Edge, type Node } from 'reactflow';
import 'reactflow/dist/style.css';

import type { RenderEdge, RenderNode } from './utils/bfs-layout';
import { nodeRadius } from './utils/bfs-layout';

type BfsCanvasProps = {
  nodes: RenderNode[];
  edges: RenderEdge[];
  activeNodeId: string | null;
};

export default function BfsCanvas({ nodes, edges, activeNodeId }: BfsCanvasProps) {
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
  );
}
