import type { MergeSortEvent } from '@/data-structures/sorting/merge-sort';
import { createEvent } from '@/data-structures/sorting/merge-sort';

export type MergeSortResult = {
  events: MergeSortEvent[];
  result: number[];
};

// Track element positions by their original index
// elementPositions[originalIndex] = currentPosition in array
function getElementIdsFromArray(arr: number[]): number[] {
  return arr.map((_, index) => index);
}

export function mergeSort(arr: number[]): MergeSortResult {
  const events: MergeSortEvent[] = [];
  const result = [...arr];
  const elementIds = getElementIdsFromArray(arr);

  if (result.length <= 1) {
    events.push(
      createEvent('sorted', result, 0, result.length - 1, null, null, null, elementIds, {
        message: 'Array is already sorted (single element).',
      })
    );
    return { events, result };
  }

  // Initial state
  events.push(
    createEvent('split', result, 0, result.length - 1, null, null, null, elementIds, {
      message: 'Starting merge sort...',
    })
  );

  mergeSortHelper(result, 0, result.length - 1, events, elementIds);

  // Final sorted state
  events.push(
    createEvent('sorted', result, 0, result.length - 1, null, null, null, elementIds, {
      message: 'Array is fully sorted!',
    })
  );

  return { events, result };
}

function mergeSortHelper(
  arr: number[],
  left: number,
  right: number,
  events: MergeSortEvent[],
  elementIds: number[]
): void {
  if (left >= right) {
    return;
  }

  const mid = Math.floor((left + right) / 2);

  // Split event
  events.push(
    createEvent('split', arr, left, right, mid, null, null, elementIds, {
      message: `Split array [${left}...${right}] at midpoint ${mid}.`,
    })
  );

  // Recursively sort left half
  mergeSortHelper(arr, left, mid, events, elementIds);

  // Recursively sort right half
  mergeSortHelper(arr, mid + 1, right, events, elementIds);

  // Merge the sorted halves
  merge(arr, left, mid, right, events, elementIds);
}

function merge(
  arr: number[],
  left: number,
  mid: number,
  right: number,
  events: MergeSortEvent[],
  elementIds: number[]
): void {
  const leftArr = arr.slice(left, mid + 1);
  const leftIds = elementIds.slice(left, mid + 1);
  const rightArr = arr.slice(mid + 1, right + 1);
  const rightIds = elementIds.slice(mid + 1, right + 1);

  // Use temporary arrays to avoid duplicate elementIds during merge
  const mergedArr: number[] = [];
  const mergedIds: number[] = [];

  let i = 0;
  let j = 0;

  while (i < leftArr.length && j < rightArr.length) {
    // Compare event - use current state before merge
    events.push(
      createEvent('compare', arr, left + i, mid + 1 + j, null, null, null, elementIds, {
        message: `Comparing ${leftArr[i]} and ${rightArr[j]}.`,
        leftValue: leftArr[i],
        rightValue: rightArr[j],
      })
    );

    if (leftArr[i] <= rightArr[j]) {
      mergedArr.push(leftArr[i]);
      mergedIds.push(leftIds[i]);
      // Emit merge event with temporary merged state
      const fromIdx = left + i;
      const tempArr = [...arr.slice(0, left), ...mergedArr, ...arr.slice(left + mergedArr.length)];
      const tempIds = [
        ...elementIds.slice(0, left),
        ...mergedIds,
        ...elementIds.slice(left + mergedIds.length),
      ];
      events.push(
        createEvent(
          'merge',
          tempArr,
          left,
          right,
          left + mergedArr.length - 1,
          fromIdx,
          left + mergedArr.length - 1,
          tempIds,
          {
            message: `Placed ${leftArr[i]} at position ${left + mergedArr.length - 1}.`,
          }
        )
      );
      i++;
    } else {
      mergedArr.push(rightArr[j]);
      mergedIds.push(rightIds[j]);
      // Emit merge event with temporary merged state
      const fromIdx = mid + 1 + j;
      const tempArr = [...arr.slice(0, left), ...mergedArr, ...arr.slice(left + mergedArr.length)];
      const tempIds = [
        ...elementIds.slice(0, left),
        ...mergedIds,
        ...elementIds.slice(left + mergedIds.length),
      ];
      events.push(
        createEvent(
          'merge',
          tempArr,
          left,
          right,
          left + mergedArr.length - 1,
          fromIdx,
          left + mergedArr.length - 1,
          tempIds,
          {
            message: `Placed ${rightArr[j]} at position ${left + mergedArr.length - 1}.`,
          }
        )
      );
      j++;
    }
  }

  // Copy remaining elements from left array
  while (i < leftArr.length) {
    mergedArr.push(leftArr[i]);
    mergedIds.push(leftIds[i]);
    const fromIdx = left + i;
    const tempArr = [...arr.slice(0, left), ...mergedArr, ...arr.slice(left + mergedArr.length)];
    const tempIds = [
      ...elementIds.slice(0, left),
      ...mergedIds,
      ...elementIds.slice(left + mergedIds.length),
    ];
    events.push(
      createEvent(
        'merge',
        tempArr,
        left,
        right,
        left + mergedArr.length - 1,
        fromIdx,
        left + mergedArr.length - 1,
        tempIds,
        {
          message: `Placed remaining ${leftArr[i]} at position ${left + mergedArr.length - 1}.`,
        }
      )
    );
    i++;
  }

  // Copy remaining elements from right array
  while (j < rightArr.length) {
    mergedArr.push(rightArr[j]);
    mergedIds.push(rightIds[j]);
    const fromIdx = mid + 1 + j;
    const tempArr = [...arr.slice(0, left), ...mergedArr, ...arr.slice(left + mergedArr.length)];
    const tempIds = [
      ...elementIds.slice(0, left),
      ...mergedIds,
      ...elementIds.slice(left + mergedIds.length),
    ];
    events.push(
      createEvent(
        'merge',
        tempArr,
        left,
        right,
        left + mergedArr.length - 1,
        fromIdx,
        left + mergedArr.length - 1,
        tempIds,
        {
          message: `Placed remaining ${rightArr[j]} at position ${left + mergedArr.length - 1}.`,
        }
      )
    );
    j++;
  }

  // Copy merged results back to original arrays
  for (let k = 0; k < mergedArr.length; k++) {
    arr[left + k] = mergedArr[k];
    elementIds[left + k] = mergedIds[k];
  }
}
