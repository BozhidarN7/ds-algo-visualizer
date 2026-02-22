export type GraphNodeId = string;

export type GraphNode = {
  id: GraphNodeId;
  label: string;
  x: number;
  y: number;
};

export type GraphEdge = {
  id: string;
  source: GraphNodeId;
  target: GraphNodeId;
};

export type Graph = {
  nodes: GraphNode[];
  edges: GraphEdge[];
};

export type BfsEventType = 'visit' | 'enqueue' | 'dequeue' | 'edge';

export type BfsEvent = {
  type: BfsEventType;
  nodeId: GraphNodeId | null;
  value: string | null;
  meta?: Record<string, string | number | boolean>;
};
