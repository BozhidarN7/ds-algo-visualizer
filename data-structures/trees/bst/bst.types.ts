export type BstNodeId = string;

export type BstNode<T> = {
  id: BstNodeId;
  value: T;
  left: BstNode<T> | null;
  right: BstNode<T> | null;
};

export type BstTree<T> = {
  root: BstNode<T> | null;
};

export type BstCompare<T> = (left: T, right: T) => number;
