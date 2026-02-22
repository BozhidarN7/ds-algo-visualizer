import type { Graph } from '@/data-structures/graphs/bfs';

export type RenderNode = {
  id: string;
  label: string;
  x: number;
  y: number;
};

export type RenderEdge = {
  id: string;
  source: string;
  target: string;
};

export const nodeRadius = 20;

export function buildLayout(graph: Graph): { nodes: RenderNode[]; edges: RenderEdge[] } {
  return {
    nodes: graph.nodes.map((node) => ({
      id: node.id,
      label: node.label,
      x: node.x,
      y: node.y,
    })),
    edges: graph.edges.map((edge) => ({
      id: edge.id,
      source: edge.source,
      target: edge.target,
    })),
  };
}
