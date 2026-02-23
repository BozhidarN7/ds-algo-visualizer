export type MergeSortEventType = 'split' | 'compare' | 'merge' | 'sorted' | 'swap';

export type MergeSortEvent = {
  type: MergeSortEventType;
  array: number[];
  leftIndex: number | null;
  rightIndex: number | null;
  midIndex: number | null;
  // Track which elements moved where (for swap animations)
  swapFromIndex: number | null;
  swapToIndex: number | null;
  // Track element identity for animation
  elementIds: number[];
  meta?: Record<string, string | number | boolean>;
};

export type MergeSortState = {
  array: number[];
  isSorted: boolean;
};
