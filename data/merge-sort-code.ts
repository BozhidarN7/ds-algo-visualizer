export const mergeSortFullSource = `// Merge Sort types
export type MergeSortEvent = {
  type: 'split' | 'compare' | 'merge' | 'sorted';
  array: number[];
  leftIndex: number | null;
  rightIndex: number | null;
  midIndex: number | null;
  meta?: Record<string, string | number | boolean>;
};

// Helper utilities
export function createEvent(type, array, leftIndex, rightIndex, midIndex, meta) {
  return {
    type,
    array: [...array],
    leftIndex,
    rightIndex,
    midIndex,
    meta,
  };
}

export function mergeSort(arr) {
  const events = [];
  const result = [...arr];

  if (result.length <= 1) {
    events.push(createEvent('sorted', result, 0, result.length - 1, null, { message: 'Array is already sorted.' }));
    return { events, result };
  }

  events.push(createEvent('split', result, 0, result.length - 1, null, { message: 'Starting merge sort...' }));
  
  mergeSortHelper(result, 0, result.length - 1, events);
  
  events.push(createEvent('sorted', result, 0, result.length - 1, null, { message: 'Array is fully sorted!' }));
  
  return { events, result };
}

function mergeSortHelper(arr, left, right, events) {
  if (left >= right) {
    return;
  }

  const mid = Math.floor((left + right) / 2);
  
  events.push(createEvent('split', arr, left, right, mid, { message: 'Split [' + left + '...' + right + '] at ' + mid }));
  
  mergeSortHelper(arr, left, mid, events);
  mergeSortHelper(arr, mid + 1, right, events);
  
  merge(arr, left, mid, right, events);
}

function merge(arr, left, mid, right, events) {
  const leftArr = arr.slice(left, mid + 1);
  const rightArr = arr.slice(mid + 1, right + 1);
  
  let i = 0;
  let j = 0;
  let k = left;
  
  while (i < leftArr.length && j < rightArr.length) {
    events.push(createEvent('compare', arr, left + i, mid + 1 + j, null, { 
      message: 'Comparing ' + leftArr[i] + ' and ' + rightArr[j]
    }));
    
    if (leftArr[i] <= rightArr[j]) {
      arr[k] = leftArr[i];
      i++;
    } else {
      arr[k] = rightArr[j];
      j++;
    }
    
    events.push(createEvent('merge', arr, left, right, k, { message: 'Placed ' + arr[k] + ' at ' + k }));
    k++;
  }
  
  while (i < leftArr.length) {
    arr[k] = leftArr[i];
    events.push(createEvent('merge', arr, left, right, k, { message: 'Placed remaining at ' + k }));
    i++;
    k++;
  }
  
  while (j < rightArr.length) {
    arr[k] = rightArr[j];
    events.push(createEvent('merge', arr, left, right, k, { message: 'Placed remaining at ' + k }));
    j++;
    k++;
  }
}
`;
