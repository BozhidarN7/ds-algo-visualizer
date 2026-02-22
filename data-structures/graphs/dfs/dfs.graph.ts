import type { Graph, GraphEdge, GraphNode, GraphNodeId } from './dfs.types';

export function createNode(id: GraphNodeId, label: string, x: number, y: number): GraphNode {
  return { id, label, x, y };
}

export function createEdge(id: string, source: GraphNodeId, target: GraphNodeId): GraphEdge {
  return { id, source, target };
}

export function createGraph(): Graph {
  return { nodes: [], edges: [] };
}

export function addNode(graph: Graph, node: GraphNode): Graph {
  return { ...graph, nodes: [...graph.nodes, node] };
}

export function addEdge(graph: Graph, edge: GraphEdge): Graph {
  return { ...graph, edges: [...graph.edges, edge] };
}

export function findNode(graph: Graph, nodeId: GraphNodeId): GraphNode | undefined {
  return graph.nodes.find((node) => node.id === nodeId);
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
