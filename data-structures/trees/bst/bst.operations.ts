import type { BstCompare, BstNode, BstTree } from './bst.types';
import { deleteNode, findNode, insertNode } from './bst';

export type BstOperationResult<T> = {
  tree: BstTree<T>;
  node: BstNode<T> | null;
  deleted: boolean;
};

export function insertValue<T>(
  tree: BstTree<T>,
  value: T,
  compare: BstCompare<T>
): BstOperationResult<T> {
  const node = insertNode(tree, value, compare);

  return {
    tree,
    node,
    deleted: false,
  };
}

export function findValue<T>(
  tree: BstTree<T>,
  value: T,
  compare: BstCompare<T>
): BstOperationResult<T> {
  const node = findNode(tree, value, compare);

  return {
    tree,
    node,
    deleted: false,
  };
}

export function deleteValue<T>(
  tree: BstTree<T>,
  value: T,
  compare: BstCompare<T>
): BstOperationResult<T> {
  const deleted = deleteNode(tree, value, compare);

  return {
    tree,
    node: null,
    deleted,
  };
}
