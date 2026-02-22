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

export type DfsEventType = 'visit' | 'push' | 'pop' | 'explore' | 'backtrack';

export type DfsEvent = {
  type: DfsEventType;
  nodeId: GraphNodeId | null;
  value: string | null;
  meta?: Record<string, string | number | boolean>;
};
