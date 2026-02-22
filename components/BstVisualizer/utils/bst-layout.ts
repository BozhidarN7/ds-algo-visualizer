import type { BstNode, BstTree } from '@/data-structures/trees/bst';

export type RenderNode = {
  id: string;
  value: number;
  x: number;
  y: number;
  depth: number;
  leftId: string | null;
  rightId: string | null;
};

export const depthSpacing = 90;
export const nodeRadius = 18;
export const horizontalSpacing = 60;

export function buildLayout(tree: BstTree<number>): RenderNode[] {
  const ordered: Array<{ node: BstNode<number>; depth: number }> = [];
  const positionMap = new Map<string, number>();

  function inorder(node: BstNode<number> | null, depth: number): void {
    if (node === null) {
      return;
    }

    inorder(node.left, depth + 1);
    positionMap.set(node.id, positionMap.size);
    ordered.push({ node, depth });
    inorder(node.right, depth + 1);
  }

  inorder(tree.root, 0);

  return ordered.map(({ node, depth }) => {
    const index = positionMap.get(node.id) ?? 0;

    return {
      id: node.id,
      value: node.value,
      x: index * horizontalSpacing,
      y: depth * depthSpacing,
      depth,
      leftId: node.left?.id ?? null,
      rightId: node.right?.id ?? null,
    };
  });
}

export function getDepth(node: BstNode<number> | null, id: string, depth: number): number {
  if (node === null) {
    return depth;
  }

  if (node.id === id) {
    return depth;
  }

  const leftDepth = getDepth(node.left, id, depth + 1);
  if (node.left !== null && leftDepth !== depth + 1) {
    return leftDepth;
  }

  const rightDepth = getDepth(node.right, id, depth + 1);
  return rightDepth;
}

export function getMaxDepth(node: BstNode<number> | null, depth: number): number {
  if (node === null) {
    return depth;
  }

  const leftDepth = getMaxDepth(node.left, depth + 1);
  const rightDepth = getMaxDepth(node.right, depth + 1);

  return Math.max(leftDepth, rightDepth);
}
