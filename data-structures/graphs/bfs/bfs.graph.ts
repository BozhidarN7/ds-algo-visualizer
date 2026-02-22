import type { Graph, GraphEdge, GraphNode, GraphNodeId } from './bfs.types';

let nodeIdCounter = 0;

function createNodeId(): GraphNodeId {
  nodeIdCounter += 1;
  return `bfs-node-${nodeIdCounter}`;
}

export function createGraph(): Graph {
  return { nodes: [], edges: [] };
}

export function createNode(label: string, x: number, y: number): GraphNode {
  return {
    id: createNodeId(),
    label,
    x,
    y,
  };
}

export function addNode(graph: Graph, node: GraphNode): Graph {
  graph.nodes.push(node);
  return graph;
}

export function addEdge(graph: Graph, source: GraphNodeId, target: GraphNodeId): GraphEdge {
  const edge: GraphEdge = {
    id: `${source}-${target}`,
    source,
    target,
  };
  graph.edges.push(edge);
  return edge;
}

export function findNode(graph: Graph, nodeId: GraphNodeId): GraphNode | null {
  return graph.nodes.find((node) => node.id === nodeId) ?? null;
}

export function buildAdjacencyList(graph: Graph): Map<GraphNodeId, GraphNodeId[]> {
  const adjacency = new Map<GraphNodeId, GraphNodeId[]>();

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
