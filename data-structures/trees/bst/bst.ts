import type { BstCompare, BstNode, BstNodeId, BstTree } from './bst.types';

let nodeIdCounter = 0;

function createNodeId(): BstNodeId {
  nodeIdCounter += 1;
  return `bst-node-${nodeIdCounter}`;
}

export function createBst<T>(): BstTree<T> {
  return { root: null };
}

export function createBstNode<T>(value: T): BstNode<T> {
  return {
    id: createNodeId(),
    value,
    left: null,
    right: null,
  };
}

export function insertNode<T>(tree: BstTree<T>, value: T, compare: BstCompare<T>): BstNode<T> {
  const newNode = createBstNode(value);

  if (tree.root === null) {
    tree.root = newNode;
    return newNode;
  }

  let current: BstNode<T> = tree.root;

  while (true) {
    if (compare(value, current.value) < 0) {
      if (current.left === null) {
        current.left = newNode;
        return newNode;
      }

      current = current.left;
      continue;
    }

    if (current.right === null) {
      current.right = newNode;
      return newNode;
    }

    current = current.right;
  }
}

export function findNode<T>(tree: BstTree<T>, value: T, compare: BstCompare<T>): BstNode<T> | null {
  let current = tree.root;

  while (current !== null) {
    const comparison = compare(value, current.value);

    if (comparison === 0) {
      return current;
    }

    if (comparison < 0) {
      current = current.left;
    } else {
      current = current.right;
    }
  }

  return null;
}

export function deleteNode<T>(tree: BstTree<T>, value: T, compare: BstCompare<T>): boolean {
  let current = tree.root;
  let parent: BstNode<T> | null = null;

  while (current !== null && compare(value, current.value) !== 0) {
    parent = current;
    if (compare(value, current.value) < 0) {
      current = current.left;
    } else {
      current = current.right;
    }
  }

  if (current === null) {
    return false;
  }

  if (current.left === null || current.right === null) {
    const replacement = current.left ?? current.right;

    if (parent === null) {
      tree.root = replacement;
      return true;
    }

    if (parent.left === current) {
      parent.left = replacement;
    } else {
      parent.right = replacement;
    }

    return true;
  }

  let successorParent = current;
  let successor = current.right;

  while (successor?.left !== null) {
    successorParent = successor;
    successor = successor.left;
  }

  if (successor === null) {
    return false;
  }

  current.value = successor.value;

  if (successorParent.left === successor) {
    successorParent.left = successor.right;
  } else {
    successorParent.right = successor.right;
  }

  return true;
}
