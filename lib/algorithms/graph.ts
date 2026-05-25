export type Graph = Record<string, string[]>;

export function breadthFirstSearch(graph: Graph, start: string): string[] {
  const visited = new Set<string>();
  const queue: string[] = [start];
  const order: string[] = [];

  visited.add(start);

  while (queue.length > 0) {
    const node = queue.shift();
    if (!node) continue;

    order.push(node);

    for (const neighbor of graph[node] ?? []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }

  return order;
}

export function depthFirstSearch(graph: Graph, start: string): string[] {
  const visited = new Set<string>();
  const order: string[] = [];

  const visit = (node: string) => {
    if (visited.has(node)) return;
    visited.add(node);
    order.push(node);

    for (const neighbor of graph[node] ?? []) {
      visit(neighbor);
    }
  };

  visit(start);
  return order;
}
