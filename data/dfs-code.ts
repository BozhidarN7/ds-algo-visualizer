export const dfsFullSource = `// Graph types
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

export type DfsEvent = {
  type: 'visit' | 'push' | 'pop' | 'explore' | 'backtrack';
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

export function findNode(graph, nodeId) {
  return graph.nodes.find((node) => node.id === nodeId);
}

export function traverseDfs(graph, startNodeId) {
  const result = { order: [], events: [] };
  const startNode = findNode(graph, startNodeId);

  if (!startNode) {
    result.events.push(createEvent('visit', null, null, { message: 'Start node not found.' }));
    return result;
  }

  const adjacency = buildAdjacencyList(graph);
  const visited = new Set();
  const stack = [];

  visited.add(startNodeId);
  stack.push(startNodeId);
  result.events.push(createEvent('push', startNodeId, startNode.label, { message: 'Pushed ' + startNode.label + ' onto stack.' }));

  while (stack.length > 0) {
    const currentId = stack.pop();
    const currentNode = findNode(graph, currentId);

    if (!currentNode) continue;

    result.order.push(currentNode.label);
    result.events.push(createEvent('visit', currentId, currentNode.label, { message: 'Visiting ' + currentNode.label + '.' }));

    const neighbors = adjacency.get(currentId) ?? [];
    
    // Process neighbors in reverse for recursive-like behavior
    for (let i = neighbors.length - 1; i >= 0; i--) {
      const neighborId = neighbors[i];
      
      if (visited.has(neighborId)) continue;
      
      const neighborNode = findNode(graph, neighborId);
      
      result.events.push(createEvent('explore', neighborId, neighborNode?.label ?? null, { from: currentNode.label, to: neighborNode?.label ?? neighborId }));
      
      visited.add(neighborId);
      stack.push(neighborId);
      
      result.events.push(createEvent('push', neighborId, neighborNode?.label ?? null, { message: 'Pushed ' + (neighborNode?.label ?? 'node') + ' onto stack.' }));
    }

    const remainingNeighbors = neighbors.filter((n) => !visited.has(n));
    if (remainingNeighbors.length === 0 && stack.length > 0) {
      result.events.push(createEvent('backtrack', currentId, currentNode.label, { message: 'Backtracking from ' + currentNode.label + '.' }));
    }
  }

  result.events.push(createEvent('pop', null, null, { message: 'Stack exhausted. DFS complete.' }));
  return result;
}
`;
