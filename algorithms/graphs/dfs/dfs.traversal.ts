import type { DfsEvent, Graph, GraphNodeId } from '@/data-structures/graphs/dfs';
import { buildAdjacencyList, createEvent, findNode } from '@/data-structures/graphs/dfs';

export type DfsTraversalResult = {
  order: string[];
  events: DfsEvent[];
};

export function traverseDfs(graph: Graph, startNodeId: GraphNodeId): DfsTraversalResult {
  const result: DfsTraversalResult = { order: [], events: [] };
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
  const stack: GraphNodeId[] = [];

  // Push start node onto stack
  visited.add(startNodeId);
  stack.push(startNodeId);
  result.events.push(
    createEvent('push', startNodeId, startNode.label, {
      message: `Pushed ${startNode.label} onto stack.`,
    })
  );

  while (stack.length > 0) {
    const currentId = stack.pop();

    if (!currentId) {
      break;
    }

    const currentNode = findNode(graph, currentId);

    if (!currentNode) {
      continue;
    }

    // Visit the node
    result.order.push(currentNode.label);
    result.events.push(
      createEvent('visit', currentId, currentNode.label, {
        message: `Visiting ${currentNode.label}.`,
      })
    );

    const neighbors = adjacency.get(currentId) ?? [];

    // Process neighbors in reverse order so leftmost is processed first (like recursive DFS)
    for (let i = neighbors.length - 1; i >= 0; i--) {
      const neighborId = neighbors[i];

      if (visited.has(neighborId)) {
        continue;
      }

      const neighborNode = findNode(graph, neighborId);

      // Explore edge
      result.events.push(
        createEvent('explore', neighborId, neighborNode?.label ?? null, {
          from: currentNode.label,
          to: neighborNode?.label ?? neighborId,
        })
      );

      visited.add(neighborId);
      stack.push(neighborId);

      result.events.push(
        createEvent('push', neighborId, neighborNode?.label ?? null, {
          message: `Pushed ${neighborNode?.label ?? 'node'} onto stack.`,
        })
      );
    }

    // If no more neighbors, this node is done - emit backtrack/pop
    const remainingNeighbors = neighbors.filter((n) => !visited.has(n));

    if (remainingNeighbors.length === 0 && stack.length > 0) {
      result.events.push(
        createEvent('backtrack', currentId, currentNode.label, {
          message: `Backtracking from ${currentNode.label}.`,
        })
      );
    }
  }

  result.events.push(
    createEvent('pop', null, null, {
      message: 'Stack exhausted. DFS complete.',
    })
  );

  return result;
}
