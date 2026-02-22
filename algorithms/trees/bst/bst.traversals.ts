import type { BstNode, BstTree } from '@/data-structures/trees/bst';
import { createEvent } from '@/data-structures/trees/bst';
import type { BstEvent } from '@/data-structures/trees/bst';

type TraverseOrder = 'in-order' | 'pre-order' | 'post-order';

export type TraversalResult = {
  order: number[];
  events: BstEvent[];
};

function traverseNode(
  node: BstNode<number> | null,
  order: TraverseOrder,
  result: TraversalResult
): void {
  if (node === null) {
    return;
  }

  if (order === 'pre-order') {
    result.order.push(node.value);
    result.events.push(createEvent('visit', node.id, node.value));
  }

  traverseNode(node.left, order, result);

  if (order === 'in-order') {
    result.order.push(node.value);
    result.events.push(createEvent('visit', node.id, node.value));
  }

  traverseNode(node.right, order, result);

  if (order === 'post-order') {
    result.order.push(node.value);
    result.events.push(createEvent('visit', node.id, node.value));
  }
}

export function traverseBst(tree: BstTree<number>, order: TraverseOrder): TraversalResult {
  const result: TraversalResult = { order: [], events: [] };

  traverseNode(tree.root, order, result);

  return result;
}
