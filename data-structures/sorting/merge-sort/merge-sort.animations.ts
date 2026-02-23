import type { MergeSortEvent, MergeSortEventType } from './merge-sort.types';

export function createEvent(
  type: MergeSortEventType,
  array: number[],
  leftIndex: number | null = null,
  rightIndex: number | null = null,
  midIndex: number | null = null,
  swapFromIndex: number | null = null,
  swapToIndex: number | null = null,
  elementIds: number[] = [],
  meta?: Record<string, string | number | boolean>
): MergeSortEvent {
  return {
    type,
    array: [...array],
    leftIndex,
    rightIndex,
    midIndex,
    swapFromIndex,
    swapToIndex,
    elementIds: [...elementIds],
    meta,
  };
}
