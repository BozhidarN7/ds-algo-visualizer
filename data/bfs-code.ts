export const bfsFullSource = `// Graph types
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

export type BfsEvent = {
  type: 'visit' | 'enqueue' | 'dequeue' | 'edge';
  nodeId: GraphNodeId | null;
  value: string | null;
  meta?: Record<string, string | number | boolean>;
};

// Helper utilities
export function createEvent(type, nodeId, value, meta) {
  return { type, nodeId, value, meta };
}

export function buildAdjacencyList(graph) {
  const adjacency = new Map();
  graph.nodes.forEach((node) => {
    adjacency.set(node.id, []);
  });
  graph.edges.forEach((edge) => {
    const list = adjacency.get(edge.source);
    if (list) {
      list.push(edge.target);
    }
  });
  return adjacency;
}

export function traverseBfs(graph, startNodeId) {
  const result = { order: [], events: [] };
  const adjacency = buildAdjacencyList(graph);
  const visited = new Set();
  const queue = [];

  visited.add(startNodeId);
  queue.push(startNodeId);
  result.events.push(createEvent('enqueue', startNodeId, startNodeId));

  while (queue.length > 0) {
    const currentId = queue.shift();
    result.order.push(currentId);
    result.events.push(createEvent('visit', currentId, currentId));

    const neighbors = adjacency.get(currentId) ?? [];
    neighbors.forEach((neighborId) => {
      if (visited.has(neighborId)) {
        return;
      }
      visited.add(neighborId);
      queue.push(neighborId);
      result.events.push(createEvent('enqueue', neighborId, neighborId));
    });
  }

  result.events.push(createEvent('dequeue', null, null));
  return result;
}
`;
