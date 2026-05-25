export type BstNode = {
  value: number;
  left: BstNode | null;
  right: BstNode | null;
};

export function createBstNode(value: number): BstNode {
  return { value, left: null, right: null };
}

export function insertIntoBst(root: BstNode | null, value: number): BstNode {
  if (root === null) {
    return createBstNode(value);
  }

  if (value < root.value) {
    root.left = insertIntoBst(root.left, value);
  } else {
    root.right = insertIntoBst(root.right, value);
  }

  return root;
}

export function buildBst(values: number[]): BstNode | null {
  return values.reduce<BstNode | null>((root, value) => insertIntoBst(root, value), null);
}

export function preorderTraversal(root: BstNode | null): number[] {
  if (!root) return [];
  return [root.value, ...preorderTraversal(root.left), ...preorderTraversal(root.right)];
}

export function inorderTraversal(root: BstNode | null): number[] {
  if (!root) return [];
  return [...inorderTraversal(root.left), root.value, ...inorderTraversal(root.right)];
}

export function postorderTraversal(root: BstNode | null): number[] {
  if (!root) return [];
  return [...postorderTraversal(root.left), ...postorderTraversal(root.right), root.value];
}
