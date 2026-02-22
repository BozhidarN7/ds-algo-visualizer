import type { BfsEvent, Graph, GraphNodeId } from '@/data-structures/graphs/bfs';
import { buildAdjacencyList, createEvent, findNode } from '@/data-structures/graphs/bfs';

export type BfsTraversalResult = {
  order: string[];
  events: BfsEvent[];
};

export function traverseBfs(graph: Graph, startNodeId: GraphNodeId): BfsTraversalResult {
  const result: BfsTraversalResult = { order: [], events: [] };
  const startNode = findNode(graph, startNodeId);
  if (!startNode) {
    result.events.push(
      createEvent('visit', null, null, {
        message: 'Start node not found in the graph.',
      })
    );
    return result;
  }

  const adjacency = buildAdjacencyList(graph);
  const visited = new Set<GraphNodeId>();
  const queue: GraphNodeId[] = [];

  visited.add(startNodeId);
  queue.push(startNodeId);
  result.events.push(
    createEvent('enqueue', startNodeId, startNode.label, {
      message: `Enqueued start node ${startNode.label}.`,
    })
  );

  while (queue.length > 0) {
    const currentId = queue.shift();
    if (!currentId) {
      break;
    }
    const currentNode = findNode(graph, currentId);
    if (!currentNode) {
      continue;
    }

    result.order.push(currentNode.label);
    result.events.push(
      createEvent('visit', currentId, currentNode.label, {
        message: `Visited ${currentNode.label}.`,
      })
    );

    const neighbors = adjacency.get(currentId) ?? [];
    neighbors.forEach((neighborId: GraphNodeId) => {
      if (visited.has(neighborId)) {
        return;
      }

      visited.add(neighborId);
      queue.push(neighborId);
      const neighborNode = findNode(graph, neighborId);
      result.events.push(
        createEvent('edge', neighborId, neighborNode?.label ?? null, {
          from: currentNode.label,
          to: neighborNode?.label ?? neighborId,
        })
      );
      result.events.push(
        createEvent('enqueue', neighborId, neighborNode?.label ?? null, {
          message: `Enqueued ${neighborNode?.label ?? 'node'}.`,
        })
      );
    });
  }

  result.events.push(
    createEvent('dequeue', null, null, {
      message: 'Queue exhausted. BFS complete.',
    })
  );

  return result;
}
