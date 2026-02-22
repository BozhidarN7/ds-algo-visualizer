export const bstFullSource = `// BST types
export type BstNodeId = string;

export type BstNode = {
  id: BstNodeId;
  value: number;
  left: BstNode | null;
  right: BstNode | null;
};

export type BstTree = {
  root: BstNode | null;
};

export type BstCompare = (left: number, right: number) => number;

// BST core
let nodeIdCounter = 0;

function createNodeId() {
  nodeIdCounter += 1;
  return \`bst-node-\${nodeIdCounter}\`;
}

export function createBst() {
  return { root: null };
}

export function createBstNode(value) {
  return {
    id: createNodeId(),
    value,
    left: null,
    right: null,
  };
}

export function insertNode(tree, value, compare) {
  const newNode = createBstNode(value);

  if (tree.root === null) {
    tree.root = newNode;
    return newNode;
  }

  let current = tree.root;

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

export function findNode(tree, value, compare) {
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

export function deleteNode(tree, value, compare) {
  let current = tree.root;
  let parent = null;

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

// BST operations
export function insertValue(tree, value, compare) {
  const node = insertNode(tree, value, compare);

  return {
    tree,
    node,
    deleted: false,
  };
}

export function findValue(tree, value, compare) {
  const node = findNode(tree, value, compare);

  return {
    tree,
    node,
    deleted: false,
  };
}

export function deleteValue(tree, value, compare) {
  const deleted = deleteNode(tree, value, compare);

  return {
    tree,
    node: null,
    deleted,
  };
}

// BST events + traversals
export function createEvent(type, nodeId, value, meta) {
  return {
    type,
    nodeId,
    value,
    meta,
  };
}

function traverseNode(node, order, result) {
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

export function traverseBst(tree, order) {
  const result = { order: [], events: [] };

  traverseNode(tree.root, order, result);

  return result;
}
`;
